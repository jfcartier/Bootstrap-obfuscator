import fs from 'node:fs';
import path from 'node:path';

const assets = fs.readdirSync('dist/assets');
const cssFiles = assets.filter(f => f.endsWith('.css'));

const classSet = new Set();
const classRegex = /\.([_a-zA-Z]+[_a-zA-Z0-9-]*)/g;

for (const cf of cssFiles) {
  const cssFile = path.resolve('dist/assets', cf);
  const css = fs.readFileSync(cssFile, 'utf8');
  let m;
  while ((m = classRegex.exec(css))) {
    classSet.add(m[1]);
  }
}

function walkHtmlCollect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlCollect(p);
    else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(p, 'utf8');
      const attrRe = /class\s*=\s*["']([^"']+)["']/g;
      let mm;
      while ((mm = attrRe.exec(html))) {
        const tokens = mm[1].split(/\s+/).filter(Boolean);
        for (const t of tokens) classSet.add(t);
      }
    }
  }
}

if (fs.existsSync('dist')) {
  walkHtmlCollect('dist');
}

function* alphaNames() {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  let n = 0;
  while (true) {
    let s = '', x = n++;
    do { s = letters[x % 26] + s; x = Math.floor(x / 26) - 1; } while (x >= 0);
    yield s;
  }
}
const gen = alphaNames();
const map = {};
[...classSet].sort().forEach(cls => { map[cls] = gen.next().value; });

fs.mkdirSync('tools', { recursive: true });
fs.writeFileSync('tools/map.json', JSON.stringify(map, null, 2), 'utf8');
console.log(`Mapping créé: ${Object.keys(map).length} classes.`);