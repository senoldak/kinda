import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

function virdlyBuildPostProcess() {
  return {
    name: 'virdly-build-post-process',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const outDir = fileURLToPath(dir);

        // 1. Stamp deterministic build hash into dist/sw.js
        const swPath = path.join(outDir, 'sw.js');
        if (fs.existsSync(swPath)) {
          const hash = createHash('sha256');
          const astroDir = path.join(outDir, '_astro');
          if (fs.existsSync(astroDir)) {
            const files = fs.readdirSync(astroDir).sort();
            for (const file of files) {
              hash.update(file);
              hash.update(fs.readFileSync(path.join(astroDir, file)));
            }
          } else {
            hash.update(String(Date.now()));
          }
          const buildHash = hash.digest('hex').slice(0, 10);
          const swSource = fs.readFileSync(swPath, 'utf8');
          fs.writeFileSync(swPath, swSource.replace(/__BUILD_HASH__/g, buildHash), 'utf8');
        }

        // 2. Replace script-src 'unsafe-inline' with exact SHA-256 hashes of Astro hydration scripts
        const indexPath = path.join(outDir, 'index.html');
        const headersPath = path.join(outDir, '_headers');
        if (fs.existsSync(indexPath) && fs.existsSync(headersPath)) {
          const html = fs.readFileSync(indexPath, 'utf8');
          const hashes = new Set();
          const scriptRe = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
          let match;
          while ((match = scriptRe.exec(html)) !== null) {
            const body = match[1] ?? '';
            if (body.length > 0) {
              const digest = createHash('sha256').update(body, 'utf8').digest('base64');
              hashes.add(`'sha256-${digest}'`);
            }
          }
          const headers = fs.readFileSync(headersPath, 'utf8');
          const scriptSrc =
            hashes.size > 0 ? `script-src 'self' ${[...hashes].join(' ')}` : "script-src 'self'";
          const updated = headers.replace("script-src 'self' 'unsafe-inline'", scriptSrc);
          if (/script-src[^;]*'unsafe-inline'/.test(updated)) {
            throw new Error("virdlyBuildPostProcess: failed to remove 'unsafe-inline' from script-src in dist/_headers");
          }
          fs.writeFileSync(headersPath, updated, 'utf8');
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://virdly.pages.dev',
  output: 'static',
  integrations: [preact(), virdlyBuildPostProcess()],
  vite: {
    build: {
      // Vite 8 defaults to Safari 16.4 and emits range media queries, which older phones ignore.
      target: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    },
  },
});
