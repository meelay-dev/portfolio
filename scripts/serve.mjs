import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const contentTypes = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'};
const port = Number(process.env.PORT || 4173);
createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const filepath = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (filepath !== root && !filepath.startsWith(root + sep)) { response.writeHead(403).end('Forbidden'); return; }
    const fileStat = await stat(filepath);
    if (!fileStat.isFile()) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, {'Content-Type':contentTypes[extname(filepath)] || 'application/octet-stream','X-Content-Type-Options':'nosniff'});
    response.end(await readFile(filepath));
  } catch { response.writeHead(404).end('Not found'); }
}).listen(port, '0.0.0.0', () => console.log(`Local portfolio at http://localhost:${port}`));
