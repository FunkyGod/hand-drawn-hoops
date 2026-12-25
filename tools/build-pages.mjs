import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'dist');
const src = path.join(root, 'index.html');
if (!fs.existsSync(src)) throw new Error('缺少成品 index.html');
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, path.join(outDir, 'index.html'));
console.log('Pages dist ready:', path.join(outDir, 'index.html'));
