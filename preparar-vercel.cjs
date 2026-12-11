const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=__dirname;
let html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const css=fs.readFileSync(path.join(dir,'styles.css'),'utf8');
const data=fs.readFileSync(path.join(dir,'datos.js'),'utf8');
let app=fs.readFileSync(path.join(dir,'app.js'),'utf8');
const favicon=encodeURIComponent(fs.readFileSync(path.join(dir,'favicon.svg'),'utf8'));
assert.ok(!/<\/script/i.test(data+app));
html=html.replace('href="favicon.svg"',`href="data:image/svg+xml,${favicon}"`).replace('<link rel="stylesheet" href="styles.css">',`<style>${css}</style>`).replace('  <script src="datos.js" defer></script>\n','').replace('  <script src="app.js" defer></script>\n','');
const jsonURL='data:application/json;charset=utf-8,'+encodeURIComponent(fs.readFileSync(path.join(dir,'datos.json'),'utf8'));
app=app.replace('href="datos.json"',`href="${jsonURL}"`);
html=html.replace('<a href="datos.json">los datos completos en JSON</a>',`<a href="${jsonURL}">los datos completos en JSON</a>`);
html=html.replace('</body>',`<script>${data}</script>\n<script>${app}</script>\n</body>`);
assert.ok(!/<script[^>]+src=|href="styles.css"|href="datos.json"/.test(html));
const out=path.join(__dirname,'analisiscenso-2-publicar.html');
fs.writeFileSync(out,html);console.log(JSON.stringify({file:out,bytes:Buffer.byteLength(html),embeddedScripts:2,embeddedStyles:1,externalAssets:0}));

