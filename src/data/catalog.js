// Fotografías entregadas por FATCO. Clasificación confirmada por el cliente.
// Denominaciones descriptivas, no nombres comerciales de modelos.
export const categories = [
 {id:'todos',label:'Todos los muebles'},
 {id:'terrazas-jardines',label:'Muebles para terrazas y jardines'},
 {id:'a-medida',label:'A medida'},
];
export const products = [
 {id:'sillones-estructura-metalica',name:'Sillón para terraza',category:'terrazas-jardines',kind:'Muebles para terrazas y jardines',image:'sillon-terraza.webp',alt:'Sillón de FATCO con respaldo, apoyabrazos y estructura metálica, fotografiado en un jardín',description:'Un asiento para acompañar tus momentos al aire libre. Consulta las opciones de terminación y el valor de esta propuesta directamente con FATCO.'},
 {id:'banco-exterior',name:'Banco con respaldo para jardín',category:'terrazas-jardines',kind:'Muebles para terrazas y jardines',image:'banco-exterior.webp',alt:'Vista frontal de un banco de FATCO con respaldo y apoyabrazos, sobre el césped',description:'Un lugar para conversar y disfrutar tu jardín. Consulta medidas, materiales y terminaciones antes de definir tu propuesta.'},
 {id:'conjunto-jardin',name:'Conjunto para terrazas y jardines',category:'terrazas-jardines',kind:'Muebles para terrazas y jardines',image:'conjunto-jardin.webp',alt:'Vista general de un conjunto FATCO con un banco y dos sillones en un jardín',description:'Un banco y dos sillones reunidos en una propuesta para compartir al aire libre. Consulta la composición, las medidas y las opciones disponibles.',images:['conjunto-jardin.webp','conjunto-jardin-perspectiva.webp','conjunto-jardin-lateral.webp']},
 {id:'mobiliario-quincho',name:'Mobiliario para quinchos',category:'a-medida',kind:'Mueble a medida',image:'mueble-quincho.webp',alt:'Mobiliario de FATCO bajo un mesón con lavaplatos, junto a un quincho',description:'Una propuesta de mobiliario a medida para organizar el espacio de preparación y encuentro. Consulta el diseño y las terminaciones para tu proyecto.'},
 {id:'closet-organizacion',name:'Clóset con organización interior',category:'a-medida',kind:'Mueble a medida',image:'closet-cerrado.webp',alt:'Clóset blanco de FATCO con puertas y cajonera, realizado a medida',description:'Puertas, cajones y espacios de guardado en una solución diseñada a medida. Conversa con FATCO sobre la distribución que necesitas.',images:['closet-cerrado.webp','closet-interior.webp']},
].map(p=>({dimensions:null,materials:null,price:null,currency:'CLP',...p,images:p.images||[p.image],illustrative:false}));
