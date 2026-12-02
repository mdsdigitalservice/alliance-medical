// Capturas em Chrome headless (desktop 1440 e celular 390) + sonda de overflow horizontal.
// Uso: node scripts/screenshots.mjs   (requer Chrome/Edge instalado; gera ./shots/*.png)
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, 'shots');
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome/Edge não encontrado (defina CHROME=caminho).');

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const probe = `<script>addEventListener('load',()=>setTimeout(()=>{const w=document.documentElement;const bad=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('.nav,.hero__grid,.about__glow,.hero__ring')).slice(0,5).map(e=>e.tagName+'.'+e.className);const imgs=[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src);document.title='PROBE '+JSON.stringify({overflow:w.scrollWidth-innerWidth,docH:w.scrollHeight,wide:bad,brokenImgs:imgs})},1500))</script>`;
const server = createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/__m') { // quadro de 390px: garante media queries de celular mesmo com janela mínima do Chrome
      const src = u.searchParams.get('p') + (u.searchParams.has('probe') ? '?probe=1' : '');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return res.end(`<body style="margin:0;background:#888"><iframe id=f src="/${src}" style="border:0;width:390px;height:${u.searchParams.get('h')}px;display:block"></iframe><script>setInterval(()=>{try{document.title=f.contentDocument.title}catch(e){}},300)</script></body>`);
    }
    const f = join(dist, decodeURIComponent(u.pathname));
    let body = await readFile(f);
    if (u.searchParams.has('probe') && f.endsWith('.html')) body = Buffer.from(body.toString().replace('</body>', probe + '</body>'));
    res.writeHead(200, { 'Content-Type': types[extname(f)] || 'application/octet-stream' }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const pages = ['index.html', 'produtos/revolution-apex.html', 'produtos/oec-one-asd.html', 'produtos/vscan-air.html'];
const sizes = { desktop: [1440, 900], mobile: [390, 844] };
await mkdir(out, { recursive: true });
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--force-device-scale-factor=1'];

for (const page of pages) for (const [name, [w, h]] of Object.entries(sizes)) {
  const tag = page.replace(/\W+/g, '_').replace(/_html$/, '');
  // 1) sonda: mede overflow/imagens quebradas e altura total
  const mob = name === 'mobile';
  const { stdout } = await run(chrome, [...flags, `--window-size=${mob ? 500 : w},${h}`, '--virtual-time-budget=4000', '--dump-dom', mob ? `${base}/__m?p=${page}&h=${h}&probe=1` : `${base}/${page}?probe=1`], { maxBuffer: 1 << 26 });
  const m = stdout.match(/<title>PROBE (.*?)<\/title>/s);
  const info = m ? JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&')) : null;
  console.log(`${name.padEnd(7)} ${page.padEnd(32)}`, info ? JSON.stringify(info) : 'sem sonda');
  // 2) captura de página inteira (janela alta = altura do documento)
  const H = Math.min(info?.docH || 6000, 16000);
  const file = join(out, `${name}-${tag}.png`);
  await run(chrome, [...flags, `--window-size=${mob ? 500 : w},${H}`, '--virtual-time-budget=5000', `--screenshot=${file}`, mob ? `${base}/__m?p=${page}&h=${H}` : `${base}/${page}`]);
  if (mob) await run('python', ['-I', '-c', `from PIL import Image;i=Image.open(r'${file}');i.crop((0,0,390,i.height)).save(r'${file}')`]);
}
server.close();
console.log('Capturas em', out);
