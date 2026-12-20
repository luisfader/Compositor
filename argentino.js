'use strict';
/* =========================================================
   COMPOSITOR ARGENTINO (argentino.html)
   Página aparte con los ritmos argentinos: folklore, tango,
   litoral, cumbia, cuarteto y rock nacional.
   - Agrega los estilos nuevos (gato cuyano, cueca cuyana,
     zamba, carnavalito, chamamé, milonga, vals criollo,
     malambo, rasguido doble, bailecito) con sus variantes.
   - Deja en la lista solo los estilos argentinos.
   - Guarda su propio estado (no pisa el del Gran Compositor).
   Se carga después de data.js y variants.js, antes de app.js.
   Los nombres de artistas de las variantes son inventados.
   ========================================================= */
window.LF_PAGE_KEY='lfar';
window.LF_DEFAULT_STYLE='chacarera';

/* rasgueo en tresillos: 12 corcheas de 6/8 por compás (dos compases de 6/8)
   vels: intensidad de cada corchea (0 = no toca) */
const _AE=4/3;
function arTri(vels,len){const h=[];vels.forEach((v,i)=>{if(v)h.push([i*_AE,(len||1)*_AE,v]);});return h;}
/* bajo de 6/8: raíz en el 1 de cada compás y quinta en el 4 */
const AR_BASS68=[[0,4,'R'],[4,4,'5'],[8,4,'R'],[12,4,'5']];

