/**
 * سرور استاتیک کوچک برای اجرای پروژه.
 * چون مسیریابی سمت کلاینت با History API انجام می‌شود، هر مسیر ناشناخته
 * به index.html برمی‌گردد تا رفرش مستقیم روی /branches هم کار کند.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

async function sendFile(res, filePath) {
  const ext = extname(filePath).toLowerCase();
  const body = await readFile(filePath);
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
  };
  // پشتیبانی از Range برای ویدیوی هیرو
  if (ext === '.mp4') headers['Accept-Ranges'] = 'bytes';
  res.writeHead(200, headers);
  res.end(body);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    let pathname = decodeURIComponent(url.pathname);

    if (pathname.endsWith('/') && pathname !== '/') pathname = pathname.slice(0, -1);

    // مسیر فایل مستقیم
    let candidate = join(ROOT, normalize(pathname).replace(/^(\.\.[/\\])+/, ''));
    if (!candidate.startsWith(ROOT)) {
      res.writeHead(403).end('Forbidden');
      return;
    }

    if (pathname === '/') {
      await sendFile(res, join(ROOT, 'index.html'));
      return;
    }

    try {
      const info = await stat(candidate);
      if (info.isFile()) {
        await sendFile(res, candidate);
        return;
      }
    } catch {
      /* مسیر وجود ندارد؛ به SPA fallback می‌رویم */
    }

    // اگر درخواست فایل ایستا باشد، 404 واقعی برگردان
    if (/\.[a-z0-9]{2,5}$/i.test(pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }

    await sendFile(res, join(ROOT, 'index.html'));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Server error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Woshe rebuild running at http://${HOST}:${PORT}`);
});
