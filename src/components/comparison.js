import {comparisonFor} from './project-stages.js?v=11dca390c826';
import {escapeHtml as esc} from './catalog.js?v=11dca390c826';
export function comparisonMarkup(project,media){
 const pair=comparisonFor(project,media);if(!pair)return '';
 const before=media[pair.before],after=media[pair.after];
 const caption=pair.mode==='independent'?'<p class="comparison-note">Fotografías desde distintos puntos de vista. Se muestran completas, sin hacer coincidir artificialmente los encuadres.</p>':'';
 const content=pair.mode==='slider'?`<div class="comparison-canvas" style="aspect-ratio:${before.width}/${before.height}"><img src="./${before.src}" alt="Antes: ${esc(project.name)}" loading="lazy"><img class="comparison-after" src="./${after.src}" alt="Después: ${esc(project.name)}" loading="lazy"><span class="comparison-divider" aria-hidden="true"></span></div><label class="comparison-range-label">Desliza para comparar: antes y después<input class="comparison-range" type="range" min="0" max="100" value="50" step="1" aria-label="Porcentaje visible del resultado final" aria-valuetext="50 % del resultado final"></label>`:`<div class="comparison-independent"><figure><a href="./${before.src}" target="_blank" rel="noopener noreferrer" aria-label="Ampliar fotografía de antes"><img src="./${before.src}" alt="Antes: ${esc(project.name)}" loading="lazy"></a><figcaption>Antes · Estado inicial</figcaption></figure><figure><a href="./${after.src}" target="_blank" rel="noopener noreferrer" aria-label="Ampliar fotografía de después"><img src="./${after.src}" alt="Después: ${esc(project.name)}" loading="lazy"></a><figcaption>Después · Resultado final</figcaption></figure></div>`;
 return `<details class="project-comparison" data-comparison="${pair.mode}"><summary>Comparar el antes y el después</summary>${caption}${content}</details>`;
}
export function initComparison(root){
 root.querySelectorAll('.comparison-range').forEach(input=>{
  const canvas=input.closest('.project-comparison').querySelector('.comparison-canvas');
  const update=()=>{canvas.style.setProperty('--reveal',input.value+'%');input.setAttribute('aria-valuetext',input.value+' % del resultado final');};
  input.addEventListener('input',update);update();
 });
}
