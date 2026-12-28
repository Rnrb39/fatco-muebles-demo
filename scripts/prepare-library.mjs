import {readdir,readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const old=[];
let knownMedia={};
try{const current=JSON.parse(await readFile('docs/MEDIA-LIBRARY.json','utf8'));old.push(...current.records);knownMedia=(await import('../src/data/media.js')).media;}catch(e){if(e.code!=='ENOENT')throw e;}
for(const path of ['docs/MATERIAL-FATCO.json','docs/MATERIAL-FATCO-2026-12-03.json'])old.push(...JSON.parse(await readFile(path,'utf8')).entries);
const resources={},records=[],stageGroups={};
const ff=args=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error',...args,'-y'],{stdio:'inherit'});
const probe=file=>JSON.parse(execFileSync('ffprobe',['-v','quiet','-show_entries','format=duration:stream=codec_type,width,height','-of','json',file],{encoding:'utf8'}));
for(const root of ['imagenes-fatco','videos-fatco']){
 for(const relative of (await readdir(root,{recursive:true})).sort()){
  if(!/\.(jpe?g|png|mp4|mov)$/i.test(relative)||relative==='logo-fatco.jpeg')continue;
  const source=root+'/'+relative.replaceAll('\\','/'),bytes=await readFile(source),sha=createHash('sha256').update(bytes).digest('hex');
  const kind=root==='imagenes-fatco'?'photo':'video';
  const previous=old.find(e=>e.sourceSha256===sha&&e.kind===kind);
  const id=previous?previous.output.replace('public/assets/','').replace(/\.[^.]+$/,''):relative.replaceAll('\\','/').replace(/\.[^.]+$/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const output=previous?previous.output:`public/assets/${id}.${kind==='photo'?'webp':'mp4'}`;
  let present=false;try{await access(output);present=true;}catch{}
  if(!present&&kind==='photo')ff(['-i',source,'-vf','scale=1600:1600:force_original_aspect_ratio=decrease','-c:v','libwebp','-quality','82','-map_metadata','-1',output]);
  if(!present&&kind==='video')ff(['-i',source,'-map','0:v:0','-map','0:a:0?','-vf','scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2','-c:v','libx264','-preset','fast','-crf','26','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart','-map_metadata','-1',output]);
  const metadata=probe(output),v=metadata.streams.find(s=>s.codec_type==='video');
  const resource={id,kind,src:output.replace('public/',''),width:v.width,height:v.height};
  const parts=relative.replaceAll('\\','/').split('/');
  const stageIndex=parts.findIndex(p=>['antes','durante','despues'].includes(p.toLowerCase()));
  let stageInfo={};
  if(kind==='photo'&&stageIndex>=0){
   const stage=parts[stageIndex].toLowerCase(),folder=parts.slice(0,stageIndex).join('/');
   const group=stageGroups[folder]??={antes:[],durante:[],despues:[]};group[stage].push(id);
   stageInfo={stage,projectFolder:folder};
  }
  if(kind==='video'){
   resource.duration=Number(metadata.format.duration);
   const previousPoster=old.find(e=>e.sourceSha256===sha&&e.kind==='poster');
   const poster=knownMedia[id]?.poster?'public/'+knownMedia[id].poster:previousPoster?previousPoster.output:`public/assets/${id}-portada.webp`;
   try{await access(poster);}catch{ff(['-ss','18','-i',source,'-frames:v','1','-vf','scale=900:900:force_original_aspect_ratio=decrease','-c:v','libwebp','-quality','82',poster]);}
   resource.poster=poster.replace('public/','');
  }
  resources[id]=resource;
  records.push({source,sourceSha256:sha,sourceBytes:bytes.length,kind,id,output,outputBytes:(await readFile(output)).length,reused:!!previous,...stageInfo});
 }
}
await writeFile('src/data/media.js','// Biblioteca generada. Regenerar con node scripts/prepare-library.mjs\nexport const media = '+JSON.stringify(resources,null,2)+';\nexport const stageGroups = '+JSON.stringify(stageGroups,null,2)+';\n');
await writeFile('docs/MEDIA-LIBRARY.json',JSON.stringify({updatedOn:'2026-12-28',newKitchenPublicationAuthorized:true,authorization:'Confirmación explícita del solicitante en este chat; autorización por WhatsApp, sin acceder a la conversación privada.',records},null,2)+'\n');
console.log(JSON.stringify({photos:records.filter(r=>r.kind==='photo').length,videos:records.filter(r=>r.kind==='video').length,reused:records.filter(r=>r.reused).length,new:records.filter(r=>!r.reused).length,records:records.filter(r=>!r.reused).map(r=>({id:r.id,bytes:r.outputBytes}))}));
