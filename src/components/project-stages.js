export const stageDefinitions=[
 {id:'antes',label:'Antes',description:'Estado inicial'},
 {id:'durante',label:'Durante',description:'Proceso de transformación'},
 {id:'despues',label:'Después',description:'Resultado final'},
];
export function availableStages(project){return stageDefinitions.filter(s=>project.stages?.[s.id]?.length);}
export function withStages(project,groups){
 const stages=groups[project.folder];
 if(!stages||!Object.values(stages).some(a=>a.length))return {...project,cover:project.cover||project.images[0]};
 const present=stageDefinitions.flatMap(s=>stages[s.id]||[]);
 const result=stages.despues?.includes(project.cover)?project.cover:stages.despues?.[0];
 return {...project,stages,images:present,cover:result||project.cover||present.at(-1)};
}
export function comparisonFor(project,media){
 const before=project.stages?.antes,after=project.stages?.despues;
 if(!before?.length||!after?.length)return null;
 const selected=project.comparison||{};
 const a=before.includes(selected.before)?selected.before:before[0];
 const b=after.includes(selected.after)?selected.after:project.cover||after[0];
 const ma=media[a],mb=media[b];
 const validPair=before.includes(a)&&after.includes(b)&&ma&&mb;
 if(!validPair)return null;
 const compatibleRatio=Math.abs((ma.width/ma.height)/(mb.width/mb.height)-1)<.01;
 const reviewedPair=selected.before===a&&selected.after===b;
 return {before:a,after:b,mode:selected.mode==='slider'&&selected.reviewed===true&&reviewedPair&&compatibleRatio?'slider':'independent'};
}
