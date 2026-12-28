import {existsSync,readdirSync} from 'node:fs';
import {basename,join} from 'node:path';
let originals;
export function originalPath(file){
 if(existsSync(file))return file;
 if(!originals){originals=[];const walk=d=>{if(!existsSync(d))return;for(const e of readdirSync(d,{withFileTypes:true})){const p=join(d,e.name);if(e.isDirectory())walk(p);else originals.push(p);}};walk('imagenes-fatco');walk('videos-fatco');}
 const found=originals.filter(p=>basename(p)===basename(file));
 if(found.length!==1)throw Error('Original ausente o ambiguo: '+file);
 return found[0].replaceAll('\\','/');
}
