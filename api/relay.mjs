// Optional pass-through for providers that refuse direct browser calls. Off unless the user ticks it.
// Forwards only to the fixed hosts below. Stores and logs nothing.
const HOSTS = {
  xai: 'https://api.x.ai/v1', groq: 'https://api.groq.com/openai/v1', mistral: 'https://api.mistral.ai/v1',
  deepseek: 'https://api.deepseek.com/v1', together: 'https://api.together.xyz/v1',
};
const PATHS = ['/models', '/chat/completions', '/responses'];
const reply = (status, body) => new Response(body, { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const fail = (status, message) => reply(status, JSON.stringify({ error: { message } }));

async function handle(request) {
  const url = new URL(request.url);
  const base = HOSTS[url.searchParams.get('provider')];
  const path = url.searchParams.get('path');
  if (!base || !PATHS.includes(path)) return fail(400, 'This relay does not serve that address.');
  const origin = request.headers.get('origin');
  if (request.headers.get('sec-fetch-site') === 'cross-site' || (origin && new URL(origin).host !== request.headers.get('host'))) return fail(403, 'The relay only serves this website.');
  try {
    const res = await fetch(base + path, {
      method: request.method,
      headers: { authorization: request.headers.get('authorization') || '', 'content-type': 'application/json' },
      body: request.method === 'POST' ? await request.text() : undefined,
    });
    return reply(res.status, await res.text());
  } catch { return fail(502, 'The relay could not reach the provider.'); }
}
export { handle as GET, handle as POST };
