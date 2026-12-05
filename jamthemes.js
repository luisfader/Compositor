'use strict';
/* =========================================================
   JAMS TEMÁTICOS: cada uno se abre como página aparte
   (jam.html?tema=…) y solo muestra los estilos y variantes
   de su tema. «Clásico» es el Jam con todos los estilos.
   ========================================================= */
const JAM_THEMES={
  classic:   {icon:'🎛',en:'Classic',es:'Clásico',ru:'Классический',tr:'Klasik',styles:null},
  misterioso:{icon:'🌑',en:'Mysterious Russian rock',es:'Rock ruso misterioso',ru:'Таинственный русский рок',tr:'Gizemli Rus rock’ı',styles:['rockmist']},
  anatolia:  {icon:'🧿',en:'Anatolia: Turkish rock, nu metal and rap',es:'Anatolia: rock, nu metal y rap turco',ru:'Анатолия: турецкий рок, ню-метал и рэп',tr:'Anadolu: Türk rock, nu metal ve rap',styles:['numisterio'],langs:['es','ru','tr'],art:'assets/rosa-baglama.webp'},
  turca:     {icon:'🌷',en:'Turkish music: Anatolia, pop and arabesk',es:'Música turca: Anatolia, pop y arabesk',ru:'Турецкая музыка: Анатолия, поп и арабеск',tr:'Türk müziği: Anadolu, pop ve arabesk',styles:['numisterio','poptr','arabesk'],langs:['es','en','ru','tr'],art:'assets/rosa-baglama.webp'},
  popsa:     {icon:'💃',en:'Popsa (Russian pop)',es:'Popsa (pop ruso)',ru:'Попса',tr:'Popsa (Rus popu)',styles:['popsa']},
  rockarg:   {icon:'🧉',en:'Argentine rock',es:'Rock argentino',ru:'Аргентинский рок',tr:'Arjantin rock’ı',styles:['rocknacional']},
  luis:      {icon:'🌌',en:'Luis Fader’s style (his MIDIs)',es:'Estilo Luis Fader (sus MIDIs)',ru:'Стиль Луиса Фадера (его MIDI)',tr:'Luis Fader tarzı (MIDI’leri)',styles:null,url:'luis.html'},
  francesa:  {icon:'🥀',en:'Dark French pop',es:'Pop oscuro francés',ru:'Французский мрачный поп',tr:'Karanlık Fransız popu',styles:['popfr']},
};
/* todas las variantes de los estilos del tema ('estilo' o 'estilo~n') */
function themeStyleIds(theme){
  if(!theme||!theme.styles)return null;
  const out=[];
  for(const b of theme.styles){const n=(typeof VARIANTS!=='undefined'&&VARIANTS[b]||[]).length||1;for(let k=0;k<n;k++)out.push(k?b+'~'+k:b);}
  return out;
}
const jamUrl=id=>JAM_THEMES[id]&&JAM_THEMES[id].url||(id==='classic'?'jam.html':'jam.html?tema='+id);
