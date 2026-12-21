const https = require('https');

const KV_APP_KEY = 'zmq27ulu';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';
const STATS_KEY = 'analytics_cloud_v1';
const VISITORS_KEY = 'analytics_visitors_v1';

function kvGet(key) {
  return new Promise((resolve) => {
    https.get(`${KV_BASE}/GetValue/${KV_APP_KEY}/${encodeURIComponent(key)}`, (res) => {
      let body = '';
      res.on('data', (c) => (body += c));
      res.on('end', () => {
        try {
          const val = JSON.parse(body);
          if (!val) return resolve(null);
          const jsonStr = Buffer.from(val, 'base64url').toString('utf8');
          resolve(JSON.parse(jsonStr));
        } catch (_) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

function kvSet(key, obj) {
  return new Promise((resolve) => {
    try {
      const encoded = Buffer.from(JSON.stringify(obj), 'utf8').toString('base64url');
      const req = https.request(
        `${KV_BASE}/UpdateValue/${KV_APP_KEY}/${encodeURIComponent(key)}/${encoded}`,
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

function emptyStats() {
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
    recentLogs: [],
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
    return utmSource.slice(0, 32);
  }
  if (ref) {
    try {
      const host = new URL(ref).hostname.replace(/^www\./, '');
      return host.slice(0, 40) || 'Khác';
    } catch (_) {
      return 'Khác';
    }
  }
  return 'Trực tiếp';
}

function getVnDateStr(ts = Date.now()) {
  const vn = new Date(ts + 7 * 3600 * 1000);
  return vn.toISOString().split('T')[0];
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

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    const stats = (await kvGet(STATS_KEY)) || emptyStats();
    return res.status(200).json(stats);
  }

  if (req.method === 'POST') {
    let payload = {};
    try {
      payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    } catch (_) {
      payload = {};
    }

    if (payload.action === 'reset') {
      const fresh = emptyStats();
      await kvSet(STATS_KEY, fresh);
      await kvSet(VISITORS_KEY, []);
      return res.status(200).json({ ok: true, stats: fresh });
    }

    const stats = Object.assign(emptyStats(), (await kvGet(STATS_KEY)) || {});
    stats.dailyVisits = stats.dailyVisits || {};
    stats.sources = stats.sources || {};
    stats.campaigns = stats.campaigns || {};
    stats.countries = stats.countries || {};
    stats.recentLogs = Array.isArray(stats.recentLogs) ? stats.recentLogs : [];

    if (payload.action === 'exam_completed') {
      stats.examsCompleted = (stats.examsCompleted || 0) + 1;
      stats.updatedAt = Date.now();
      await kvSet(STATS_KEY, stats);
      return res.status(200).json({ ok: true, examsCompleted: stats.examsCompleted });
    }

    const now = Date.now();
    const isMobile = Boolean(payload.isMobile);
    const visitorId = String(payload.visitorId || '').slice(0, 48);
    const source = classifySource(payload);
    const campaign = String(payload.utmCampaign || '').trim().slice(0, 48);

    const rawCountry = String(req.headers['x-vercel-ip-country'] || '').trim().toUpperCase();
    const rawCity = String(req.headers['x-vercel-ip-city'] || '').trim();
    const country = rawCountry || (String(payload.timezone || '').includes('Ho_Chi_Minh') || String(payload.timezone || '').includes('Saigon') ? 'VN' : 'UNK');
    let city = '';
    try {
      city = rawCity ? decodeURIComponent(rawCity) : '';
    } catch (_) {
      city = rawCity;
    }

    let isNewUnique = false;
    if (visitorId) {
      let visitors = (await kvGet(VISITORS_KEY)) || [];
      if (!Array.isArray(visitors)) visitors = [];
      if (!visitors.includes(visitorId)) {
        isNewUnique = true;
        visitors.unshift(visitorId);
        if (visitors.length > 600) visitors = visitors.slice(0, 600);
        await kvSet(VISITORS_KEY, visitors);
        stats.uniqueVisitors = (stats.uniqueVisitors || 0) + 1;
      }
    }

    stats.totalVisits = (stats.totalVisits || 0) + 1;
    if (isMobile) stats.mobileVisits = (stats.mobileVisits || 0) + 1;
    else stats.desktopVisits = (stats.desktopVisits || 0) + 1;
    if (source === 'Facebook') stats.facebookVisits = (stats.facebookVisits || 0) + 1;

    const dayKey = getVnDateStr(now);
    stats.dailyVisits[dayKey] = (stats.dailyVisits[dayKey] || 0) + 1;
    const trimmedDays = Object.keys(stats.dailyVisits).sort().slice(-45);
    const nextDaily = {};
    for (const k of trimmedDays) nextDaily[k] = stats.dailyVisits[k];
    stats.dailyVisits = nextDaily;

    stats.sources[source] = (stats.sources[source] || 0) + 1;
    stats.countries[country] = (stats.countries[country] || 0) + 1;
    if (campaign) {
      stats.campaigns[campaign] = (stats.campaigns[campaign] || 0) + 1;
    }

    stats.recentLogs.unshift({
      time: getVnTimeStr(now),
      visitorId: visitorId.slice(0, 10) || 'guest',
      isNew: isNewUnique,
      device: isMobile ? '📱 Mobile' : '💻 Desktop',
      screen: String(payload.screen || 'home').slice(0, 24),
      source,
      campaign,
      country,
      city
    });
    if (stats.recentLogs.length > 50) stats.recentLogs = stats.recentLogs.slice(0, 50);

    stats.updatedAt = now;
    await kvSet(STATS_KEY, stats);
    return res.status(200).json({ ok: true, totalVisits: stats.totalVisits, source, country });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
