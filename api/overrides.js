const https = require('https');

const KV_APP_KEY = 'zmq27ulu';
const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';

function safeKey(qid) {
  return 'ovr_' + Buffer.from(String(qid), 'utf8').toString('base64url').slice(0, 48);
}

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
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    const ids = (await kvGet('override_ids')) || [];
    const items = await Promise.all(ids.map((qid) => kvGet(safeKey(qid))));
    const map = {};
    items.filter(Boolean).forEach((item) => {
      if (item && item.id) map[item.id] = item;
    });
    return res.status(200).json(map);
  }

  if (req.method === 'POST') {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (payload.override && payload.override.id) {
      const ovr = payload.override;
      let ids = (await kvGet('override_ids')) || [];
      if (!ids.includes(ovr.id)) {
        ids.unshift(ovr.id);
        await kvSet('override_ids', ids);
      }
      await kvSet(safeKey(ovr.id), ovr);
      return res.status(200).json({ ok: true, id: ovr.id });
    }
    return res.status(400).json({ error: 'Invalid override payload' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
