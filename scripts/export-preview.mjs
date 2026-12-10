import { readFile, writeFile } from 'node:fs/promises';

const source = file => readFile(new URL('../public/demo/' + file, import.meta.url), 'utf8');
const [html, css, data, app, license] = await Promise.all([
  ...['index.html', 'style.css', 'data.mjs', 'app.mjs'].map(source),
  readFile(new URL('../LUCIDE-LICENSE.txt', import.meta.url), 'utf8')
]);
const inlineData = data.replace(/^export /gm, '');
const inlineApp = app.replace(/^import .*\r?\n/m, '').replace(/^export /gm, '');
const standalone = html.replace('<link rel="stylesheet" href="style.css">', () => '<style>\n' + css + '\n</style>')
  .replace('<script type="module" src="app.mjs"></script>', () => '<!--\n' + license + '\n-->\n<script>\n' + inlineData + '\n' + inlineApp + '\n</script>');
const destination = process.argv[2] ?? new URL('../../JobRadar-V2.html', import.meta.url);
await writeFile(destination, standalone);
