// Small server for Railway or local use. No dependencies, stores nothing.
const http = require('http'), fs = require('fs'), path = require('path');
const relay = import('./api/relay.mjs');
const root = path.join(__dirname, 'public');
const headers = Object.fromEntries(require('./vercel.json').headers[0].headers.map(h => [h.key, h.value]));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
http.createServer(async (req, res) => {
  const name = req.url.split('?')[0];
  if (name === '/api/relay') {
    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > 1e6) return res.writeHead(413).end(); chunks.push(c); }
    const out = await (await relay).GET(new Request('http://' + req.headers.host + req.url, { method: req.method, headers: req.headers, body: req.method === 'POST' ? Buffer.concat(chunks) : undefined }));
    return res.writeHead(out.status, Object.fromEntries(out.headers)).end(await out.text());
  }
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (err, data) => {
    if (err) return res.writeHead(404).end('Not found');
    res.writeHead(200, { ...headers, 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(data);
  });
}).listen(process.env.PORT || 3000, () => console.log('Jobdesk on port ' + (process.env.PORT || 3000)));
