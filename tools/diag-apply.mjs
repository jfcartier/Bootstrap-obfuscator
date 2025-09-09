import fs from 'node:fs';

const mapPath = 'tools/map.json';
if (!fs.existsSync(mapPath)) {
  console.error('tools/map.json not found');
  process.exit(2);
}
const map = JSON.parse(fs.readFileSync(mapPath, 'utf8'));

const htmlPath = 'dist/index.html';
if (!fs.existsSync(htmlPath)) {
  console.error('dist/index.html not found');
  process.exit(2);
}
const html = fs.readFileSync(htmlPath, 'utf8');

let count = 0;
const out = html.replace(/(class\s*=\s*["'])([^"']*)(["'])/g, (m, prefix, cls, suffix) => {
  if (!cls) return m;
  const tokens = cls.split(/\s+/).filter(Boolean);
  const replaced = tokens.map(c => (c ? map[c] ?? c : c)).join(' ');
  if (replaced !== cls) {
    console.log('TRANSFORM:', cls, '=>', replaced);
    count++;
  }
  return prefix + replaced + suffix;
});

console.log('Total matches transformed:', count);
console.log('\n--- Preview (first 60 lines) ---\n');
console.log(out.split('\n').slice(0, 60).join('\n'));

const samples = ['navbar','container','bg-body-tertiary','card','card-body'];
console.log('\n--- Map samples ---');
samples.forEach(s => console.log(s, '=>', map[s] ?? '(missing)'));
