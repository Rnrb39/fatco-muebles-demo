// Verificación acotada a la actualización de terrazas y jardines.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {products,categories} from '../src/data/catalog.js';
import {projects} from '../src/data/gallery.js';
const manifest=JSON.parse(await readFile('docs/MATERIAL-FATCO-2026-12-03.json','utf8'));
const html=await readFile('dist/index.html','utf8');
const hash=(b,p='')=>createHash('sha256').update(/\.(html|js|css)$/.test(p)?b.toString('utf8').replaceAll('\r\n','\n'):b).digest('hex');
assert(categories.some(c=>c.id==='terrazas-jardines'&&c.label==='Muebles para terrazas y jardines'));
assert(!/estándar|estandar/i.test(html+JSON.stringify(categories)+JSON.stringify(products)+JSON.stringify(projects)));
assert.equal(products.filter(p=>p.category==='terrazas-jardines').length,3);
assert.equal(products.filter(p=>p.category==='a-medida').length,2);
assert.equal(new Set(products.map(p=>p.id)).size,products.length);
const used=new Set([...products.flatMap(p=>p.images),...projects.map(p=>p.image)]);
for(const e of manifest.entries){
 assert.equal(hash(await readFile(e.source)),e.sourceSha256,'Original alterado: '+e.source);
 const web=await readFile(e.output);assert.equal(web.length,e.outputBytes);
 assert(web.length<50*1024*1024);
 if(e.kind==='photo')assert(used.has(e.output.split('/').pop()),'Foto nueva sin usar');
}
assert.match(html,/<video id="outdoor-video" controls playsinline preload="none"/);
assert.match(html,/noindex, nofollow, noarchive/);
assert(!/<video[^>]*autoplay/.test(html));
assert.match(await readFile('src/app.js','utf8'),/data-product-view/);
if(process.argv.includes('--public')){
 const {url}=JSON.parse(await readFile('.publication.json','utf8'));
 const paths=['index.html','fuentes.html','src/app.js','src/styles.css','src/components/catalog.js','src/data/catalog.js','src/data/gallery.js',...manifest.entries.map(e=>e.output.replace('public/',''))];
 const results=await Promise.all(paths.map(async p=>{
  const response=await fetch(new URL(p,url));assert.equal(response.status,200,p);
  assert.equal(hash(Buffer.from(await response.arrayBuffer()),p),hash(await readFile('dist/'+p),p),'Contenido distinto: '+p);
  return p;
 }));
 console.log(`OK público: ${results.length} archivos nuevos/modificados, HTTP 200 y SHA-256 coincidente.`);
}else console.log('OK local: categoría, 3 propuestas exteriores, 2 a medida, 6 fotos utilizadas, originales intactos y video manual.');
