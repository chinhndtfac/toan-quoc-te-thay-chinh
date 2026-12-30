const https = require('https');
const zlib = require('zlib');

const KV_APP_KEY = 'zmq27ulu';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';
const CHUNK_LEN = 160; // Safe below IIS 260-char URL segment limit, URL-safe base64url only
const MAX_LOGS = 10;

let _getCache = null;
let _legacyDec21Cache = null;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function kvGetRawStrict(key) {
  const attemptGet = () =>
    new Promise((resolve) => {
      let settled = false;
      const done = (resObj) => {
        if (settled) return;
        settled = true;
        resolve(resObj);
      };
      const req = https.get(`${KV_BASE}/GetValue/${KV_APP_KEY}/${encodeURIComponent(key)}`, (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => {
          if (res.statusCode === 200) {
            try {
              const val = JSON.parse(body);
              if (typeof val === 'string' && val.length > 0) {
                return done({ ok: true, found: true, val, retryable: false });
              }
              return done({ ok: true, found: false, val: null, retryable: false });
            } catch (_) {
              return done({ ok: false, found: false, val: null, retryable: true });
            }
          }
          if (res.statusCode === 404) {
            return done({ ok: true, found: false, val: null, retryable: false });
          }
          done({ ok: false, found: false, val: null, retryable: res.statusCode >= 500 || res.statusCode === 429 });
        });
      });
      req.setTimeout(5000, () => {
        req.destroy();
        done({ ok: false, found: false, val: null, retryable: true });
      });
      req.on('error', () => done({ ok: false, found: false, val: null, retryable: true }));
    });

  return (async () => {
    for (let attempt = 0; attempt < 5; attempt++) {
      if (attempt > 0) await sleep(260 * attempt);
      const r = await attemptGet();
      if (r.ok || !r.retryable) return r;
    }
    return { ok: false, found: false, val: null };
  })();
}

function kvSetRaw(key, valStr) {
  const attemptSet = () =>
    new Promise((resolve) => {
      let settled = false;
      const done = (ok, retryable) => {
        if (settled) return;
        settled = true;
        resolve({ ok, retryable });
      };
      try {
        const safeVal = String(valStr || '');
        if (!safeVal) return done(false, false);
        const req = https.request(
          `${KV_BASE}/UpdateValue/${KV_APP_KEY}/${encodeURIComponent(key)}/${safeVal}`,
          { method: 'POST', headers: { 'Content-Length': 0 } },
          (res) => {
            res.on('data', () => {});
            res.on('end', () => {
              if (res.statusCode === 200) return done(true, false);
              done(false, res.statusCode >= 500 || res.statusCode === 429);
            });
          }
        );
        req.setTimeout(5000, () => {
          req.destroy();
          done(false, true);
        });
        req.on('error', () => done(false, true));
        req.end();
      } catch (_) {
        done(false, false);
      }
    });

  return (async () => {
    for (let attempt = 0; attempt < 5; attempt++) {
      if (attempt > 0) await sleep(280 * attempt);
      const { ok, retryable } = await attemptSet();
      if (ok) return true;
      if (!retryable) return false;
    }
    return false;
  })();
}

function encodePayload(obj) {
  return zlib.deflateRawSync(Buffer.from(JSON.stringify(obj), 'utf8')).toString('base64url');
}

function decodePayload(b64u) {
  const buf = Buffer.from(b64u, 'base64url');
  return JSON.parse(zlib.inflateRawSync(buf).toString('utf8'));
}

