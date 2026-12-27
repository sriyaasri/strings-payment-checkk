import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
try { process.loadEnvFile(); } catch { console.log('No .env file found, so the app will use phrase matching.'); }
const { POST } = await import('../api/analyze.js');
const root = path.resolve('public'), port = process.env.PORT || 3000;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/analyze') {
      if (req.method !== 'POST') return res.writeHead(405).end();
      const chunks = []; let size = 0;
      for await (const c of req) { if ((size += c.length) > 1e5) return res.writeHead(413).end(); chunks.push(c); }
      const r = await POST(new Request(url, { method: 'POST', body: Buffer.concat(chunks) }));
      return res.writeHead(r.status, { 'content-type': 'application/json' }).end(await r.text());
    }
    const file = path.join(root, url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch { if (!res.headersSent) res.writeHead(404); res.end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Strings is running at http://localhost:${port}`));
