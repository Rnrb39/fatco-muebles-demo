// Categorías y proyectos: única configuración editorial del sitio.
import {stageGroups} from './media.js?v=11dca390c826';
import {withStages} from '../components/project-stages.js?v=11dca390c826';
export const spaces=[
 {id:'cocinas',file:'cocinas.html',name:'Cocinas',cover:'cocina-cocina-1-img-9454',enabled:true,custom:true,intro:'Ideas que encuentran su lugar en el centro de tu hogar.',description:'Conoce tres proyectos, desde el estado inicial hasta el resultado final. Conversa con FATCO sobre las posibilidades para tu espacio.'},
 {id:'living-comedor',file:'living-comedor.html',name:'Living y comedor',enabled:false,custom:true,intro:'Un espacio para compartir.',description:'Categoría preparada para incorporar material real autorizado.'},
 {id:'dormitorios-closets',file:'dormitorios-closets.html',name:'Dormitorios y clósets',cover:'closet-cerrado',enabled:true,custom:true,intro:'Un lugar para cada cosa. Un espacio para ti.',description:'Explora las vistas y el recorrido de un clóset a medida. Consulta la organización que necesitas para tu habitación.'},
 {id:'quinchos',file:'quinchos.html',name:'Quinchos',cover:'mueble-quincho',enabled:true,custom:true,intro:'El encuentro también se diseña.',description:'Mobiliario a medida para tu espacio de preparación y reunión. Comparte tu idea y consulta sus posibilidades con FATCO.'},
 {id:'terrazas-jardines',file:'terrazas-jardines.html',name:'Terrazas y jardines',cover:'conjunto-jardin',enabled:true,custom:false,intro:'Disfruta tus espacios al aire libre.',description:'Bancos, sillones y conjuntos para acompañar tus momentos al exterior. Consulta medidas, terminaciones y composición directamente con FATCO.'},
];
export const activeSpaces=spaces.filter(s=>s.enabled);
const kitchen=(group,numbers)=>numbers.map(n=>`cocina-cocina-${group}-img-${n}`);
const configuredProjects=[
 {id:'cocina-1',space:'cocinas',name:'Cocina · Proyecto 01',description:'Vistas del espacio inicial y del proyecto compartido por FATCO.',images:kitchen(1,[6156,6155,9454,9455,9456,9460,4866]),videos:[]},
 {id:'cocina-2',space:'cocinas',name:'Cocina · Proyecto 02',description:'Una mirada al proyecto, sus distintas vistas y un recorrido en video.',images:kitchen(2,[6960,6961,6921,6899,6919]),videos:['cocina-img-6957']},
 {id:'cocina-3',space:'cocinas',name:'Cocina · Proyecto 03',description:'Distintas perspectivas del espacio y del mobiliario, agrupadas en un mismo proyecto.',images:kitchen(3,[7222,7133,7128,7129,7137,7138,7223,7104,7107]),videos:[]},
 {id:'closet-organizacion',space:'dormitorios-closets',name:'Clóset con organización interior',description:'Puertas, cajones y espacios de guardado en una propuesta a medida. Consulta la distribución que necesitas.',images:['closet-cerrado','closet-interior'],videos:['recorrido-closet']},
 {id:'mobiliario-quincho',space:'quinchos',name:'Mobiliario para quinchos',description:'Una propuesta de mobiliario para organizar el espacio de preparación y encuentro.',images:['mueble-quincho'],videos:[]},
 {id:'conjunto-jardin',space:'terrazas-jardines',name:'Bancos y sillones para el jardín',description:'Vistas del conjunto, del banco y de los sillones en espacios exteriores. Consulta la composición de tu propuesta.',images:['conjunto-jardin','sillon-terraza','banco-exterior','conjunto-jardin-perspectiva','conjunto-jardin-lateral','conjunto-terraza-ambiente'],videos:['terrazas-jardines']},
 {id:'asientos-exteriores',space:'terrazas-jardines',name:'Asientos de estructura metálica',description:'Imágenes de asientos compartidas por FATCO, desde el taller hasta un ambiente de terraza.',images:['conjunto-terraza','asientos-taller'],videos:[]},
];
// La clasificación de etapas proviene de carpetas, no de nombres o suposiciones.
const projectFolders={'cocina-1':'cocina/proyecto_cocina_1','cocina-2':'cocina/proyecto_cocina_2','cocina-3':'cocina/proyecto_cocina_3','closet-organizacion':'dormitorio','mobiliario-quincho':'quincho'};
const finalCovers={'cocina-1':'cocina-cocina-1-img-9454','cocina-2':'cocina-cocina-2-img-6960','cocina-3':'cocina-cocina-3-img-7222'};
export const projects=configuredProjects.map(p=>withStages({...p,folder:p.folder||projectFolders[p.id],cover:finalCovers[p.id]||p.cover},stageGroups)).filter(p=>p.images.length);
export const generalPresentation='presentacion-fatco';
export const navigation=[{file:'index.html',name:'Inicio'},...activeSpaces.map(({file,name})=>({file,name})),{file:'proyectos-a-medida.html',name:'Proyectos a medida'},{file:'contacto.html',name:'Contacto'}];
