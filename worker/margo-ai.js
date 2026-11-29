// Margo AI server – Cloudflare Worker (plan gratuit).
// Ține cheia ta Anthropic ascunsă; clienții folosesc doar un cod de acces (ex. MARGO-GASTHAUS-LUGER).
//
// Setări în Cloudflare (Worker → Settings → Variables and Secrets):
//   ANTHROPIC_KEY  (Secret)  = cheia ta sk-ant-...
//   CODES          (Text)    = coduri valide, separate prin virgulă: MARGO-LUGER,MARGO-KORFU
//   ORIGIN         (Text)    = https://roadaos.github.io
// Apoi pui adresa worker-ului în index.html la MARGO_AI_URL.

const MODELS = ['claude-haiku-5-5', 'claude-sonnet-5-5']; // doar modelele folosite de Margo
const MAX_TOKENS = 4000;

export default {
  async fetch(req, env) {
    const cors = {
      'access-control-allow-origin': env.ORIGIN || '*',
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type, x-margo-code',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ error: { message: 'POST only' } }, 405, cors);

    const code = (req.headers.get('x-margo-code') || '').trim().toUpperCase();
    const codes = (env.CODES || '').split(',').map(c => c.trim().toUpperCase()).filter(Boolean);
    if (!code || !codes.includes(code)) return json({ error: { message: 'Cod de acces invalid / Invalid access code' } }, 401, cors);

    let body;
    try { body = await req.json(); } catch { return json({ error: { message: 'Bad JSON' } }, 400, cors); }
    if (!MODELS.includes(body.model)) return json({ error: { message: 'Model not allowed' } }, 400, cors);
    if (!Array.isArray(body.messages) || body.messages.length !== 1) return json({ error: { message: 'Bad request' } }, 400, cors);

    // limită simplă pe zi și cod (necesită KV namespace legat ca USAGE; fără KV, se sare peste)
    if (env.USAGE) {
      const key = code + ':' + new Date().toISOString().slice(0, 10);
      const used = Number(await env.USAGE.get(key)) || 0;
      if (used >= Number(env.DAILY_LIMIT || 50)) return json({ error: { message: 'Limita zilnică atinsă / Daily limit reached' } }, 429, cors);
      await env.USAGE.put(key, String(used + 1), { expirationTtl: 172800 });
    }

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: body.model, max_tokens: Math.min(Number(body.max_tokens) || 1000, MAX_TOKENS), messages: body.messages }),
    });
    return new Response(res.body, { status: res.status, headers: { ...cors, 'content-type': 'application/json' } });
  },
};

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers: { ...headers, 'content-type': 'application/json' } });
}
