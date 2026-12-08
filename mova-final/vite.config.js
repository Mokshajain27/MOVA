import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Writes sw.js at build time with the list of files to cache.
const serviceWorker = () => ({
  name: 'mova-sw',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = ['/index.html', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', ...Object.keys(bundle).filter((f) => f !== 'index.html').map((f) => `/${f}`)];
    const template = readFileSync('src/sw-template.js', 'utf8');
    const version = createHash('sha1').update(files.join() + template + readFileSync('index.html')).digest('hex').slice(0, 8);
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: template.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files)) });
  },
});

export default defineConfig({ plugins: [react(), serviceWorker()] });
