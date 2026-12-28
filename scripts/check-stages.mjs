import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {projects} from '../src/data/spaces.js';
import {media} from '../src/data/media.js';
import {availableStages,withStages,comparisonFor} from '../src/components/project-stages.js';
import {comparisonMarkup} from '../src/components/comparison.js';
const expected={
 'cocina-1':{antes:[4866],durante:[6155,6156],despues:[9454,9455,9456,9460]},
 'cocina-2':{antes:[6899],durante:[6919],despues:[6921,6960,6961]},
 'cocina-3':{antes:[7104],durante:[7107],despues:[7128,7129,7133,7137,7138,7222,7223]},
};
const html=await readFile('dist/cocinas.html','utf8');
for(const [id,stages]of Object.entries(expected)){
 const project=projects.find(p=>p.id===id);assert(project);
 assert.deepEqual(availableStages(project).map(s=>s.id),['antes','durante','despues']);
 for(const [stage,numbers]of Object.entries(stages))assert.deepEqual(project.stages[stage].map(id=>Number(id.match(/(\d+)$/)[1])).sort((a,b)=>a-b),numbers);
 assert(project.stages.despues.includes(project.cover),'Portada fuera del resultado final');
 const fragment=html.slice(html.indexOf(`data-project="${id}"`));
 assert(fragment.startsWith(`data-project="${id}" aria-label="Ampliar ${project.name}"><img src="./${media[project.cover].src}"`),'Tarjeta sin portada final');
 assert.equal(comparisonFor(project,media).mode,'independent');
}
for(const p of projects.filter(p=>p.space!=='cocinas')){assert.equal(availableStages(p).length,0);assert.equal(comparisonMarkup(p,media),'');}
// Casos de contenido que aún no existen en el material real.
const resources={a:{src:'a.webp',width:1600,height:1200},b:{src:'b.webp',width:1600,height:1200},portrait:{src:'p.webp',width:1200,height:1600}};
const base={images:['a'],name:'Caso de verificación',folder:'test'};
assert.deepEqual(withStages(base,{test:{antes:[],durante:[],despues:[]}}).images,['a']);
const onlyResult=withStages(base,{test:{antes:[],durante:[],despues:['b']}});assert.deepEqual(onlyResult.images,['b']);assert.equal(availableStages(onlyResult).length,1);assert.equal(comparisonFor(onlyResult,resources),null);
const two=withStages(base,{test:{antes:['a'],durante:[],despues:['b']}});assert.deepEqual(availableStages(two).map(s=>s.id),['antes','despues']);
assert.equal(comparisonFor(two,resources).mode,'independent');
const reviewed={...two,comparison:{mode:'slider',reviewed:true,before:'a',after:'b'}};
assert.equal(comparisonFor(reviewed,resources).mode,'slider');
assert.equal(comparisonFor({...reviewed,comparison:{...reviewed.comparison,before:'other-project'}},resources).mode,'independent');
assert.equal(comparisonFor({...reviewed,stages:{antes:['a'],despues:['portrait']},cover:'portrait',comparison:{mode:'slider',reviewed:true,before:'a',after:'portrait'}},resources).mode,'independent');
assert(comparisonMarkup(reviewed,resources).includes('type="range"'));
// Fixture local únicamente: misma foto en las dos capas para probar el control,
// sin fingir una transformación ni publicarla como pareja compatible.
if(process.argv.includes('--fixture')){
 const id=projects[0].stages.antes[0],fixture={name:'Prueba local del control',stages:{antes:[id],despues:[id]},cover:id,comparison:{mode:'slider',reviewed:true,before:id,after:id}};
 await writeFile('docs/qa/comparison-control.html',`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="/src/styles.css"></head><body><main style="padding:30px;max-width:900px;margin:auto">${comparisonMarkup(fixture,media).replace('<details ','<details open ')}<script type="module">import {initComparison} from '/src/components/comparison.js';initComparison(document);</script></main></body></html>`);
}
console.log('OK: clasificación manual de 21 fotos, portadas finales, cronología, etapas vacías y protección de comparadores.');
