const https = require('https');

const KV_APP_KEY = 'zmq27ulu';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';
const CHUNK_LEN = 160; // Safe below IIS 260-char URL segment limit, pure hex [0-9a-f]
const MAX_LOGS = 20;

let _getCache = null;
let _legacyDec21Cache = null;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function kvGetRaw(key) {
  const attemptGet = (attempt) =>
    new Promise((resolve) => {
      let settled = false;
      const done = (val, retryable) => {
        if (settled) return;
        settled = true;
        resolve({ val, retryable });
      };
      const req = https.get(`${KV_BASE}/GetValue/${KV_APP_KEY}/${encodeURIComponent(key)}`, (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => {
          if (res.statusCode === 200) {
            try {
              const val = JSON.parse(body);
              return done(typeof val === 'string' && val.length > 0 ? val : null, false);
            } catch (_) {
              return done(null, false);
            }
          }
          const retryable = res.statusCode >= 500 || res.statusCode === 429;
          done(null, retryable);
        });
      });
      req.setTimeout(4000, () => {
        req.destroy();
        done(null, true);
      });
      req.on('error', () => done(null, true));
    });

  return (async () => {
    for (let attempt = 0; attempt < 4; attempt++) {
      if (attempt > 0) await sleep(180 * attempt);
      const { val, retryable } = await attemptGet(attempt);
      if (val !== null || !retryable) return val;
    }
    return null;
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
        req.setTimeout(4000, () => {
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
    for (let attempt = 0; attempt < 4; attempt++) {
      if (attempt > 0) await sleep(200 * attempt);
      const { ok, retryable } = await attemptSet();
      if (ok) return true;
      if (!retryable) return false;
    }
    return false;
  })();
}

async function kvGetObj(prefix) {
  const nStr = await kvGetRaw(prefix + '_n');
  const n = parseInt(nStr || '0', 10);
  if (!n || n < 1 || n > 80) return null;
  const parts = [];
  for (let i = 0; i < n; i++) {
    await sleep(60);
    const p = await kvGetRaw(`${prefix}_${i}`);
    if (p === null) return null;
    parts.push(p);
  }
  try {
    const jsonStr = Buffer.from(parts.join(''), 'hex').toString('utf8');
    return JSON.parse(jsonStr);
  } catch (_) {
    return null;
  }
}

// Sequential writes avoid race conditions on keyvalue.immanuel.co's app store
async function kvSetObj(prefix, obj) {
  const encoded = Buffer.from(JSON.stringify(obj), 'utf8').toString('hex');
  const chunks = [];
  for (let i = 0; i < encoded.length; i += CHUNK_LEN) {
    chunks.push(encoded.slice(i, i + CHUNK_LEN));
  }
  for (let i = 0; i < chunks.length; i++) {
    const ok = await kvSetRaw(`${prefix}_${i}`, chunks[i]);
    if (!ok) return false;
  }
  return kvSetRaw(`${prefix}_n`, String(chunks.length));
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
    logSeq: 0,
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
    if (_getCache && Date.now() - _getCache.ts < 5000) {
      return res.status(200).json(_getCache.data);
    }

    const sum = Object.assign(emptySummary(), (await kvGetObj('ac3_sum')) || {});
    await sleep(60);
    const visList = (await kvGetObj('ac3_vis')) || [];

    let legacyDec21 = _legacyDec21Cache || 0;
    if (_legacyDec21Cache === null) {
      try {
        await sleep(60);
        const rawOldVis = await kvGetRaw('analytics_visitors_v1');
        if (rawOldVis) {
          const parsedOld = JSON.parse(Buffer.from(rawOldVis, 'base64url').toString('utf8'));
          if (Array.isArray(parsedOld)) {
            legacyDec21 = parsedOld.length;
            _legacyDec21Cache = legacyDec21;
          }
        }
      } catch (_) {}
    }

    const seq = sum.logSeq || 0;
    const readCount = Math.min(seq, 5);
    const logsRaw = [];
    for (let k = 0; k < readCount; k++) {
      await sleep(60);
      const slot = seq <= 5 ? k : (seq - 1 - k) % MAX_LOGS;
      const item = await kvGetObj(`ac3_l${slot}`);
      if (item) logsRaw.push(item);
    }
    const recentLogs = logsRaw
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
      uniqueVisitors: Math.max(sum.uniqueVisitors, Array.isArray(visList) ? visList.length : 0),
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
    if (payload.totalVisits > 0 || payload.uniqueVisitors > 0 || payload.affClicks > 0) {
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
      const fresh = emptySummary();
      await kvSetObj('ac3_sum', fresh);
      await kvSetObj('ac3_vis', []);
      return res.status(200).json({ ok: true, stats: fresh });
    }

    const sum = Object.assign(emptySummary(), (await kvGetObj('ac3_sum')) || {});
    sum.dailyVisits = sum.dailyVisits || {};
    sum.sources = sum.sources || {};
    sum.campaigns = sum.campaigns || {};
    sum.countries = sum.countries || {};
    sum.affItems = sum.affItems || {};

    if (payload.action === 'exam_completed') {
      sum.examsCompleted = (sum.examsCompleted || 0) + 1;
      sum.updatedAt = Date.now();
      await kvSetObj('ac3_sum', sum);
      return res.status(200).json({ ok: true, examsCompleted: sum.examsCompleted });
    }

    if (payload.action === 'aff_click') {
      const affItem = String(payload.affItem || 'unknown').trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40) || 'unknown';
      sum.affClicks = (sum.affClicks || 0) + 1;
      sum.affItems[affItem] = (sum.affItems[affItem] || 0) + 1;
      sum.affItems = topEntries(sum.affItems, 12);
      sum.updatedAt = Date.now();
      const saved = await kvSetObj('ac3_sum', sum);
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
      let visitors = (await kvGetObj('ac3_vis')) || [];
      if (!Array.isArray(visitors)) visitors = [];
      if (!visitors.includes(visitorId)) {
        visitors.unshift(visitorId);
        if (visitors.length > 150) visitors = visitors.slice(0, 150);
        await kvSetObj('ac3_vis', visitors);
        sum.uniqueVisitors = (sum.uniqueVisitors || 0) + 1;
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

    const slot = (sum.logSeq || 0) % MAX_LOGS;
    sum.logSeq = (sum.logSeq || 0) + 1;
    sum.updatedAt = now;

    await kvSetObj(`ac3_l${slot}`, {
      ts: now,
      t: getVnTimeStr(now),
      m: isMobile ? 1 : 0,
      p: String(payload.screen || 'home').slice(0, 16),
      s: source,
      k: campaign,
      c: country,
      y: city
    });
    const saved = await kvSetObj('ac3_sum', sum);

    return res.status(200).json({ ok: saved, totalVisits: sum.totalVisits, source, country });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
