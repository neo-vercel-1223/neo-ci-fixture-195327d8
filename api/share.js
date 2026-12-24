// neoshare-fn: POST {url, headers, body} -> fetch(url,{method:'POST',headers,body}) and echo status/headers/text
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(200).json({ ok: true, hint: 'POST {url, headers, body}' }); return; }
  let p = req.body;
  if (typeof p === 'string') { try { p = JSON.parse(p); } catch (e) { p = {}; } }
  p = p || {};
  const url = p.url || 'https://vercel.com/api/ai-chat/share';
  const headers = p.headers || {};
  const body = p.body === undefined ? '' : (typeof p.body === 'string' ? p.body : JSON.stringify(p.body));
  try {
    const r = await fetch(url, { method: 'POST', headers, body });
    const text = await r.text();
    const rh = {};
    r.headers.forEach((v, k) => { rh[k] = v; });
    res.status(200).json({ status: r.status, headers: rh, text });
  } catch (e) {
    res.status(200).json({ error: String(e) });
  }
};
