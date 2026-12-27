import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const STATIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/app.js', 'app.js'],
  ['/styles.css', 'styles.css'],
  ['/assets/js/supabase.js', 'assets/js/supabase.js'],
  ['/manus-routes.json', 'public/manus-routes.json'],
  ['/assets/images/icon.png', 'assets/images/icon.png'],
  ['/assets/images/the_logo.webp', 'assets/images/the_logo.webp'],
  ['/assets/images/DashB_BG.webp', 'assets/images/DashB_BG.webp'],
  ['/assets/images/Dash_BG_light.webp', 'assets/images/Dash_BG_light.webp'],
]);

async function serve(res, relPath) {
  const abs = join(ROOT, normalize(relPath));
  if (!abs.startsWith(ROOT)) return false;
  try {
    const data = await readFile(abs);
    res.writeHead(200, { 'Content-Type': MIME[extname(abs)] || 'application/octet-stream' });
    res.end(data);
    return true;
  } catch {
    return false;
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  const path = url.pathname;
  const rel = STATIC_FILES.get(path);
  if (rel) {
    if (await serve(res, rel)) return;
  }
  // SPA fallback: page routes reopen the same view.
  if ((req.method === 'GET' || req.method === 'HEAD') && !extname(path)) {
    if (await serve(res, 'index.html')) return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('غير موجود');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`StudentHub Dashboard على http://0.0.0.0:${PORT}`);
});
