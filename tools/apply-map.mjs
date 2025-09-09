import fs from 'node:fs';
import path from 'node:path';

const map = JSON.parse(fs.readFileSync('tools/map.json', 'utf8'));

const mapEntries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);

function replaceInText(txt, ext) {
  if (ext === '.css') {
    for (const [from, to] of mapEntries) {
      const reSel = new RegExp(`\\.${from}(?![-_a-zA-Z0-9])`, 'g');
      txt = txt.replace(reSel, '.' + to);
    }
    txt = txt.replace(/(class\\s*=\\s*["'])([^"']*)(["'])/g, (_, prefix, clsList, suffix) => {
      const replaced = clsList
        .split(/\\s+/)
        .map(c => (c ? map[c] ?? c : c))
        .filter(Boolean)
        .join(' ');
      return prefix + replaced + suffix;
    });
    return txt;
  }

  if (ext === '.html') {
    return txt.replace(/(class\s*=\s*["'])([^"']*)(["'])/g, (_, prefix, clsList, suffix) => {
      const replaced = clsList
        .split(/\s+/)
        .map(c => (c ? map[c] ?? c : c))
        .filter(Boolean)
        .join(' ');
      return prefix + replaced + suffix;
    });
  }

  return txt;
}

function walkReplace(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkReplace(p);
    else if (/\.(html|css)$/.test(entry.name)) {
      const before = fs.readFileSync(p, 'utf8');
      const ext = path.extname(entry.name);
      const after = replaceInText(before, ext);

      if (before !== after) {
        fs.writeFileSync(p, after, 'utf8');
        console.log('Réécrit:', p);
      }
    }
  }
}

walkReplace('dist');
console.log('Obfuscation appliquée.');