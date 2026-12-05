'use strict';
/* =====================================================================
   VARIANTES DE CADA ESTILO
   Cada estilo tiene al menos 4 variantes, cada una con el carácter de una
   corriente o escuela (tempo, clima, instrumentos, ritmo y armonía). Los
   nombres de artistas son inventados a propósito (no son bandas reales), y
   las melodías y acordes se generan siempre de cero: no se copia nada.
   Las variantes de los estilos de Luis Fader usan los nombres de sus propias
   canciones; las tradicionales, piezas de dominio público.
   La variante 0 es el estilo tal como está definido en data.js.
   n: nombre de la variante · ref: inspiración · o: lo que cambia del estilo
   ===================================================================== */
const _E=4/3;
const VDR={
  rock:{K:'x.......x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'},
  punk:{K:'x.......x.......',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'},
  boom:{K:'x......x..x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'},
  four:{K:'x...x...x...x...',C:'....x.......x...',O:'..x...x...x...x.',H:'x.x.x.x.x.x.x.x.'},
  half:{K:'x.........x.....',S:'........X.......',H:'x.x.x.x.x.x.x.x.'},
  dembow:{K:'x...x...x...x...',S:'...x..x....x..x.',H:'x.x.x.x.x.x.x.x.'},
  trapish:{K:'x.........x..x..',S:'........X.......',H:'x.x.x.x.x.x.x.x.'},
  soft:{K:'x.......x.......',R:'....x.......x...'},
};
const VHT={
  off:[[2,1,.9],[6,1,.85],[10,1,.9],[14,1,.85]],
  eighth:[[0,2,1],[2,2,.7],[4,2,.85],[6,2,.7],[8,2,.95],[10,2,.7],[12,2,.85],[14,2,.7]],
  marc:[[0,1,1],[4,1,.8],[8,1,1],[12,1,.8]],
  pad2:[[0,8,.8],[8,8,.75]],
  pad1:[[0,16,.75]],
};
const VBS={
  root8:[[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'R'],[14,2,'R']],
  long:[[0,8,'R'],[8,8,'5']],
  onethree:[[0,4,'R'],[4,4,'5'],[8,4,'R'],[12,4,'5']],
  oct8:[[0,2,'R'],[2,2,'8'],[4,2,'R'],[6,2,'8'],[8,2,'R'],[10,2,'8'],[12,2,'R'],[14,2,'5']],
};
/* rasgueo en tresillos (6/8 y 12/8) */
const VTRI=(a,b,c)=>{const h=[];for(let q=0;q<4;q++){h.push([q*4,_E,q%2?a*.9:a],[q*4+_E,_E,b],[q*4+2*_E,_E,c]);}return h;};

const VARIANTS={
  bossa:[
    {n:'Juan Gilberti',ref:'bossa íntima: voz suave y guitarra criolla'},
    {n:'Tom Jobino',ref:'bossa clásica con flauta y acordes con séptima',o:{bpm:118,mel:{inst:'flute',density:.5},progs:[['I','II7','ii','V7'],['I','vi','ii','V7'],['IV','iv','iii','VI7'],['ii','V7','I','I']]}},
    {n:'Astrid Gilbertina',ref:'bossa en menor, melancólica, con saxo',o:{bpm:96,mode:'minor',progs:[['i','iv','V7','i'],['i','VI','ii°','V7'],['iv','VII','III','VI'],['i','i7','iv','V7']],mel:{inst:'sax',density:.45},melType:8}},
    {n:'Bebela Gil',ref:'bossa electrónica moderna, piano eléctrico',o:{bpm:104,kit:'electro',sampleKit:'Kit3',comp:{inst:'epiano'},bass:{inst:'synthBass'},mel:{inst:'vibraphone'}}},
  ],
  reggaeton:[
    {n:'Papi Yanqui',ref:'reggaetón clásico de los 2000, dembow potente'},
    {n:'Bad Bonny',ref:'reggaetón lento y atmosférico, pads y pluck',o:{bpm:88,comp:{type:'block',inst:'pad',hits:VHT.pad2,legato:1},mel:{inst:'pluck',density:.45},melType:5}},
    {n:'J Balvino',ref:'reggaetón pop bailable, sintetizador pegadizo',o:{bpm:104,mel:{inst:'squareLead',density:.6},melType:5,progs:[['i','VI','VII','i'],['i','iv','VII','III'],['VI','VII','i','i']]}},
    {n:'Don Omaro',ref:'reggaetón romántico con acordeón',o:{bpm:100,mel:{inst:'accordion',density:.6},comp:{inst:'nylon'},melType:7}},
  ],
  tango:[
    {n:'Carlos Gardelli',ref:'tango canción de la época de oro'},
    {n:'Néstor Piazzetta',ref:'tango nuevo: ritmo 3-3-2, bandoneón dramático',o:{bpm:120,melType:7,comp:{type:'block',inst:'piano',hits:[[0,2,1],[3,2,.85],[6,2,.9],[8,2,1],[11,2,.85],[14,2,.9]],legato:.5},bass:{pat:[[0,3,'R'],[3,3,'5'],[6,2,'8'],[8,3,'R'],[11,3,'5'],[14,2,'8']]},mel:{inst:'bandoneon',scale:'harmonic'}}},
    {n:'Aníbal Troiano',ref:'tango lírico y nostálgico, violín',o:{bpm:100,melType:8,comp:{inst:'bandoneon'},mel:{inst:'violin',density:.4,legato:1}}},
    {n:'Juan D\'Ariano',ref:'tango rítmico para bailar, marcato fuerte',o:{bpm:126,comp:{type:'block',inst:'piano',hits:[[0,1,1],[4,1,.95],[8,1,1],[12,1,.95]],legato:.3},mel:{inst:'violin',density:.65},melType:7}},
  ],
  electrotango:[
    {n:'Tocan Project',ref:'tango electrónico chill con beat de rap'},
    {n:'Bajomundo',ref:'electrotango bailable con bombo en negras',o:{bpm:112,drums:{K:'x...x...x...x...',S:'....X.......X...',H:'..x...x...x...x.'},sampleKit:'Techno',mel:{inst:'violin'}}},
    {n:'Tanguetto',ref:'electrotango con bandoneón y piano',o:{bpm:100,comp:{inst:'bandoneon'},mel:{inst:'piano'},bass:{inst:'fingerBass'}}},
    {n:'Otros Vientos',ref:'tango electrónico con guitarra criolla',o:{bpm:96,comp:{type:'strum',inst:'nylon',hits:VHT.marc,legato:.5},mel:{inst:'bandoneon',density:.55},melType:7}},
  ],
  cumbiatropical:[
    {n:'Gildita',ref:'cumbia tropical romántica y luminosa'},
    {n:'Ráfala',ref:'cumbia tropical en menor con teclado',o:{bpm:100,mode:'minor',progs:[['i','VII','VI','V'],['i','iv','VII','III'],['i','iv','V','i'],['VI','VII','i','i']],mel:{inst:'squareLead'}}},
    {n:'Antonio Ríes',ref:'cumbia tropical melódica y suave',o:{bpm:94,mel:{inst:'synthLead',density:.5},comp:{inst:'piano'},melType:8}},
    {n:'Leo Matiolo',ref:'cumbia romántica en menor con saxo',o:{bpm:92,mode:'minor',progs:[['i','iv','V','i'],['i','VI','VII','i'],['iv','i','V','i']],mel:{inst:'sax',density:.5}}},
  ],
  cumbiavillera:[
    {n:'Damas Baratas',ref:'cumbia villera clásica de teclado cuadrado'},
    {n:'Pibes Rateros',ref:'cumbia villera rápida y pegadiza',o:{bpm:100,mel:{inst:'synthLead',density:.7},melType:5}},
    {n:'Yerba Mala',ref:'cumbia villera con acordeón',o:{bpm:94,mel:{inst:'accordion'},comp:{inst:'cleanGuitar'}}},
    {n:'Mala Racha',ref:'cumbia villera de los 2000',o:{bpm:98,mel:{inst:'squareLead',density:.5},bass:{inst:'pickBass'},melType:7}},
  ],
  cuarteto:[
    {n:'Rodrigón',ref:'cuarteto cordobés clásico de los 90'},
    {n:'El Mono Giménez',ref:'cuarteto con trompetas, en menor',o:{bpm:134,mel:{inst:'trumpet',density:.6},mode:'minor',progs:[['i','iv','V7','i'],['i','VII','III','V7'],['iv','i','V7','i']]}},
    {n:'Tralalá',ref:'cuarteto bailable de los 90',o:{bpm:130,mel:{inst:'synthLead'},comp:{inst:'epiano'}}},
    {n:'Ulises Bonito',ref:'cuarteto moderno con sintetizadores',o:{bpm:136,kit:'electro',sampleKit:'Techno',mel:{inst:'squareLead',density:.55},bass:{inst:'synthBass'}}},
  ],
  lofi:[
    {n:'Nujabis',ref:'lo-fi jazzero con piano eléctrico'},
    {n:'J Dillo',ref:'beats con mucho swing y saxo',o:{bpm:88,swing:{a:.35,g:16},comp:{inst:'epiano'},mel:{inst:'sax',density:.35}}},
    {n:'Jinseng',ref:'lo-fi hip hop melancólico',o:{bpm:74,comp:{inst:'nylon'},mel:{inst:'piano',density:.4},melType:8}},
    {n:'Tompabits',ref:'beats lo-fi con vibráfono',o:{bpm:82,mel:{inst:'vibraphone',density:.45},melType:5}},
  ],
  rocknacional:[
    {n:'Sodá Mono',ref:'rock argentino new wave, guitarra limpia'},
    {n:'Asalto 78',ref:'punk rock argentino rápido',o:{bpm:178,drums:VDR.punk,adapt16:true,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth,legato:.85},bass:{pat:VBS.root8},mel:{inst:'distGuitar',density:.45}}},
    {n:'Los Cuadrados',ref:'rock rioplatense oscuro con saxo',o:{bpm:112,mode:'minor',progs:[['i','VII','VI','VII'],['i','iv','VII','i'],['i','VI','VII','i'],['i','i','iv','iv']],comp:{type:'strum',inst:'cleanGuitar'},mel:{inst:'sax',density:.5},melType:5}},
    {n:'Multiplicados',ref:'rock pesado de riff',o:{bpm:118,mode:'minor',progs:[['i','i','VII','VII'],['i','III','VII','iv'],['i','VI','VII','i']],comp:{type:'power',inst:'distGuitar',hits:[[0,2,1],[3,1,.8],[4,2,.9],[7,1,.8],[8,2,1],[11,1,.8],[12,2,.9],[14,2,.8]]},mel:{inst:'distGuitar',density:.5}}},
    {n:'Charlie Garcés',ref:'rock con piano y teclados',o:{bpm:100,comp:{type:'block',inst:'piano',hits:VHT.eighth,legato:.8},mel:{inst:'synthLead',density:.45},melType:8}},
    {n:'Los Pulgas',ref:'rock barrial con armónica y aire de murga',o:{bpm:120,drums:{K:'x..x..x.x..x..x.',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',Cr:'x...............'},comp:{type:'strum',inst:'cleanGuitar',hits:VHT.eighth},mel:{inst:'harmonica',density:.55}}},
    {n:'La Rengo',ref:'rock pesado de ruta, guitarras gruesas',o:{bpm:100,mode:'minor',progs:[['i','VII','i','VII'],['i','VI','VII','i'],['i','iv','VII','i']],comp:{type:'power',inst:'distGuitar',hits:[[0,4,1],[4,2,.85],[6,2,.75],[8,4,1],[12,2,.85],[14,2,.75]],legato:.95},mel:{inst:'distGuitar',density:.45}}},
    {n:'Pinetta',ref:'rock de autor, acordes abiertos y poéticos',o:{bpm:92,flavor:'seventh',comp:{type:'arp',inst:'cleanGuitar',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'flute',density:.45},bass:{inst:'fretless'},melType:3}},
    {n:'Fito Pérez',ref:'pop-rock de piano',o:{bpm:110,comp:{type:'block',inst:'piano',hits:VHT.eighth,legato:.8},mel:{inst:'sax',density:.5}}},
    {n:'Bacteria',ref:'new wave argentina de sintetizadores',o:{bpm:124,sampleKit:'LINN',kit:'electro',comp:{type:'arp',inst:'pluck',grid:1,seq:[0,1,2,3,2,1,2,3]},bass:{inst:'synthBass',pat:VBS.oct8},mel:{inst:'squareLead',density:.55},melType:5}},
  ],
  rockmist:[
    {n:'Лина · «Северный бриз»',ref:'folk-rock y trip-hop, flauta, guitarra acústica'},
    {n:'Лина · «Чёрная птица»',ref:'muro de guitarras, oboe oriental, escala frigia',o:{bpm:92,progs:[['i','bII','i','i'],['i','VI','bII','i'],['i','iv','v','i'],['i','VII','VI','bII']],comp:{type:'power',inst:'distGuitar',hits:[[0,6,1],[6,2,.75],[8,6,.95],[14,2,.7]],legato:1},mel:{inst:'oboe',scale:'phrygian'},sampleKit:'acoustic-kit',swing:null,drums:{K:'x......x..x.....',S:'....X.......X...',T:'..x...x...xx..x.',P:'x.xxx.xxx.xxx.xx'}}},
    {n:'Лина · «Мало света»',ref:'ritmos tribales, flauta de pan, clima tibetano',o:{bpm:96,progs:[['i','i','VII','i'],['i','v','VII','i'],['i','bII','VII','i']],comp:{type:'block',inst:'darkPad',hits:VHT.pad1,legato:1},mel:{inst:'panFlute',scale:'phrygian'},drums:{K:'x..x....x..x....',T:'..x.x.x...x.x.x.',M:'......x.......x.',P:'x.x.x.x.x.x.x.x.'}}},
    {n:'Лина · «Цепи и браслеты»',ref:'electrónica industrial y oscura',o:{bpm:100,sampleKit:'Stark',kit:'electro',comp:{type:'block',inst:'synthLead',hits:[[0,1,1],[3,1,.8],[6,1,.9],[8,1,1],[11,1,.8],[14,1,.9]],legato:.6},mel:{inst:'strings',scale:'harmonic'},drums:VDR.boom}},
    {n:'Лина · «Песни горных монахов»',ref:'cantos de monasterio, tambores rituales y bordón',o:{bpm:84,progs:[['i','i','bII','i'],['i','VII','i','i'],['i','bII','VII','i']],comp:{type:'block',inst:'choir',hits:VHT.pad1,legato:1},bass:{inst:'synthBass',pat:VBS.long},mel:{inst:'panFlute',scale:'phrygian',density:.4},drums:{K:'x.......x.......',T:'x...x...x..xx...',M:'......x.......x.'},melType:8}},
    {n:'Лина · «Круг на воде»',ref:'trip-hop con guitarra acústica y cuerdas',o:{bpm:90,comp:{type:'arp',inst:'steel',grid:2,seq:[0,1,2,1,3,1,2,1]},mel:{inst:'strings',scale:'harmonic',density:.4},progs:[['i','VI','iv','V'],['i','VII','VI','V'],['i','iv','i','V']],melType:8}},
    {n:'Лина · «Игра с пламенем»',ref:'dance-rock de los 90, bombo en negras',o:{bpm:118,kit:'electro',sampleKit:'Techno',drums:{K:'x...x...x...x...',C:'....x.......x...',O:'..x...x...x...x.',P:'x.xxx.xxx.xxx.xx'},comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6},mel:{inst:'synthLead',scale:'harmonic',density:.55},bass:{pat:VBS.oct8},melType:5}},
    {n:'Лина · «Снег на снегу»',ref:'balada fría de piano y cuerdas',o:{bpm:72,drums:VDR.half,comp:{type:'arp',inst:'piano',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'strings',density:.35,scale:'harmonic'},bass:{inst:'cello',pat:VBS.long},melType:8}},
  ],
  etnorock:[
    {n:'Жернова',ref:'folk-rock de cuento: arpa celta, flauta y violonchelo'},
    {n:'Жернова · баллада',ref:'balada en 6/8 de arpa celta y voz de flauta',o:{bpm:84,tri:true,drums:{K:'x.....x.....',R:'...x.....x..',T:'..........xx'},drumVol:.6,comp:{type:'strum',inst:'celticHarp',hits:VTRI(.9,.55,.7),legato:.95},bass:{pat:VBS.long},melType:8}},
    {n:'Сирин',ref:'folk metal ruso: guitarras pesadas, flauta y coros paganos',o:{bpm:132,drums:{K:'x.x.x.x.x.x.x.x.',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'},adapt16:true,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth,legato:.85},bass:{inst:'pickBass',pat:VBS.root8},mel:{inst:'flute',density:.65}}},
    {n:'Сирин · гусли',ref:'rito pagano: gusli, coro y tambores',o:{bpm:96,drums:{K:'x.......x.......',T:'x...x...x..xx...',M:'......x.......x.'},comp:{type:'arp',inst:'gusli',grid:2,seq:[0,2,1,3,2,1,3,2]},bass:{inst:'cello',pat:VBS.long},mel:{inst:'choir',density:.4},melType:8}},
    {n:'Рябиновый мост',ref:'folk-rock de taberna: violín, acordeón y guitarra',o:{bpm:120,comp:{type:'strum',inst:'steel',hits:VHT.eighth,legato:.85},mel:{inst:'fiddle',density:.65},bass:{inst:'pickBass'},melType:9}},
  ],
  rockruso:[
    {n:'Фото',ref:'post-punk ruso de los 80: bajo melódico, guitarra limpia'},
    {n:'Гражданская защита',ref:'punk siberiano crudo y rápido',o:{bpm:170,drums:VDR.punk,adapt16:true,mel:{inst:'distGuitar',density:.45},sampleKit:'acoustic-kit'}},
    {n:'Агата Крис',ref:'rock gótico ruso con sintetizadores',o:{bpm:120,comp:{type:'block',inst:'darkPad',hits:VHT.pad2,legato:1},mel:{inst:'synthLead'},bass:{inst:'synthBass'}}},
    {n:'ДТП',ref:'rock ruso de autor, melancólico',o:{bpm:96,comp:{type:'strum',inst:'cleanGuitar',hits:VHT.eighth},mel:{inst:'violin',density:.4},melType:8,sampleKit:'acoustic-kit'}},
    {n:'Батискаф Помпилиус',ref:'rock ruso con sintetizador y saxo',o:{bpm:104,comp:{type:'block',inst:'synthLead',hits:VHT.pad2,legato:1},mel:{inst:'sax',density:.4},melType:8}},
  ],
  numetal:[
    {n:'Kern',ref:'nu metal oscuro de guitarras graves'},
    {n:'King Dark',ref:'nu metal con piano y estribillos pegadizos',o:{bpm:105,mel:{inst:'piano',density:.45},melType:5,progs:[['i','VI','III','VII'],['i','iv','VI','VII'],['VI','VII','i','i']]}},
    {n:'Lame Cookie',ref:'nu metal con groove de hip-hop',o:{bpm:96,drums:VDR.boom,mel:{inst:'cleanGuitar',density:.5},melType:7}},
    {n:'Sistema Abajo',ref:'metal frenético con escalas orientales',o:{bpm:126,mel:{inst:'distGuitar',scale:'harmonic',density:.6},progs:[['i','bII','i','V'],['i','VI','bII','V'],['iv','V','i','i']]}},
  ],
  chillstep:[
    {n:'Blackmilk',ref:'chillstep atmosférico y oscuro'},
    {n:'Illenio',ref:'chillstep emotivo con pluck',o:{mel:{inst:'pluck',density:.5},comp:{inst:'strings'},melType:3}},
    {n:'Phaelo',ref:'chillstep profundo con coros',o:{bpm:136,comp:{inst:'darkPad'},mel:{inst:'choir',density:.35},melType:8}},
    {n:'Hybrid Souls',ref:'piano y cuerdas sobre medio tiempo',o:{bpm:140,mel:{inst:'piano',density:.5},comp:{inst:'strings'},melType:4}},
  ],
  melodicdub:[
    {n:'Seven Tigers',ref:'melodic dubstep épico'},
    {n:'Illenio',ref:'melodic bass emotivo con piano',o:{mel:{inst:'piano',density:.45},melType:8}},
    {n:'Said the Sea',ref:'melodic bass luminoso',o:{mode:'major',progs:[['IV','V','vi','I'],['I','V','vi','IV'],['vi','IV','I','V']],mel:{inst:'pluck'},melType:3}},
    {n:'Dabon',ref:'guitarra y bajos melódicos',o:{comp:{inst:'cleanGuitar'},mel:{inst:'synthLead',density:.5},melType:5}},
  ],
  ondedamore:[
    {n:'«Волны любви»',ref:'piano en olas, violín y violonchelo'},
    {n:'«Глубина любви»',ref:'más lento y profundo, coro',o:{bpm:68,mel:{inst:'choir',density:.35},melType:8,comp:{inst:'harp'}}},
    {n:'«Дождь»',ref:'gotas de piano agudo y cuerdas',o:{bpm:82,comp:{type:'arp',inst:'piano',grid:1,seq:[0,2,1,3,2,1,3,2]},mel:{inst:'strings',density:.4},progs:[['i','VI','iv','V'],['i','VII','VI','V'],['i','III','VII','i']]}},
    {n:'«Misterio en tus lágrimas»',ref:'misterio español, guitarra criolla',o:{bpm:84,comp:{type:'arp',inst:'nylon',grid:2,seq:[0,1,2,1,3,1,2,1]},mel:{inst:'violin',scale:'harmonic'},progs:[['i','VII','VI','V'],['i','iv','V','i'],['VI','V','i','i']]}},
  ],
  volny2:[
    {n:'«Крепость в полумраке»',ref:'cuerdas, coro y bII napolitano'},
    {n:'«Вердеград»',ref:'lento, i–VII–VI–v',o:{bpm:80,progs:[['i','VII','VI','v'],['i','v','VI','VII'],['i','VII','i','v']],mel:{inst:'cello',density:.35}}},
    {n:'«Танцуй со мной под луной»',ref:'vals nocturno de cuerdas',o:{bpm:96,tri:true,drums:{K:'x...........',R:'....x...x...'},comp:{type:'block',inst:'strings',hits:VTRI(.9,.5,.5),legato:.8},mel:{inst:'violin',density:.5},melType:3}},
    {n:'«Гимн Вердеграда»',ref:'himno épico, coro y timbales',o:{bpm:84,drumVol:.9,drums:{K:'x.......x.......',S:'....X.......X...',T:'............xxxx'},comp:{type:'block',inst:'brass',hits:VHT.pad2,legato:1},mel:{inst:'choir',density:.45},progs:[['i','VI','III','VII'],['VI','VII','i','i'],['i','iv','V','i']]}},
  ],
  volny3:[
    {n:'«Город без улыбок»',ref:'brillante y bailable'},
    {n:'«Улыбаюсь без страха»',ref:'i–VI–III–V con piano',o:{bpm:100,progs:[['i','VI','III','V'],['i','VI','III','VII']],comp:{type:'block',inst:'piano',hits:VHT.off,legato:.6},mel:{inst:'synthLead'}}},
    {n:'«Я твоя»',ref:'balada electrónica íntima',o:{bpm:92,drums:VDR.half,comp:{type:'block',inst:'pad',hits:VHT.pad2,legato:1},mel:{inst:'piano',density:.45},melType:8}},
    {n:'«Однажды мы поедем к морю»',ref:'luminoso, guitarra acústica',o:{bpm:108,mode:'major',progs:[['I','V','vi','IV'],['vi','IV','I','V'],['I','iii','IV','V']],comp:{type:'strum',inst:'steel',hits:VHT.eighth,legato:.85},mel:{inst:'whistle',density:.5}}},
  ],
  volny4:[
    {n:'«Нарисованный мир»',ref:'enérgico, guitarra y batería de rock'},
    {n:'«Бури сердца»',ref:'i–VI–ii°–V, tormentoso',o:{bpm:136,progs:[['i','VI','ii°','V'],['i','iv','ii°','V']],comp:{type:'power',inst:'distGuitar',hits:VHT.eighth},mel:{inst:'violin',scale:'harmonic'}}},
    {n:'«Миражи»',ref:'iv–V–i–VI, sintetizadores',o:{bpm:124,progs:[['iv','V','i','VI'],['VI','iv','V','i']],comp:{type:'arp',inst:'pluck',grid:1,seq:[0,1,2,3,2,1,2,3]},sampleKit:'Techno',kit:'electro'}},
    {n:'«Каменный сон»',ref:'bajada andaluza, oscuro',o:{bpm:118,progs:[['i','VII','VI','V'],['VI','V','i','i']],comp:{type:'block',inst:'strings',hits:VHT.pad2,legato:1},mel:{inst:'cello',density:.4},melType:8}},
  ],
  predch:[
    {n:'«Страсти»',ref:'tango + nu metal + rap'},
    {n:'«В пустыне»',ref:'más rap y desierto, escala Hicaz',o:{bpm:94,mel:{inst:'saz',scale:'hicaz'},progs:[['I','bII','I','I'],['iv','bII','I','I']]}},
    {n:'«Простые смертные»',ref:'nu metal pesado con bandoneón',o:{bpm:104,comp:{type:'power',inst:'distGuitar',hits:[[0,1,1],[1,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],legato:.7},sampleKit:'acoustic-kit'}},
    {n:'«Almas rebeldes»',ref:'tango rapeado con piano marcato',o:{bpm:96,comp:{type:'block',inst:'piano',hits:[[0,1,1],[4,1,.8],[8,1,1],[12,1,.8],[15,1,.55]],legato:.45},mel:{inst:'violin'}}},
  ],
  rapmist:[
    {n:'Rap misterioso',ref:'piano oscuro y cuerdas'},
    {n:'Mob Deeper',ref:'rap de los 90 con piano disonante',o:{bpm:92,comp:{type:'block',inst:'piano',hits:[[0,2,.9],[6,2,.7],[10,2,.8]],legato:.7},mel:{inst:'bell',density:.3}}},
    {n:'Wu-Fang Clan',ref:'rap oscuro con soul y swing',o:{bpm:90,comp:{inst:'epiano'},mel:{inst:'strings',density:.35},melType:8,swing:{a:.25,g:16}}},
    {n:'Oxxxygen',ref:'rap ruso épico con coros',o:{bpm:84,comp:{type:'block',inst:'strings',hits:VHT.pad2,legato:1},mel:{inst:'choir',density:.35},progs:[['i','VI','III','VII'],['i','iv','VI','V']]}},
    {n:'M&N',ref:'rap tenso con piano y guitarra',o:{bpm:86,comp:{type:'block',inst:'piano',hits:VHT.eighth,legato:.6},mel:{inst:'distGuitar',density:.35}}},
  ],
  rapmist2:[
    {n:'«Волны любви» (rap)',ref:'piano en olas, violín y 808'},
    {n:'«Судьба»',ref:'más lento y dramático',o:{bpm:74,mel:{inst:'cello',density:.35},melType:8}},
    {n:'«Noche profunda»',ref:'noche, guitarra criolla',o:{comp:{type:'arp',inst:'nylon',grid:2,seq:[0,1,2,1,3,1,2,1]},mel:{inst:'flute'}}},
    {n:'«Abrazos de cristal»',ref:'brillo de celesta y coro',o:{bpm:84,mel:{inst:'bell',density:.4},comp:{inst:'harp'}}},
  ],
  reggaetonit:[
    {n:'Rocco Hunter & Ana Menta',ref:'reggaetón italiano romántico'},
    {n:'Baby J',ref:'reggaetón pop italiano con sintetizador',o:{bpm:100,mel:{inst:'synthLead',density:.55},comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6},melType:5}},
    {n:'Elettra Ferrarini',ref:'reggaetón italiano picante',o:{bpm:96,mel:{inst:'squareLead',density:.6},melType:7}},
    {n:'Takeshi & Kettle con Giusy Ferri',ref:'reggaetón de verano italiano, en mayor',o:{bpm:104,mode:'major',progs:[['I','V','vi','IV'],['vi','IV','I','V'],['IV','V','iii','vi']],mel:{inst:'accordion'},comp:{inst:'steel'}}},
  ],
  tonada:[
    {n:'Los Juglares de Cuyo',ref:'tonada cuyana clásica'},
    {n:'Hilario Cuadrados',ref:'tonada tradicional mendocina',o:{bpm:92,mel:{inst:'nylon',density:.55},melType:8}},
    {n:'Jorge Parras',ref:'tonada romántica',o:{bpm:84,mode:'minor',progs:[['i','iv','V7','i'],['i','VII','III','V7'],['iv','i','V7','i']],mel:{inst:'violin',density:.45},melType:8}},
    {n:'Tonada con guitarrón',ref:'dos guitarras y guitarrón',o:{bpm:100,comp:{type:'strum',inst:'steel',hits:VTRI(1,.6,.75)},bass:{inst:'upright'},mel:{inst:'nylon'}}},
  ],
  flamenco:[
    {n:'Paco de la Luz',ref:'rumba flamenca de guitarra virtuosa'},
    {n:'Langostino de la Isla',ref:'cante flamenco profundo',o:{bpm:100,mel:{inst:'violin',density:.5},melType:8}},
    {n:'Gitano Kings',ref:'rumba flamenca festiva en mayor',o:{bpm:124,mode:'major',progs:[['I','IV','V7','I'],['vi','IV','V','I'],['I','I','IV','V7']],mel:{inst:'nylon',density:.65}}},
    {n:'Rosalinda',ref:'flamenco urbano con palmas y 808',o:{bpm:98,kit:'e808',sampleKit:'Kit8',drums:{K:'x.....x...x.....',C:'....x..x....x.x.',H:'x.x.x.x.x.x.x.x.'},comp:{inst:'nylon'},bass:{inst:'bass808'},mel:{inst:'choir',density:.45}}},
  ],
  celta:[
    {n:'The Chiefs',ref:'jigas tradicionales en 6/8'},
    {n:'Reel irlandés',ref:'reels rápidos en 4/4 (tradición irlandesa)',o:{bpm:112,tri:false,drums:{K:'x...x...x...x...',T:'..x...x...x...x.'},comp:{type:'strum',inst:'steel',hits:VHT.eighth},bass:{pat:VBS.onethree},mel:{inst:'fiddle',density:.85},melType:9}},
    {n:'Lorena McKenna',ref:'celta místico con arpa y oboe',o:{bpm:96,tri:false,mode:'minor',progs:[['i','VII','i','VII'],['i','VI','VII','i'],['i','v','VII','i']],drums:{K:'x..x..x.x.......',T:'....x.......x...'},comp:{type:'arp',inst:'harp',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'oboe',scale:'dorian'}}},
    {n:'Carlos Núñiz',ref:'gaita gallega',o:{bpm:104,mel:{inst:'bagpipe',density:.7},comp:{inst:'nylon'}}},
  ],
  rusa:[
    {n:'«Калинка»',ref:'canción popular (tradicional), acelera y baila'},
    {n:'«Коробейники»',ref:'canción popular (tradicional) en menor',o:{bpm:132,mel:{inst:'accordion'},comp:{inst:'balalaika'},melType:9}},
    {n:'«Очи чёрные»',ref:'romance gitano ruso (tradicional)',o:{bpm:84,mel:{inst:'violin',scale:'harmonic',density:.5},comp:{type:'strum',inst:'nylon',hits:[[0,2,1],[4,2,.6],[6,2,.6],[8,2,.9],[12,2,.6],[14,2,.6]]},melType:8}},
    {n:'Coro y balalaikas',ref:'orquesta de instrumentos populares',o:{bpm:108,mel:{inst:'balalaika'},comp:{inst:'accordion'},bass:{inst:'tuba'}}},
  ],
  serbia:[
    {n:'Zoran Bregovski',ref:'banda balcánica de bodas y funerales'},
    {n:'Bobo Markovski Orkestar',ref:'trompetas balcánicas virtuosas',o:{bpm:152,mel:{inst:'trumpet',density:.8},melType:9}},
    {n:'Emir Kustorika & The No Drinking Orchestra',ref:'punk gitano balcánico',o:{bpm:146,mel:{inst:'accordion'},comp:{inst:'cleanGuitar'},bass:{inst:'pickBass'}}},
    {n:'Kolo lento',ref:'danza en ronda (tradicional)',o:{bpm:112,mel:{inst:'clarinet',scale:'harmonic',density:.55},bass:{inst:'tuba'}}},
  ],
  fado:[
    {n:'Amélia Rodrigo',ref:'fado clásico de Lisboa'},
    {n:'Maritza',ref:'fado moderno, lento y profundo',o:{bpm:70,mel:{density:.4},melType:8}},
    {n:'Carlos do Campo',ref:'fado en mayor, nostálgico y luminoso',o:{bpm:88,mode:'major',progs:[['I','V7','V7','I'],['I','IV','V7','I'],['vi','ii','V7','I']]}},
    {n:'Madredios',ref:'fado contemporáneo con guitarra y flauta',o:{bpm:80,comp:{type:'arp',inst:'nylon',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'flute'},bass:{inst:'cello'}}},
  ],
  medieval:[
    {n:'Francesco Landini',ref:'«Ecco la primavera»'},
    {n:'«Lamento di Tristano»',ref:'danza anónima del siglo XIV',o:{bpm:76,mel:{inst:'fiddle',density:.5},melType:8}},
    {n:'«Saltarello»',ref:'danza italiana del Trecento, rápida',o:{bpm:120,mel:{inst:'recorder',density:.8},melType:9,drumVol:.7}},
    {n:'Estampie',ref:'danza instrumental medieval',o:{bpm:96,mel:{inst:'bagpipe'},comp:{inst:'harp'}}},
  ],
  mistero:[
    {n:'«Maschera di Venezia»',ref:'bombo en negras, cuerdas en staccato'},
    {n:'«Amore lunare»',ref:'épico, ostinato de cuerdas',o:{bpm:132,drums:{K:'x.........x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',T:'............xxxx'},progs:[['i','v','iv','i'],['i','iv','V','i']],mel:{inst:'choir',density:.4},melType:8}},
    {n:'«Non stanotte»',ref:'i–V–i–V, sensual',o:{bpm:98,progs:[['i','V','i','V'],['i','V','iv','V']],mel:{inst:'sax',density:.45},melType:8}},
    {n:'«Notte di mistero»',ref:'i–VI–VII–i, nocturno',o:{bpm:90,progs:[['i','i','VI','VII'],['i','VI','VII','i']],comp:{type:'arp',inst:'piano',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'strings'}}},
  ],
  numisterio:[
    {n:'meNgo',ref:'rock alternativo turco melódico',en:'melodic Turkish alternative rock',tr:'melodik Türk alternatif rock'},
    {n:'Hexagram',ref:'metal anatolio',en:'Anatolian metal',tr:'Anadolu metali',o:{bpm:120,drums:VDR.rock,mel:{inst:'distGuitar',density:.55}}},
    {n:'Ritmo Karşılama',nt:'Karşılama ritmi',ref:'danza turca rápida',en:'fast Turkish dance',ne:'Karşılama rhythm',tr:'hızlı Türk dansı',o:{bpm:132,mel:{inst:'clarinet',density:.7},melType:9}},
    {n:'Rap turco oscuro',nt:'Karanlık Türkçe rap',ref:'beat lento con saz',en:'slow beat with saz',ne:'Dark Turkish rap',tr:'sazlı yavaş beat',o:{bpm:88,drums:VDR.boom,sampleKit:'Kit8',comp:{type:'block',inst:'darkPad',hits:VHT.pad1,legato:1}}},
    {n:'Barış Mango',ref:'rock de Anatolia de los 70: órgano y saz',en:'70s Anatolian rock: organ and saz',tr:'70’lerin Anadolu rock’ı: org ve saz',o:{bpm:112,drums:VDR.rock,comp:{type:'block',inst:'organ',hits:VHT.eighth,legato:.8},mel:{inst:'saz',density:.6},bass:{inst:'fingerBass',pat:VBS.oct8}}},
    {n:'Cem Karacan',ref:'rock psicodélico anatolio con groove de bajo',en:'psychedelic Anatolian rock with a bass groove',tr:'bas grooveli psikedelik Anadolu rock’ı',o:{bpm:100,drums:{K:'x..x..x...x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',R:'..x...x...x...x.'},comp:{type:'block',inst:'organ',hits:VHT.pad2,legato:1},bass:{inst:'fingerBass',pat:[[0,2,'R'],[3,1,'R'],[4,2,'8'],[7,1,'5'],[8,2,'R'],[11,1,'R'],[12,2,'8'],[14,2,'5']]},mel:{inst:'cleanGuitar',density:.55},melType:7}},
    {n:'Cezalı',ref:'rap turco rápido con darbuka y cuerdas',en:'fast Turkish rap with darbuka and strings',tr:'darbukalı ve yaylılı hızlı Türkçe rap',o:{bpm:92,drums:{K:'x......x..x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',R:'..x...x.....x.x.'},sampleKit:'Kit8',comp:{type:'block',inst:'strings',hits:[[0,1,1],[3,1,.8],[6,1,.9],[8,1,1],[11,1,.8],[14,1,.9]],legato:.5},bass:{inst:'bass808',pat:[[0,7,'R'],[7,1,'R'],[10,6,'5']]},mel:{inst:'saz',density:.5}}},
    {n:'Sis',ref:'rock alternativo turco con guitarras sucias',en:'Turkish alternative rock with dirty guitars',tr:'kirli gitarlı Türk alternatif rock',o:{bpm:122,mode:'minor',progs:[['i','VI','III','VII'],['i','iv','VI','V'],['i','VII','VI','VII']],drums:VDR.rock,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth},mel:{inst:'distGuitar',scale:'diatonic',density:.5}}},
  ],
  poptr:[
    {n:'Tarkın',ref:'dance-pop oriental de los 90: cuerdas, palmas y darbuka',en:'90s oriental dance-pop: strings, claps and darbuka',tr:'90’ların oryantal dans popu: yaylılar, el çırpma ve darbuka'},
    {n:'Bengi',ref:'pop romántico intenso, voz grave, guitarra y cuerdas',en:'intense romantic pop: guitar and strings',tr:'tutkulu romantik pop: gitar ve yaylılar',o:{bpm:96,drums:{K:'x.......x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'},sampleKit:'acoustic-kit',comp:{type:'strum',inst:'steel',hits:VHT.eighth,legato:.8},bass:{inst:'fingerBass',pat:VBS.onethree},mel:{inst:'strings',density:.45},melType:8}},
    {n:'Sezer Aksoy',ref:'balada pop clásica con piano y cuerdas',en:'classic pop ballad with piano and strings',tr:'piyanolu ve yaylılı klasik pop balad',o:{bpm:78,drums:VDR.half,sampleKit:'Kit3',comp:{type:'arp',inst:'piano',grid:2,seq:[0,1,2,3,2,1,2,1]},bass:{inst:'fretless',pat:VBS.long},mel:{inst:'violin',density:.4},melType:8,progs:[['i','iv','VII','III'],['VI','iv','V','i'],['i','VI','III','V']]}},
    {n:'Mustafa Sandık',ref:'dance-pop de los 2000 con sintetizadores',en:'2000s dance-pop with synths',tr:'2000’lerin synth’li dans popu',o:{bpm:126,drums:VDR.four,comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6},bass:{pat:VBS.oct8},mel:{inst:'synthLead',density:.6},melType:5}},
    {n:'Hadiye',ref:'pop bailable moderno con aire oriental y 808',en:'modern oriental dance-pop with 808',tr:'808’li modern oryantal dans popu',o:{bpm:100,drums:{K:'x......x..x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',R:'..x...x.....x.x.'},sampleKit:'Kit8',bass:{inst:'bass808',pat:[[0,7,'R'],[7,1,'R'],[10,6,'5']]},mel:{inst:'synthLead',scale:'hicaz',density:.5},melType:7}},
    {n:'Kenan Doğanlı',ref:'pop funky con bajo slap y metales',en:'funky pop with slap bass and brass',tr:'slap bas ve nefeslilerle funky pop',o:{bpm:112,drums:VDR.boom,sampleKit:'acoustic-kit',comp:{type:'block',inst:'brass',hits:VHT.off,legato:.5},bass:{inst:'slapBass',pat:VBS.oct8},mel:{inst:'sax',density:.5},melType:7}},
    {n:'Ayda Pekcan',ref:'pop disco retro de los 70 y 80',en:'retro 70s and 80s disco pop',tr:'70’ler ve 80’lerin retro disko popu',o:{bpm:122,sampleKit:'LINN',drums:VDR.four,comp:{type:'block',inst:'strings',hits:VHT.eighth,legato:.6},bass:{inst:'fingerBass',pat:VBS.oct8},mel:{inst:'flute',density:.55},melType:0}},
    {n:'Serap Erenler',ref:'pop festivalero con clarinete oriental',en:'festival pop with oriental clarinet',tr:'oryantal klarnetli festival popu',o:{bpm:120,drums:{K:'x...x...x...x...',C:'....x.......x...',R:'..x...x...x...x.',H:'x.x.x.x.x.x.x.x.'},comp:{type:'block',inst:'strings',hits:VHT.off,legato:.5},mel:{inst:'clarinet',scale:'hicaz',density:.65},melType:9}},
    {n:'Gülsün',ref:'pop de verano pegadizo',en:'catchy summer pop',tr:'akılda kalan yaz popu',o:{bpm:128,mode:'minor',drums:VDR.four,comp:{type:'arp',inst:'pluck',grid:1,seq:[0,2,1,3,2,1,3,2]},mel:{inst:'squareLead',density:.6},melType:5}},
  ],
  arabesk:[
    {n:'Orhan Gencebey',ref:'arabesk clásico: bağlama y orquesta de cuerdas',en:'classic arabesk: bağlama and string orchestra',tr:'klasik arabesk: bağlama ve yaylı orkestra'},
    {n:'Müslim Gürsoy',ref:'arabesk lento y dramático con violín',en:'slow, dramatic arabesk with violin',tr:'kemanlı, yavaş ve dramatik arabesk',o:{bpm:70,mel:{inst:'violin',density:.4},melType:8,comp:{type:'block',inst:'strings',hits:VHT.pad2,legato:1}}},
    {n:'İbrahim Tatlısu',ref:'arabesk del sudeste, más rápido, con darbuka',en:'faster southeastern arabesk with darbuka',tr:'darbukalı, hızlı Güneydoğu arabeski',o:{bpm:104,drums:{K:'x.......x.......',R:'..x...x.....x.x.',T:'....x.........x.',P:'x.x.x.x.x.x.x.x.'},mel:{inst:'saz',density:.7},melType:9}},
    {n:'Ferdi Tayyar',ref:'arabesk de los 70 con órgano y cuerdas',en:'70s arabesk with organ and strings',tr:'70’lerin orglu ve yaylılı arabeski',o:{bpm:88,comp:{type:'block',inst:'organ',hits:VHT.pad2,legato:1},mel:{inst:'strings',density:.5},melType:0}},
    {n:'Ebrar Gündüz',ref:'arabesk-pop de los 90 con sintetizadores',en:'90s arabesk-pop with synths',tr:'90’ların synth’li arabesk-popu',o:{bpm:98,kit:'e808',sampleKit:'Techno',drums:{K:'x.......x.x.....',C:'....x.......x...',R:'..x...x.....x.x.',H:'x.x.x.x.x.x.x.x.'},comp:{type:'block',inst:'darkPad',hits:VHT.pad2,legato:1},bass:{inst:'synthBass'},mel:{inst:'clarinet',density:.55},melType:7}},
  ],
  rockfin:[
    {n:'Stratovarios',ref:'power metal neoclásico con teclados'},
    {n:'Nightdream',ref:'metal sinfónico con coros',o:{bpm:128,mel:{inst:'choir',density:.5},melType:8,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth}}},
    {n:'Sonata Antártica',ref:'metal melódico rápido con piano',o:{bpm:150,mel:{inst:'piano',density:.6},melType:9}},
    {n:'Cellocalyptica',ref:'violonchelos con distorsión',o:{bpm:120,mel:{inst:'cello',density:.55},comp:{type:'power',inst:'cello',hits:VHT.eighth},bass:{inst:'cello'}}},
  ],
  rocknor:[
    {n:'Leaves\' Tears',ref:'metal sinfónico folk nórdico'},
    {n:'Sirenea',ref:'metal gótico con coros',o:{bpm:112,mel:{inst:'choir'},melType:8}},
    {n:'Warrune',ref:'tambores nórdicos rituales',o:{bpm:76,drums:{K:'x.......x.......',T:'x...x...x...x...',M:'..........x.....'},comp:{type:'block',inst:'darkPad',hits:VHT.pad1,legato:1},bass:{inst:'cello',pat:VBS.long},mel:{inst:'whistle'}}},
    {n:'Kvelerdag',ref:'rock noruego crudo y rápido',o:{bpm:160,drums:VDR.punk,adapt16:true,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth},mel:{inst:'distGuitar'}}},
  ],
  andina:[
    {n:'Los Kharkas',ref:'música andina boliviana romántica'},
    {n:'Inti-Imani',ref:'música andina chilena',o:{bpm:96,mel:{inst:'panFlute'},melType:8}},
    {n:'Savia Serrana',ref:'huaynos y sayas',o:{bpm:112,mel:{inst:'quena',density:.65},melType:9}},
    {n:'Illapa',ref:'charango y zampoñas',o:{bpm:100,mel:{inst:'panFlute'},comp:{inst:'nylon'}}},
  ],
  ska:[
    {n:'Ska-T',ref:'ska-punk español combativo con vientos'},
    {n:'Mano Roja',ref:'rumba-ska mestiza',o:{bpm:150,mel:{inst:'trombone'},comp:{inst:'steel'}}},
    {n:'Boicoteo',ref:'ska-punk rápido',o:{bpm:176,drums:VDR.punk,comp:{type:'power',inst:'distGuitar',hits:VHT.off,legato:.4}}},
    {n:'La Pegajosa',ref:'rumba-ska festiva',o:{bpm:140,mode:'major',progs:[['I','V','vi','IV'],['I','IV','V','I'],['vi','IV','V','I']],mel:{inst:'accordion'},comp:{inst:'nylon'}}},
  ],
  chacarera:[
    {n:'Los Mansitos Santiagueños',ref:'chacarera santiagueña clásica'},
    {n:'Peteco Carabalí',ref:'chacarera con guitarra',o:{bpm:112,mel:{inst:'nylon',density:.6}}},
    {n:'Los Hermanos Óvalos',ref:'chacarera tradicional rápida',o:{bpm:116,mel:{inst:'accordion'},melType:9}},
    {n:'Rally Barrioviejo',ref:'chacarera de autor',o:{bpm:100,mel:{inst:'violin',density:.45},melType:8,comp:{inst:'steel'}}},
  ],
  popfr:[
    {n:'Myriam Fermier',ref:'pop francés oscuro y dramático'},
    {n:'Alizia',ref:'pop francés juguetón de los 2000',o:{bpm:120,melType:5,mel:{inst:'synthLead',density:.55},comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6}}},
    {n:'Indocéane',ref:'new wave francesa con guitarras',o:{bpm:112,comp:{type:'strum',inst:'cleanGuitar',hits:VHT.eighth},mel:{inst:'synthLead'},bass:{inst:'pickBass'}}},
    {n:'Indira',ref:'pop francés de cuerdas y voz intensa',o:{bpm:118,comp:{type:'block',inst:'strings',hits:VHT.eighth,legato:.5},mel:{inst:'piano',scale:'harmonic'},melType:7}},
    {n:'Myriam Fermier · balada',ref:'balada oscura y teatral: piano, cuerdas y coro',o:{bpm:84,drums:VDR.half,comp:{type:'arp',inst:'piano',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'choir',density:.35},bass:{inst:'cello',pat:VBS.long},melType:8,progs:[['i','VI','III','VII'],['i','iv','i','V'],['VI','VII','i','i']]}},
    {n:'Alizia · electro',ref:'pop electrónico juguetón y bailable',o:{bpm:124,drums:{K:'x...x...x...x...',C:'....x.......x...',O:'..x...x...x...x.',H:'x.x.x.x.x.x.x.x.'},sampleKit:'Techno',comp:{type:'arp',inst:'pluck',grid:1,seq:[0,2,1,3,2,1,3,2]},mel:{inst:'squareLead',density:.6},melType:5}},
    {n:'Indira · oriental',ref:'pop francés con aire oriental y cuerdas',o:{bpm:96,comp:{type:'block',inst:'strings',hits:[[0,1,1],[3,1,.8],[6,1,.9],[8,1,1],[11,1,.8],[14,1,.9]],legato:.5},mel:{inst:'violin',scale:'hicaz',density:.5},drums:{K:'x......x..x.....',S:'....X.......X...',R:'..x...x.....x.x.',H:'x.x.x.x.x.x.x.x.'},melType:7}},
    {n:'Désirable',ref:'synth-pop francés de los 80, viaje nocturno',o:{bpm:128,sampleKit:'LINN',comp:{type:'block',inst:'synthLead',hits:VHT.pad2,legato:1},bass:{pat:VBS.oct8},mel:{inst:'squareLead',density:.5},progs:[['i','VII','VI','VII'],['i','III','VII','VI'],['i','VI','VII','i']]}},
    {n:'Stromo',ref:'electro oscuro en francés, beat seco y piano',o:{bpm:120,kit:'e808',sampleKit:'Stark',drums:{K:'x...x...x...x...',C:'....x.......x...',H:'..x...x...x...x.'},comp:{type:'block',inst:'piano',hits:[[0,2,1],[3,1,.7],[6,2,.85],[10,2,.8],[14,2,.7]],legato:.6},bass:{inst:'synthBass',pat:VBS.root8},mel:{inst:'synthLead',density:.45},melType:5}},
  ],
  popsa:[
    {n:'Ноги Вверх!',ref:'popsa bailable de los 90'},
    {n:'Wi-Fi',ref:'pop ruso de 2000 con piano',o:{bpm:120,mel:{inst:'piano'},comp:{inst:'pad'}}},
    {n:'Фата-моргана',ref:'disco soviético de los 80',o:{bpm:128,sampleKit:'LINN',mel:{inst:'squareLead'},melType:5}},
    {n:'Нежный июнь',ref:'pop ruso sentimental de sintetizador',o:{bpm:136,sampleKit:'LINN',comp:{type:'block',inst:'synthLead',hits:VHT.off,legato:.5},mel:{inst:'synthLead'},melType:8}},
    {n:'Сверкающие',ref:'pop bailable de grupo femenino',o:{bpm:126,comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6},mel:{inst:'synthLead',density:.6},melType:5}},
    {n:'Ванюшки International',ref:'dance-pop de grupo masculino con vientos',o:{bpm:130,comp:{type:'block',inst:'brass',hits:VHT.off,legato:.5},mel:{inst:'piano',density:.55}}},
    {n:'Валерий Мелодзе',ref:'pop romántico con cuerdas y saxo',o:{bpm:100,comp:{type:'block',inst:'strings',hits:VHT.pad2,legato:1},mel:{inst:'sax',density:.45},melType:8,drums:{K:'x.......x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}}},
    {n:'т.А.Ш.',ref:'pop electrónico con guitarras, adolescente y rebelde',o:{bpm:120,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth},mel:{inst:'synthLead',density:.55},drums:VDR.rock,sampleKit:'acoustic-kit'}},
  ],
};
