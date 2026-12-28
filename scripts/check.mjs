import assert from 'node:assert/strict';
import {access,readFile,readdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {activeSpaces,spaces,projects,navigation,generalPresentation} from '../src/data/spaces.js';
import {media} from '../src/data/media.js';
import {originalPath} from './original-path.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
const textHash=b=>hash(Buffer.from(b.toString('utf8').replaceAll('\r\n','\n')));
const routeFiles=['index.html',...activeSpaces.map(s=>s.file),'proyectos-a-medida.html','contacto.html','fuentes.html'];
const checked=new Set(routeFiles);
for(const file of routeFiles){
 const html=await readFile('dist/'+file,'utf8');
 assert.match(html,/noindex[, ]+nofollow[, ]+noarchive/);
 assert(!/<video[^>]*autoplay/.test(html));
 for(const match of html.matchAll(/(?:src|href|poster)="([^"#]+)"/g)){
  const link=match[1];if(/^(https?:|mailto:|data:)/.test(link))continue;
  const target=new URL(link,'https://example.test/fatco/'+file);assert(target.pathname.startsWith('/fatco/'),'Ruta fuera de la subcarpeta: '+link);
  let relative=decodeURIComponent(target.pathname.slice('/fatco/'.length));
  if(!relative||relative.endsWith('/'))relative+='index.html';
  await access('dist/'+relative);checked.add(relative);
  if(target.hash&&relative.endsWith('.html')){const h=await readFile('dist/'+relative,'utf8');assert(h.includes(`id="${target.hash.slice(1)}"`),'Ancla rota: '+link);}
 }
}
assert.equal(activeSpaces.length,4);assert.equal(spaces.find(s=>s.id==='living-comedor').enabled,false);
assert(!navigation.some(n=>n.file==='living-comedor.html'));
const referenced=new Set(projects.flatMap(p=>[...p.images,...p.videos]));referenced.add(generalPresentation);
for(const [id,m]of Object.entries(media)){
 assert(referenced.has(id),'Recurso sin conservar: '+id);await access('dist/'+m.src);checked.add(m.src);
 if(m.poster){await access('dist/'+m.poster);checked.add(m.poster);}
}
assert.equal(Object.values(media).filter(m=>m.kind==='photo').length,32);
assert.equal(Object.values(media).filter(m=>m.kind==='video').length,4);
for(const p of projects){assert(p.images.length);assert(activeSpaces.some(s=>s.id===p.space));}
const manifest=JSON.parse(await readFile('docs/MEDIA-LIBRARY.json','utf8'));
for(const r of manifest.records){assert.equal(hash(await readFile(originalPath(r.source))),r.sourceSha256,'Original modificado: '+r.source);assert.equal((await readFile('dist/'+r.output.replace('public/',''))).length,r.outputBytes);}
const modules=(await readdir('src',{recursive:true})).filter(p=>p.endsWith('.js'));
for(const m of modules)checked.add('src/'+m.replaceAll('\\','/'));
let publicCount=0;
if(process.argv.includes('--public')){
 const {url}=JSON.parse(await readFile('.publication.json','utf8'));
 const reused=new Set(manifest.records.filter(r=>r.reused).flatMap(r=>[r.output.replace('public/',''),...(media[r.id].poster?[media[r.id].poster]:[])]));
 await Promise.all([...checked].map(async file=>{
  const local=await readFile('dist/'+file),isReused=reused.has(file);
  const r=await fetch(new URL(file,url),{method:isReused?'HEAD':'GET'});assert.equal(r.status,200,file);
  if(isReused){assert.equal(Number(r.headers.get('content-length')),local.length,file);}
  else {const remote=Buffer.from(await r.arrayBuffer());assert.equal(/\.(html|js|css|txt|svg)$/.test(file)?textHash(remote):hash(remote),/\.(html|js|css|txt|svg)$/.test(file)?textHash(local):hash(local),file);}
  publicCount++;
 }));
}
console.log(JSON.stringify({routes:routeFiles.length,spaces:activeSpaces.length,projects:projects.length,photos:32,videos:4,originalsIntact:true,publicFilesChecked:publicCount}));
