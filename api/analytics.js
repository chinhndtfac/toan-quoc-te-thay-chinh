const https = require('https');

const KV_APP_KEY = 'zmq27ulu';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';
const CHUNK_LEN = 160; // Safe below IIS 260-char URL segment limit, pure hex [0-9a-f]
const MAX_LOGS = 20;

function kvGetRaw(key) {
  return new Promise((resolve) => {
    https.get(`${KV_BASE}/GetValue/${KV_APP_KEY}/${encodeURIComponent(key)}`, (res) => {
      let body = '';
      res.on('data', (c) => (body += c));
      res.on('end', () => {
        if (res.statusCode !== 200) return resolve(null);
        try {
          const val = JSON.parse(body);
          resolve(typeof val === 'string' && val.length > 0 ? val : null);
        } catch (_) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

function kvSetRaw(key, valStr) {
  return new Promise((resolve) => {
    try {
      const safeVal = String(valStr || '');
      if (!safeVal) return resolve(false);
      const req = https.request(
        `${KV_BASE}/UpdateValue/${KV_APP_KEY}/${encodeURIComponent(key)}/${safeVal}`,
        { method: 'POST', headers: { 'Content-Length': 0 } },
        (res) => {
          res.on('data', () => {});
          res.on('end', () => resolve(res.statusCode === 200));
        }
      );
      req.on('error', () => resolve(false));
      req.end();
    } catch (_) {
      resolve(false);
    }
  });
}

async function kvGetObj(prefix) {
  const nStr = await kvGetRaw(prefix + '_n');
  const n = parseInt(nStr || '0', 10);
  if (!n || n < 1 || n > 80) return null;
  const parts = await Promise.all(
    Array.from({ length: n }, (_, i) => kvGetRaw(`${prefix}_${i}`))
  );
  if (parts.some((p) => p === null)) return null;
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
    dailyVisits: {},
    sources: {},
    campaigns: {},
    countries: {},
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

  if (req.method === 'GET') {
    const sum = Object.assign(emptySummary(), (await kvGetObj('ac3_sum')) || {});
    const visList = (await kvGetObj('ac3_vis')) || [];
    let legacyDec21 = 0;
    try {
      const rawOldVis = await kvGetRaw('analytics_visitors_v1');
      if (rawOldVis) {
        const parsedOld = JSON.parse(Buffer.from(rawOldVis, 'base64url').toString('utf8'));
        if (Array.isArray(parsedOld)) legacyDec21 = parsedOld.length;
      }
    } catch (_) {}

    const logCount = Math.min(sum.logSeq || 0, MAX_LOGS);
    const logsRaw = logCount > 0
      ? await Promise.all(Array.from({ length: logCount }, (_, i) => kvGetObj(`ac3_l${i}`)))
      : [];
    const recentLogs = logsRaw
      .filter(Boolean)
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

    return res.status(200).json({
      totalVisits: sum.totalVisits,
      uniqueVisitors: Math.max(sum.uniqueVisitors, Array.isArray(visList) ? visList.length : 0),
      legacyDec21Visitors: legacyDec21,
      mobileVisits: sum.mobileVisits,
      desktopVisits: sum.desktopVisits,
      examsCompleted: sum.examsCompleted,
      facebookVisits: sum.facebookVisits,
      dailyVisits: sum.dailyVisits,
      sources: sum.sources,
      campaigns: sum.campaigns,
      countries: sum.countries,
      recentLogs,
      updatedAt: sum.updatedAt
    });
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

    if (payload.action === 'exam_completed') {
      sum.examsCompleted = (sum.examsCompleted || 0) + 1;
      sum.updatedAt = Date.now();
      await kvSetObj('ac3_sum', sum);
      return res.status(200).json({ ok: true, examsCompleted: sum.examsCompleted });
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