// Double-buffered atomic pointer read: NEVER reads half-written chunks, distinguishes not-found vs 503 error
async function kvGetObjStrict(prefix) {
  const ptr = await kvGetRawStrict(`${prefix}_p`);
  if (!ptr.ok) return { ok: false, found: false, val: null, slot: 'a' };
  if (!ptr.found) return { ok: true, found: false, val: null, slot: 'a' };

  const m = /^([ab])_(\d+)$/.exec(ptr.val);
  if (!m) return { ok: false, found: false, val: null, slot: 'a' };
  const slot = m[1];
  const n = parseInt(m[2], 10);
  if (!n || n < 1 || n > 40) return { ok: false, found: false, val: null, slot };

  const parts = [];
  for (let i = 0; i < n; i++) {
    await sleep(140);
    const part = await kvGetRawStrict(`${prefix}_${slot}${i}`);
    if (!part.ok || !part.found) {
      return { ok: false, found: true, val: null, slot };
    }
    parts.push(part.val);
  }
  try {
    return { ok: true, found: true, val: decodePayload(parts.join('')), slot };
  } catch (_) {
    // Fallback: try reading the opposite healthy backup slot so concurrent writes never drop dashboard to 0
    const altSlot = slot === 'a' ? 'b' : 'a';
    const altParts = [];
    for (let i = 0; i < 20; i++) {
      await sleep(100);
      const ap = await kvGetRawStrict(`${prefix}_${altSlot}${i}`);
      if (!ap.ok || !ap.found) break;
      altParts.push(ap.val);
      try {
        const decoded = decodePayload(altParts.join(''));
        return { ok: true, found: true, val: decoded, slot: altSlot };
      } catch (__) {}
    }
    return { ok: false, found: true, val: null, slot };
  }
}

// Writes into inactive flip-flop buffer (a <-> b) and flips _p ONLY after all chunks return 200 AND last chunk verifies
async function kvSetObjAtomic(prefix, obj, currentSlot = 'a') {
  const nextSlot = currentSlot === 'a' ? 'b' : 'a';
  const encoded = encodePayload(obj);
  const chunks = [];
  for (let i = 0; i < encoded.length; i += CHUNK_LEN) {
    chunks.push(encoded.slice(i, i + CHUNK_LEN));
  }
  for (let i = 0; i < chunks.length; i++) {
    if (i > 0) await sleep(140);
    const ok = await kvSetRaw(`${prefix}_${nextSlot}${i}`, chunks[i]);
    if (!ok) return false;
  }
  await sleep(140);
  // Read-back integrity check on the final chunk before flipping pointer
  const verify = await kvGetRawStrict(`${prefix}_${nextSlot}${chunks.length - 1}`);
  if (!verify.ok || !verify.found || verify.val !== chunks[chunks.length - 1]) {
    return false;
  }
  await sleep(100);
  return kvSetRaw(`${prefix}_p`, `${nextSlot}_${chunks.length}`);
}

function emptySummary() {
  return {
    totalVisits: 0,
    uniqueVisitors: 0,
    mobileVisits: 0,
    desktopVisits: 0,
    examsCompleted: 0,
    facebookVisits: 0,
    affClicks: 0,
    dailyVisits: {},
    sources: {},
    campaigns: {},
    countries: {},
    affItems: {},
    recent: [],
    updatedAt: Date.now()
  };
}

function classifySource(payload) {
  const utmSource = String(payload.utmSource || '').trim().toLowerCase();
  const ref = String(payload.referrer || '').trim().toLowerCase();
  if (utmSource === 'facebook' || utmSource === 'fb' || payload.fbclid || /facebook\.com|fb\.com|l\.facebook\.com|lm\.facebook\.com|messenger\.com/i.test(ref)) {
    return 'Facebook';
  }
  if (utmSource === 'zalo' || /zalo/i.test(ref)) {
    return 'Zalo';
  }
  if (utmSource === 'google' || /google\./i.test(ref)) {
    return 'Google';
  }
  if (utmSource) {
    return utmSource.slice(0, 24);
  }
  if (ref) {
    try {
      return new URL(ref).hostname.replace(/^www\./, '').slice(0, 32) || 'Khác';
    } catch (_) {
      return 'Khác';
    }
  }
  return 'Trực tiếp';
}

function getVnDateStr(ts = Date.now()) {
  return new Date(ts + 7 * 3600 * 1000).toISOString().split('T')[0];
}

function getVnTimeStr(ts = Date.now()) {
  const vn = new Date(ts + 7 * 3600 * 1000);
  const hh = String(vn.getUTCHours()).padStart(2, '0');
  const mm = String(vn.getUTCMinutes()).padStart(2, '0');
  const dd = String(vn.getUTCDate()).padStart(2, '0');
  const mo = String(vn.getUTCMonth() + 1).padStart(2, '0');
  const yy = vn.getUTCFullYear();
  return `${hh}:${mm} ${dd}/${mo}/${yy}`;
}

