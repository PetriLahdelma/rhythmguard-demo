import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const source = path.join(root, 'fixtures', 'demo.before.css');
const target = path.join(root, 'styles', 'demo.css');

fs.copyFileSync(source, target);
console.log('Reset styles/demo.css from fixtures/demo.before.css');