const AR_NEW_STYLES=[
  { id:'zamba', es:'Zamba', ru:'Аргентинская самба', icon:'🧣', bpm:66, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'6/8', melType:0, trackVol:{comp:.6},
    progs:[['i','iv','V7','i'],['i','VII','III','V7'],['iv','i','V7','i'],['i','i7','iv','V7'],['VI','III','V7','i']],
    drums:{K:'x.....x.....',R:'...x.x...x.x'}, fill:false, drumVol:.5,
    comp:{type:'strum',inst:'nylon',hits:arTri([1,.4,.55,.8,.45,.6,.95,.4,.55,.8,.45,.6]),legato:1},
    bass:{inst:'upright',pat:AR_BASS68},
    mel:{inst:'violin',density:.45,oct:72,min:2,scale:'diatonic',legato:1}},

  { id:'gato', es:'Gato cuyano', ru:'Гато из Куйо', icon:'🐈', bpm:120, mode:'major', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'6/8', trackVol:{comp:.6},
    progs:[['I','IV','V7','I'],['I','V7','V7','I'],['IV','I','V7','I'],['vi','ii','V7','I'],['I','I7','IV','V7']],
    drums:{K:'x.....x.....',R:'...x.....x..'}, fill:false, drumVol:.35,
    comp:{type:'strum',inst:'nylon',hits:arTri([1,0,.55,.8,.55,.7,.95,0,.55,.8,.55,.7]),legato:.85},
    bass:{inst:'upright',pat:AR_BASS68},
    mel:{inst:'fiddle',density:.6,oct:72,min:2,scale:'diatonic',legato:.9}},

  { id:'cuecacuyana', es:'Cueca cuyana', ru:'Куэка из Куйо', icon:'🌄', bpm:112, mode:'major', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'6/8 · 3/4', trackVol:{comp:.6},
    progs:[['I','V7','V7','I'],['I','IV','V7','I'],['vi','II7','V7','I'],['I','I7','IV','V7']],
    /* primer compás en 6/8 y el segundo en 3/4 (la «sesquiáltera»), con palmas */
    drums:{K:'x.....x.....',C:'x..x..x.x.x.'}, fill:false, drumVol:.45,
    comp:{type:'strum',inst:'nylon',hits:arTri([1,.5,.6,.9,.5,.6,1,.4,.85,.4,.85,.4]),legato:.8},
    bass:{inst:'upright',pat:[[0,4,'R'],[4,4,'5'],[8,8/3,'R'],[32/3,8/3,'5'],[40/3,8/3,'8']]},
    mel:{inst:'violin',density:.6,oct:72,min:2,scale:'diatonic',legato:.95}},

  { id:'malambo', es:'Malambo', ru:'Маламбо', icon:'🤠', bpm:132, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'6/8', melType:9, trackVol:{comp:.55},
    progs:[['i','V7','i','V7'],['i','iv','V7','i'],['i','i','V7','V7'],['i','VII','VI','V7']],
    drums:{K:'X..x..X..x..',R:'.xx.xx.xx.xx'}, fill:false, drumVol:.75,
    comp:{type:'strum',inst:'nylon',hits:arTri([1,.5,.6,.9,.5,.6,1,.5,.6,.9,.5,.6]),legato:.6},
    bass:{inst:'upright',pat:AR_BASS68},
    mel:{inst:'nylon',density:.7,oct:69,min:2,scale:'harmonic',legato:.85}},

  { id:'bailecito', es:'Bailecito', ru:'Байлесито', icon:'🎀', bpm:108, mode:'major', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'6/8', trackVol:{comp:.55},
    progs:[['I','IV','V7','I'],['I','V7','V7','I'],['I','I7','IV','V7'],['vi','IV','V7','I']],
    drums:{K:'x.....x.....',R:'..x..x..x..x'}, fill:false, drumVol:.5,
    comp:{type:'strum',inst:'charango',hits:arTri([1,.5,.7,.9,.5,.7,1,.45,.8,.45,.8,.45]),legato:.7},
    bass:{inst:'upright',pat:AR_BASS68},
    mel:{inst:'quena',density:.6,oct:74,min:2,scale:'diatonic',legato:.95}},

  { id:'carnavalito', es:'Carnavalito', ru:'Карнавалито', icon:'🎊', bpm:120, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'synth', meter:'2/4',
    progs:[['i','VII','III','VII'],['III','VII','i','i'],['i','iv','VII','III'],['i','VII','III','V'],['III','VII','iv','i']],
    /* bombo legüero (larga-corta-corta) y chajchas */
    drums:{K:'X...x...X...x...',T:'..xx..xx..xx..xx',P:'x.x.x.x.x.x.x.x.'}, fill:false, drumVol:.65,
    comp:{type:'strum',inst:'charango',hits:[[0,2,1],[2,1,.6],[3,1,.6],[4,2,.9],[6,1,.6],[7,1,.6],[8,2,1],[10,1,.6],[11,1,.6],[12,2,.9],[14,1,.6],[15,1,.6]],legato:.7},
    bass:{inst:'upright',pat:[[0,2,'R'],[4,2,'5'],[8,2,'R'],[12,2,'5']]},
    mel:{inst:'quena',density:.6,oct:74,min:1,scale:'penta',legato:.9}},

  { id:'chamame', es:'Chamamé', ru:'Чамаме', icon:'🪗', bpm:104, mode:'major', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'6/8 · 3/4', trackVol:{comp:.6},
    progs:[['I','V7','V7','I'],['I','IV','V7','I'],['I','I7','IV','V7'],['vi','III7','vi','V7'],['IV','V7','I','I']],
    drums:{K:'x.....x.....'}, fill:false, drumVol:.3,
    comp:{type:'strum',inst:'nylon',hits:arTri([1,0,.8,.9,.7,0,1,0,.8,.9,.7,0]),legato:.75},
    bass:{inst:'upright',pat:[[0,8/3,'R'],[8/3,4/3,'3'],[4,4,'5'],[8,8/3,'R'],[32/3,4/3,'3'],[12,4,'5']]},
    mel:{inst:'accordion',density:.65,oct:72,min:2,scale:'diatonic',legato:.9}},

  { id:'rasguidodoble', es:'Rasguido doble', ru:'Расгидо добле', icon:'🌾', bpm:80, mode:'major', flavor:'triad', kit:'soft', sampleKit:'synth', meter:'2/4', trackVol:{comp:.6},
    progs:[['I','IV','V7','I'],['I','V7','V7','I'],['I','I7','IV','V7'],['IV','V7','I','vi']],
    drums:{K:'x.......x.......',R:'...x.......x....'}, fill:false, drumVol:.3,
    comp:{type:'strum',inst:'nylon',hits:[[0,3,1],[3,1,.65],[4,2,.85],[6,2,.6],[8,3,1],[11,1,.65],[12,2,.85],[14,2,.6]],legato:.7},
    bass:{inst:'upright',pat:[[0,3,'R'],[3,1,'5'],[4,4,'5'],[8,3,'R'],[11,1,'R'],[12,4,'5']]},
    mel:{inst:'accordion',density:.5,oct:72,min:1,scale:'diatonic',legato:.95}},

  { id:'milonga', es:'Milonga', ru:'Милонга', icon:'🕯️', bpm:96, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'synth', meter:'2/4', trackVol:{comp:.65},
    progs:[['i','i','V7','i'],['i','iv','V7','i'],['i','VI','V7','i'],['iv','i','V7','i'],['i','V7','V7','i']],
    /* ritmo 3-3-2 de la milonga */
    drums:{K:'x..x..x.x..x..x.'}, fill:false, drumVol:.35,
    comp:{type:'block',inst:'nylon',hits:[[0,2,1],[3,2,.75],[6,2,.85],[8,2,1],[11,2,.75],[14,2,.85]],legato:.7},
    bass:{inst:'upright',pat:[[0,3,'R'],[3,3,'5'],[6,2,'8'],[8,3,'R'],[11,3,'5'],[14,2,'8']]},
    mel:{inst:'bandoneon',density:.55,oct:72,min:1,scale:'harmonic',legato:.9}},

  { id:'valscriollo', es:'Vals criollo', ru:'Креольский вальс', icon:'💃', bpm:116, mode:'major', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, meter:'3/4', melType:0, trackVol:{comp:.6},
    progs:[['I','V7','V7','I'],['I','IV','V7','I'],['I','I7','IV','iv'],['vi','II7','V7','I']],
    /* dos compases de vals por compás: bajo en el 1, acordes en el 2 y el 3 */
    drums:{K:'x.....x.....',R:'..x.x...x.x.'}, fill:false, drumVol:.25,
    comp:{type:'block',inst:'nylon',hits:[[8/3,2,.75],[16/3,2,.65],[32/3,2,.75],[40/3,2,.65]],legato:.8},
    bass:{inst:'upright',pat:[[0,8/3,'R'],[8,8/3,'5']]},
    mel:{inst:'violin',density:.5,oct:72,min:2,scale:'diatonic',legato:1}},
];