function topEntries(obj, limit) {
  const next = {};
  for (const [k, v] of Object.entries(obj || {}).sort((a, b) => b[1] - a[1]).slice(0, limit)) {
    next[k] = v;
  }
  return next;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    _getCache = null;
  }

  if (req.method === 'GET') {
    if (_getCache && Date.now() - _getCache.ts < 12000) {
      return res.status(200).json(_getCache.data);
    }

    const sumRes = await kvGetObjStrict('ac4_sum');
    if (!sumRes.ok && _getCache) {
      return res.status(200).json(_getCache.data);
    }
    const sum = Object.assign(emptySummary(), (sumRes.ok && sumRes.val) || {});

    await sleep(140);
    const visRes = await kvGetObjStrict('ac4_vis');
    const visList = (visRes.ok && Array.isArray(visRes.val)) ? visRes.val : [];

    let legacyDec21 = _legacyDec21Cache || 0;
    if (_legacyDec21Cache === null) {
      try {
        await sleep(140);
        const oldVis = await kvGetRawStrict('analytics_visitors_v1');
        if (oldVis.ok && oldVis.found && oldVis.val) {
          const parsedOld = JSON.parse(Buffer.from(oldVis.val, 'base64url').toString('utf8'));
          if (Array.isArray(parsedOld)) {
            legacyDec21 = parsedOld.length;
            _legacyDec21Cache = legacyDec21;
          }
        }
      } catch (_) {}
    }

    const recentLogs = (Array.isArray(sum.recent) ? sum.recent : [])
      .sort((a, b) => (b.ts || 0) - (a.ts || 0))
      .map((l) => ({
        time: l.t,
        device: l.m ? '📱 Mobile' : '💻 Desktop',
        screen: l.p || 'home',
        source: l.s || 'Trực tiếp',
        campaign: l.k || '',
        country: l.c || 'UNK',
        city: l.y || ''
      }));

    const payload = {
      totalVisits: sum.totalVisits,
      uniqueVisitors: Math.max(sum.uniqueVisitors, visList.length),
      legacyDec21Visitors: legacyDec21,
      mobileVisits: sum.mobileVisits,
      desktopVisits: sum.desktopVisits,
      examsCompleted: sum.examsCompleted,
      facebookVisits: sum.facebookVisits,
      affClicks: sum.affClicks || 0,
      dailyVisits: sum.dailyVisits,
      sources: sum.sources,
      campaigns: sum.campaigns,
      countries: sum.countries,
      affItems: sum.affItems || {},
      recentLogs,
      updatedAt: sum.updatedAt
    };
    if (sumRes.ok && (payload.totalVisits > 0 || payload.uniqueVisitors > 0 || payload.affClicks > 0)) {
      _getCache = { ts: Date.now(), data: payload };
    }
    return res.status(200).json(payload);
  }

  if (req.method === 'POST') {
    let payload = {};
    try {
      payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    } catch (_) {
      payload = {};
    }

    if (payload.action === 'reset') {
      const sumRes = await kvGetObjStrict('ac4_sum');
      const visRes = await kvGetObjStrict('ac4_vis');
      const fresh = emptySummary();
      await kvSetObjAtomic('ac4_sum', fresh, sumRes.slot || 'a');
      await sleep(140);
      await kvSetObjAtomic('ac4_vis', [], visRes.slot || 'a');
      return res.status(200).json({ ok: true, stats: fresh });
    }

    let sumRes = await kvGetObjStrict('ac4_sum');
    if (!sumRes.ok) {
      await sleep(500);
      sumRes = await kvGetObjStrict('ac4_sum');
    }
    // Critical guard: NEVER overwrite existing Cloud data with emptySummary on transient 503
    if (!sumRes.ok) {
      return res.status(503).json({ ok: false, error: 'kv_temporarily_unavailable' });
    }

    const sum = Object.assign(emptySummary(), sumRes.val || {});
    sum.dailyVisits = sum.dailyVisits || {};
    sum.sources = sum.sources || {};
    sum.campaigns = sum.campaigns || {};
    sum.countries = sum.countries || {};
    sum.affItems = sum.affItems || {};
    sum.recent = Array.isArray(sum.recent) ? sum.recent : [];

    if (payload.action === 'exam_completed') {
      sum.examsCompleted = (sum.examsCompleted || 0) + 1;
      sum.updatedAt = Date.now();
      const saved = await kvSetObjAtomic('ac4_sum', sum, sumRes.slot);
      return res.status(200).json({ ok: saved, examsCompleted: sum.examsCompleted });
    }

    if (payload.action === 'aff_click') {
      const affItem = String(payload.affItem || 'unknown').trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40) || 'unknown';
      sum.affClicks = (sum.affClicks || 0) + 1;
      sum.affItems[affItem] = (sum.affItems[affItem] || 0) + 1;
      sum.affItems = topEntries(sum.affItems, 12);
      sum.updatedAt = Date.now();
      const saved = await kvSetObjAtomic('ac4_sum', sum, sumRes.slot);
      return res.status(200).json({ ok: saved, affClicks: sum.affClicks, affItem });
    }

    const now = Date.now();
    const isMobile = Boolean(payload.isMobile);
    const visitorId = String(payload.visitorId || '').slice(0, 32);
    const source = classifySource(payload);
    const campaign = String(payload.utmCampaign || '').trim().slice(0, 32);

    const rawCountry = String(req.headers['x-vercel-ip-country'] || '').trim().toUpperCase();
    const rawCity = String(req.headers['x-vercel-ip-city'] || '').trim();
    const country = rawCountry || (String(payload.timezone || '').includes('Ho_Chi_Minh') || String(payload.timezone || '').includes('Saigon') ? 'VN' : 'UNK');
    let city = '';
    try {
      city = rawCity ? decodeURIComponent(rawCity).slice(0, 24) : '';
    } catch (_) {
      city = rawCity.slice(0, 24);
    }

    if (visitorId) {
      await sleep(140);
      const visRes = await kvGetObjStrict('ac4_vis');
      if (visRes.ok) {
        let visitors = Array.isArray(visRes.val) ? visRes.val : [];
        if (!visitors.includes(visitorId)) {
          visitors.unshift(visitorId);
          if (visitors.length > 80) visitors = visitors.slice(0, 80);
          await sleep(140);
          await kvSetObjAtomic('ac4_vis', visitors, visRes.slot);
          sum.uniqueVisitors = (sum.uniqueVisitors || 0) + 1;
        }
      }
    }

    sum.totalVisits = (sum.totalVisits || 0) + 1;
    if (isMobile) sum.mobileVisits = (sum.mobileVisits || 0) + 1;
    else sum.desktopVisits = (sum.desktopVisits || 0) + 1;
    if (source === 'Facebook') sum.facebookVisits = (sum.facebookVisits || 0) + 1;

    const dayKey = getVnDateStr(now);
    sum.dailyVisits[dayKey] = (sum.dailyVisits[dayKey] || 0) + 1;
    const keepDays = {};
    for (const k of Object.keys(sum.dailyVisits).sort().slice(-14)) keepDays[k] = sum.dailyVisits[k];
    sum.dailyVisits = keepDays;

    sum.sources[source] = (sum.sources[source] || 0) + 1;
    sum.sources = topEntries(sum.sources, 10);

    sum.countries[country] = (sum.countries[country] || 0) + 1;
    sum.countries = topEntries(sum.countries, 12);

    if (campaign) {
      sum.campaigns[campaign] = (sum.campaigns[campaign] || 0) + 1;
      sum.campaigns = topEntries(sum.campaigns, 15);
    }

    sum.recent.unshift({
      ts: now,
      t: getVnTimeStr(now),
      m: isMobile ? 1 : 0,
      p: String(payload.screen || 'home').slice(0, 16),
      s: source,
      k: campaign,
      c: country,
      y: city
    });
    if (sum.recent.length > MAX_LOGS) sum.recent = sum.recent.slice(0, MAX_LOGS);
    sum.updatedAt = now;

    await sleep(140);
    const saved = await kvSetObjAtomic('ac4_sum', sum, sumRes.slot);
    return res.status(200).json({ ok: saved, totalVisits: sum.totalVisits, source, country });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
