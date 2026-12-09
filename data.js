'use strict';
/* =========================================================
   Luis Fader Gran Compositor — datos: estilos, acordes, textos
   ========================================================= */

/* ---------- 23 estilos (todos en 4/4, 16 semicorcheas por compás) ----------
   drums: K bombo · S caja · C palmas · R aro/rim · H hi-hat cerrado · O hi-hat abierto
          Y ride · P shaker · G güiro · T/M toms   ('X' acento, 'x' normal, 'g' suave)
   bass.pat: [paso, duración, grado]  R raíz · 5 quinta · 8 octava · 3 tercera · b7 · 6 · A aproximación · W walking
   comp.hits: [paso, duración, intensidad]                                         */
const STYLES = [
  { id:'bossa', es:'Bossa Nova', ru:'Босса-нова', icon:'🌴', bpm:76, mode:'major', flavor:'seventh', kit:'brush',
    progs:[['I','II7','ii','V7'],['ii','V7','I','vi'],['I','iv','iii','VI7']],
    drums:{K:'x..xx..xx..xx..x',R:'x..x..x...x..x..',P:'x.x.x.x.x.x.x.x.'}, fill:false,
    comp:{type:'block',inst:'nylon',hits:[[0,2,.8],[3,2,.65],[6,2,.7],[8,2,.8],[10,2,.65],[13,2,.7]]},
    bass:{inst:'upright',pat:[[0,3,'R'],[3,1,'5'],[4,4,'5'],[8,3,'R'],[11,1,'5'],[12,4,'5']]},
    mel:{inst:'flute',density:.5,oct:74,min:1,scale:'diatonic',legato:.95}},

  { id:'reggaeton', es:'Reggaetón', ru:'Реггетон', icon:'🔥', bpm:95, mode:'minor', flavor:'triad', kit:'e808',
    progs:[['i','VI','III','VII'],['i','iv','VI','V'],['VI','VII','i','i']],
    drums:{K:'x...x...x...x...',S:'...x..x....x..x.',H:'x.x.x.x.x.x.x.x.'}, fill:false, crash:true,
    comp:{type:'block',inst:'pluck',hits:[[0,2,.8],[3,2,.7],[6,2,.75],[8,2,.8],[11,2,.7],[14,2,.75]]},
    bass:{inst:'synthBass',pat:[[0,3,'R'],[3,3,'R'],[6,2,'5'],[8,3,'R'],[11,3,'R'],[14,2,'5']]},
    mel:{inst:'marimba',density:.6,oct:72,min:1,scale:'diatonic',legato:.85}},

  { id:'tango', es:'Tango', ru:'Танго', icon:'🌹', bpm:116, mode:'minor', flavor:'triad', kit:'soft',
    progs:[['i','iv','V7','i'],['i','VII','VI','V7'],['iv','i','V7','i'],['i','bII','V7','i']],
    drums:{K:'x...x...x...x...',R:'..........x..x..'}, fill:false, drumVol:.55,
    comp:{type:'block',inst:'bandoneon',hits:[[0,2,1],[4,2,.85],[8,2,1],[12,2,.85]],legato:.7},
    bass:{inst:'upright',pat:[[0,2,'R'],[4,2,'5'],[8,2,'R'],[12,2,'5']]},
    mel:{inst:'violin',density:.55,oct:72,min:1,scale:'diatonic',legato:.95}},

  { id:'electrotango', es:'Electro tango', ru:'Электротанго', icon:'🖤', bpm:94, mode:'minor', flavor:'triad', kit:'boombap', sampleKit:'Kit8', trackVol:{comp:.55,melody:.9},
    progs:[['i','iv','V7','i'],['i','V7','V7','i'],['i','ii°','V7','i'],['iv','i','V7','i'],['i','VII','VI','V7'],['i','i7','iv','V7']],
    drums:{K:'x......x..x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:false, crash:true,
    comp:{type:'block',inst:'piano',hits:[[0,1,1],[4,1,.8],[8,1,1],[12,1,.8],[15,1,.55]],legato:.45},
    bass:{inst:'synthBass',pat:[[0,3,'R'],[4,3,'5'],[8,3,'R'],[12,2,'5'],[15,1,'A']]},
    mel:{inst:'bandoneon',density:.5,oct:72,min:1,scale:'harmonic',legato:.9}},

  { id:'cumbiatropical', es:'Cumbia tropical argentina', ru:'Аргентинская тропическая кумбия', icon:'☀️', bpm:98, mode:'major', flavor:'triad', kit:'acoustic',
    progs:[['I','IV','V7','I'],['I','I','V7','V7'],['vi','IV','I','V'],['I','vi','IV','V7']],
    drums:{K:'x.......x.......',G:'x.xxx.xxx.xxx.xx',R:'...x..x....x..x.',P:'..x...x...x...x.',M:'..............xx'}, fill:false, crash:true, drumVol:.9,
    comp:{type:'block',inst:'cleanGuitar',hits:[[2,1,.9],[6,1,.85],[10,1,.9],[14,1,.85]],legato:.6},
    bass:{inst:'fingerBass',pat:[[0,3,'R'],[3,1,'R'],[4,2,'5'],[8,3,'R'],[11,1,'R'],[12,2,'5'],[14,2,'8']]},
    mel:{inst:'accordion',density:.6,oct:72,min:1,scale:'diatonic',legato:.9}},

  { id:'cumbiavillera', es:'Cumbia villera', ru:'Кумбия вильера', icon:'🎹', bpm:96, mode:'minor', flavor:'triad', kit:'electro',
    progs:[['i','VII','VI','V'],['i','iv','i','V'],['i','III','VII','i'],['iv','i','V','i']],
    drums:{K:'x.......x.......',G:'x.xxx.xxx.xxx.xx',R:'....x.......x...',O:'..x...x...x...x.',T:'..............xx'}, fill:false, crash:true,
    comp:{type:'block',inst:'pluck',hits:[[2,1,.85],[6,1,.85],[10,1,.85],[14,1,.85]],legato:.7},
    bass:{inst:'synthBass',pat:[[0,2,'R'],[3,1,'R'],[4,2,'5'],[8,2,'R'],[11,1,'R'],[12,2,'5'],[14,2,'8']]},
    mel:{inst:'squareLead',density:.65,oct:74,min:1,scale:'diatonic',legato:.85}},
  { id:'cuarteto', es:'Cuarteto argentino', ru:'Аргентинский куартето', icon:'🎉', bpm:128, mode:'major', flavor:'triad', kit:'acoustic',
    progs:[['I','V7','V7','I'],['I','IV','V7','I'],['vi','IV','V7','I'],['I','I7','IV','V7']],
    drums:{K:'x...x...x...x...',S:'....x.......x...',G:'x.x.x.x.x.x.x.x.',R:'..x...x...x...x.'}, fill:true, crash:true, drumVol:.85,
    comp:{type:'block',inst:'piano',hits:[[2,1,.9],[6,1,.85],[10,1,.9],[14,1,.85]],legato:.7},
    bass:{inst:'fingerBass',pat:[[0,2,'R'],[4,2,'5'],[8,2,'R'],[12,2,'5']]},
    mel:{inst:'accordion',density:.6,oct:72,min:1,scale:'diatonic',legato:.9}},

  { id:'lofi', es:'Lo-fi', ru:'Лоу-фай', icon:'☕', bpm:80, mode:'major', flavor:'seventh', kit:'lofi',
    progs:[['IV','iii','ii','I'],['ii','V7','I','vi'],['I','vi','ii','V7']],
    drums:{K:'x.....x...x.....',S:'....x.......x...',H:'x.x.x.x.x.x.x.x.'}, swing:{a:.6,g:16}, fill:false,
    comp:{type:'strum',inst:'epiano',hits:[[0,6,.75],[6,4,.6],[10,6,.7]]},
    bass:{inst:'upright',pat:[[0,5,'R'],[6,2,'5'],[8,6,'R'],[14,2,'A']]},
    mel:{inst:'flute',density:.4,oct:72,min:2,scale:'penta',legato:.9}},

  { id:'rocknacional', es:'Rock nacional argentino', ru:'Аргентинский рок', icon:'🧉', bpm:124, mode:'major', flavor:'triad', kit:'acoustic',
    progs:[['vi','IV','I','V'],['I','bVII','IV','I'],['I','V','vi','iii','IV','I','IV','V'],['I','iii','IV','V'],['vi','V','IV','V']],
    drums:{K:'x.....x.x.......',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true, adapt16:true,
    comp:{type:'strum',inst:'cleanGuitar',hits:[[0,2,.95],[3,1,.6],[4,2,.8],[6,2,.7],[8,2,.9],[11,1,.6],[12,2,.8],[14,2,.7]],legato:.85},
    bass:{inst:'pickBass',pat:[[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'5'],[8,2,'R'],[10,2,'R'],[12,2,'8'],[14,2,'5']]},
    mel:{inst:'distGuitar',density:.5,oct:69,min:2,scale:'diatonic',legato:.95}},

  { id:'rockmist', es:'Rock ruso misterioso', ru:'Таинственный русский рок', icon:'🌬️', bpm:88, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'Kit8', melType:8, trackVol:{comp:.75,bass:.7},
    progs:[['i','VI','VII','i'],['i','iv','VI','V'],['i','VII','VI','VII'],['i','bII','i','i'],['VI','VII','i','i'],['i','iv','v','i']],
    drums:{K:'x......x..x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',T:'..............xx',P:'..x...x...x...x.'}, swing:{a:.12,g:16}, fill:true, crash:true, drumVol:.9,
    comp:{type:'arp',inst:'steel',grid:2,seq:[0,1,2,3,2,1,2,1]},
    bass:{inst:'synthBass',pat:[[0,6,'R'],[6,2,'R'],[8,6,'R'],[14,2,'5']]},
    mel:{inst:'flute',density:.45,oct:72,min:2,scale:'harmonic',legato:1}},

  { id:'etnorock', es:'Etno-rock ruso', ru:'Русский этно-рок', icon:'🪶', bpm:112, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'acoustic-kit', trackVol:{comp:.8},
    progs:[['i','VII','VI','VII'],['i','III','VII','i'],['i','iv','VII','i'],['VI','VII','i','i'],['i','v','VI','VII'],['i','VII','i','v']],
    drums:{K:'x..x..x.x.......',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',P:'..x...x...x...x.',T:'..............xx'}, fill:true, crash:true,
    comp:{type:'arp',inst:'celticHarp',grid:2,seq:[0,1,2,3,2,1,2,1]},
    bass:{inst:'cello',pat:[[0,4,'R'],[4,2,'5'],[6,2,'R'],[8,4,'R'],[12,2,'5'],[14,2,'8']]},
    mel:{inst:'flute',density:.55,oct:74,min:2,scale:'dorian',legato:.95}},

  { id:'rockruso', es:'Rock ruso', ru:'Русский рок', icon:'⭐', bpm:136, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'LINN',
    progs:[['i','VI','III','VII'],['i','VII','VI','VII'],['i','iv','VII','III'],['i','III','VII','VI'],['i','i','VI','VII']],
    drums:{K:'x.......x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, drumVol:1.4, fill:true, crash:true,
    comp:{type:'power',inst:'distGuitar',hits:[[0,2,.9],[2,2,.7],[4,2,.8],[6,2,.7],[8,2,.9],[10,2,.7],[12,2,.8],[14,2,.7]],legato:.85},
    bass:{inst:'pickBass',pat:[[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'5'],[14,2,'8']]},
    mel:{inst:'cleanGuitar',density:.55,oct:69,min:2,scale:'diatonic',legato:.9}},

  { id:'numetal', es:'Nu metal', ru:'Ню-метал', icon:'⛓️', bpm:100, mode:'minor', flavor:'triad', kit:'acoustic',
    progs:[['i','i','bII','i'],['i','VI','bII','VII'],['i','i','VI','V'],['i','iv','bII','i']],
    drums:{K:'x..x..x...x.x...',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true, adapt16:true,
    comp:{type:'power',inst:'distGuitar',hits:[[0,1,1],[1,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],legato:.7},
    bass:{inst:'pickBass',pat:[[0,1,'R'],[1,1,'R'],[3,2,'R'],[6,1,'R'],[8,1,'R'],[10,1,'R'],[11,2,'R'],[14,2,'A']]},
    mel:{inst:'bell',density:.35,oct:72,min:2,scale:'diatonic',legato:.95}},

  { id:'chillstep', es:'Chillstep', ru:'Чиллстеп', icon:'🌌', bpm:140, mode:'minor', flavor:'seventh', kit:'e808', sampleKit:'Techno',
    progs:[['i','VI','III','VII'],['VI','VII','i','i'],['i','iv','VI','V'],['iv','VI','i','VII']],
    drums:{K:'x.........x.....',S:'........X.......',H:'x.x.x.x.x.x.x.x.',P:'..x...x...x...x.'}, rolls:true, drumVol:1.4, fill:false, crash:true, adapt16:true,
    comp:{type:'block',inst:'pad',hits:[[0,16,.75]]},
    bass:{inst:'bass808',pat:[[0,10,'R'],[10,6,'5']]},
    mel:{inst:'piano',density:.4,oct:76,min:2,scale:'diatonic',legato:1}},

  { id:'melodicdub', es:'Melodic dubstep', ru:'Мелодик-дабстеп', icon:'⚡', bpm:150, mode:'minor', flavor:'triad', kit:'e808', sampleKit:'Stark',
    progs:[['VI','VII','i','i'],['i','VI','III','VII'],['VI','VII','v','i'],['iv','VI','VII','i']],
    drums:{K:'x.........x.x...',S:'........X.......',H:'x.x.x.x.x.x.x.x.',O:'......x.......x.'}, rolls:true, drumVol:1.4, fill:true, crash:true,
    comp:{type:'block',inst:'synthLead',hits:[[0,2,.55],[2,2,.95],[4,2,.55],[6,2,.95],[8,2,.55],[10,2,.95],[12,2,.55],[14,2,.95]],legato:.85},
    bass:{inst:'synthBass',pat:[[0,6,'R'],[6,2,'R'],[8,4,'R'],[12,2,'8'],[14,2,'5']]},
    mel:{inst:'squareLead',density:.5,oct:76,min:2,scale:'diatonic',legato:.95}},

  { id:'ondedamore', es:'Волны любви (Onde d\'amore)', ru:'Волны любви', icon:'💞', bpm:76, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'Kit3', melType:3,
    progs:[['i','VI','III','VII'],['VI','III','VII','i'],['i','iv','VI','V'],['i','VI','iv','V7'],['VI','VII','III','i'],['i','VII','VI','VII']],
    drums:{K:'x.......x.......',R:'............x...',P:'..x...x...x...x.'}, fill:false, crash:false, drumVol:.5,
    comp:{type:'arp',inst:'piano',grid:2,seq:[0,1,2,3,2,1,2,1]},
    bass:{inst:'cello',pat:[[0,8,'R'],[8,8,'5']]},
    mel:{inst:'violin',density:.45,oct:74,min:2,scale:'diatonic',legato:1}},

  { id:'volny2', es:'Волны любви 2 · Крепость в полумраке', ru:'Волны любви 2 · Крепость в полумраке', icon:'🌘', bpm:76, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'acoustic-kit', melType:8,
    progs:[['i','bII','i','i'],['i','iv','i','bII'],['VI','iv','V','i'],['VI','VII','i','i'],['i','VII','VI','v'],['i','III','iv','bII']],
    drums:{K:'x.......x.......',S:'........X.......',T:'............x.x.',M:'..............x.'}, fill:false, crash:true, drumVol:.6,
    comp:{type:'block',inst:'strings',hits:[[0,8,.85],[8,8,.8]],legato:1},
    bass:{inst:'cello',pat:[[0,8,'R'],[8,6,'R'],[14,2,'5']]},
    mel:{inst:'choir',density:.4,oct:69,min:2,scale:'harmonic',legato:1}},

  { id:'volny3', es:'Волны любви 3 · Город без улыбок', ru:'Волны любви 3 · Город без улыбок', icon:'😶', bpm:104, mode:'minor', flavor:'triad', kit:'electro', sampleKit:'Techno', melType:5, trackVol:{bass:.55,melody:.95},
    progs:[['i','VI','III','V'],['i','VI','iv','v'],['i','VII','iv','i'],['i','V','iv','i'],['VI','VII','i','i'],['i','VI','iv','V']],
    drums:{K:'x...x...x...x...',C:'....x.......x...',O:'..x...x...x...x.',H:'x.x.x.x.x.x.x.x.'}, fill:false, crash:true, drumVol:1.1,
    comp:{type:'block',inst:'pluck',hits:[[2,1,.9],[3,1,.6],[6,1,.85],[7,1,.6],[10,1,.9],[11,1,.6],[14,1,.85],[15,1,.6]],legato:.6},
    bass:{inst:'synthBass',pat:[[0,2,'R'],[2,2,'8'],[4,2,'R'],[6,2,'8'],[8,2,'R'],[10,2,'8'],[12,2,'R'],[14,2,'5']]},
    mel:{inst:'piano',density:.55,oct:74,min:2,scale:'diatonic',legato:.9}},

  { id:'volny4', es:'Волны любви 4 · Нарисованный мир', ru:'Волны любви 4 · Нарисованный мир', icon:'🖍️', bpm:128, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'acoustic-kit', melType:3,
    progs:[['VI','iv','i','i'],['i','VI','ii°','V'],['iv','V','i','VI'],['i','VII','VI','V'],['VI','VII','i','i'],['VI','iv','VI','VII']],
    drums:{K:'x.......x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true, adapt16:true,
    comp:{type:'strum',inst:'cleanGuitar',hits:[[0,2,.95],[2,2,.7],[4,2,.85],[6,2,.7],[8,2,.95],[10,2,.7],[12,2,.85],[14,2,.7]],legato:.85},
    bass:{inst:'pickBass',pat:[[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'5'],[14,2,'8']]},
    mel:{inst:'synthLead',density:.55,oct:74,min:2,scale:'diatonic',legato:.9}},

  { id:'predch', es:'Предчувствие (tango, nu metal y rap)', ru:'Предчувствие', icon:'⚔️', bpm:98, mode:'minor', flavor:'triad', kit:'boombap', sampleKit:'Kit8', trackVol:{comp:1.1},
    progs:[['i','iv','bII','V'],['iv','VII','III','III'],['iv','bII','VII','I'],['i','VI','iv','V'],['i','iv','V7','i'],['i','VII','VI','V7']],
    drums:{K:'x......x..x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true,
    comp:{type:'power',inst:'distGuitar',hits:[[0,1,1],[4,1,.85],[8,1,1],[12,1,.85],[14,1,.7],[15,1,.6]],legato:.5},
    bass:{inst:'pickBass',pat:[[0,3,'R'],[4,2,'5'],[7,1,'R'],[8,2,'R'],[10,2,'R'],[12,2,'5'],[15,1,'A']]},
    mel:{inst:'bandoneon',density:.5,oct:72,min:1,scale:'harmonic',legato:.9}},

  { id:'rapmist', es:'Rap misterioso', ru:'Таинственный рэп', icon:'🕯️', bpm:86, mode:'minor', flavor:'triad', kit:'boombap',
    progs:[['i','i','bII','V'],['i','VI','iv','V7'],['i','VII','VI','V']],
    drums:{K:'x......x.x......',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',P:'..x...x...x...x.'}, swing:{a:.3,g:16}, fill:false, adapt16:true,
    comp:{type:'block',inst:'darkPad',hits:[[0,16,.7]]},
    bass:{inst:'bass808',pat:[[0,6,'R'],[7,1,'R'],[8,6,'5'],[14,2,'A']]},
    mel:{inst:'musicBox',density:.45,oct:76,min:2,scale:'diatonic',legato:.9}},

  { id:'rapmist2', es:'Rap misterioso 2 (Волны любви)', ru:'Таинственный рэп 2 (Волны любви)', icon:'🌊', bpm:80, mode:'minor', flavor:'triad', kit:'boombap', melType:3,
    progs:[['i','VI','III','VII'],['VI','III','VII','i'],['i','iv','VI','V'],['i','VI','iv','V7'],['VI','VII','III','i'],['i','VII','VI','VII']],
    drums:{K:'x......x..x.....',S:'........X.......',H:'x.x.x.x.x.x.x.x.',P:'..x...x...x...x.'}, swing:{a:.2,g:16}, rolls:true, fill:false, adapt16:true,
    comp:{type:'arp',inst:'piano',grid:2,seq:[0,1,2,3,2,1,2,1]},
    bass:{inst:'bass808',pat:[[0,7,'R'],[7,1,'R'],[10,6,'5']]},
    mel:{inst:'violin',density:.4,oct:74,min:2,scale:'diatonic',legato:1}},

  { id:'reggaetonit', es:'Reggaetón italiano romántico', ru:'Итальянский романтический реггетон', icon:'💘', bpm:90, mode:'minor', flavor:'triad', kit:'e808',
    progs:[['i','VI','III','VII'],['VI','VII','i','i'],['i','iv','VI','V'],['iv','VI','III','VII']],
    drums:{K:'x...x...x...x...',S:'...x..x....x..x.',H:'x.x.x.x.x.x.x.x.',P:'..x...x...x...x.'}, fill:false, crash:true, drumVol:.8,
    comp:{type:'arp',inst:'nylon',grid:2,seq:[0,1,2,3,2,1,2,1]},
    bass:{inst:'synthBass',pat:[[0,3,'R'],[3,3,'R'],[6,2,'5'],[8,3,'R'],[11,3,'R'],[14,2,'5']]},
    mel:{inst:'violin',density:.45,oct:72,min:1,scale:'diatonic',legato:1}},

  { id:'tonada', es:'Tonada mendocina', ru:'Мендосская тонада', icon:'🍇', bpm:96, mode:'major', flavor:'triad', kit:'soft', tri:true,
    progs:[['I','IV','V7','I'],['vi','ii','V7','I'],['I','V7','V7','I'],['I','I7','IV','V7']],
    drums:{K:'x.......x.......',R:'....x.......x...'}, fill:false, drumVol:.35,
    comp:{type:'strum',inst:'nylon',hits:[[0,4/3,1],[8/3,4/3,.6],[4,4/3,.85],[20/3,4/3,.6],[8,4/3,1],[32/3,4/3,.6],[12,4/3,.85],[44/3,4/3,.6]],legato:.8},
    bass:{inst:'upright',pat:[[0,4,'R'],[4,4,'5'],[8,4,'R'],[12,4,'5']]},
    mel:{inst:'violin',density:.5,oct:72,min:2,scale:'diatonic',legato:1}},

  { id:'flamenco', es:'Flamenco', ru:'Фламенко', icon:'🌺', bpm:112, mode:'minor', flavor:'triad', kit:'soft',
    progs:[['i','VII','VI','V'],['iv','i','VII','VI','V','V','V','V'],['i','VII','VI','V7'],['VI','V','VI','V']],
    drums:{K:'x..x...x..x.....',S:'....x.......x..x',C:'..x...x...x...x.'}, fill:false, drumVol:.75,
    comp:{type:'strum',inst:'nylon',hits:[[0,2,1],[3,1,.7],[4,2,.9],[6,2,.7],[8,2,1],[11,1,.7],[12,2,.9],[14,2,.75]],legato:.7},
    bass:{inst:'upright',pat:[[0,3,'R'],[3,1,'5'],[4,4,'R'],[8,3,'R'],[11,1,'5'],[12,4,'R']]},
    mel:{inst:'nylon',density:.6,oct:69,min:1,scale:'diatonic',legato:.95}},

  { id:'celta', es:'Celta', ru:'Кельтская', icon:'☘️', bpm:110, mode:'major', flavor:'triad', kit:'soft', tri:true,
    progs:[['I','bVII','IV','I'],['vi','IV','I','V'],['I','IV','I','V'],['I','bVII','I','bVII']],
    drums:{K:'x...x...x...x...',T:'........x.......',M:'....x.......x...'}, fill:false, drumVol:.6,
    comp:{type:'strum',inst:'steel',hits:[[0,4/3,1],[4/3,4/3,.55],[8/3,4/3,.7],[4,4/3,.9],[16/3,4/3,.55],[20/3,4/3,.7],[8,4/3,1],[28/3,4/3,.55],[32/3,4/3,.7],[12,4/3,.9],[40/3,4/3,.55],[44/3,4/3,.7]],legato:.85},
    bass:{inst:'upright',pat:[[0,4,'R'],[4,4,'5'],[8,4,'R'],[12,4,'5']]},
    mel:{inst:'whistle',density:.8,oct:74,min:1,scale:'diatonic',legato:.9}},

  { id:'rusa', es:'Música tradicional rusa', ru:'Русская народная музыка', icon:'🪆', bpm:120, mode:'minor', flavor:'triad', kit:'soft',
    progs:[['i','iv','V7','i'],['i','III','VII','III'],['iv','i','V7','i'],['i','VII','III','V7']],
    drums:{K:'x.......x.......',R:'....x.......x...',P:'x.x.x.x.x.x.x.x.'}, fill:false, drumVol:.5,
    comp:{type:'block',inst:'accordion',hits:[[2,2,.8],[6,2,.75],[10,2,.8],[14,2,.75]],legato:.6},
    bass:{inst:'upright',pat:[[0,2,'R'],[4,2,'5'],[8,2,'R'],[12,2,'5']]},
    mel:{inst:'balalaika',density:.65,oct:72,min:1,scale:'diatonic',legato:.9}},

  { id:'serbia', es:'Serbia', ru:'Сербия', icon:'🎺', bpm:140, mode:'minor', flavor:'triad', kit:'acoustic',
    progs:[['i','iv','V7','i'],['i','VII','VI','V7'],['iv','i','V7','i'],['i','i','iv','V7']],
    drums:{K:'x...x...x...x...',S:'..x...x...x...x.',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true,
    comp:{type:'block',inst:'bandoneon',hits:[[2,2,.85],[6,2,.8],[10,2,.85],[14,2,.8]],legato:.6},
    bass:{inst:'tuba',pat:[[0,2,'R'],[4,2,'5'],[8,2,'R'],[12,2,'5']]},
    mel:{inst:'trumpet',density:.65,oct:72,min:1,scale:'diatonic',legato:.9}},
  { id:'fado', es:'Fado portugués', ru:'Португальское фаду', icon:'⚓', bpm:76, mode:'minor', flavor:'triad', kit:'soft',
    progs:[['i','V7','V7','i'],['i','iv','V7','i'],['iv','i','V7','i'],['i','VII','III','V7'],['i','i','iv','iv','V7','V7','i','i']],
    drums:{}, fill:false, crash:false,
    comp:{type:'block',inst:'nylon',hits:[[4,2,.8],[7,1,.45],[12,2,.8],[15,1,.45]],legato:.8},
    bass:{inst:'upright',pat:[[0,4,'R'],[8,3,'5'],[11,1,'R'],[12,4,'5']]},
    mel:{inst:'portGuitar',density:.5,oct:72,min:1,scale:'diatonic',legato:.95}},
  { id:'medieval', es:'Música medieval florentina', ru:'Флорентийская средневековая музыка', icon:'🏰', bpm:84, mode:'minor', flavor:'fifths', kit:'soft', tri:true, sampleKit:'synth',
    progs:[['i','VII','i','i'],['i','i','VII','VII'],['i','v','VII','i'],['III','VII','i','i'],['i','VII','v','i']],
    drums:{K:'x.......x.......',M:'....x.......x...'}, fill:false, drumVol:.5,
    comp:{type:'strum',inst:'dulcimer',hits:[[0,4/3,1],[8/3,4/3,.6],[4,4/3,.8],[20/3,4/3,.6],[8,4/3,1],[32/3,4/3,.6],[12,4/3,.8],[44/3,4/3,.6]],legato:.9},
    bass:{inst:'cello',pat:[[0,16,'R']]},
    mel:{inst:'recorder',density:.6,oct:74,min:2,scale:'dorian',legato:.92}},

  { id:'mistero', es:'Mistero veneziano', ru:'Венецианская тайна', icon:'🎭', bpm:100, mode:'minor', flavor:'triad', kit:'electro', sampleKit:'Techno', trackVol:{comp:1.1,bass:.65},
    progs:[['i','iv','VII','III'],['i','iv','V','i'],['i','v','iv','i'],['i','V','i','V'],['i','VI','VII','i']],
    drums:{K:'x...x...x...x...',C:'....x.......x...',S:'..........g...g.',O:'..x...x...x...x.',P:'x.xxx.xxx.xxx.xx'}, fill:true, crash:true,
    comp:{type:'block',inst:'strings',hits:[[0,1,1],[3,1,.7],[4,1,.9],[6,1,.8],[8,1,1],[9,1,.7],[12,1,.9],[13,1,.8]],legato:.5},
    bass:{inst:'synthBass',pat:[[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'5'],[14,2,'8']]},
    mel:{inst:'piano',density:.5,oct:72,min:1,scale:'harmonic',legato:.95}},
  { id:'numisterio', es:'Nu misterio turco', ru:'Турецкая ню-мистерия', en:'Turkish nu mystery', icon:'🧿', bpm:96, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'acoustic-kit',
    progs:[['I','bII','I','I'],['I','bII','iv','I'],['iv','bII','I','I'],['I','I','bII','bII'],['I','iv','bII','I']],
    drums:{K:'x..x..x...x.x...',S:'....X.......X...',R:'..x...x.....x.x.'}, fill:true, crash:true,
    comp:{type:'power',inst:'distGuitar',hits:[[0,1,1],[1,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],legato:.7},
    bass:{inst:'pickBass',pat:[[0,1,'R'],[1,1,'R'],[3,2,'R'],[6,1,'R'],[8,1,'R'],[10,1,'R'],[11,2,'R'],[14,2,'A']]},
    mel:{inst:'saz',density:.6,oct:69,min:1,scale:'hicaz',legato:.95}},

  { id:'poptr', es:'Pop turco', ru:'Турецкий поп', en:'Turkish pop', tr:'Türk popu', icon:'🌷', bpm:118, mode:'minor', flavor:'triad', kit:'e808', sampleKit:'Techno', drumVol:1.1,
    progs:[['i','iv','VII','III'],['i','VII','VI','V'],['i','iv','V','i'],['VI','VII','i','i'],['i','VI','iv','V']],
    drums:{K:'x.......x.x.....',C:'....x.......x...',R:'..x...x.....x.x.',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true,
    comp:{type:'block',inst:'strings',hits:[[0,1,1],[3,1,.8],[6,1,.9],[8,1,1],[11,1,.8],[14,1,.9]],legato:.5},
    bass:{inst:'synthBass',pat:[[0,3,'R'],[3,3,'R'],[6,2,'5'],[8,3,'R'],[11,3,'R'],[14,2,'8']]},
    mel:{inst:'violin',density:.55,oct:72,min:2,scale:'harmonic',legato:.92}},

  { id:'arabesk', es:'Arabesk turco', ru:'Турецкий арабеск', en:'Turkish arabesk', tr:'Arabesk', icon:'🌙', bpm:84, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'Kit3', drumVol:.75, trackVol:{comp:.9},
    progs:[['i','iv','V','i'],['i','VII','VI','V'],['iv','V','i','i'],['i','bII','V','i'],['i','iv','VII','III']],
    drums:{K:'x.......x.......',R:'..x...x.....x...',T:'..........x...x.'}, fill:false,
    comp:{type:'block',inst:'strings',hits:[[0,2,1],[4,2,.8],[8,2,1],[12,2,.8]],legato:.6},
    bass:{inst:'fretless',pat:[[0,4,'R'],[6,2,'5'],[8,4,'R'],[14,2,'5']]},
    mel:{inst:'saz',density:.55,oct:69,min:1,scale:'hicaz',legato:.95}},

  { id:'rockfin', es:'Rock finlandés', ru:'Финский рок', icon:'🦢', bpm:168, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'acoustic-kit', melType:4, trackVol:{drums:.7},
    progs:[['i','VI','VII','i'],['i','iv','V','i'],['VI','VII','i','i'],['i','VII','VI','V'],['i','VI','III','VII']],
    drums:{K:'x.x.x.x.x.x.x.x.',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true, adapt16:true, drumVol:1.1,
    comp:{type:'power',inst:'distGuitar',hits:[[0,1,1],[1,1,.6],[2,2,.8],[4,1,.95],[5,1,.6],[6,2,.8],[8,1,1],[9,1,.6],[10,2,.8],[12,1,.95],[13,1,.6],[14,2,.8]],legato:.85},
    bass:{inst:'pickBass',pat:[[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'R'],[14,2,'R']]},
    mel:{inst:'synthLead',density:.7,oct:74,min:1,scale:'harmonic',legato:.9}},

  { id:'rocknor', es:'Rock noruego', ru:'Норвежский рок', icon:'🏔️', bpm:118, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'acoustic-kit',
    progs:[['i','VI','VII','i'],['i','VII','VI','VII'],['VI','III','VII','i'],['i','v','VI','VII'],['i','III','VII','VI']],
    drums:{K:'x..x..x.x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true,
    comp:{type:'power',inst:'distGuitar',hits:[[0,4,1],[4,3,.85],[7,1,.6],[8,4,.95],[12,2,.8],[14,2,.7]],legato:.95},
    bass:{inst:'pickBass',pat:[[0,3,'R'],[3,1,'R'],[4,4,'R'],[8,3,'R'],[11,1,'R'],[12,4,'5']]},
    mel:{inst:'fiddle',density:.5,oct:72,min:2,scale:'dorian',legato:.95}},

  { id:'andina', es:'Música andina', ru:'Андская музыка', icon:'🦙', bpm:104, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'synth',
    progs:[['i','III','VII','i'],['III','VII','i','i'],['i','iv','III','i'],['i','VII','III','V'],['III','VII','iv','i']],
    drums:{K:'x...x...x...x...',T:'..xx..xx..xx..xx'}, fill:false, drumVol:.6,
    comp:{type:'strum',inst:'charango',hits:[[0,2,1],[2,1,.6],[3,1,.6],[4,2,.9],[6,1,.6],[7,1,.6],[8,2,1],[10,1,.6],[11,1,.6],[12,2,.9],[14,1,.6],[15,1,.6]],legato:.7},
    bass:{inst:'upright',pat:[[0,3,'R'],[3,1,'5'],[4,4,'5'],[8,3,'R'],[11,1,'5'],[12,4,'5']]},
    mel:{inst:'quena',density:.55,oct:74,min:2,scale:'penta',legato:.95}},

  { id:'ska', es:'Ska español', ru:'Испанский ска', icon:'🎺', bpm:168, mode:'minor', flavor:'triad', kit:'acoustic', sampleKit:'acoustic-kit', trackVol:{melody:.5},
    progs:[['i','VII','VI','VII'],['i','iv','V','i'],['i','VI','VII','i'],['i','VII','VI','V']],
    drums:{K:'x.......x.......',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.'}, fill:true, crash:true, adapt16:true,
    comp:{type:'block',inst:'cleanGuitar',hits:[[2,1,.95],[6,1,.9],[10,1,.95],[14,1,.9]],legato:.35},
    bass:{inst:'pickBass',pat:[[0,2,'R'],[2,2,'8'],[4,2,'5'],[6,2,'8'],[8,2,'R'],[10,2,'8'],[12,2,'5'],[14,2,'A']]},
    mel:{inst:'trumpet',density:.55,oct:69,min:2,scale:'diatonic',legato:.85}},

  { id:'chacarera', es:'Chacarera argentina', ru:'Аргентинская чакарера', icon:'🪘', bpm:108, mode:'minor', flavor:'triad', kit:'soft', sampleKit:'synth', tri:true, trackVol:{comp:.5},
    progs:[['i','iv','V7','i'],['i','V7','V7','i'],['iv','i','V7','i'],['i','VII','III','V7'],['i','i','iv','V7']],
    drums:{K:'x.....x.....',R:'..x.x...x.x.',T:'...........x'}, fill:false, drumVol:.7,
    comp:{type:'strum',inst:'nylon',hits:[[0,4/3,1],[4/3,4/3,.55],[8/3,4/3,.75],[4,4/3,.9],[16/3,4/3,.55],[20/3,4/3,.75],[8,4/3,1],[28/3,4/3,.55],[32/3,4/3,.75],[12,4/3,.9],[40/3,4/3,.55],[44/3,4/3,.75]],legato:.8},
    bass:{inst:'upright',pat:[[0,4,'R'],[4,4,'5'],[8,4,'R'],[12,4,'5']]},
    mel:{inst:'violin',density:.6,oct:72,min:2,scale:'diatonic',legato:.95}},

  { id:'popfr', es:'Pop oscuro francés', ru:'Французский мрачный поп', icon:'🥀', bpm:116, mode:'minor', flavor:'triad', kit:'electro', sampleKit:'LINN', melType:8, trackVol:{bass:.55},
    progs:[['i','VI','III','VII'],['i','iv','VI','V'],['i','VI','VII','i'],['iv','i','VII','III'],['i','III','VI','V'],['VI','VII','i','i']],
    drums:{K:'x.......x.x.....',S:'....X.......X...',H:'x.x.x.x.x.x.x.x.',P:'..x...x...x...x.'}, fill:true, crash:true, drumVol:1.2,
    comp:{type:'arp',inst:'pluck',grid:1,seq:[0,1,2,3,2,1,2,3]},
    bass:{inst:'synthBass',pat:[[0,2,'R'],[2,2,'R'],[4,2,'8'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'8'],[14,2,'5']]},
    mel:{inst:'strings',density:.45,oct:72,min:2,scale:'harmonic',legato:1}},

  { id:'popsa', es:'Popsa (pop ruso)', ru:'Попса', icon:'💃', bpm:124, mode:'minor', flavor:'triad', kit:'e808', sampleKit:'Techno',
    progs:[['i','iv','VII','III'],['i','VI','VII','i'],['i','iv','V','i'],['VI','VII','i','i'],['i','VI','III','VII']],
    drums:{K:'x...x...x...x...',C:'....x.......x...',O:'..x...x...x...x.',H:'x.x.x.x.x.x.x.x.'}, fill:false, crash:true, drumVol:1.2,
    comp:{type:'block',inst:'strings',hits:[[0,8,.8],[8,8,.8]],legato:1},
    bass:{inst:'synthBass',pat:[[2,2,'R'],[6,2,'R'],[10,2,'R'],[14,2,'8']]},
    mel:{inst:'synthLead',density:.55,oct:74,min:2,scale:'diatonic',legato:.9}},
];

/* ---------- Acordes por modo: [semitonos desde la tónica, calidad] ---------- */
const CHORDS = {
  major: { 'I':[0,'maj'],'ii':[2,'min'],'iii':[4,'min'],'IV':[5,'maj'],'V':[7,'maj'],'vi':[9,'min'],'vii°':[11,'dim'],
           'V7':[7,'7'],'I7':[0,'7'],'IV7':[5,'7'],'II7':[2,'7'],'III7':[4,'7'],'VI7':[9,'7'],
           'iv':[5,'min'],'bIII':[3,'maj'],'bVI':[8,'maj'],'bVII':[10,'maj'],'Isus4':[0,'sus4'],'Vsus4':[7,'sus4'] },
  minor: { 'i':[0,'min'],'ii°':[2,'dim'],'III':[3,'maj'],'iv':[5,'min'],'v':[7,'min'],'V':[7,'maj'],'V7':[7,'7'],
           'VI':[8,'maj'],'VII':[10,'maj'],'IV':[5,'maj'],'bII':[1,'maj'],'i7':[0,'m7'],'iv7':[5,'m7'],'v7':[7,'m7'],
           'vii°':[11,'dim'],'I':[0,'maj'] }
};
/* conversión mayor <-> menor al cambiar el modo */
const MODE_MAP = {
  toMinor:{'I':'i','ii':'ii°','iii':'III','IV':'iv','V':'V','vi':'VI','vii°':'VII','V7':'V7','I7':'i7','IV7':'iv7','II7':'ii°','III7':'III','VI7':'VI','iv':'iv','bIII':'III','bVI':'VI','bVII':'VII','Isus4':'i','Vsus4':'V'},
  toMajor:{'i':'I','ii°':'ii','III':'bIII','iv':'IV','v':'V','V':'V','V7':'V7','VI':'bVI','VII':'bVII','IV':'IV','bII':'ii','i7':'I','iv7':'IV','v7':'V7','vii°':'vii°','I':'I'}
};
/* transiciones para acordes al azar */
const MARKOV = {
  major:{'I':['IV','V','vi','ii','iii'],'ii':['V','V7','IV'],'iii':['vi','IV'],'IV':['I','V','ii','vi'],'V':['I','vi','IV'],'V7':['I','vi'],'vi':['IV','ii','V','iii']},
  minor:{'i':['iv','VI','VII','III','v'],'iv':['i','V7','VII','VI'],'VI':['VII','iv','III','V'],'VII':['III','i','VI'],'III':['VI','iv','VII'],'V7':['i','VI'],'V':['i','VI'],'v':['i','VI']}
};

/* ---------- Instrumentos (síntesis Web Audio) ---------- */
const MELODIC = ['piano','epiano','organ','strings','pad','darkPad','choir','synthLead','squareLead','pluck',
  'nylon','steel','portGuitar','saz','charango','cleanGuitar','distGuitar','harp','celticHarp','gusli','balalaika','harpsichord','dulcimer','clav','brass','trumpet','trombone','sax','clarinet','oboe','recorder',
  'flute','quena','panFlute','whistle','bagpipe','bandoneon','accordion','harmonica','violin','fiddle','cello',
  'bell','musicBox','marimba','vibraphone'];
const BASSES = ['fingerBass','pickBass','slapBass','fretless','upright','cello','tuba','synthBass','bass808'];

const INST_NAMES = {
  piano:['Piano','Фортепиано'], epiano:['Piano eléctrico','Электропиано'], organ:['Órgano','Орган'], strings:['Cuerdas','Струнные'],
  pad:['Colchón (pad)','Пэд'], darkPad:['Pad oscuro','Тёмный пэд'], synthLead:['Sinte lead','Синт-лид'], squareLead:['Lead cuadrado','Квадратный лид'],
  pluck:['Pluck','Плак'], nylon:['Guitarra criolla','Нейлоновая гитара'], steel:['Guitarra acústica','Акустическая гитара'],
  cleanGuitar:['Guitarra limpia','Чистая гитара'], distGuitar:['Guitarra distorsionada','Гитара с перегрузом'], clav:['Clavinet','Клавинет'],
  brass:['Metales','Духовые'], bandoneon:['Bandoneón','Бандонеон'], flute:['Flauta','Флейта'], sax:['Saxo','Саксофон'],
  violin:['Violín','Скрипка'], balalaika:['Balalaika','Балалайка'], recorder:['Flauta dulce','Блокфлейта'], dulcimer:['Salterio','Псалтерий'], harpsichord:['Clavecín','Клавесин'], portGuitar:['Guitarra portuguesa','Португальская гитара'], quena:['Quena','Кена'], saz:['Bağlama (saz)','Баглама (саз)'], charango:['Charango','Чаранго'], bell:['Campanas','Колокольчики'], musicBox:['Caja de música','Музыкальная шкатулка'], marimba:['Marimba','Маримба'],
  fingerBass:['Bajo eléctrico','Бас-гитара'], pickBass:['Bajo con púa','Бас медиатором'], synthBass:['Bajo sintetizado','Синт-бас'],
  bass808:['Bajo 808','Бас 808'], upright:['Contrabajo','Контрабас'],
  trumpet:['Trompeta','Труба'], trombone:['Trombón','Тромбон'], accordion:['Acordeón / bayán','Аккордеон / баян'], cello:['Violonchelo','Виолончель'],
  harp:['Arpa','Арфа'], celticHarp:['Arpa celta','Кельтская арфа'], gusli:['Gusli','Гусли'], choir:['Coro','Хор'], panFlute:['Flauta de pan / zampoña','Флейта Пана'], whistle:['Silbato irlandés','Вистл'],
  bagpipe:['Gaita','Волынка'], fiddle:['Violín folk','Народная скрипка'], harmonica:['Armónica','Губная гармошка'], vibraphone:['Vibráfono','Вибрафон'],
  clarinet:['Clarinete','Кларнет'], oboe:['Oboe','Гобой'], tuba:['Tuba','Туба'], slapBass:['Bajo slap','Слэп-бас'], fretless:['Bajo fretless','Безладовый бас'],
  drums:['Batería','Ударные']
};

/* kits de batería: 'synth' = sintetizada según el estilo; el resto son grabaciones */
const DRUM_KITS = { synth:['Sintetizada','Синтезированные'], 'acoustic-kit':['Acústica','Акустическая'], Kit3:['Acústica suave','Мягкая акустика'],
  Kit8:['Boom bap','Бум-бэп'], LINN:['LinnDrum (años 80)','LinnDrum (80-е)'], CR78:['CR-78 (vintage)','CR-78 (винтаж)'],
  Techno:['Electrónica','Электронная'], Stark:['Electrónica dura','Жёсткая электронная'], R8:['Roland R-8','Roland R-8'],
  KPR77:['KPR-77 (analógica)','KPR-77 (аналоговая)'], '4OP-FM':['FM (sintética)','FM (синтетическая)'],
  'XG-Standard':['Estilo XG estándar','XG стандартная'], 'XG-Room':['Estilo XG sala','XG комнатная'] };
/* kit grabado por defecto según el tipo de batería del estilo */
const KIT_DEFAULT = { acoustic:'acoustic-kit', soft:'Kit3', brush:'synth', electro:'Techno', e808:'KPR77', boombap:'Kit8', lofi:'Kit3' };

/* diseños de la interfaz */
const THEMES = { night:['Noche (original)','Ночь (оригинал)'], pro:['Profesional','Профессиональный'], romantic:['Romántico','Романтический'],
  waves:['Ondas de amor','Волны любви'], tchaikovsky:['Tchaikovsky','Чайковский'] };

const KEY_NAMES = {
  es:['Do','Do♯','Re','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'],
  ru:['До','До♯','Ре','Ми♭','Ми','Фа','Фа♯','Соль','Ля♭','Ля','Си♭','Си']
  ,tr:['Do','Do♯','Re','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si']
};

/* ---------- Textos ES / RU ---------- */
const I18N = {
  es:{
    nameA:'Luis Fader', nameB:'Gran Compositor', appName:'Luis Fader Gran Compositor',
    subtitle:'Generador de música: melodía, acordes, bajo y batería',
    helpTitle:'Instrucciones fáciles',
    help:[
      'Elegí un <b>estilo</b>. El tempo, los acordes y los instrumentos se cargan solos.',
      'Elegí la <b>tonalidad</b> y el <b>tempo</b>. Los ritmos se adaptan solos a la velocidad.',
      'Cambiá los <b>acordes</b> tocando cada compás, o probá «Progresión del estilo» y «Acordes al azar».',
      '¿Sin ideas? Tocá <b>🪄 Magia</b>: mezcla al azar todos los estilos (por ejemplo, batería de reggaetón con bajo de tango y melodía de fado). Cada pista tiene su propio <b>🪄</b> para cambiar solo esa pista, y <b>↩</b> para volver a la anterior si te gustaba más.',
      'En <b>Armar la canción</b> guardá partes (intro, estrofa, estribillo, puente, outro), pegalas en orden y bajá la canción entera en MP3. Con <b>💾</b> guardás el proyecto para seguir otro día. Tocá <b>▶</b> para escuchar. En la melodía elegí uno de los <b>12 tipos</b> (cantable, en olas, gancho, sincopada…). Con <b>🎲</b> creás otra versión de una sola pista.',
      'Cuando te guste, tocá <b>Crear MP3</b>. Después podés <b>descargarla</b> o <b>enviarla</b> a otra app (o creá un <b>MIDI</b> para seguir editándola).'
    ],
    sStyle:'Estilo', sKeyTempo:'Tonalidad y tempo', sChords:'Acordes', sTracks:'Pistas', sExport:'Exportar',
    key:'Tonalidad', mode:'Modo', major:'Mayor', minor:'Menor', bars:'Compases', meter:'Compás',
    tempo:'Tempo', styleTempo:'Tempo del estilo',
    styleProg:'Progresión del estilo', randomProg:'Acordes al azar',
    chordHint:'Tocá un compás para elegir otro acorde. Podés combinar los acordes como quieras.',
    melody:'Melodía', comp:'Acompañamiento (acordes)', bass:'Bajo', drums:'Batería',
    instrument:'Instrumento', volume:'Volumen', mute:'Silenciar', regen:'Nueva',
    generateAll:'Generar todo', magic:'Magia', rhythmOf:'ritmo de', undo:'Volver a la anterior', trackMagicHint:'Cambia solo esta pista con un estilo al azar', play:'Reproducir', stop:'Parar', loop:'Repetir',
    ending:'Agregar final (acorde de cierre)', mp3:'Crear MP3', midi:'Crear MIDI', wav:'Crear WAV',
    download:'Descargar', share:'Enviar a otra app',
    shareNo:'Este navegador no puede enviar archivos directo a otras apps, así que se descargó. Abrí la app que quieras y adjuntá el archivo descargado. (En el celular el botón «Enviar» abre la lista de apps directamente.)',
    rendering:'Grabando el audio…', encoding:'Creando el MP3…', ready:'¡Listo! Se descargó',
    mp3fail:'No se pudo cargar el codificador MP3 (hace falta internet). Te bajo el archivo en WAV.',
    adaptTitle:'Adaptación al tempo',
    a_h16:'hi-hat en semicorcheas', a_h8:'hi-hat en corcheas', a_h4:'hi-hat en negras', a_k8:'doble bombo en corcheas',
    a_m16:'melodía con semicorcheas', a_m8:'melodía en corcheas', a_m4:'melodía con notas largas',
    a_arp8:'arpegio en corcheas', a_bass:'bajo simplificado', a_none:'ritmo original del estilo',
    footer:'Hecho para Luis Fader · todo se genera en tu navegador',
    roman:'Grado', melType:'Tipo de melodía', toMelodico:'Terminar en Melódico', toMelodicoHint:'La canción pasa entera, como una sola pista, a «Melódico», donde le dibujás tu melodía encima y después la guardás en MP3.', toVoz:'Grabar la voz', toVozHint:'La canción pasa entera, como una sola pista, al «Estudio de voz»: ahí grabás tu voz encima con el micrófono y guardás todo en MP3.', vozLink:'Voz', cajaLink:'Caja musical',pianoLink:'Aprendé piano',boxLink:'Bit-box', variants:'variantes', varHint:'Cada variante tiene el carácter de una corriente del estilo (clima, tempo, instrumentos y ritmo). Los nombres de artistas son inventados y la música se crea siempre de cero: no se copia ninguna canción.',
    dTitle:'Creá tu propia melodía', dHint:'Dibujá las notas con el lápiz (tocá una nota para borrarla). Las filas resaltadas son las de la tonalidad elegida arriba. Cuando esté lista, tocá «Adaptar» y se le agregan acompañamiento, bajo y batería del estilo elegido.',
    dBars:'Compases', dLen:'Duración de la nota', dLens:['1/16 (semicorchea)','1/8 (corchea)','1/4 (negra)','1/2 (blanca)','1 (redonda)'],
    dPen:'Lápiz', dErase:'Goma', dMove:'Mover', dUndo:'Deshacer', dClear:'Borrar todo', dImport:'Traer la melodía de arriba',
    dPlay:'Escuchar', dStop:'Parar', dAdapt:'Adaptar: agregar las otras pistas', dMp3:'MP3 de mi melodía', dMidi:'MIDI de mi melodía',
    dEmpty:'Primero dibujá algunas notas con el lápiz.', dClearQ:'¿Borrar todas las notas?', dDetected:'Tonalidad detectada:',
    dAdapted:'Tu melodía ya está arriba con acompañamiento, bajo y batería. Si cambiás de estilo, tu melodía se mantiene.', dYours:'tu melodía',
    dUnify:'Unir mis partes en una canción', dUnifyHint:'Elegí arriba la parte (intro, estrofa, estribillo, puente, outro) y dibujá su melodía; no hace falta usarlas todas. Después tocá este botón: todas las partes se ponen en la misma tonalidad, se les agregan acordes, bajo y batería, y se ordenan en «Armar la canción», donde podés cambiar el orden y bajar la canción en MP3 o MIDI.',
    dUnified:'tus partes ya están en «Armar la canción»: cambiá el orden si querés y bajala en MP3 o MIDI.', trackStyle:'Estilo de esta pista', mainStyle:'principal',
    toEditor:'Abrir en el editor MIDI', toEditorHint:'Pasa la canción (melodía, acordes, bajo y batería) a Luis Fader Música Compositor para cambiar notas, agregar pistas o escribirla en partitura.',
    editorOffline:'Se descargó el archivo .mid. Abrilo en el editor MIDI con «Abrir .mid» (el envío directo funciona en la página publicada).',
    bank:'Banco de sonidos', bankReal:'Grabado (instrumentos reales)', bankXG:'Estilo XG (GeneralUser GS)', bankSynth:'Sintetizado (clásico)', kit:'Kit',
    loadingSounds:'Cargando sonidos…', soundsReady:'Sonidos grabados listos', soundsFail:'No se pudieron cargar algunos sonidos grabados; se usa el sintetizador.'
  },
  ru:{
    nameA:'Луис Фадер', nameB:'Великий Композитор', appName:'Луис Фадер Великий Композитор',
    subtitle:'Генератор музыки: мелодия, аккорды, бас и ударные',
    helpTitle:'Простая инструкция',
    help:[
      'Выберите <b>стиль</b>. Темп, аккорды и инструменты подставятся сами.',
      'Выберите <b>тональность</b> и <b>темп</b>. Ритмы сами подстраиваются под скорость.',
      'Меняйте <b>аккорды</b>, нажимая на такт, или попробуйте «Прогрессия стиля» и «Случайные аккорды».',
      'Нет идей? Нажмите <b>🪄 Магия</b> — она случайно смешивает все стили (например, ударные реггетона, бас танго и мелодию фаду). У каждой дорожки есть своя <b>🪄</b>, чтобы менять только её, и <b>↩</b>, чтобы вернуть предыдущий вариант.',
      'В разделе <b>Собрать песню</b> сохраняйте части (интро, куплет, припев, бридж, аутро), ставьте их по порядку и скачивайте всю песню в MP3. Кнопка <b>💾</b> сохраняет проект, чтобы продолжить в другой день. Нажмите <b>▶</b>, чтобы послушать. Для мелодии выберите один из <b>12 типов</b> (напевная, волнами, цепляющий мотив, синкопы…). Кнопка <b>🎲</b> создаёт новый вариант одной дорожки.',
      'Когда понравится — нажмите <b>Создать MP3</b>. Потом можно <b>скачать</b> файл или <b>отправить</b> его в другое приложение (или создайте <b>MIDI</b>, чтобы редактировать дальше).'
    ],
    sStyle:'Стиль', sKeyTempo:'Тональность и темп', sChords:'Аккорды', sTracks:'Дорожки', sExport:'Экспорт',
    key:'Тональность', mode:'Лад', major:'Мажор', minor:'Минор', bars:'Такты', meter:'Размер',
    tempo:'Темп', styleTempo:'Темп стиля',
    styleProg:'Прогрессия стиля', randomProg:'Случайные аккорды',
    chordHint:'Нажмите на такт, чтобы выбрать другой аккорд. Аккорды можно сочетать как угодно.',
    melody:'Мелодия', comp:'Аккомпанемент (аккорды)', bass:'Бас', drums:'Ударные',
    instrument:'Инструмент', volume:'Громкость', mute:'Без звука', regen:'Заново',
    generateAll:'Создать всё', magic:'Магия', rhythmOf:'ритм:', undo:'Вернуть предыдущую', trackMagicHint:'Меняет только эту дорожку случайным стилем', play:'Играть', stop:'Стоп', loop:'Повтор',
    ending:'Добавить концовку (финальный аккорд)', mp3:'Создать MP3', midi:'Создать MIDI', wav:'Создать WAV',
    download:'Скачать', share:'Отправить в приложение',
    shareNo:'Этот браузер не умеет отправлять файлы напрямую в приложения, поэтому файл скачан. Откройте нужное приложение и прикрепите скачанный файл. (На телефоне кнопка «Отправить» сразу открывает список приложений.)',
    rendering:'Записываю звук…', encoding:'Создаю MP3…', ready:'Готово! Файл скачан',
    mp3fail:'Не удалось загрузить MP3-кодировщик (нужен интернет). Скачиваю файл в WAV.',
    adaptTitle:'Подстройка под темп',
    a_h16:'хай-хэт шестнадцатыми', a_h8:'хай-хэт восьмыми', a_h4:'хай-хэт четвертями', a_k8:'двойная бочка восьмыми',
    a_m16:'мелодия с шестнадцатыми', a_m8:'мелодия восьмыми', a_m4:'мелодия длинными нотами',
    a_arp8:'арпеджио восьмыми', a_bass:'упрощённый бас', a_none:'исходный ритм стиля',
    footer:'Сделано для Луиса Фадера · всё создаётся прямо в браузере',
    roman:'Ступень', melType:'Тип мелодии', toMelodico:'Закончить в «Мелодике»', toMelodicoHint:'Песня целиком, одной дорожкой, переходит в «Мелодику»: там поверх неё рисуется ваша мелодия, а потом всё сохраняется в MP3.', toVoz:'Записать голос', toVozHint:'Песня целиком, одной дорожкой, переходит в «Студию голоса»: там вы записываете поверх неё свой голос с микрофона и сохраняете всё в MP3.', vozLink:'Голос', cajaLink:'Музыкальная коробка',pianoLink:'Учись играть',boxLink:'Бит-бокс', variants:'варианты', varHint:'У каждого варианта свой характер внутри стиля (настроение, темп, инструменты и ритм). Имена артистов вымышлены, а музыка всегда создаётся заново: ни одна песня не копируется.',
    dTitle:'Создай свою мелодию', dHint:'Рисуйте ноты карандашом (нажмите на ноту, чтобы стереть её). Подсвечены строки тональности, выбранной выше. Когда мелодия готова, нажмите «Подогнать» — добавятся аккомпанемент, бас и ударные выбранного стиля.',
    dBars:'Такты', dLen:'Длительность ноты', dLens:['1/16 (шестнадцатая)','1/8 (восьмая)','1/4 (четверть)','1/2 (половинная)','1 (целая)'],
    dPen:'Карандаш', dErase:'Ластик', dMove:'Двигать', dUndo:'Отменить', dClear:'Стереть всё', dImport:'Взять мелодию сверху',
    dPlay:'Слушать', dStop:'Стоп', dAdapt:'Подогнать: добавить остальные дорожки', dMp3:'MP3 моей мелодии', dMidi:'MIDI моей мелодии',
    dEmpty:'Сначала нарисуйте несколько нот карандашом.', dClearQ:'Стереть все ноты?', dDetected:'Определена тональность:',
    dAdapted:'Ваша мелодия уже наверху с аккомпанементом, басом и ударными. Если сменить стиль, мелодия сохранится.', dYours:'ваша мелодия',
    dUnify:'Собрать мои части в песню', dUnifyHint:'Выберите часть (интро, куплет, припев, бридж, аутро) и нарисуйте её мелодию; использовать все части не обязательно. Затем нажмите эту кнопку: все части приводятся к одной тональности, получают аккорды, бас и ударные и выстраиваются в «Собрать песню», где можно поменять порядок и скачать песню в MP3 или MIDI.',
    dUnified:'ваши части уже в «Собрать песню»: при желании поменяйте порядок и скачайте в MP3 или MIDI.', trackStyle:'Стиль этой дорожки', mainStyle:'основной',
    toEditor:'Открыть в MIDI-редакторе', toEditorHint:'Передаёт песню (мелодию, аккорды, бас и ударные) в Luis Fader Музыка Композитор, чтобы менять ноты, добавлять дорожки или записать её нотами.',
    editorOffline:'Файл .mid скачан. Откройте его в MIDI-редакторе через «Открыть .mid» (прямая передача работает на опубликованной странице).',
    bank:'Банк звуков', bankReal:'Записанные (настоящие инструменты)', bankXG:'В стиле XG (GeneralUser GS)', bankSynth:'Синтезированные (классика)', kit:'Набор',
    loadingSounds:'Загружаю звуки…', soundsReady:'Записанные звуки готовы', soundsFail:'Не удалось загрузить часть записанных звуков; используется синтезатор.'
  }
};
