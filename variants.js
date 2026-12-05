'use strict';
/* =====================================================================
   VARIANTES DE CADA ESTILO
   Cada estilo tiene al menos 4 variantes. Cada una se INSPIRA en un artista
   y en un par de sus canciones (tempo, clima, instrumentos, tipo de ritmo y
   de armonía), pero el programa nunca copia esas canciones: las melodías y
   las combinaciones de acordes se generan siempre de cero.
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
    {n:'João Gilberto',ref:'«Chega de Saudade», «Desafinado»'},
    {n:'Tom Jobim',ref:'«Garota de Ipanema», «Wave»',o:{bpm:118,mel:{inst:'flute',density:.5},progs:[['I','II7','ii','V7'],['I','vi','ii','V7'],['IV','iv','iii','VI7'],['ii','V7','I','I']]}},
    {n:'Astrud Gilberto',ref:'«Corcovado», «Água de Beber»',o:{bpm:96,mode:'minor',progs:[['i','iv','V7','i'],['i','VI','ii°','V7'],['iv','VII','III','VI'],['i','i7','iv','V7']],mel:{inst:'sax',density:.45},melType:8}},
    {n:'Bebel Gilberto',ref:'«Samba da Bênção», «So Nice»',o:{bpm:104,kit:'electro',sampleKit:'Kit3',comp:{inst:'epiano'},bass:{inst:'synthBass'},mel:{inst:'vibraphone'}}},
  ],
  reggaeton:[
    {n:'Daddy Yankee',ref:'«Gasolina», «Lo que pasó, pasó»'},
    {n:'Bad Bunny',ref:'«Callaíta», «Tití me preguntó»',o:{bpm:88,comp:{type:'block',inst:'pad',hits:VHT.pad2,legato:1},mel:{inst:'pluck',density:.45},melType:5}},
    {n:'J Balvin',ref:'«Mi gente», «Ginza»',o:{bpm:104,mel:{inst:'squareLead',density:.6},melType:5,progs:[['i','VI','VII','i'],['i','iv','VII','III'],['VI','VII','i','i']]}},
    {n:'Don Omar',ref:'«Dile», «Danza Kuduro»',o:{bpm:100,mel:{inst:'accordion',density:.6},comp:{inst:'nylon'},melType:7}},
  ],
  tango:[
    {n:'Carlos Gardel',ref:'«Por una cabeza», «Volver»'},
    {n:'Astor Piazzolla',ref:'«Libertango», «Adiós Nonino»',o:{bpm:120,melType:7,comp:{type:'block',inst:'piano',hits:[[0,2,1],[3,2,.85],[6,2,.9],[8,2,1],[11,2,.85],[14,2,.9]],legato:.5},bass:{pat:[[0,3,'R'],[3,3,'5'],[6,2,'8'],[8,3,'R'],[11,3,'5'],[14,2,'8']]},mel:{inst:'bandoneon',scale:'harmonic'}}},
    {n:'Aníbal Troilo',ref:'«Sur», «Malena»',o:{bpm:100,melType:8,comp:{inst:'bandoneon'},mel:{inst:'violin',density:.4,legato:1}}},
    {n:"Juan D'Arienzo",ref:'«La cumparsita», «El choclo»',o:{bpm:126,comp:{type:'block',inst:'piano',hits:[[0,1,1],[4,1,.95],[8,1,1],[12,1,.95]],legato:.3},mel:{inst:'violin',density:.65},melType:7}},
  ],
  electrotango:[
    {n:'Gotan Project',ref:'«Santa María (del Buen Ayre)», «Diferente»'},
    {n:'Bajofondo',ref:'«Pa\' bailar», «Montserrat»',o:{bpm:112,drums:{K:'x...x...x...x...',S:'....X.......X...',H:'..x...x...x...x.'},sampleKit:'Techno',mel:{inst:'violin'}}},
    {n:'Tanghetto',ref:'«Barrio Sur», «Buenos Aires Hora Cero»',o:{bpm:100,comp:{inst:'bandoneon'},mel:{inst:'piano'},bass:{inst:'fingerBass'}}},
    {n:'Otros Aires',ref:'«Amor que se baila», «Los vino»',o:{bpm:96,comp:{type:'strum',inst:'nylon',hits:VHT.marc,legato:.5},mel:{inst:'bandoneon',density:.55},melType:7}},
  ],
  cumbiatropical:[
    {n:'Gilda',ref:'«No me arrepiento de este amor», «Fuiste»'},
    {n:'Ráfaga',ref:'«Mentirosa», «Una cerveza»',o:{bpm:100,mode:'minor',progs:[['i','VII','VI','V'],['i','iv','VII','III'],['i','iv','V','i'],['VI','VII','i','i']],mel:{inst:'squareLead'}}},
    {n:'Antonio Ríos',ref:'«Nunca me faltes», «Sin tu amor»',o:{bpm:94,mel:{inst:'synthLead',density:.5},comp:{inst:'piano'},melType:8}},
    {n:'Leo Mattioli',ref:'«Llorarás», «Te vas amor»',o:{bpm:92,mode:'minor',progs:[['i','iv','V','i'],['i','VI','VII','i'],['iv','i','V','i']],mel:{inst:'sax',density:.5}}},
  ],
  cumbiavillera:[
    {n:'Damas Gratis',ref:'«Se te ve la tanga», «Me vas a extrañar»'},
    {n:'Pibes Chorros',ref:'«Llegamos los Pibes Chorros», «Duraznito»',o:{bpm:100,mel:{inst:'synthLead',density:.7},melType:5}},
    {n:'Yerba Brava',ref:'«La cumbia de los trapos»',o:{bpm:94,mel:{inst:'accordion'},comp:{inst:'cleanGuitar'}}},
    {n:'Mala Fama',ref:'cumbia villera de los 2000',o:{bpm:98,mel:{inst:'squareLead',density:.5},bass:{inst:'pickBass'},melType:7}},
  ],
  cuarteto:[
    {n:'Rodrigo',ref:'«Lo mejor del amor», «Soy cordobés»'},
    {n:'La Mona Jiménez',ref:'«Beso a beso», «Quién se tomó todo el vino»',o:{bpm:134,mel:{inst:'trumpet',density:.6},mode:'minor',progs:[['i','iv','V7','i'],['i','VII','III','V7'],['iv','i','V7','i']]}},
    {n:'Trulalá',ref:'cuarteto bailable de los 90',o:{bpm:130,mel:{inst:'synthLead'},comp:{inst:'epiano'}}},
    {n:'Ulises Bueno',ref:'cuarteto moderno',o:{bpm:136,kit:'electro',sampleKit:'Techno',mel:{inst:'squareLead',density:.55},bass:{inst:'synthBass'}}},
  ],
  lofi:[
    {n:'Nujabes',ref:'«Aruarian Dance», «Feather»'},
    {n:'J Dilla',ref:'«Don\'t Cry», «Last Donut of the Night»',o:{bpm:88,swing:{a:.35,g:16},comp:{inst:'epiano'},mel:{inst:'sax',density:.35}}},
    {n:'Jinsang',ref:'lo-fi hip hop melancólico',o:{bpm:74,comp:{inst:'nylon'},mel:{inst:'piano',density:.4},melType:8}},
    {n:'Tomppabeats',ref:'beats lo-fi con vibráfono',o:{bpm:82,mel:{inst:'vibraphone',density:.45},melType:5}},
  ],
  rocknacional:[
    {n:'Soda Stereo',ref:'«De música ligera», «Persiana americana»'},
    {n:'Ataque 77',ref:'«Western», «Donde las águilas se atreven»',o:{bpm:178,drums:VDR.punk,adapt16:true,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth,legato:.85},bass:{pat:VBS.root8},mel:{inst:'distGuitar',density:.45}}},
    {n:'Los Redondos',ref:'«Jijiji», «Un pacman en el Savoy»',o:{bpm:112,mode:'minor',progs:[['i','VII','VI','VII'],['i','iv','VII','i'],['i','VI','VII','i'],['i','i','iv','iv']],comp:{type:'strum',inst:'cleanGuitar'},mel:{inst:'sax',density:.5},melType:5}},
    {n:'Divididos',ref:'«El 38», «Spaghetti del rock»',o:{bpm:118,mode:'minor',progs:[['i','i','VII','VII'],['i','III','VII','iv'],['i','VI','VII','i']],comp:{type:'power',inst:'distGuitar',hits:[[0,2,1],[3,1,.8],[4,2,.9],[7,1,.8],[8,2,1],[11,1,.8],[12,2,.9],[14,2,.8]]},mel:{inst:'distGuitar',density:.5}}},
    {n:'Charly García',ref:'«Demoliendo hoteles», «Los dinosaurios»',o:{bpm:100,comp:{type:'block',inst:'piano',hits:VHT.eighth,legato:.8},mel:{inst:'synthLead',density:.45},melType:8}},
  ],
  rockmist:[
    {n:'Линда · «Северный ветер»',ref:'folk-rock y trip-hop, flauta, guitarra acústica'},
    {n:'Линда · «Ворона»',ref:'muro de guitarras, oboe oriental, escala frigia',o:{bpm:92,progs:[['i','bII','i','i'],['i','VI','bII','i'],['i','iv','v','i'],['i','VII','VI','bII']],comp:{type:'power',inst:'distGuitar',hits:[[0,6,1],[6,2,.75],[8,6,.95],[14,2,.7]],legato:1},mel:{inst:'oboe',scale:'phrygian'},sampleKit:'acoustic-kit',swing:null,drums:{K:'x......x..x.....',S:'....X.......X...',T:'..x...x...xx..x.',P:'x.xxx.xxx.xxx.xx'}}},
    {n:'Линда · «Мало огня»',ref:'ritmos tribales, flauta de pan, clima tibetano',o:{bpm:96,progs:[['i','i','VII','i'],['i','v','VII','i'],['i','bII','VII','i']],comp:{type:'block',inst:'darkPad',hits:VHT.pad1,legato:1},mel:{inst:'panFlute',scale:'phrygian'},drums:{K:'x..x....x..x....',T:'..x.x.x...x.x.x.',M:'......x.......x.',P:'x.x.x.x.x.x.x.x.'}}},
    {n:'Линда · «Цепи и кольца»',ref:'electrónica industrial y oscura',o:{bpm:100,sampleKit:'Stark',kit:'electro',comp:{type:'block',inst:'synthLead',hits:[[0,1,1],[3,1,.8],[6,1,.9],[8,1,1],[11,1,.8],[14,1,.9]],legato:.6},mel:{inst:'strings',scale:'harmonic'},drums:VDR.boom}},
  ],
  rockruso:[
    {n:'Кино',ref:'«Группа крови», «Звезда по имени Солнце»'},
    {n:'Гражданская оборона',ref:'«Всё идёт по плану», «Моя оборона»',o:{bpm:170,drums:VDR.punk,adapt16:true,mel:{inst:'distGuitar',density:.45},sampleKit:'acoustic-kit'}},
    {n:'Агата Кристи',ref:'«Как на войне», «Опиум для никого»',o:{bpm:120,comp:{type:'block',inst:'darkPad',hits:VHT.pad2,legato:1},mel:{inst:'synthLead'},bass:{inst:'synthBass'}}},
    {n:'ДДТ',ref:'«Что такое осень», «Это всё»',o:{bpm:96,comp:{type:'strum',inst:'cleanGuitar',hits:VHT.eighth},mel:{inst:'violin',density:.4},melType:8,sampleKit:'acoustic-kit'}},
    {n:'Наутилус Помпилиус',ref:'«Я хочу быть с тобой», «Скованные одной цепью»',o:{bpm:104,comp:{type:'block',inst:'synthLead',hits:VHT.pad2,legato:1},mel:{inst:'sax',density:.4},melType:8}},
  ],
  numetal:[
    {n:'Korn',ref:'«Freak on a Leash», «Blind»'},
    {n:'Linkin Park',ref:'«In the End», «Numb»',o:{bpm:105,mel:{inst:'piano',density:.45},melType:5,progs:[['i','VI','III','VII'],['i','iv','VI','VII'],['VI','VII','i','i']]}},
    {n:'Limp Bizkit',ref:'«Rollin\'», «My Way»',o:{bpm:96,drums:VDR.boom,mel:{inst:'cleanGuitar',density:.5},melType:7}},
    {n:'System of a Down',ref:'«Chop Suey!», «Toxicity»',o:{bpm:126,mel:{inst:'distGuitar',scale:'harmonic',density:.6},progs:[['i','bII','i','V'],['i','VI','bII','V'],['iv','V','i','i']]}},
  ],
  chillstep:[
    {n:'Blackmill',ref:'«Spirit of Life», «Evil Beauty»'},
    {n:'Illenium',ref:'«Fractures», «Afterlife»',o:{mel:{inst:'pluck',density:.5},comp:{inst:'strings'},melType:3}},
    {n:'Phaeleh',ref:'«Afterglow», «Fallen Light»',o:{bpm:136,comp:{inst:'darkPad'},mel:{inst:'choir',density:.35},melType:8}},
    {n:'Hybrid Minds',ref:'piano y cuerdas sobre medio tiempo',o:{bpm:140,mel:{inst:'piano',density:.5},comp:{inst:'strings'},melType:4}},
  ],
  melodicdub:[
    {n:'Seven Lions',ref:'«Days to Come», «Strangers»'},
    {n:'Illenium',ref:'«Good Things Fall Apart», «Crawl Outta Love»',o:{mel:{inst:'piano',density:.45},melType:8}},
    {n:'Said the Sky',ref:'melodic bass luminoso',o:{mode:'major',progs:[['IV','V','vi','I'],['I','V','vi','IV'],['vi','IV','I','V']],mel:{inst:'pluck'},melType:3}},
    {n:'Dabin',ref:'guitarra y bajos melódicos',o:{comp:{inst:'cleanGuitar'},mel:{inst:'synthLead',density:.5},melType:5}},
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
    {n:'Mobb Deep',ref:'«Shook Ones Pt. II»: piano disonante',o:{bpm:92,comp:{type:'block',inst:'piano',hits:[[0,2,.9],[6,2,.7],[10,2,.8]],legato:.7},mel:{inst:'bell',density:.3}}},
    {n:'Wu-Tang Clan',ref:'«C.R.E.A.M.»: soul oscuro',o:{bpm:90,comp:{inst:'epiano'},mel:{inst:'strings',density:.35},melType:8,swing:{a:.25,g:16}}},
    {n:'Oxxxymiron',ref:'«Где нас нет»: rap ruso épico',o:{bpm:84,comp:{type:'block',inst:'strings',hits:VHT.pad2,legato:1},mel:{inst:'choir',density:.35},progs:[['i','VI','III','VII'],['i','iv','VI','V']]}},
    {n:'Eminem',ref:'«Lose Yourself»: piano y guitarra tensos',o:{bpm:86,comp:{type:'block',inst:'piano',hits:VHT.eighth,legato:.6},mel:{inst:'distGuitar',density:.35}}},
  ],
  rapmist2:[
    {n:'«Волны любви» (rap)',ref:'piano en olas, violín y 808'},
    {n:'«Судьба»',ref:'más lento y dramático',o:{bpm:74,mel:{inst:'cello',density:.35},melType:8}},
    {n:'«Noche profunda»',ref:'noche, guitarra criolla',o:{comp:{type:'arp',inst:'nylon',grid:2,seq:[0,1,2,1,3,1,2,1]},mel:{inst:'flute'}}},
    {n:'«Abrazos de cristal»',ref:'brillo de celesta y coro',o:{bpm:84,mel:{inst:'bell',density:.4},comp:{inst:'harp'}}},
  ],
  reggaetonit:[
    {n:'Rocco Hunt & Ana Mena',ref:'«A un passo dalla luna»'},
    {n:'Baby K',ref:'«Roma-Bangkok»',o:{bpm:100,mel:{inst:'synthLead',density:.55},comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6},melType:5}},
    {n:'Elettra Lamborghini',ref:'«Pem Pem»',o:{bpm:96,mel:{inst:'squareLead',density:.6},melType:7}},
    {n:'Takagi & Ketra con Giusy Ferreri',ref:'«Amore e capoeira»',o:{bpm:104,mode:'major',progs:[['I','V','vi','IV'],['vi','IV','I','V'],['IV','V','iii','vi']],mel:{inst:'accordion'},comp:{inst:'steel'}}},
  ],
  tonada:[
    {n:'Los Trovadores de Cuyo',ref:'tonada cuyana clásica'},
    {n:'Hilario Cuadros',ref:'tonada tradicional mendocina',o:{bpm:92,mel:{inst:'nylon',density:.55},melType:8}},
    {n:'Jorge Viñas',ref:'tonada romántica',o:{bpm:84,mode:'minor',progs:[['i','iv','V7','i'],['i','VII','III','V7'],['iv','i','V7','i']],mel:{inst:'violin',density:.45},melType:8}},
    {n:'Tonada con guitarrón',ref:'dos guitarras y guitarrón',o:{bpm:100,comp:{type:'strum',inst:'steel',hits:VTRI(1,.6,.75)},bass:{inst:'upright'},mel:{inst:'nylon'}}},
  ],
  flamenco:[
    {n:'Paco de Lucía',ref:'«Entre dos aguas»: rumba'},
    {n:'Camarón de la Isla',ref:'«Como el agua»',o:{bpm:100,mel:{inst:'violin',density:.5},melType:8}},
    {n:'Gipsy Kings',ref:'«Bamboléo», «Volare»',o:{bpm:124,mode:'major',progs:[['I','IV','V7','I'],['vi','IV','V','I'],['I','I','IV','V7']],mel:{inst:'nylon',density:.65}}},
    {n:'Rosalía',ref:'«Malamente»: flamenco urbano',o:{bpm:98,kit:'e808',sampleKit:'Kit8',drums:{K:'x.....x...x.....',C:'....x..x....x.x.',H:'x.x.x.x.x.x.x.x.'},comp:{inst:'nylon'},bass:{inst:'bass808'},mel:{inst:'choir',density:.45}}},
  ],
  celta:[
    {n:'The Chieftains',ref:'jigas tradicionales en 6/8'},
    {n:'Reel irlandés',ref:'reels rápidos en 4/4 (tradición irlandesa)',o:{bpm:112,tri:false,drums:{K:'x...x...x...x...',T:'..x...x...x...x.'},comp:{type:'strum',inst:'steel',hits:VHT.eighth},bass:{pat:VBS.onethree},mel:{inst:'fiddle',density:.85},melType:9}},
    {n:'Loreena McKennitt',ref:'«The Mummers\' Dance»',o:{bpm:96,tri:false,mode:'minor',progs:[['i','VII','i','VII'],['i','VI','VII','i'],['i','v','VII','i']],drums:{K:'x..x..x.x.......',T:'....x.......x...'},comp:{type:'arp',inst:'harp',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'oboe',scale:'dorian'}}},
    {n:'Carlos Núñez',ref:'gaita gallega',o:{bpm:104,mel:{inst:'bagpipe',density:.7},comp:{inst:'nylon'}}},
  ],
  rusa:[
    {n:'«Калинка»',ref:'canción popular (tradicional), acelera y baila'},
    {n:'«Коробейники»',ref:'canción popular (tradicional) en menor',o:{bpm:132,mel:{inst:'accordion'},comp:{inst:'balalaika'},melType:9}},
    {n:'«Очи чёрные»',ref:'romance gitano ruso (tradicional)',o:{bpm:84,mel:{inst:'violin',scale:'harmonic',density:.5},comp:{type:'strum',inst:'nylon',hits:[[0,2,1],[4,2,.6],[6,2,.6],[8,2,.9],[12,2,.6],[14,2,.6]]},melType:8}},
    {n:'Coro y balalaikas',ref:'orquesta de instrumentos populares',o:{bpm:108,mel:{inst:'balalaika'},comp:{inst:'accordion'},bass:{inst:'tuba'}}},
  ],
  serbia:[
    {n:'Goran Bregović',ref:'«Kalashnikov», «Mesečina»'},
    {n:'Boban Marković Orkestar',ref:'trompetas balcánicas virtuosas',o:{bpm:152,mel:{inst:'trumpet',density:.8},melType:9}},
    {n:'Emir Kusturica & The No Smoking Orchestra',ref:'«Unza Unza Time»',o:{bpm:146,mel:{inst:'accordion'},comp:{inst:'cleanGuitar'},bass:{inst:'pickBass'}}},
    {n:'Kolo lento',ref:'danza en ronda (tradicional)',o:{bpm:112,mel:{inst:'clarinet',scale:'harmonic',density:.55},bass:{inst:'tuba'}}},
  ],
  fado:[
    {n:'Amália Rodrigues',ref:'«Barco Negro», «Povo que lavas no rio»'},
    {n:'Mariza',ref:'«Ó Gente da Minha Terra»',o:{bpm:70,mel:{density:.4},melType:8}},
    {n:'Carlos do Carmo',ref:'«Lisboa, Menina e Moça»',o:{bpm:88,mode:'major',progs:[['I','V7','V7','I'],['I','IV','V7','I'],['vi','ii','V7','I']]}},
    {n:'Madredeus',ref:'«O Pastor»',o:{bpm:80,comp:{type:'arp',inst:'nylon',grid:2,seq:[0,1,2,3,2,1,2,1]},mel:{inst:'flute'},bass:{inst:'cello'}}},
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
    {n:'maNga',ref:'«Bir Kadın Çizeceksin», «Dünyanın Sonuna Doğmuşum»'},
    {n:'Pentagram (Mezarkabul)',ref:'metal anatolio',o:{bpm:120,drums:VDR.rock,mel:{inst:'distGuitar',density:.55}}},
    {n:'Ritmo Karşılama',ref:'danza turca rápida',o:{bpm:132,mel:{inst:'clarinet',density:.7},melType:9}},
    {n:'Rap turco oscuro',ref:'beat lento con saz',o:{bpm:88,drums:VDR.boom,sampleKit:'Kit8',comp:{type:'block',inst:'darkPad',hits:VHT.pad1,legato:1}}},
  ],
  rockfin:[
    {n:'Stratovarius',ref:'«Black Diamond», «Hunting High and Low»'},
    {n:'Nightwish',ref:'«Nemo», «Wishmaster»',o:{bpm:128,mel:{inst:'choir',density:.5},melType:8,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth}}},
    {n:'Sonata Arctica',ref:'«FullMoon»',o:{bpm:150,mel:{inst:'piano',density:.6},melType:9}},
    {n:'Apocalyptica',ref:'«Path»: violonchelos con distorsión',o:{bpm:120,mel:{inst:'cello',density:.55},comp:{type:'power',inst:'cello',hits:VHT.eighth},bass:{inst:'cello'}}},
  ],
  rocknor:[
    {n:"Leaves' Eyes",ref:'«Elegy», «Farewell Proud Men»'},
    {n:'Sirenia',ref:'metal gótico con coros',o:{bpm:112,mel:{inst:'choir'},melType:8}},
    {n:'Wardruna',ref:'«Helvegen»: tambores nórdicos',o:{bpm:76,drums:{K:'x.......x.......',T:'x...x...x...x...',M:'..........x.....'},comp:{type:'block',inst:'darkPad',hits:VHT.pad1,legato:1},bass:{inst:'cello',pat:VBS.long},mel:{inst:'whistle'}}},
    {n:'Kvelertak',ref:'rock noruego crudo y rápido',o:{bpm:160,drums:VDR.punk,adapt16:true,comp:{type:'power',inst:'distGuitar',hits:VHT.eighth},mel:{inst:'distGuitar'}}},
  ],
  andina:[
    {n:'Los Kjarkas',ref:'«Llorando se fue», «Bolivia»'},
    {n:'Inti-Illimani',ref:'música andina chilena',o:{bpm:96,mel:{inst:'panFlute'},melType:8}},
    {n:'Savia Andina',ref:'huaynos y sayas',o:{bpm:112,mel:{inst:'quena',density:.65},melType:9}},
    {n:'Illapu',ref:'charango y zampoñas',o:{bpm:100,mel:{inst:'panFlute'},comp:{inst:'nylon'}}},
  ],
  ska:[
    {n:'Ska-P',ref:'«Cannabis», «El vals del obrero»'},
    {n:'Mano Negra',ref:'«Mala Vida»',o:{bpm:150,mel:{inst:'trombone'},comp:{inst:'steel'}}},
    {n:'Boikot',ref:'ska-punk combativo',o:{bpm:176,drums:VDR.punk,comp:{type:'power',inst:'distGuitar',hits:VHT.off,legato:.4}}},
    {n:'La Pegatina',ref:'rumba-ska festiva',o:{bpm:140,mode:'major',progs:[['I','V','vi','IV'],['I','IV','V','I'],['vi','IV','V','I']],mel:{inst:'accordion'},comp:{inst:'nylon'}}},
  ],
  chacarera:[
    {n:'Los Manseros Santiagueños',ref:'chacarera santiagueña clásica'},
    {n:'Peteco Carabajal',ref:'«Digo la Mazamorra»',o:{bpm:112,mel:{inst:'nylon',density:.6}}},
    {n:'Los Hermanos Ábalos',ref:'«Chacarera del 55»',o:{bpm:116,mel:{inst:'accordion'},melType:9}},
    {n:'Raly Barrionuevo',ref:'chacarera de autor',o:{bpm:100,mel:{inst:'violin',density:.45},melType:8,comp:{inst:'steel'}}},
  ],
  popfr:[
    {n:'Mylène Farmer',ref:'«Désenchantée», «Libertine»'},
    {n:'Alizée',ref:'«Moi... Lolita», «J\'en ai marre!»',o:{bpm:120,melType:5,mel:{inst:'synthLead',density:.55},comp:{type:'block',inst:'pluck',hits:VHT.off,legato:.6}}},
    {n:'Indochine',ref:'«J\'ai demandé à la lune»',o:{bpm:112,comp:{type:'strum',inst:'cleanGuitar',hits:VHT.eighth},mel:{inst:'synthLead'},bass:{inst:'pickBass'}}},
    {n:'Indila',ref:'«Dernière danse»',o:{bpm:118,comp:{type:'block',inst:'strings',hits:VHT.eighth,legato:.5},mel:{inst:'piano',scale:'harmonic'},melType:7}},
  ],
  popsa:[
    {n:'Руки Вверх!',ref:'«Крошка моя»'},
    {n:'Hi-Fi',ref:'«Не дано»',o:{bpm:120,mel:{inst:'piano'},comp:{inst:'pad'}}},
    {n:'Мираж',ref:'«Музыка нас связала»',o:{bpm:128,sampleKit:'LINN',mel:{inst:'squareLead'},melType:5}},
    {n:'Ласковый май',ref:'«Белые розы»',o:{bpm:136,sampleKit:'LINN',comp:{type:'block',inst:'synthLead',hits:VHT.off,legato:.5},mel:{inst:'synthLead'},melType:8}},
  ],
};
