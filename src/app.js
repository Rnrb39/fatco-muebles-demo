import { business } from './data/config.js?v=11dca390c826';
import { activeSpaces, projects } from './data/spaces.js?v=11dca390c826';
import { media } from './data/media.js?v=11dca390c826';
import { whatsappUrl, quoteMessage } from './services/contact.js?v=11dca390c826';
import { escapeHtml as esc } from './components/catalog.js?v=11dca390c826';
import {availableStages} from './components/project-stages.js?v=11dca390c826';
import {comparisonMarkup,initComparison} from './components/comparison.js?v=11dca390c826';
const page=document.body.dataset.page,space=activeSpaces.find(s=>s.id===document.body.dataset.space);
if(page==='index.html'){
 const legacy={'#a-medida':'proyectos-a-medida.html','#terrazas-jardines':'terrazas-jardines.html','#proyectos':'proyectos-a-medida.html','#cotizar':'contacto.html#cotizar','#catalogo':'index.html#ambientes'};
 const target=legacy[location.hash];if(target)location.replace(new URL('./'+target,location.href));
}
document.querySelectorAll('[data-instagram]').forEach(a=>a.href=business.instagram);
document.querySelectorAll('[data-email]').forEach(a=>{a.href='mailto:'+business.email;a.textContent=business.email;});
document.querySelectorAll('[data-phone]').forEach(a=>a.textContent=business.phoneDisplay);
document.querySelectorAll('[data-coverage]').forEach(e=>e.textContent=business.coverage);
document.querySelectorAll('[data-whatsapp]').forEach(a=>{const message=space?`Hola, FATCO. Quisiera consultar por ${space.name.toLowerCase()}.`:undefined;const url=whatsappUrl(message);if(url)a.href=url;else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');}});
const menu=document.querySelector('#menu-toggle'),nav=document.querySelector('#main-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
const dialog=document.querySelector('#detail-dialog'),dialogContent=document.querySelector('#dialog-content');let lastFocus,gallery;
function showDialog(html,label){lastFocus=document.activeElement;dialogContent.innerHTML=html;dialog.setAttribute('aria-label',label);dialog.showModal();document.body.classList.add('modal-open');}
dialog.addEventListener('close',()=>{dialogContent.querySelectorAll('video').forEach(v=>v.pause());document.body.classList.remove('modal-open');gallery=null;lastFocus?.focus();});
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function galleryLabel(){
 const stage=gallery.chronological?availableStages(gallery.project).find(s=>s.id===gallery.stage):null;
 return `${stage?stage.label+' · ':''}Vista ${gallery.index+1} de ${gallery.images.length}`;
}
function galleryFrame(){
 const {project,images}=gallery,first=media[images[0]];
 return `<div class="gallery-stage"><img id="gallery-image" src="./${first.src}" alt="${esc(project.name)} · ${esc(galleryLabel())}"><div class="gallery-controls">${images.length>1?'<button type="button" id="previous-view" aria-label="Vista anterior">←</button>':''}<span id="gallery-counter" role="status">${galleryLabel()}</span>${images.length>1?'<button type="button" id="next-view" aria-label="Vista siguiente">→</button>':''}<a id="full-photo" href="./${first.src}" target="_blank" rel="noopener noreferrer">Abrir foto completa ↗</a></div>${images.length>1?`<div class="gallery-thumbnails" role="group" aria-label="Vistas de ${esc(project.name)}">${images.map((id,i)=>`<button type="button" data-view="${i}" aria-pressed="${i===0}" aria-label="Ver vista ${i+1}"><img src="./${media[id].src}" alt="" loading="lazy"><span>${i+1}</span></button>`).join('')}</div>`:''}</div>`;
}
function bindGallery(){
 dialogContent.querySelector('#previous-view')?.addEventListener('click',()=>changeView(gallery.index-1));
 dialogContent.querySelector('#next-view')?.addEventListener('click',()=>changeView(gallery.index+1));
 dialogContent.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>changeView(Number(b.dataset.view))));
}
function changeView(i){
 if(!gallery)return;gallery.index=(i+gallery.images.length)%gallery.images.length;
 const m=media[gallery.images[gallery.index]],image=dialogContent.querySelector('#gallery-image');
 image.src='./'+m.src;image.alt=`${gallery.project.name} · ${galleryLabel()}`;
 dialogContent.querySelector('#full-photo').href='./'+m.src;
 dialogContent.querySelector('#gallery-counter').textContent=galleryLabel();
 dialogContent.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.view)===gallery.index)));
}
function selectStage(id){
 if(!gallery?.project.stages?.[id]?.length)return;
 gallery.stage=id;gallery.images=gallery.project.stages[id];gallery.index=0;
 dialogContent.querySelector('#project-gallery').innerHTML=galleryFrame();
 dialogContent.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===id)));
 bindGallery();
}
function showProject(project){
 const environment=activeSpaces.find(s=>s.id===project.space),stages=availableStages(project);
 gallery={project,index:0,chronological:stages.length>1,stage:stages[0]?.id,images:stages.length>1?project.stages[stages[0].id]:project.images};
 const consultation=whatsappUrl(`Hola, FATCO. Vi «${project.name}» en ${environment.name}. Quisiera consultar las posibilidades para mi espacio, medidas, terminaciones y valor.`);
 const quote='./contacto.html?'+new URLSearchParams({ambiente:project.space,proyecto:project.id})+'#cotizar';
 const steps=stages.length>1?`<div class="project-stages" role="group" aria-label="Etapas del proyecto">${stages.map((s,i)=>`<button type="button" data-stage="${s.id}" aria-pressed="${i===0}"><strong>${s.label}</strong><span>${s.description}</span><small>${project.stages[s.id].length} ${project.stages[s.id].length===1?'foto':'fotos'}</small></button>`).join('')}</div>`:'';
 showDialog(`<div class="project-viewer">${steps}<div id="project-gallery">${galleryFrame()}</div>${comparisonMarkup(project,media)}<div class="project-viewer-copy"><p class="eyebrow">${esc(environment.name)}</p><h2>${esc(project.name)}</h2><p>${esc(project.description)}</p><dl><div><dt>Dimensiones y materiales</dt><dd>Por confirmar con FATCO</dd></div><div><dt>Valor y disponibilidad</dt><dd>Consultar con FATCO</dd></div></dl><a class="button primary" href="${consultation}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a><a class="text-link" href="${quote}">Incluir en mi cotización</a></div></div>`,project.name);
 bindGallery();initComparison(dialogContent);
 dialogContent.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>selectStage(b.dataset.stage)));
}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{const project=projects.find(p=>p.id===b.dataset.project);if(project)showProject(project);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();if(dialog.open&&gallery&&!e.target.matches('input[type=range]')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeView(gallery.index+(e.key==='ArrowLeft'?-1:1));}});
const form=document.querySelector('#quote-form');
if(form)form.addEventListener('submit',e=>{
  e.preventDefault(); if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form));
  for(const key of ['name','email','city','message'])data[key]=data[key].trim();
  const status=document.querySelector('#form-status');
  if(data.name.length<2||data.city.length<2||data.message.length<15){status.textContent='Revisa tu nombre, comuna y descripción. La descripción necesita al menos 15 caracteres.';return;}
  const dims=['width','height','depth'].map(k=>data[k]);
  if(dims.some(Boolean)&&!dims.every(Boolean)){status.textContent='Completa las tres medidas o déjalas todas vacías si aún no las conoces.';document.querySelector('#quote-width').focus();return;}
  status.textContent=''; const message=quoteMessage(data); const url=whatsappUrl(message);
  showDialog(`<div class="quote-review"><p class="eyebrow">Tu idea, lista para conversar</p><h2>Revisa tu consulta.</h2><p>Aún no se ha enviado. Al continuar, se abrirá WhatsApp con este texto; tú decides cuándo enviarlo.</p><label for="quote-summary">Resumen de tu solicitud</label><textarea id="quote-summary" readonly rows="12">${esc(message)}</textarea><div class="review-actions">${url?`<a class="button primary" href="${url}" target="_blank" rel="noopener noreferrer">Continuar en WhatsApp</a>`:'<p>WhatsApp pendiente de configurar.</p>'}<button class="button secondary" id="copy-quote">Copiar consulta</button></div><p id="copy-status" role="status"></p><p class="small">Los datos de este formulario no se guardan en el sitio. Puedes cerrar esta ventana para seguir editando.</p></div>`,'Revisar consulta');
  document.querySelector('#copy-quote').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message);document.querySelector('#copy-status').textContent='Consulta copiada.';}catch{document.querySelector('#quote-summary').select();document.querySelector('#copy-status').textContent='Seleccionamos el texto. Puedes copiarlo manualmente.';}});
});

if(form){
 const params=new URLSearchParams(location.search),selected=activeSpaces.find(s=>s.id===params.get('ambiente'));
 const project=projects.find(p=>p.id===params.get('proyecto')&&p.space===selected?.id);
 if(selected){form.elements.type.value=selected.name;form.elements.message.value=project?`Me interesa consultar por «${project.name}» en ${selected.name}. `:`Me interesa consultar por ${selected.name.toLowerCase()}. `;}
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