const AR_NEW_VARIANTS={
  zamba:[
    {n:'Atahualpa Yupancho',ref:'zamba clásica: guitarra y voz, lenta y profunda'},
    {n:'Mercedes Sosita',ref:'zamba cantada con bombo y guitarras',o:{bpm:72,mel:{inst:'flute',density:.45},drumVol:.65}},
    {n:'Cuchi Leguizamín',ref:'zamba salteña de autor, armonía rica, con piano',o:{bpm:62,comp:{type:'strum',inst:'piano',hits:arTri([1,0,.5,.8,0,.5,.95,0,.5,.8,0,.5]),legato:1},mel:{inst:'violin',density:.4},melType:8}},
    {n:'Los Chalchaleritos',ref:'zamba de conjunto vocal, en mayor',o:{bpm:70,mode:'major',progs:[['I','IV','V7','I'],['vi','ii','V7','I'],['I','I7','IV','V7']],mel:{inst:'choir',density:.4},melType:8}},
  ],
  gato:[
    {n:'Los Troveros de Cuyo',ref:'gato cuyano clásico de guitarras'},
    {n:'Félix Dardo Palomera',ref:'gato tradicional con violín y rasgueo firme',o:{bpm:126,mel:{inst:'violin',density:.65}}},
    {n:'Escondido cuyano',ref:'el escondido, primo del gato: guitarra criolla',o:{bpm:116,mel:{inst:'nylon',density:.6},comp:{inst:'steel'}}},
    {n:'Las Hermanas de Lavalle',ref:'gato cantado en menor, nostálgico',o:{bpm:112,mode:'minor',progs:[['i','iv','V7','i'],['i','V7','V7','i'],['iv','i','V7','i']],mel:{inst:'flute',density:.5},melType:8}},
  ],
  cuecacuyana:[
    {n:'Los de San Juancito',ref:'cueca cuyana clásica con palmas'},
    {n:'Buenaventura Lunares',ref:'cueca sanjuanina de guitarrón y voz',o:{bpm:106,mel:{inst:'nylon',density:.55},comp:{inst:'steel'}}},
    {n:'Ismael Montañés',ref:'cueca en menor, melancólica',o:{bpm:104,mode:'minor',progs:[['i','iv','V7','i'],['i','VII','III','V7'],['i','V7','V7','i']],mel:{inst:'violin',density:.5},melType:8}},
    {n:'Cueca de fiesta',ref:'cueca rápida para bailar, con acordeón',o:{bpm:120,mel:{inst:'accordion',density:.65},drumVol:.6}},
  ],
  malambo:[
    {n:'Los Malambistas del Sur',ref:'malambo sureño: guitarra sola y zapateo'},
    {n:'Santos Vegas',ref:'malambo de payador, guitarra lenta y grave',o:{bpm:120,drums:{K:'x.....x.....',R:'..x..x..x..x'},drumVol:.5,mel:{oct:64,density:.6},melType:10}},
    {n:'Malambo norteño',ref:'malambo con bombo legüero fuerte y violín',o:{bpm:140,drumVol:.95,mel:{inst:'violin',oct:72}}},
    {n:'Los Huayras del Norte',ref:'malambo de conjunto con quena',o:{bpm:136,mel:{inst:'quena',oct:74,scale:'diatonic'},comp:{inst:'charango'}}},
  ],
  bailecito:[
    {n:'Los Fronterizitos',ref:'bailecito de conjunto vocal'},
    {n:'Ariel Ramires',ref:'bailecito con piano y aire de misa criolla',o:{bpm:100,comp:{type:'strum',inst:'piano',hits:arTri([1,0,.6,.85,0,.6,1,0,.75,0,.75,0]),legato:.8},mel:{inst:'choir',density:.45},melType:8}},
    {n:'Eduardo Falúz',ref:'bailecito de guitarra virtuosa',o:{bpm:112,comp:{inst:'nylon'},mel:{inst:'nylon',density:.7},melType:9}},
    {n:'Bailecito de la Puna',ref:'charango y zampoñas, bien norteño',o:{bpm:104,mel:{inst:'panFlute',scale:'penta'}}},
  ],
  carnavalito:[
    {n:'Los Humahuaqueños',ref:'carnavalito clásico de quena, charango y bombo'},
    {n:'Jaime Tórrez',ref:'carnavalito de charango virtuoso',o:{bpm:126,mel:{inst:'charango',density:.7},comp:{inst:'nylon'},melType:9}},
    {n:'Tilcara Carnaval',ref:'comparsa con zampoñas y bombos',o:{bpm:116,mel:{inst:'panFlute'},drumVol:.85}},
    {n:'Los Tucu Tucanes',ref:'carnavalito en mayor, alegre y festivo',o:{bpm:124,mode:'major',progs:[['I','V','I','V'],['I','IV','V','I'],['vi','IV','V','I']],mel:{inst:'accordion'}}},
  ],
  chamame:[
    {n:'Ramón Ayela',ref:'chamamé clásico de acordeón y guitarras'},
    {n:'Tarragón Ros',ref:'chamamé entrerriano, alegre y bailable',o:{bpm:112,mel:{inst:'accordion',density:.7},melType:7}},
    {n:'Raúl Barbota',ref:'chamamé con bandoneón, más lírico',o:{bpm:96,mel:{inst:'bandoneon',density:.5},melType:8}},
    {n:'Los de Imaguarí',ref:'chamamé maceta, en menor, con violín',o:{bpm:100,mode:'minor',progs:[['i','V7','V7','i'],['i','iv','V7','i'],['iv','i','V7','i']],mel:{inst:'violin',density:.55}}},
  ],
  rasguidodoble:[
    {n:'Mario del Tránsito Cocomarolo',ref:'rasguido doble tradicional de acordeón'},
    {n:'Los Hermanos Barrio',ref:'rasguido doble cantado a dos voces',o:{bpm:84,mel:{inst:'flute',density:.5},melType:8}},
    {n:'Teresa Parody',ref:'rasguido doble de autora, en menor',o:{bpm:76,mode:'minor',progs:[['i','iv','V7','i'],['i','VI','V7','i'],['iv','i','V7','i']],mel:{inst:'violin',density:.45},melType:8}},
    {n:'Antonio Tarragón',ref:'rasguido doble con bandoneón y guitarras',o:{bpm:88,mel:{inst:'bandoneon'},comp:{inst:'steel'}}},
  ],
  milonga:[
    {n:'Sebastián Piano',ref:'milonga ciudadana: bandoneón y guitarras'},
    {n:'José Laralde',ref:'milonga campera: guitarra sola, lenta, en grave',o:{bpm:76,comp:{type:'block',inst:'nylon',hits:[[0,3,1],[3,3,.7],[6,2,.8],[8,3,1],[11,3,.7],[14,2,.8]],legato:.9},drums:{K:'x.......x.......'},drumVol:.2,mel:{inst:'nylon',oct:64,density:.45},melType:8}},
    {n:'Pintín Castellano',ref:'milonga rápida para bailar, con piano',o:{bpm:116,comp:{type:'block',inst:'piano',hits:[[0,1,1],[3,1,.85],[6,1,.9],[8,1,1],[11,1,.85],[14,1,.9]],legato:.4},mel:{inst:'violin',density:.6},melType:7}},
    {n:'Milonga candombera',ref:'milonga con tambores de candombe',o:{bpm:100,drums:{K:'x..x..x.x..x..x.',T:'..x...x...x.x.x.',M:'x.......x.......'},drumVol:.6,mel:{inst:'bandoneon'}}},
  ],
  valscriollo:[
    {n:'Ignacio Corsina',ref:'vals criollo de guitarras y voz, antiguo'},
    {n:'Francisco Canario',ref:'vals de orquesta típica con bandoneón',o:{bpm:120,comp:{inst:'piano'},mel:{inst:'bandoneon',density:.55}}},
    {n:'Roberto Grelo',ref:'vals de guitarra criolla solista',o:{bpm:108,comp:{inst:'steel'},mel:{inst:'nylon',density:.6},melType:9}},
    {n:'Vals en menor',ref:'vals criollo melancólico con violín',o:{bpm:110,mode:'minor',progs:[['i','V7','V7','i'],['i','iv','V7','i'],['i','VII','III','V7']],mel:{inst:'violin',density:.45},melType:8}},
  ],
};

