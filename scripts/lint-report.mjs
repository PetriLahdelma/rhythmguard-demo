import fs from 'node:fs';
import path from 'node:path';
import stylelint from 'stylelint';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const reportsDir = path.join(root, 'reports');
const reportFile = path.join(reportsDir, 'stylelint-report.json');

const result = await stylelint.lint({
  configFile: path.join(root, 'stylelint.config.cjs'),
  files: [path.join(root, 'styles/**/*.css')],
  formatter: 'json',
});

fs.mkdirSync(reportsDir, { recursive: true });
fs.writeFileSync(reportFile, result.report, 'utf8');

const payload = JSON.parse(result.report);
let warningCount = 0;
for (const file of payload) {
  warningCount += file.warnings.length;
}

console.log(`Wrote ${reportFile}`);
console.log(`Warnings: ${warningCount}`);
process.exitCode = warningCount > 0 ? 2 : 0;
