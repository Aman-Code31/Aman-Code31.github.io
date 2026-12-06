import { readFile, writeFile } from 'node:fs/promises';
import { render } from './.render/entry-server.js';

const target = new URL('./dist/index.html', import.meta.url);
const html = await readFile(target, 'utf8');
const placeholder = '<div id="root"></div>';
if (!html.includes(placeholder)) throw new Error('Portfolio root placeholder is missing.');
await writeFile(target, html.replace(placeholder, () => '<div id="root">' + render() + '</div>'));
