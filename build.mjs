// Gerador estático sem dependências: src/ + public/ -> dist/
// Uso: node build.mjs
import { mkdir, rm, cp, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homePage } from './src/pages/home.mjs';
import { productPage } from './src/pages/product.mjs';
import { products } from './src/content/products.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, 'produtos'), { recursive: true });
await cp(join(root, 'public'), dist, { recursive: true });
await cp(join(root, 'src', 'assets'), join(dist, 'assets'), { recursive: true });

await writeFile(join(dist, 'index.html'), homePage());
for (const p of products) await writeFile(join(dist, 'produtos', `${p.slug}.html`), productPage(p));

console.log(`OK: dist/index.html + ${products.length} páginas de produto`);
