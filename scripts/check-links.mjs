// Verifica a prévia gerada em dist/: todo href/src local aponta para arquivo existente
// e todo #âncora existe na página de destino. Links externos são apenas listados.
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const walk = async (d) => (await Promise.all((await readdir(d)).map(async (n) => {
  const p = join(d, n);
  return (await stat(p)).isDirectory() ? walk(p) : [p];
}))).flat();

const pages = (await walk(dist)).filter((f) => f.endsWith('.html'));
const ids = {};
for (const f of pages) ids[f] = new Set([...(await readFile(f, 'utf8')).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

let bad = 0, local = 0;
const external = new Set();
for (const f of pages) {
  const html = await readFile(f, 'utf8');
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    const url = raw.replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) { if (url.startsWith('http')) external.add(url.split('?')[0]); continue; }
    if (url.startsWith('#')) { local++; if (url.length > 1 && !ids[f].has(url.slice(1))) { bad++; console.log(`FALTA âncora ${url} em ${f}`); } continue; }
    const [path, hash] = url.split('#');
    const target = resolve(dirname(f), path);
    local++;
    try { if (!(await stat(target)).isFile()) throw 0; }
    catch { bad++; console.log(`QUEBRADO ${attr}="${url}" em ${f}`); continue; }
    if (hash && ids[target] && !ids[target].has(hash)) { bad++; console.log(`FALTA âncora #${hash} em ${path} (origem ${f})`); }
  }
}
console.log(`${pages.length} páginas, ${local} referências locais verificadas, ${bad} problema(s).`);
console.log(`Links externos (${external.size}):\n  ` + [...external].sort().join('\n  '));
process.exit(bad ? 1 : 0);
