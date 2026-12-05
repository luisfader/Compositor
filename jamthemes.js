'use strict';
/* =========================================================
   JAMS TEMÁTICOS: cada uno se abre como página aparte
   (jam.html?tema=…) y solo muestra los estilos y variantes
   de su tema. «Clásico» es el Jam con todos los estilos.
   ========================================================= */
const JAM_THEMES={
  classic:   {icon:'🎛',es:'Clásico',ru:'Классический',styles:null},
  misterioso:{icon:'🌑',es:'Rock ruso misterioso',ru:'Таинственный русский рок',styles:['rockmist']},
  anatolia:  {icon:'🧿',es:'Anatolia: rock, nu metal y rap turco',ru:'Анатолия: турецкий рок, ню-метал и рэп',styles:['numisterio']},
  popsa:     {icon:'💃',es:'Popsa (pop ruso)',ru:'Попса',styles:['popsa']},
  rockarg:   {icon:'🧉',es:'Rock argentino',ru:'Аргентинский рок',styles:['rocknacional']},
  francesa:  {icon:'🥀',es:'Pop oscuro francés',ru:'Французский мрачный поп',styles:['popfr']},
};
/* todas las variantes de los estilos del tema ('estilo' o 'estilo~n') */
function themeStyleIds(theme){
  if(!theme||!theme.styles)return null;
  const out=[];
  for(const b of theme.styles){const n=(typeof VARIANTS!=='undefined'&&VARIANTS[b]||[]).length||1;for(let k=0;k<n;k++)out.push(k?b+'~'+k:b);}
  return out;
}
const jamUrl=id=>id==='classic'?'jam.html':'jam.html?tema='+id;
