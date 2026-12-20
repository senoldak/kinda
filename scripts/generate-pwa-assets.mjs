import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from '@playwright/test';

const ROOT = process.cwd();
const ICONS_DIR = path.join(ROOT, 'public', 'icons');
const SCREENSHOTS_DIR = path.join(ROOT, 'public', 'screenshots');
const DIST_DIR = path.join(ROOT, 'dist');

fs.mkdirSync(ICONS_DIR, { recursive: true });
fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

function renderIconHtml(size, maskable) {
  const pad = maskable ? Math.round(size * 0.14) : 0;
  const inner = size - pad * 2;
  return `<!doctype html>
<html>
  <body style="margin:0;width:${size}px;height:${size}px;background:#1C1F22;display:grid;place-items:center;overflow:hidden;">
    <svg xmlns="http://www.w3.org/2000/svg" width="${inner}" height="${inner}" viewBox="0 0 64 64" fill="none">
      <rect width="64" height="64" fill="#1C1F22"/>
      <path d="M16 21C20.5 21 24.5 40 32 46C39.5 40 43.5 21 48 21" stroke="#F7F7F5" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="32" cy="19" r="5" fill="#C99A5B"/>
    </svg>
  </body>
</html>`;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
};

function startStaticServer(dir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(dir, urlPath === '/' ? 'index.html' : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(dir, 'index.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  const browser = await chromium.launch();
  try {
    const iconSpecs = [
      { file: 'icon-192.png', size: 192, maskable: false },
      { file: 'icon-512.png', size: 512, maskable: false },
      { file: 'icon-maskable-192.png', size: 192, maskable: true },
      { file: 'icon-maskable-512.png', size: 512, maskable: true },
      { file: 'apple-touch-icon.png', size: 180, maskable: false },
    ];

    for (const spec of iconSpecs) {
      const page = await browser.newPage({
        viewport: { width: spec.size, height: spec.size },
        deviceScaleFactor: 1,
      });
      await page.setContent(renderIconHtml(spec.size, spec.maskable));
      await page.screenshot({ path: path.join(ICONS_DIR, spec.file), type: 'png' });
      await page.close();
      console.log(`Generated public/icons/${spec.file}`);
    }

    if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
      const { server, port } = await startStaticServer(DIST_DIR);
      try {
        const baseUrl = `http://127.0.0.1:${port}/`;

        const mobile = await browser.newPage({
          viewport: { width: 390, height: 844 },
          deviceScaleFactor: 2,
        });
        await mobile.goto(baseUrl, { waitUntil: 'networkidle' });
        await mobile.waitForSelector('.virdly-shell');
        await mobile.screenshot({
          path: path.join(SCREENSHOTS_DIR, 'mobile-today.png'),
          type: 'png',
        });
        await mobile.close();
        console.log('Generated public/screenshots/mobile-today.png');

        const desktop = await browser.newPage({
          viewport: { width: 1280, height: 800 },
          deviceScaleFactor: 1,
        });
        await desktop.goto(baseUrl, { waitUntil: 'networkidle' });
        await desktop.waitForSelector('.virdly-shell');
        await desktop.screenshot({
          path: path.join(SCREENSHOTS_DIR, 'desktop-today.png'),
          type: 'png',
        });
        await desktop.close();
        console.log('Generated public/screenshots/desktop-today.png');
      } finally {
        server.close();
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
