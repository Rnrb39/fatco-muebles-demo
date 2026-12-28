// Compatibilidad de datos: la configuración se mantiene en spaces.js y media.js.
import {activeSpaces,projects} from './spaces.js?v=11dca390c826';
import {media} from './media.js?v=11dca390c826';
export const categories=activeSpaces.map(s=>({id:s.id,label:s.name}));
export const products=projects.map(p=>({...p,category:p.space,images:p.images.map(id=>media[id].src.replace('assets/','')),image:media[p.cover||p.images[0]].src.replace('assets/',''),dimensions:null,materials:null,price:null,currency:'CLP',illustrative:false}));
