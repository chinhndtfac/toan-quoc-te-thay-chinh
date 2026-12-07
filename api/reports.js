const https = require('https');

const KV_APP_KEY = 'zmq27ulu';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';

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

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    const ids = (await kvGet('report_ids')) || [];
    const items = await Promise.all(ids.map((id) => kvGet('rep_' + id)));
    const valid = items.filter(Boolean).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    return res.status(200).json(valid);
  }

  if (req.method === 'POST') {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    // Single report upsert/delete or full sync
    if (payload.action === 'delete' && payload.id) {
      let ids = (await kvGet('report_ids')) || [];
      ids = ids.filter((x) => x !== payload.id);
      await kvSet('report_ids', ids);
      await kvSet('rep_' + payload.id, null);
      return res.status(200).json({ ok: true, count: ids.length });
    }

    if (payload.report && payload.report.id) {
      const rep = payload.report;
      let ids = (await kvGet('report_ids')) || [];
      if (!ids.includes(rep.id)) {
        ids.unshift(rep.id);
        if (ids.length > 200) ids = ids.slice(0, 200);
        await kvSet('report_ids', ids);
      }
      await kvSet('rep_' + rep.id, rep);
      return res.status(200).json({ ok: true, id: rep.id });
    }

    if (Array.isArray(payload)) {
      const ids = payload.slice(0, 200).map((r) => r.id).filter(Boolean);
      await kvSet('report_ids', ids);
      await Promise.all(payload.slice(0, 200).map((r) => r.id && kvSet('rep_' + r.id, r)));
      return res.status(200).json({ ok: true, count: ids.length });
    }

    return res.status(400).json({ error: 'Invalid report payload' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