/* orden de la lista: ciudad, folklore del norte y de Cuyo, litoral y lo popular */
const AR_ORDER=['tango','milonga','valscriollo','electrotango',
  'chacarera','zamba','malambo','gato','cuecacuyana','tonada',
  'carnavalito','bailecito','andina',
  'chamame','rasguidodoble',
  'cumbiatropical','cumbiavillera','cuarteto','rocknacional'];
/* compás de los estilos que ya estaban */
const AR_METER={tango:'2/4',electrotango:'4/4',chacarera:'6/8',tonada:'6/8',andina:'2/4',cumbiatropical:'2/4',cumbiavillera:'2/4',cuarteto:'4/4',rocknacional:'4/4'};

(function(){
  for(const st of AR_NEW_STYLES)if(!STYLES.some(s=>s.id===st.id))STYLES.push(st);
  Object.assign(VARIANTS,AR_NEW_VARIANTS);
  for(const st of STYLES)if(AR_METER[st.id]&&!st.meter)st.meter=AR_METER[st.id];
  const keep=AR_ORDER.map(id=>STYLES.find(s=>s.id===id)).filter(Boolean);
  STYLES.splice(0,STYLES.length,...keep);
  /* nombres de la andina dentro de esta página */
  const an=STYLES.find(s=>s.id==='andina');if(an){an.es='Música andina del norte';an.ru='Андская музыка севера Аргентины';}
})();

