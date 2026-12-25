// Puts the rendered text of / and /privacy into the built HTML, so search engines
// and link previews can read it without running JavaScript. The app then starts as usual.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { build } from 'vite';

const out = path.resolve('.prerender');
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.jsx', outDir: out, emptyOutDir: true, copyPublicDir: false } });
const { render } = await import(pathToFileURL(path.join(out, 'prerender.js')).href);
const shell = await readFile('dist/index.html', 'utf8');

const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error('Prerender: not found in index.html: ' + from);
  return html.replaceAll(from, () => to);
};
const root = '<div id="root"></div>';

await writeFile('dist/index.html', swap(shell, root, `<div id="root">${render('/')}</div>`));

const [, title] = shell.match(/<title>(.*?)<\/title>/);
const [, desc] = shell.match(/name="description" content="(.*?)"/);
let privacy = swap(shell, root, `<div id="root">${render('/privacy')}</div>`);
privacy = swap(privacy, title, 'Privacy Policy | SoftwarePlus Tech');
privacy = swap(privacy, desc, 'How SOFTWAREPLUS TECH INC. handles personal information and text message consent.');
privacy = swap(privacy, 'href="https://www.softwareplus.app/"', 'href="https://www.softwareplus.app/privacy"');
privacy = swap(privacy, 'property="og:url" content="https://www.softwareplus.app/"', 'property="og:url" content="https://www.softwareplus.app/privacy"');
await writeFile('dist/privacy.html', privacy);
await rm(out, { recursive: true, force: true });
console.log('Prerendered / and /privacy');