/* textos propios de esta página */
Object.assign(I18N.es,{
  nameB:'Compositor argentino', appName:'Luis Fader Compositor argentino',
  subtitle:'Tango, folklore, litoral y ritmos populares de la Argentina',
  help:[
    'Elegí un <b>ritmo argentino</b>: tango, milonga, vals criollo, chacarera, zamba, malambo, gato cuyano, cueca cuyana, tonada, carnavalito, bailecito, chamamé, rasguido doble, cumbia, cuarteto o rock nacional.',
    'Cada ritmo tiene <b>4 variantes</b> con su propio carácter (más lento, en menor, con otro instrumento…). Elegila debajo de la lista.',
    'Los ritmos en <b>6/8</b> (chacarera, zamba, gato, cueca, malambo, bailecito, chamamé) se tocan en tresillos, como en la guitarra criolla.',
    'Cambiá la <b>tonalidad</b>, el <b>tempo</b> y los <b>acordes</b> tocando cada compás.',
    '<b>🪄 Magia</b> mezcla solo ritmos argentinos (por ejemplo, bombo de chacarera con bajo de milonga y melodía de chamamé).',
    'Cuando te guste, tocá <b>Crear MP3</b>, o seguí en <b>Melódico</b> o en el <b>Estudio de voz</b>.'
  ],
  footer:'Compositor argentino · hecho para Luis Fader · la música se genera de cero en tu navegador'
});
Object.assign(I18N.ru,{
  nameB:'Аргентинский композитор', appName:'Луис Фадер Аргентинский композитор',
  subtitle:'Танго, фольклор, литораль и народные ритмы Аргентины',
  help:[
    'Выберите <b>аргентинский ритм</b>: танго, милонга, креольский вальс, чакарера, самба, маламбо, гато, куэка, тонада, карнавалито, байлесито, чамаме, расгидо добле, кумбия, куартето или аргентинский рок.',
    'У каждого ритма <b>4 варианта</b> со своим характером (медленнее, в миноре, с другим инструментом…). Они под списком стилей.',
    'Ритмы в <b>6/8</b> (чакарера, самба, гато, куэка, маламбо, байлесито, чамаме) звучат триолями, как на креольской гитаре.',
    'Меняйте <b>тональность</b>, <b>темп</b> и <b>аккорды</b>, нажимая на такт.',
    '<b>🪄 Магия</b> смешивает только аргентинские ритмы.',
    'Когда понравится, нажмите <b>Создать MP3</b> или продолжите в <b>Мелодико</b> или в <b>Вокальной студии</b>.'
  ],
  footer:'Аргентинский композитор · сделано для Луиса Фадера · музыка создаётся с нуля в браузере'
});

/* compás que se muestra según el ritmo elegido */
document.addEventListener('DOMContentLoaded',()=>{
  const badge=document.getElementById('meterBadge');
  if(!badge||typeof renderStyles!=='function')return;
  const show=()=>{try{const st=styleById(S.style);badge.textContent=st.meter||(st.tri?'6/8':'4/4');}catch(e){}};
  const orig=renderStyles;
  renderStyles=function(){orig.apply(this,arguments);show();};
  show();
});
