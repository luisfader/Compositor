/* Luis Fader · Caja musical (caja.html)
   Cuadrados con loops en cinco estilos: Nu metal, Nu rock anatolio, Chillstep, Rap apocalíptico y Luis Fader.
   Los loops entran al empezar el compás siguiente; las partes melódicas siguen los acordes del estilo.
   El estilo «Luis Fader» usa loops de 4 compases sacados de los MIDIs de Luis (luisdata.js) con sonidos Estilo XG.
   Motor de sonido basado en box.js (Бит-бокс). */
'use strict';
{
const $=id=>document.getElementById(id);
const BASS_INST=['fingerBass','pickBass','synthBass','upright','tuba','slapBass','fretless'];
const REL={piano:.6,epiano:.6,nylon:.5,harp:.8,bell:1.2,musicBox:1,pad:.9,darkPad:1,strings:.6,choir:.6,violin:.35,bandoneon:.25,accordion:.25,flute:.3,panFlute:.4,vibraphone:1,cello:.4};
const TRIM={flute:4,panFlute:5,accordion:3,violin:2,distGuitar:5,bandoneon:3,clarinet:4,oboe:5,synthLead:4,squareLead:5};
const C=(r,iv,n)=>({r,iv,n});
const m7=[0,3,7,10],M7=[0,4,7,11],mi=[0,3,7],MA=[0,4,7],D7=[0,4,7,10];

/* фразы мелодий: [шаг, длина, номер звука аккорда] — номер выше числа звуков уходит на октаву вверх */
const PH={
 lyr:[[0,6,2],[6,2,1],[8,8,0],[16,4,3],[20,4,2],[24,8,1],[32,6,2],[38,2,3],[40,8,4],[48,4,2],[52,4,1],[56,8,0]],
 bell:[[0,2,4],[4,2,3],[8,4,2],[16,2,4],[20,2,5],[24,6,3],[40,2,2],[44,2,3],[48,8,4]],
 long:[[0,12,0],[12,4,1],[16,8,2],[24,8,1],[32,12,3],[44,4,2],[48,16,1]],
 tango:[[0,3,2],[3,3,1],[6,2,0],[8,4,1],[12,4,2],[16,3,3],[19,3,2],[22,2,1],[24,8,0],[32,2,2],[34,2,3],[36,4,4],[40,4,3],[44,4,2],[48,3,1],[51,3,2],[54,2,1],[56,8,0]],
 box:[[0,2,2],[2,2,1],[4,4,0],[10,2,1],[12,4,2],[16,2,3],[18,2,2],[20,4,1],[26,2,0],[28,4,1],[32,2,2],[34,2,1],[36,4,0],[42,2,1],[44,4,2],[48,4,3],[52,4,4],[56,8,2]],
 call:[[0,4,3],[4,4,2],[8,8,1],[24,2,1],[26,2,2],[28,4,3],[32,4,4],[36,4,3],[40,8,2],[56,2,1],[58,2,2],[60,4,0]]
};
PH.hicaz=[[0,2,0],[2,2,1],[4,4,2],[8,2,1],[10,2,0],[12,4,1],[16,2,2],[18,2,3],[20,4,4],[24,2,3],[26,2,2],[28,4,1],[32,2,4],[34,2,5],[36,4,4],[40,2,3],[42,2,2],[44,4,1],[48,4,2],[52,4,1],[56,8,0]];
PH.hicaz2=[[0,1,4],[1,1,3],[2,1,2],[3,1,1],[4,2,0],[6,2,1],[8,1,2],[9,1,3],[10,2,4],[12,4,2],[16,1,7],[17,1,6],[18,1,5],[19,1,4],[20,2,3],[22,2,2],[24,4,1],[28,4,0],[32,1,4],[33,1,5],[34,2,4],[36,2,3],[38,2,2],[40,4,1],[44,4,2],[48,2,1],[50,2,0],[52,2,1],[54,2,2],[56,8,0]];
PH.hicazLong=[[0,8,0],[8,4,1],[12,4,2],[16,12,1],[28,4,0],[32,8,4],[40,4,3],[44,4,2],[48,16,1]];
const HICAZ=[0,1,4,5,7,8,10];
const ARP1=[0,1,2,3,2,1,2,3],ARP2=[0,1,2,1,2,3,2,1],ARP3=[0,2,1,3,2,4,3,2];

/* frases nuevas */
PH.riffAn=[[0,1,0],[1,1,0],[2,1,1],[3,1,0],[4,2,2],[6,1,1],[7,1,0],[8,1,0],[9,1,0],[10,1,1],[11,1,2],[12,2,3],[14,1,2],[15,1,1]];
PH.halay=[[0,2,4],[2,2,4],[4,2,3],[6,2,2],[8,4,1],[12,4,2],[16,2,2],[18,2,3],[20,2,4],[22,2,5],[24,8,4],[32,2,4],[34,2,3],[36,2,2],[38,2,1],[40,4,0],[44,4,1],[48,2,2],[50,2,1],[52,4,0],[56,8,0]];
PH.doom=[[0,8,0],[8,8,1],[16,12,0],[28,4,2],[32,8,1],[40,8,0],[48,16,0]];
PH.stab=[[0,3,2],[6,3,2],[12,2,1],[16,3,2],[22,3,3],[28,4,2],[32,3,2],[38,3,2],[44,2,1],[48,6,0],[56,8,1]];
const L=(es,ru,en,it)=>({es,ru,en,it});

const KITS=[
 {id:'numetal',name:L('Nu metal','Ню-метал','Nu metal','Nu metal'),sub:L('guitarras pesadas','тяжёлые гитары','heavy guitars','chitarre pesanti'),bpm:100,cb:1,kit:'acoustic-kit',swing:0,wet:.2,dv:.7,
  note:L('Mi menor, pesado y grave: guitarras distorsionadas, bajo slap, doble bombo y el scratch del DJ. Adentro hay matices de Kern, King Dark, Lame Cookie y Sistema Abajo (bandas inventadas).',
   'Ми минор, тяжело и низко: гитары с перегрузом, слэп-бас, двойная бочка и вертушка диджея. Внутри — оттенки Kern, King Dark, Lame Cookie и Sistema Abajo (выдуманные группы).',
   'E minor, heavy and low: distorted guitars, slap bass, double kick and DJ scratches. Shades of Kern, King Dark, Lame Cookie and Sistema Abajo (invented bands).',
   'Mi minore, pesante e basso: chitarre distorte, basso slap, doppia cassa e scratch del DJ. Sfumature di Kern, King Dark, Lame Cookie e Sistema Abajo (band inventate).'),
  progRom:[['i','i','bII','i'],['i','VI','bII','VII'],['i','i','VI','V'],['i','iv','bII','i'],['i','VI','III','VII'],['i','bII','i','V']],tonic:40,
  banks:[
   {name:'drums',hint:'all',pads:[
    {n:'Nu metal',k:'ritmo base',d:{kick:'x..x..x...x.x...',snare:'....x.......x...',hihat:'o.o.o.o.o.o.o.o.'}},
    {n:'Doble bombo',k:'machaca',d:{kick:'xoxoxoxoxoxoxoxo',snare:'....x.......x...'}},
    {n:'Groove hip-hop',k:'Lame Cookie',d:{kick:'x......x..x.....',snare:'....x.......x...',hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Frenético',k:'Sistema Abajo',d:{kick:'x.xx..x.x.xx..x.',snare:'....x..x....x...',hihat:'x.x.x.x.x.x.x.x.'}},
    {n:'Caja',k:'en 2 y 4',d:{snare:'....x.......x...'}},
    {n:'Hi-hats',k:'corcheas',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Toms',k:'redoble',d:{tom1:'.'.repeat(24)+'x.x.....',tom2:'.'.repeat(28)+'x.x.',tom3:'.'.repeat(30)+'xx'}},
    {n:'Crash',k:'cada 2 compases',fx:'crash'},
    {n:'Scratch',k:'el DJ',fx:'scratch'}]},
   {name:'bass',hint:'one',pads:[
    {n:'Kern',k:'bajo con púa',b:{t:'smp',i:'pickBass',p:[[0,1,0],[1,1,0],[3,2,0],[6,1,0],[8,1,0],[10,1,0],[11,2,0],[14,2,12]]}},
    {n:'Slap',k:'chasquea',b:{t:'smp',i:'slapBass',p:[[0,1,0],[2,1,12],[3,1,0],[6,1,0],[8,1,0],[10,1,12],[11,1,0],[14,2,7]]}},
    {n:'Corcheas',k:'con púa',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,0],[14,2,0]]}},
    {n:'Groove',k:'con dedos',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[7,1,0],[10,2,7],[12,4,0]]}},
    {n:'Octavas',k:'con púa',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,12]]}},
    {n:'Synth bass',k:'electro',b:{t:'smp',i:'synthBass',p:[[0,3,0],[3,3,0],[6,2,0],[8,3,0],[11,3,0],[14,2,12]]}},
    {n:'Gruñido',k:'sucio',b:{t:'wob',r:2,lo:180,hi:1600,q:8,saw:1,dist:1,p:[[0,8,0],[8,8,0]]}},
    {n:'808',k:'con golpe',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'Sub',k:'profundo',b:{t:'sub',p:[[0,8,0],[8,8,0]]}}]},
   {name:'guit',hint:'all',pads:[
    {n:'Riffs',k:'distorsión',c:{i:'distGuitar',pw:1,h:[[0,1,1],[1,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],cen:46}},
    {n:'Chugs',k:'apagados',c:{i:'distGuitar',pw:1,h:[[0,1,1],[1,1,.55],[2,1,.55],[3,1,.9],[4,1,.55],[5,1,.55],[6,2,.95],[8,1,1],[9,1,.55],[10,1,.55],[11,1,.9],[12,4,1]],cen:46}},
    {n:'Acordes largos',k:'que suenan',c:{i:'distGuitar',pw:1,h:[[0,8,.9],[8,8,.85]],cen:52}},
    {n:'Campana',k:'Kern',m:{i:'bell',ph:PH.call,cen:76,v:.7}},
    {n:'Piano',k:'King Dark',m:{i:'piano',ph:PH.lyr,cen:72}},
    {n:'Guitarra limpia',k:'Lame Cookie',a:{i:'cleanGuitar',g:2,seq:ARP2,cen:64,v:.8}},
    {n:'Oriente',k:'Sistema Abajo',m:{i:'distGuitar',ph:PH.tango,cen:64,v:.8}},
    {n:'Pad oscuro',k:'niebla',c:{i:'darkPad',h:[[0,16,.7]],cen:57}},
    {n:'Coro',k:'sombrío',c:{i:'choir',h:[[0,16,.6]],cen:60}}]}
  ]},

 {id:'nurock',name:L('Nu rock anatolio','Анатолийский ню-рок','Anatolian nu rock','Nu rock anatolico'),sub:L('saz, fuzz y halay','саз, фузз и халай','saz, fuzz and halay','saz, fuzz e halay'),bpm:112,cb:1,kit:'acoustic-kit',swing:0,wet:.3,dv:.75,
  note:L('Mi hiyaz (modo oriental), más rock que metal: guitarras fuzz de los 70, saz, órgano psicodélico, ney y batería de halay. Con aires de Erkin Koraç, Cem Karaçay, Moğolar y Selda Bağçan (nombres inventados).',
   'Ми хиджаз (восточный лад), больше рок, чем метал: фузз-гитары 70-х, саз, психоделический орган, ней и ритм халая. С оттенками Erkin Koraç, Cem Karaçay, Moğolar и Selda Bağçan (выдуманные имена).',
   'E hijaz (eastern mode), more rock than metal: 70s fuzz guitars, saz, psychedelic organ, ney and halay drums. With shades of Erkin Koraç, Cem Karaçay, Moğolar and Selda Bağçan (invented names).',
   'Mi hijaz (modo orientale), più rock che metal: chitarre fuzz anni 70, saz, organo psichedelico, ney e batteria halay. Con sfumature di Erkin Koraç, Cem Karaçay, Moğolar e Selda Bağçan (nomi inventati).'),
  progRom:[['I','bII','I','I'],['I','bII','iv','I'],['iv','bII','I','I'],['I','bVII','bII','I'],['I','iv','bVII','bII'],['I','I','bII','bII']],tonic:40,major:1,
  banks:[
   {name:'drums',hint:'all',pads:[
    {n:'Rock anatolio',k:'ritmo base',d:{kick:'x.......x.x.....',snare:'....x.......x...',hihat:'x.o.x.o.x.o.x.o.'}},
    {n:'Halay',k:'baile en ronda',d:{kick:'x...x...x...x...',snare:'....x.......x...',tom3:'..o...o...o...o.'}},
    {n:'Davul',k:'tambor grande',d:{dum:'x.....x.x.......',tek:'....x.......x...',ka:'..o.......o...o.'}},
    {n:'Galope',k:'Cem Karaçay',d:{kick:'x.xx..x.x.xx..x.',snare:'....x.......x...',hihat:'o.o.o.o.o.o.o.o.'}},
    {n:'Darbuka',k:'maqsum',d:{dum:'x.......x.......',tek:'..x...x.....x...',ka:'...o.......o...o'}},
    {n:'Hi-hat abierto',k:'setentas',d:{ohat:'..o...o...o...o.'}},
    {n:'Pandereta',k:'en corcheas',d:{shk:'o.o.o.o.o.o.o.o.'}},
    {n:'Toms',k:'redoble',d:{tom1:'.'.repeat(24)+'x.x.....',tom2:'.'.repeat(28)+'x.x.',tom3:'.'.repeat(30)+'xx'}},
    {n:'Crash',k:'cada 2 compases',fx:'crash'}]},
   {name:'bass',hint:'one',pads:[
    {n:'Rock',k:'corcheas',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,0],[14,2,0]]}},
    {n:'Paseo hiyaz',k:'camina la escala',b:{t:'smp',i:'pickBass',hz:1,p:[[0,2,0],[2,2,1],[4,2,2],[6,2,3],[8,2,4],[10,2,3],[12,2,2],[14,2,1]]}},
    {n:'Octavas 70',k:'Erkin Koraç',b:{t:'smp',i:'fingerBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,7]]}},
    {n:'Halay',k:'saltado',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[4,3,0],[8,3,7],[12,3,0]]}},
    {n:'Riff unísono',k:'con la guitarra',b:{t:'smp',i:'pickBass',hz:1,p:PH.riffAn}},
    {n:'Slap',k:'chasquea',b:{t:'smp',i:'slapBass',p:[[0,1,0],[2,1,12],[3,1,0],[6,1,0],[8,1,0],[10,1,12],[11,1,0],[14,2,7]]}},
    {n:'Fretless',k:'canta',b:{t:'smp',i:'fretless',p:[[0,6,0],[6,2,7],[8,8,0]]}},
    {n:'Gruñido',k:'sucio',b:{t:'wob',r:2,lo:180,hi:1400,q:7,saw:1,dist:1,p:[[0,8,0],[8,8,0]]}},
    {n:'Sub',k:'profundo',b:{t:'sub',p:[[0,8,0],[8,8,0]]}}]},
   {name:'east',hint:'all',pads:[
    {n:'Fuzz 70',k:'acordes de quinta',c:{i:'distGuitar',pw:1,h:[[0,2,1],[3,1,.7],[4,2,.9],[8,2,1],[11,1,.7],[12,2,.9],[14,2,.8]],cen:48}},
    {n:'Riff saz',k:'en semicorcheas',m:{i:'saz',hz:1,ph:PH.riffAn,len:16,cen:64,v:.85}},
    {n:'Bağlama',k:'melodía hiyaz',m:{i:'saz',hz:1,ph:PH.halay,cen:66,v:.9}},
    {n:'Guitarra solista',k:'Erkin Koraç',m:{i:'distGuitar',hz:1,ph:PH.hicaz2,cen:68,v:.75}},
    {n:'Órgano',k:'psicodélico',c:{i:'organ',h:[[0,2,.9],[2,2,.6],[4,2,.8],[6,2,.6],[8,2,.9],[10,2,.6],[12,2,.8],[14,2,.6]],cen:60}},
    {n:'Ney',k:'flauta de caña',m:{i:'panFlute',hz:1,ph:PH.hicazLong,cen:72,v:.75}},
    {n:'Kanun',k:'cítara',m:{i:'harp',hz:1,ph:PH.hicaz,cen:72,v:.8}},
    {n:'Guitarra limpia',k:'Moğolar',a:{i:'cleanGuitar',g:2,seq:ARP2,cen:62,v:.75}},
    {n:'Cuerdas',k:'Selda Bağçan',c:{i:'strings',h:[[0,16,.7]],cen:62}}]}
  ]},

 {id:'chill',name:L('Chillstep','Чиллстеп','Chillstep','Chillstep'),sub:L('suave y melódico','мягко и мелодично','soft and melodic','morbido e melodico'),bpm:140,cb:2,kit:'Kit3',swing:0,wet:.55,
  note:L('La menor · Am7 → Fmaj7 → Cmaj7 → Gadd9, de a dos compases. Todo con instrumentos grabados y cálidos.',
   'Ля минор · Am7 → Fmaj7 → Cmaj7 → Gadd9, по два такта. Всё на тёплых записанных инструментах.',
   'A minor · Am7 → Fmaj7 → Cmaj7 → Gadd9, two bars each. All on warm recorded instruments.',
   'La minore · Am7 → Fmaj7 → Cmaj7 → Gadd9, due battute ciascuno. Tutto con strumenti registrati e caldi.'),
  prog:[C(45,m7,'Am7'),C(41,M7,'Fmaj7'),C(48,M7,'Cmaj7'),C(43,[0,4,7,14],'Gadd9')],
  banks:[
   {name:'drums',hint:'all',pads:[
    {n:'Beat suave',k:'la base',d:{kick:'x.........o.....',snare:'........o.......'}},
    {n:'Hi-hats',k:'corcheas',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Shaker',k:'susurra',d:{shk:'-o-o-o-o-o-o-o-o'}},
    {n:'Palmas',k:'con eco',d:{clap:'........o.......'}},
    {n:'Aro',k:'liviano',d:{rim:'...o...o...o.o..'}},
    {n:'Percusión',k:'toms',d:{tom3:'......o.......-.',tom2:'..........-.....'}},
    {n:'Break',k:'más vivo',d:{kick:'x.....o...x.....',snare:'....o.......o..-',hihat:'-.-.-.-.-.-.-.-.'}},
    {n:'Redobles',k:'hi-hat rápido',d:{hihat:'-.-.-.-.-.-.rrrr'}},
    {n:'Platillo',k:'ola',fx:'swell'}]},
   {name:'bass',hint:'one',pads:[
    {n:'Sub',k:'profundo',b:{t:'sub',p:[[0,10,0],[10,6,0]]}},
    {n:'Bajo cálido',k:'synth',b:{t:'smp',i:'synthBass',p:[[0,8,0],[8,4,7],[12,4,12]]}},
    {n:'Con dedos',k:'vivo',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[6,2,7],[8,4,0],[12,2,7],[14,2,12]]}},
    {n:'Onda suave',k:'1/4',b:{t:'wob',r:1,lo:90,hi:650,q:2,p:[[0,16,0]]}},
    {n:'Onda lenta',k:'1/2',b:{t:'wob',r:.5,lo:80,hi:520,q:1.5,p:[[0,16,0]]}},
    {n:'Fretless',k:'canta',b:{t:'smp',i:'fretless',p:[[0,12,0],[12,4,7]]}},
    {n:'808',k:'con golpe',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'Pulso',k:'corcheas',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,7],[14,2,0]]}},
    {n:'Octavas',k:'saltan',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,12]]}}]},
   {name:'mel',hint:'all',pads:[
    {n:'Pad',k:'nube',c:{i:'pad',h:[[0,16,.8]],cen:60}},
    {n:'Piano',k:'acordes',c:{i:'piano',h:[[0,4,.8],[6,2,.45],[8,4,.65],[14,2,.45]],cen:62,s:.012}},
    {n:'Arpa',k:'arpegio',a:{i:'harp',g:2,seq:ARP1,cen:67}},
    {n:'Melodía',k:'piano',m:{i:'piano',ph:PH.lyr,cen:74}},
    {n:'Campanitas',k:'agudas',m:{i:'musicBox',ph:PH.bell,cen:79,v:.8}},
    {n:'Coro',k:'aa-aa',c:{i:'choir',h:[[0,16,.6]],cen:64}},
    {n:'Flauta',k:'aliento',m:{i:'flute',ph:PH.long,cen:76,v:.7}},
    {n:'Piano eléctrico',k:'suave',c:{i:'epiano',h:[[2,2,.55],[6,2,.45],[10,2,.55],[14,2,.45]],cen:62}},
    {n:'Subida',k:'2 compases',fx:'riser'}]}
  ]},

 {id:'apoc',name:L('Rap apocalíptico','Апокалиптический рэп','Apocalyptic rap','Rap apocalittico'),sub:L('fin del mundo','конец света','end of the world','fine del mondo'),bpm:78,cb:1,kit:'acoustic-kit',swing:.12,wet:.5,dv:1,
  note:L('Re menor frigio, oscuro y enorme: 808 que tiembla, campanas de catedral, coro, sirenas, contador Geiger y tambores de guerra. El mundo se termina y vos rapeás encima.',
   'Ре минор, фригийский, тёмный и огромный: дрожащий 808, соборные колокола, хор, сирены, счётчик Гейгера и барабаны войны. Мир кончается — а ты читаешь рэп поверх.',
   'D Phrygian minor, dark and huge: trembling 808, cathedral bells, choir, sirens, a Geiger counter and war drums. The world ends while you rap on top.',
   'Re minore frigio, oscuro ed enorme: 808 che trema, campane di cattedrale, coro, sirene, contatore Geiger e tamburi di guerra. Il mondo finisce e tu ci rappi sopra.'),
  progRom:[['i','bII','i','i'],['i','bVI','bII','i'],['i','iv','bII','V'],['i','bVI','iv','V'],['i','i','bVI','bII'],['iv','bII','i','i']],tonic:38,
  banks:[
   {name:'drums',hint:'all',pads:[
    {n:'Boom bap',k:'del juicio',d:{kick:'x......x..x.....',snare:'....x.......x...'}},
    {n:'Medio tiempo',k:'pesado',d:{kick:'x.........x..x..',snare:'........x.......'}},
    {n:'Hi-hats trap',k:'redobles',d:{hihat:'o.-.o.-ro.-.rrr-'}},
    {n:'Marcha',k:'caja militar',d:{snare:'-.--.-.--.-.rrrr'}},
    {n:'Tambores de guerra',k:'toms graves',d:{tom3:'x.....x.x.......',tom2:'....x.......x.x.'}},
    {n:'Palmas',k:'con eco',d:{clap:'....o.......o...'}},
    {n:'Contador Geiger',k:'radiación',fx:'geiger'},
    {n:'Sirena',k:'alarma',fx:'siren'},
    {n:'Impacto',k:'cada 2 compases',fx:'impact'}]},
   {name:'bass',hint:'one',pads:[
    {n:'808 largo',k:'retumba',b:{t:'808',p:[[0,10,0],[10,6,0]]}},
    {n:'808',k:'con golpe',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'808 que cae',k:'glissando',b:{t:'808',p:[[0,6,0],[6,4,0,{up:-12}],[10,6,0]]}},
    {n:'808 que sube',k:'glissando',b:{t:'808',p:[[0,6,0],[6,4,0,{up:12}],[10,6,0]]}},
    {n:'Distorsión',k:'radiactivo',b:{t:'wob',r:1,lo:120,hi:900,q:6,saw:1,dist:1,p:[[0,16,0]]}},
    {n:'Pulso nuclear',k:'semicorcheas',b:{t:'smp',i:'synthBass',p:[[0,1,0],[1,1,0],[2,1,0],[3,1,0],[4,1,0],[5,1,0],[6,1,0],[7,1,0],[8,1,0],[9,1,0],[10,1,0],[11,1,0],[12,1,12],[13,1,0],[14,1,12],[15,1,0]]}},
    {n:'Violonchelo',k:'oscuro',b:{t:'smp',i:'cello',oc:12,p:[[0,8,0],[8,6,0],[14,2,7]]}},
    {n:'Tuba',k:'del juicio',b:{t:'smp',i:'tuba',p:[[0,4,0],[6,2,0],[8,6,0],[14,2,7]]}},
    {n:'Sub',k:'profundo',b:{t:'sub',p:[[0,8,0],[8,8,0]]}}]},
   {name:'apoc',hint:'all',pads:[
    {n:'Coro',k:'apocalíptico',c:{i:'choir',h:[[0,16,.75]],cen:62}},
    {n:'Campanas',k:'catedral',fx:'toll'},
    {n:'Piano',k:'entre ruinas',m:{i:'piano',ph:PH.doom,cen:57,v:.9}},
    {n:'Cuerdas tensas',k:'staccato',c:{i:'strings',h:[[0,1,1],[2,1,.6],[4,1,.8],[6,1,.6],[8,1,1],[10,1,.6],[12,1,.8],[14,1,.7]],cen:60}},
    {n:'Órgano',k:'de iglesia',c:{i:'organ',h:[[0,16,.65]],cen:55}},
    {n:'Caja de música',k:'rota',m:{i:'musicBox',ph:PH.bell,cen:79,v:.75}},
    {n:'Violín',k:'lamento',m:{i:'violin',ph:PH.long,cen:74,v:.75}},
    {n:'Bronces',k:'del juicio final',m:{i:'brass',ph:PH.stab,cen:58,v:.75}},
    {n:'Viento',k:'tierra arrasada',fx:'wind'}]}
  ]}
];

const BCOL=['d','b','s','ink'];
const NN=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
function roman(sym,tonic,major){
  let s=sym,flat=0;if(s[0]==='b'){flat=1;s=s.slice(1)}
  const sev=/7$/.test(s);s=s.replace('7','');const dim=s.includes('°');s=s.replace('°','');
  const up=s===s.toUpperCase(),deg=['I','II','III','IV','V','VI','VII'].indexOf(s.toUpperCase());
  const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],semi=flat?MAJ[deg]-1:(major?MAJ:MIN)[deg];
  let iv=dim?[0,3,6]:up?[0,4,7]:[0,3,7];if(sev)iv=[...iv,10];
  const r=tonic+semi;return C(r,iv,NN[r%12]+(dim?'°':up?'':'m')+(sev?'7':''));
}
for(const t of KITS)if(t.progRom){t.progs=t.progRom.map(pr=>pr.map(r=>roman(r,t.tonic||38,!!t.major)));t.pi=0;t.prog=t.progs[0]}

/* ---------- Luis Fader: loops de 4 compases sacados de sus MIDIs (luisdata.js) ----------
   Los loops están normalizados a La menor / Do mayor. La armonía elegida (la de una canción de Luis)
   manda: los loops de otras canciones se adaptan moviendo sus notas por la escala, como en luis.html. */
const HAS_LUIS=typeof LUIS!=='undefined';
const LL=HAS_LUIS?LUIS.loops:[],LSONG=HAS_LUIS?LUIS.songs:[],LALB=HAS_LUIS?LUIS.albums:[],LSEC=HAS_LUIS?LUIS.sections:[];
const LBY={};LL.forEach((l,i)=>{(LBY[l.s]=LBY[l.s]||[]).push(i)});
const HARM_R=['bass','comp','pad','mel','arp'];
const LUIS_SONGS=LSONG.map((x,i)=>i).filter(i=>(LBY[i]||[]).filter(j=>HARM_R.includes(LL[j].r)).length>=2);
function gmKey(g,role){
  if(role==='bass'){if(g>=38&&g<=39)return 'synthBass';if(g===32)return 'upright';if(g===35)return 'fretless';if(g===36||g===37)return 'slapBass';if(g===33)return 'fingerBass';return 'pickBass';}
  if(g<=3)return 'piano';if(g<=5)return 'epiano';if(g===6)return 'harpsichord';if(g===7)return 'clav';
  if(g===8||g===10)return 'musicBox';if(g===9||g===14||(g>=112&&g<=114))return 'bell';if(g===11)return 'vibraphone';if(g<=13)return 'marimba';if(g===15)return 'dulcimer';
  if(g<=20)return 'organ';if(g===21||g===23)return 'accordion';if(g===22)return 'harmonica';
  if(g===24)return 'nylon';if(g===25)return 'steel';if(g<=28||g===31)return 'cleanGuitar';if(g<=30)return 'distGuitar';
  if(g<=39)return 'pickBass';if(g<=41)return 'violin';if(g<=43)return 'cello';if(g===45||g===46)return 'harp';if(g===47)return 'strings';
  if(g<=51)return 'strings';if(g<=54)return 'choir';if(g===55)return 'brass';if(g===56||g===59)return 'trumpet';if(g===57)return 'trombone';if(g===58)return 'tuba';
  if(g<=63)return 'brass';if(g<=67)return 'sax';if(g===68||g===69||g===111)return 'oboe';if(g<=71)return 'clarinet';if(g<=73)return 'flute';if(g===74)return 'recorder';
  if(g===75)return 'panFlute';if(g<=79)return 'whistle';if(g===80)return 'squareLead';if(g<=87)return 'synthLead';
  if(g===91||g===94)return 'choir';if(g===88||g===89||g===90||g===96||g===99||g===100)return 'pad';if(g<=103)return 'darkPad';
  if(g<=106)return 'steel';if(g===107)return 'dulcimer';if(g===108)return 'musicBox';if(g===109)return 'bagpipe';if(g===110)return 'fiddle';
  return role==='mel'?'synthLead':'pad';
}
const INST_ES={piano:'Piano',epiano:'Piano eléctrico',harpsichord:'Clave',clav:'Clavinet',musicBox:'Caja de música',bell:'Campanas',vibraphone:'Vibráfono',marimba:'Marimba',dulcimer:'Dulcémele',
  organ:'Órgano',accordion:'Acordeón',harmonica:'Armónica',nylon:'Guitarra criolla',steel:'Guitarra acústica',cleanGuitar:'Guitarra limpia',distGuitar:'Guitarra distorsionada',
  violin:'Violín',cello:'Violonchelo',harp:'Arpa',strings:'Cuerdas',choir:'Coro',brass:'Bronces',trumpet:'Trompeta',trombone:'Trombón',tuba:'Tuba',sax:'Saxo',oboe:'Oboe',
  clarinet:'Clarinete',flute:'Flauta',recorder:'Flauta dulce',panFlute:'Flauta de pan',whistle:'Silbido',squareLead:'Synth cuadrado',synthLead:'Synth solista',pad:'Pad',darkPad:'Pad oscuro',
  bagpipe:'Gaita',fiddle:'Violín folk',pickBass:'Bajo con púa',fingerBass:'Bajo con dedos',synthBass:'Synth bass',upright:'Contrabajo',fretless:'Fretless',slapBass:'Bajo slap'};
const ROLE_ES={drums:'Batería',perc:'Timbales épicos',bass:'Bajo',comp:'Acordes',pad:'Colchón',mel:'Melodía',arp:'Arpegio'};
const WHITE=[0,2,4,5,7,9,11],isW=pc=>WHITE.includes(pc),mod=(a,n)=>((a%n)+n)%n;
function dIdx(p){let c=0,b=p;if(!isW(mod(p,12))){b=p-1;c=1}return[Math.floor(b/12)*7+WHITE.indexOf(mod(b,12)),c]}
const dPitch=n=>Math.floor(n/7)*12+WHITE[mod(n,7)];
const rootDeg=pc=>WHITE.indexOf(isW(pc)?pc:mod(pc-1,12));
const tonesH=c=>[c[0],mod(c[0]+(c[1]==='M'?4:3),12),mod(c[0]+7,12)];
function mapNote(p,src,dst){
  if(src[0]===dst[0]&&src[1]===dst[1])return p;
  let k=mod(rootDeg(dst[0])-rootDeg(src[0]),7);if(k>3)k-=7;
  const[n,c]=dIdx(p);let q=dPitch(n+k)+c;
  const ix=tonesH(src).indexOf(mod(p,12));
  if(ix>=0){const want=tonesH(dst)[ix];for(const d of[0,-1,1,-2,2])if(mod(q+d,12)===want){q+=d;break}}
  return q;
}
const LANE={K:'kick',S:'snare',H:'hihat',O:'ohat',Cr:'crash',Y:'ride',T:'tom3',M:'tom2'};
function rng(seed){let x=(seed*2654435761)>>>0||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296}}
const hKey=h=>h.map(c=>c[0]+c[1]).join(' ');
function luisKit(si,seed){
  const own=LBY[si]||[],song=LSONG[si],R=rng(si*97+seed*13+1);
  /* armonías de la canción: las de sus secciones, si no las de sus loops */
  const hs=[],seen=new Set();
  const addH=h=>{const k=hKey(h);if(!seen.has(k)&&hs.length<6){seen.add(k);hs.push(h)}};
  LSEC.filter(x=>x.s===si).forEach(x=>addH(x.h));
  own.filter(i=>HARM_R.includes(LL[i].r)).forEach(i=>addH(LL[i].h));
  if(!hs.length)hs.push([[9,'m'],[5,'M'],[0,'M'],[7,'M']]);
  const firstSec=LSEC.find(x=>x.s===si),secIds=firstSec?Object.values(firstSec.ids):[];
  const used=new Set();
  function pick(roles,n){
    const out=[];
    const mine=own.filter(i=>roles.includes(LL[i].r)).sort((a,b)=>(secIds.includes(b)?1:0)-(secIds.includes(a)?1:0));
    for(const i of mine){if(out.length>=Math.min(n,5))break;out.push(i);used.add(i)}
    const sameAlb=[],rest=[];
    LL.forEach((l,i)=>{if(!roles.includes(l.r)||used.has(i)||l.s===si)return;(LSONG[l.s].a===song.a?sameAlb:rest).push(i)});
    const insts=new Set(out.map(i=>gmKey(LL[i].g,LL[i].r)));
    let tries=0;
    while(out.length<n&&tries<600){tries++;
      const pool=(R()<.5&&sameAlb.length)?sameAlb:rest;if(!pool.length)break;
      const i=pool[Math.floor(R()*pool.length)];if(used.has(i))continue;
      const ins=roles[0]==='drums'?'':gmKey(LL[i].g,LL[i].r);
      if(ins&&insts.has(ins)&&tries<400)continue;
      insts.add(ins);out.push(i);used.add(i)}
    return out;
  }
  const numb=ps=>{const c={};ps.forEach(p=>c[p.n]=(c[p.n]||0)+1);const k={};ps.forEach(p=>{if(c[p.n]>1){k[p.n]=(k[p.n]||0)+1;p.n=p.n.replace(/…$/,'').trim()+' '+k[p.n]}});return ps};
  const short=s=>s.length>24?s.slice(0,22)+'…':s;
  const pad=(i)=>{const l=LL[i],drum=l.r==='drums'||l.r==='perc';
    return{n:short(LSONG[l.s].t),k:(l.s===si?'★ ':'')+(drum?ROLE_ES[l.r]:INST_ES[gmKey(l.g,l.r)]||ROLE_ES[l.r]),L:i}};
  const progs=hs.map(h=>h.map(c=>C(33+c[0],c[1]==='M'?MA:mi,NN[c[0]]+(c[1]==='M'?'':'m'))));
  let b=song.b;while(b>180)b/=2;b=Math.round(Math.max(60,Math.min(180,b)));
  return{id:'luis',song:si,seed,title:song.t,album:LALB[song.a],harms:hs,hi:0,progs,pi:0,prog:progs[0],bpm:b,cb:1,kit:'xg:XG-Standard',swing:0,wet:.4,dv:.9,xg:1,
    name:L('Luis Fader','Луис Фадер','Luis Fader','Luis Fader'),sub:L('tus MIDIs','твои MIDI','your MIDIs','i tuoi MIDI'),
    banks:[{name:'ldrums',hint:'all',pads:numb(pick(['drums','perc'],9).map(pad))},
      {name:'lbass',hint:'one',pads:numb(pick(['bass'],9).map(pad))},
      {name:'lmel',hint:'all',pads:numb(pick(['mel'],9).map(pad))},
      {name:'lcomp',hint:'all',pads:numb(pick(['comp','arp','pad'],9).map(pad))}]};
}
const LCACHE=new Map();
function luisEvents(id){
  const H=K.harms[K.pi]||K.harms[0],key=id+'|'+hKey(H);let ev=LCACHE.get(key);if(ev)return ev;
  const l=LL[id],d=l.d;ev=Array.from({length:64},()=>[]);
  if(l.r==='drums'||l.r==='perc'){for(let i=0;i<d.length;i+=3)if(d[i]<64)ev[d[i]].push({k:LANE[d[i+1]]||'tom2',v:d[i+2]/127})}
  else for(let i=0;i<d.length;i+=4){const s=d[i];if(s>=64)continue;const b=Math.min(3,s>>4);let p=mapNote(d[i+2],l.h[b],H[b]);
    if(l.r==='bass'){while(p>55)p-=12;while(p<28)p+=12}
    ev[s].push({p,d:d[i+1],v:d[i+3]/127})}
  if(LCACHE.size>2000)LCACHE.clear();LCACHE.set(key,ev);return ev;
}
const LVOL={bass:.7,mel:.75,comp:.55,pad:.55,arp:.65};

/* ---------- звук ---------- */
let ctx=null,master,comp,revIn,revOut,bus={},noiseBuf,distCurve,softCurve,K=KITS[0],bpm=K.bpm;
const SAMP={},DRUM={},_ld={};
const sd=()=>60/bpm/4,beat=()=>60/bpm,BAR=()=>(K&&K.bar)||16;
const mf=m=>440*Math.pow(2,(m-69)/12);
const dbGain=(db,target)=>Math.pow(10,(target-db)/20);
let _dec=null;
function decodeCtx(){if(!_dec){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;_dec=new O(2,1,44100)}return _dec}
function decode(ab){const c=decodeCtx();return new Promise((res,rej)=>{const p=c.decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej)})}
async function fetchBuf(u){const r=await fetch(u);if(!r.ok)throw new Error(u);return decode(await r.arrayBuffer())}
const BANK=typeof SAMPLE_BANK!=='undefined'?SAMPLE_BANK:null,XGB=typeof SAMPLE_BANK_XG!=='undefined'?SAMPLE_BANK_XG:null;
const base=k=>k.startsWith('xg:')?k.slice(3):k;
let loadDone=0,loadTotal=0;
function tickLoad(){loadDone++;showLoad()}
function showLoad(){const el=$('load');if(!el)return;el.textContent=loadDone<loadTotal?`${T().loading}: ${Math.round(loadDone/loadTotal*100)}%`:''}
function loadInst(k){
  if(k==='saz')k='steel';
  if(SAMP[k])return Promise.resolve(true);if(_ld[k])return _ld[k];
  const xg=k.startsWith('xg:'),b=base(k),info=xg?XGB&&XGB.inst[b]:BANK&&BANK.inst[b];
  if(!info)return xg?loadInst(b).then(ok=>{if(ok)SAMP[k]=SAMP[b];return ok}):Promise.resolve(false);
  loadTotal+=info.notes.length;showLoad();
  return _ld[k]=Promise.all(info.notes.map(n=>fetchBuf(`samples/${xg?'xg/':''}inst/${b}/${n}.mp3`).then(x=>{tickLoad();return[n,x]})))
   .then(l=>{SAMP[k]={notes:info.notes,bufs:new Map(l),gain:dbGain(info.db,(BASS_INST.includes(b)?-19:-23)+(TRIM[b]||0))};return true})
   .catch(e=>{console.warn('звук',k,e);delete _ld[k];return false});
}
function loadKit(kit){
  if(DRUM[kit])return Promise.resolve(true);if(_ld['kit:'+kit])return _ld['kit:'+kit];
  const xg=kit.startsWith('xg:'),lv=xg?XGB&&XGB.drums[base(kit)]:BANK&&BANK.drums[kit];if(!lv)return Promise.resolve(false);
  const TG={kick:-16,snare:-19,hihat:-28,tom1:-21,tom2:-21,tom3:-21};loadTotal+=6;showLoad();
  return _ld['kit:'+kit]=Promise.all(Object.keys(TG).map(f=>fetchBuf(`samples/${xg?'xg/':''}drums/${base(kit)}/${f}.mp3`).then(b=>{tickLoad();return[f,{buf:b,gain:dbGain(lv[f],TG[f])}]})))
   .then(l=>{DRUM[kit]=Object.fromEntries(l);return true}).catch(e=>{console.warn('кит',kit,e);delete _ld['kit:'+kit];return false});
}
function kitInstruments(k){const s=new Set(k.id==='luis'?[]:['choir','strings','pad','darkPad']);k.banks.forEach(b=>b.pads.forEach(p=>{
  if(p.L!=null){const l=LL[p.L];if(l.r!=='drums'&&l.r!=='perc')s.add('xg:'+gmKey(l.g,l.r));return}
  const i=(p.c||p.a||p.m||{}).i||(p.b&&p.b.i);if(i)s.add(i)}));return[...s]}
function loadKitSounds(k){return Promise.all([loadKit(k.kit),...kitInstruments(k).map(loadInst)])}

function impulse(c,sec){const n=Math.floor(c.sampleRate*sec),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
function build(c){
  ctx=c;
  comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.2;
  master=ctx.createGain();master.gain.value=1.1;master.connect(comp);
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.08;comp.connect(lim);lim.connect(ctx.destination);comp=lim;
  const rev=ctx.createConvolver();rev.buffer=impulse(ctx,2.8);revIn=ctx.createGain();revOut=ctx.createGain();revOut.gain.value=K.wet;
  const pre=ctx.createBiquadFilter();pre.type='highpass';pre.frequency.value=250;revIn.connect(pre);pre.connect(rev);rev.connect(revOut);revOut.connect(master);
  const vol={d:.9,b:.8,s:.75,p:.7};for(const k in vol){bus[k]=ctx.createGain();bus[k].gain.value=vol[k];bus[k].connect(master)}
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  distCurve=new Float32Array(1024);softCurve=new Float32Array(1024);
  for(let i=0;i<1024;i++){const x=i/512-1;distCurve[i]=Math.tanh(x*4);softCurve[i]=Math.tanh(x*1.6)/Math.tanh(1.6)}
}
function init(){
  if(ctx)return;
  build(new (window.AudioContext||window.webkitAudioContext)());bus.d.gain.value=.9*(K.dv||1);
  if(ctx.createScriptProcessor){const rp=ctx.createScriptProcessor(4096,2,2),z=ctx.createGain();z.gain.value=0;comp.connect(rp);rp.connect(z);z.connect(ctx.destination);
    rp.onaudioprocess=e=>{if(!R.on)return;const b=e.inputBuffer;R.ch[0].push(new Float32Array(b.getChannelData(0)));R.ch[1].push(new Float32Array(b.numberOfChannels>1?b.getChannelData(1):b.getChannelData(0)));R.len+=b.length}}
}
function out(node,b,send){node.connect(bus[b]);if(send>0){const s=ctx.createGain();s.gain.value=send;node.connect(s);s.connect(revIn)}}
function ad(g,t,a,peak,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(peak,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function noise(t,dur){const s=ctx.createBufferSource();s.buffer=noiseBuf;s.loop=true;s.start(t,Math.random());s.stop(t+dur);return s}
function osc(type,f,t,dur){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.start(t);o.stop(t+dur+.05);return o}
function filt(type,f,q){const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;if(q!=null)b.Q.value=q;return b}

function pluck(m,t,dur,v,b,send){const f=mf(m),g=ctx.createGain(),lp=filt('lowpass',400,3);lp.frequency.setValueAtTime(Math.min(400+f+4000,12000),t);lp.frequency.exponentialRampToValueAtTime(400+f,t+.12);
  ['sawtooth','square'].forEach((w,i)=>{const o=osc(w,f,t,dur+.2),og=ctx.createGain();og.gain.value=i?.5:1;o.detune.value=i?7:0;o.connect(og);og.connect(lp)});
  ad(g,t,.002,.26*v,Math.min(.45,dur+.15));lp.connect(g);out(g,b,send)}
/* записанный инструмент; пока не загрузился — мягкий синтезатор */
function smp(inst,m,t,dur,v,b,send){
  const I=SAMP[inst],bi=base(inst||''),rel=REL[bi]||.2;
  if(inst==='pluck'){pluck(m,t,dur,v,b,send);return}
  if(inst==='saz'){const step=.065;if(dur<=step*2){smp('steel',m,t,dur,v,b,send);return}for(let x=0,i=0;x<dur-.02;x+=step,i++)smp('steel',m,t+x,Math.min(step,dur-x),v*(i?.6:1),b,send);return}
  if(!I){const o=osc(BASS_INST.includes(bi)?'triangle':'sine',mf(m),t,dur+rel),g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12*v,t+.01);g.gain.setValueAtTime(.12*v,t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+rel);o.connect(g);out(g,b,send);return}
  let n=I.notes[0];for(const x of I.notes)if(Math.abs(x-m)<Math.abs(n-m))n=x;
  const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=I.bufs.get(n);src.playbackRate.value=Math.pow(2,(m-n)/12);
  const pk=I.gain*v;g.gain.setValueAtTime(pk,t);g.gain.setValueAtTime(pk,t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+rel);
  src.connect(g);src.start(t);src.stop(t+dur+rel+.05);out(g,b,send);
}
function dsmp(name,t,v){
  const D=DRUM[K.kit];
  if(!D){({kick:()=>kick(t,v),snare:()=>snareS(t,v),hihat:()=>hatS(t,v),tom1:()=>tomS(t,180,v),tom2:()=>tomS(t,140,v),tom3:()=>tomS(t,110,v)})[name]();return}
  const s=D[name],src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=s.buf;g.gain.value=s.gain*v;src.connect(g);src.start(t);out(g,'d',name==='snare'||name.startsWith('tom')?.18:0);
}
function kick(t,v){const o=osc('sine',150,t,.45),g=ctx.createGain();o.frequency.exponentialRampToValueAtTime(45,t+.12);ad(g,t,.003,.8*v,.4);o.connect(g);out(g,'d')}
function snareS(t,v){const n=noise(t,.25),g=ctx.createGain(),h=filt('highpass',1000);ad(g,t,.002,.4*v,.2);n.connect(h);h.connect(g);out(g,'d',.25)}
function hatS(t,v){const n=noise(t,.08),g=ctx.createGain(),h=filt('highpass',7500);ad(g,t,.001,.2*v,.05);n.connect(h);h.connect(g);out(g,'d')}
function tomS(t,f,v){const o=osc('sine',f*1.6,t,.35),g=ctx.createGain();o.frequency.exponentialRampToValueAtTime(f,t+.1);ad(g,t,.003,.5*v,.3);o.connect(g);out(g,'d',.2)}
function shk(t,v){const n=noise(t,.1),g=ctx.createGain(),f=filt('bandpass',6500,.9);ad(g,t,.004,.32*v,.06);n.connect(f);f.connect(g);out(g,'d',.1)}
function rim(t,v){const n=noise(t,.06),g=ctx.createGain(),f=filt('bandpass',3000,7);ad(g,t,.001,1.4*v,.045);n.connect(f);f.connect(g);out(g,'d',.25)}
function clap(t,v){const n=noise(t,.4),f=filt('bandpass',1300,1.1),g=ctx.createGain(),p=1.3*v;g.gain.setValueAtTime(.0001,t);
  [0,.011,.022].forEach(o=>{g.gain.setValueAtTime(p,t+o);g.gain.exponentialRampToValueAtTime(p*.15,t+o+.009)});g.gain.setValueAtTime(p,t+.033);g.gain.exponentialRampToValueAtTime(.0001,t+.24);n.connect(f);f.connect(g);out(g,'d',.5)}
function ohat(t,v){const n=noise(t,.4),g=ctx.createGain(),h=filt('highpass',7000);ad(g,t,.002,.2*v,.32);n.connect(h);h.connect(g);out(g,'d',.15)}
function dum(t,v){const o=osc('sine',140,t,.4),g=ctx.createGain();o.frequency.exponentialRampToValueAtTime(75,t+.15);ad(g,t,.003,1.2*v,.35);o.connect(g);out(g,'d',.15);
  const n=noise(t,.05),f=filt('lowpass',600),g2=ctx.createGain();ad(g2,t,.001,.3*v,.04);n.connect(f);f.connect(g2);out(g2,'d')}
function tek(t,v,soft){const n=noise(t,.08),f=filt('bandpass',soft?2600:3800,2.5),g=ctx.createGain();ad(g,t,.0008,(soft?1:1.7)*v,soft?.05:.07);n.connect(f);f.connect(g);out(g,'d',.2);
  const o=osc('triangle',soft?900:1300,t,.04),og=ctx.createGain();ad(og,t,.0008,.25*v,.03);o.connect(og);out(og,'d')}
function crashH(t,v){const n=noise(t,1.6),h=filt('highpass',3800),g=ctx.createGain();ad(g,t,.002,.22*v,1.4);n.connect(h);h.connect(g);out(g,'d',.2)}
function rideH(t,v){const n=noise(t,.5),f=filt('bandpass',6500,1.4),g=ctx.createGain();ad(g,t,.001,.16*v,.4);n.connect(f);f.connect(g);out(g,'d',.1);
  const o=osc('triangle',3150,t,.4),og=ctx.createGain();ad(og,t,.001,.025*v,.35);o.connect(og);out(og,'d')}
function hit(name,t,v){if(name==='crash')return crashH(t,v);if(name==='ride')return rideH(t,v);if(name==='dum')return dum(t,v);if(name==='tek')return tek(t,v);if(name==='ka')return tek(t,v,1);if(name==='shk')shk(t,v);else if(name==='rim')rim(t,v);else if(name==='clap')clap(t,v);else if(name==='ohat')ohat(t,v);else dsmp(name,t,v)}

/* басы */
function env(g,t,dur,pk){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.012);g.gain.setValueAtTime(pk,t+Math.max(.02,dur-.04));g.gain.linearRampToValueAtTime(0,t+dur)}
function sub(t,dur,f){const o=osc('sine',f,t,dur),g=ctx.createGain();env(g,t,dur,.17);o.connect(g);out(g,'b')}
function b808(t,dur,f,o){const x=osc('sine',f*1.5,t,dur),g=ctx.createGain(),ws=ctx.createWaveShaper();ws.curve=softCurve;
  x.frequency.exponentialRampToValueAtTime(f,t+.05);if(o&&o.up){x.frequency.setValueAtTime(f,t+dur*.45);x.frequency.exponentialRampToValueAtTime(f*Math.pow(2,o.up/12),t+dur*.9)}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.008);g.gain.setValueAtTime(.22,t+.05);g.gain.exponentialRampToValueAtTime(.11,t+Math.min(dur,1.2));g.gain.linearRampToValueAtTime(0,t+dur);
  x.connect(ws);ws.connect(g);out(g,'b')}
function wob(t,dur,f,o){
  const g=ctx.createGain(),fl=filt('lowpass',o.lo,o.q||4);
  const ws=o.saw?['sawtooth','square']:['sawtooth','triangle'];
  ws.forEach((w,i)=>{const x=osc(w,f,t,dur);x.detune.value=(i?1:-1)*(o.det||7);if(o.slide)x.frequency.exponentialRampToValueAtTime(f*o.slide,t+dur);x.connect(fl)});
  let node=fl;if(o.dist){const d=ctx.createWaveShaper();d.curve=distCurve;fl.connect(d);node=d}
  const s=osc('sine',f,t,dur),sg=ctx.createGain();sg.gain.value=.55;if(o.slide)s.frequency.exponentialRampToValueAtTime(f*o.slide,t+dur);s.connect(sg);sg.connect(g);
  node.connect(g);env(g,t,dur,o.saw?.16:.13);
  if(o.r){const p=beat()/o.r;for(let k=0;k*p<dur;k++){const a=t+k*p;fl.frequency.setValueAtTime(o.lo,a);fl.frequency.exponentialRampToValueAtTime(o.hi,a+p*.45);fl.frequency.exponentialRampToValueAtTime(o.lo,a+p*.95)}}
  out(g,'b');
}

/* эффекты */
/* campana grande sintetizada (parciales inarmónicos) */
function bigBell(m,t,v){const f=mf(m),g=ctx.createGain();g.gain.value=v;
  [[.5,.5,6],[1,1,4.5],[1.19,.45,3.5],[1.5,.35,3],[2,.4,2.4],[2.74,.22,1.6],[3.76,.12,1]].forEach(([r,a,d])=>{const o=osc('sine',f*r,t,d),og=ctx.createGain();ad(og,t,.004,a*.15,d);o.connect(og);og.connect(g)});
  out(g,'s',.9)}
const FX={
 toll:{len:()=>2*BAR(),p:(s,t,st)=>{if(s!==0&&s!==BAR())return;const ch=chordAt(st);let r=ch.r;while(r<50)r+=12;while(r>=62)r-=12;bigBell(r,t,1);if(s===0)bigBell(r+12,t+.004,.45)}},
 geiger:{len:()=>BAR(),p:(s,t)=>{const k=Math.random()<.35?1:Math.random()<.25?3:0;for(let i=0;i<k;i++){const tt=t+Math.random()*sd(),n=noise(tt,.006),f=filt('highpass',2500),g=ctx.createGain();ad(g,tt,.0003,.5+Math.random()*.4,.004);n.connect(f);f.connect(g);out(g,'s',.05)}}},
 wind:{len:()=>4*BAR(),p:(s,t)=>{if(s!==0)return;const d=4*BAR()*sd(),n=noise(t,d),f=filt('bandpass',400,3),g=ctx.createGain();
   for(let k=0;k<8;k++){const a=t+k*d/8;f.frequency.setValueAtTime(f.frequency.value,a);f.frequency.exponentialRampToValueAtTime(250+Math.random()*1400,a+d/8)}
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.4,t+d*.3);g.gain.setValueAtTime(.4,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);n.connect(f);f.connect(g);out(g,'s',.7)}},
 swell:{len:()=>2*BAR(),p:(s,t)=>{if(s!==BAR())return;const d=BAR()*sd(),n=noise(t,d),f=filt('highpass',300),g=ctx.createGain();f.frequency.exponentialRampToValueAtTime(5000,t+d);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+d-.01);g.gain.linearRampToValueAtTime(0,t+d);n.connect(f);f.connect(g);out(g,'d',.5)}},
 scratch:{len:()=>2*BAR(),p:(s,t)=>{const hits={0:[1,.12],3:[-1,.08],6:[1,.1],14:[1,.06],15:[-1,.06],16:[1,.12],19:[-1,.08],22:[1,.1],28:[1,.05],29:[-1,.05],30:[1,.05],31:[-1,.05]};const h=hits[s];if(!h)return;const d=h[1]*2;
   const o=osc('sawtooth',h[0]>0?300:900,t,d),g=ctx.createGain(),bp=filt('bandpass',1200,1.5);o.frequency.exponentialRampToValueAtTime(h[0]>0?900:250,t+d);const n=noise(t,d),ng=ctx.createGain();ng.gain.value=.4;n.connect(ng);ng.connect(bp);o.connect(bp);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.01);g.gain.setValueAtTime(.35,t+d-.01);g.gain.linearRampToValueAtTime(0,t+d);bp.connect(g);out(g,'d',.1)}},
 crash:{len:()=>2*BAR(),p:(s,t)=>{if(s!==0)return;const n=noise(t,1.8),h=filt('highpass',3500),g=ctx.createGain();ad(g,t,.002,.32,1.6);n.connect(h);h.connect(g);out(g,'d',.2)}},
 riser:{len:()=>2*BAR(),p:(s,t)=>{if(s!==0)return;const d=2*BAR()*sd(),n=noise(t,d),f=filt('bandpass',300,2.5),g=ctx.createGain();f.frequency.exponentialRampToValueAtTime(7000,t+d);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+d-.02);g.gain.linearRampToValueAtTime(0,t+d);n.connect(f);f.connect(g);out(g,'s',.55)}},
 vinyl:{len:()=>BAR(),p:(s,t)=>{if(s===0){const d=BAR()*sd(),n=noise(t,d),f=filt('bandpass',2500,.6),g=ctx.createGain();g.gain.value=.012;n.connect(f);f.connect(g);out(g,'d')}
   const k=Math.random()<.6?1:Math.random()<.5?2:0;for(let i=0;i<k;i++){const tt=t+Math.random()*sd(),n=noise(tt,.01),f=filt('highpass',1500),g=ctx.createGain();ad(g,tt,.0005,.05+Math.random()*.12,.004);n.connect(f);f.connect(g);out(g,'d')}}},
 siren:{len:32,p:(s,t)=>{if(s!==0)return;const d=32*sd(),o=osc('sine',600,t,d),g=ctx.createGain();for(let k=0;k<4;k++){o.frequency.setValueAtTime(600,t+k*d/4);o.frequency.linearRampToValueAtTime(1300,t+k*d/4+d/8);o.frequency.linearRampToValueAtTime(600,t+(k+1)*d/4)}
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.1);g.gain.setValueAtTime(.06,t+d-.1);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);out(g,'s',.4)}},
 laser:{len:16,p:(s,t)=>{if(s!==2&&s!==6&&s!==14)return;const o=osc('square',2400,t,.25),g=ctx.createGain();o.frequency.exponentialRampToValueAtTime(90,t+.22);ad(g,t,.002,.1,.22);o.connect(g);out(g,'s',.3)}},
 impact:{len:32,p:(s,t)=>{if(s!==0)return;const o=osc('sine',120,t,1.5),g=ctx.createGain();o.frequency.exponentialRampToValueAtTime(28,t+.5);ad(g,t,.003,.9,1.4);o.connect(g);out(g,'s',.3);
   const n=noise(t,2),f=filt('lowpass',6000),g2=ctx.createGain();f.frequency.exponentialRampToValueAtTime(300,t+1.5);ad(g2,t,.003,.35,1.6);n.connect(f);f.connect(g2);out(g2,'s',.6)}}
};

/* ---------- пэды: атмосфера по аккордам темы, общий блок для всех тем ---------- */
const PADDEF=[
 {n:'Aéreo',k:'alto y liviano',pd:{osc:[{w:'triangle',det:-7},{w:'triangle',det:7},{w:'sine',oct:12,g:.35}],f:3200,cen:76,a:1.4,r:1.8,rv:1,v:.05,air:.02}},
 {n:'Etéreo',k:'coro y brillo',pd:{i:'choir',vs:.4,osc:[{w:'sine',oct:12,g:1},{w:'sine',oct:19,g:.35}],f:6000,cen:69,a:1,r:2,rv:1.1,v:.018}},
 {n:'Grave',k:'profundidad',pd:{osc:[{w:'sawtooth',det:-5},{w:'sawtooth',det:5},{w:'sine',oct:-12,g:.8}],f:380,q:1,cen:45,a:.6,r:1.2,rv:.3,v:.04}},
 {n:'Agudo',k:'cuerdas arriba',pd:{i:'strings',vs:.4,cen:84,a:.8,r:1.4,rv:.8}},
 {n:'Cálido',k:'nube suave',pd:{i:'pad',vs:.35,osc:[{w:'sawtooth',det:-9},{w:'sawtooth',det:9}],f:900,cen:62,a:.7,r:1.4,rv:.6,v:.01}},
 {n:'Oscuro',k:'niebla',pd:{i:'darkPad',vs:.6,cen:55,a:.8,r:1.6,rv:.6}},
 {n:'Barrido',k:'el filtro respira',pd:{osc:[{w:'sawtooth',det:-8},{w:'sawtooth',det:8},{w:'square',det:0,g:.4}],f:300,sweep:2600,q:5,cen:60,a:.4,r:1.2,rv:.6,v:.045}},
 {n:'Cristal',k:'tintinea',pd:{osc:[{w:'sine'},{w:'sine',oct:12,g:.3},{w:'sine',oct:24,g:.12}],f:9000,cen:79,a:.25,r:2.2,rv:1,v:.05,trem:4}},
 {n:'Cosmos',k:'viento y estrellas',pd:{osc:[{w:'sawtooth',det:-14},{w:'sawtooth',det:14},{w:'triangle',oct:12,g:.5}],f:1500,cen:64,a:1.6,r:2.2,rv:1.2,v:.05,vib:12,air:.035}}
];
const padBank=()=>({name:'pads',hint:'all',pads:PADDEF.map(x=>({n:x.n,k:x.k,pd:x.pd}))});
function withPads(k){if(k.banks.length===3)k.banks.push(padBank());return k}
function padNote(o,m,t,dur){
  const a=o.a||.6,r=o.r||1.2,end=t+dur+r,g=ctx.createGain();
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+Math.min(a,dur*.8));g.gain.setValueAtTime(1,t+dur);g.gain.linearRampToValueAtTime(0,end);
  if(o.i){const I=SAMP[o.i];
    if(I){let n=I.notes[0];for(const x of I.notes)if(Math.abs(x-m)<Math.abs(n-m))n=x;const seg=1.5;
      for(let x=t;x<end;x+=seg){const src=ctx.createBufferSource(),sg=ctx.createGain(),pk=I.gain*(o.vs||1);src.buffer=I.bufs.get(n);src.playbackRate.value=Math.pow(2,(m-n)/12);
        sg.gain.setValueAtTime(0,x);sg.gain.linearRampToValueAtTime(pk,x+.5);sg.gain.setValueAtTime(pk,x+seg);sg.gain.linearRampToValueAtTime(0,x+seg+.6);src.connect(sg);sg.connect(g);src.start(x,.25);src.stop(x+seg+.65)}}
    else{const x=osc('triangle',mf(m),t,end-t),xg=ctx.createGain();xg.gain.value=.04;x.connect(xg);xg.connect(g)}}
  if(o.osc){const fl=filt('lowpass',o.f||2000,o.q||.7);
    if(o.sweep){fl.frequency.setValueAtTime(o.f,t);fl.frequency.exponentialRampToValueAtTime(o.sweep,t+dur*.5);fl.frequency.exponentialRampToValueAtTime(o.f,t+dur)}
    for(const w of o.osc){const x=osc(w.w,mf(m+(w.oct||0)),t,end-t),xg=ctx.createGain();x.detune.value=w.det||0;xg.gain.value=(w.g==null?1:w.g)*o.v;
      if(o.vib){const l=osc('sine',.3+Math.random()*.3,t,end-t),lg=ctx.createGain();lg.gain.value=o.vib;l.connect(lg);lg.connect(x.detune)}
      x.connect(xg);xg.connect(fl)}
    let node=fl;if(o.trem){const tg=ctx.createGain(),l=osc('sine',o.trem,t,end-t),lg=ctx.createGain();tg.gain.value=.75;lg.gain.value=.25;l.connect(lg);lg.connect(tg.gain);fl.connect(tg);node=tg}
    node.connect(g)}
  if(o.air){const n=noise(t,end-t),f=filt('bandpass',mf(m)*4,8),ng=ctx.createGain();ng.gain.value=o.air;n.connect(f);f.connect(ng);ng.connect(g)}
  out(g,'p',o.rv||.6);
}
/* аккорды */
function chordAt(st){return K.prog[Math.floor(st/BAR()/K.cb)%K.prog.length]}
function voice(ch,cen){const s=new Set(ch.iv.map(i=>{let n=ch.r+i;while(n<cen-6)n+=12;while(n>=cen+6)n-=12;return n}));return[...s].sort((a,b)=>a-b)}
function power(ch,cen){let r=ch.r;while(r<cen-6)r+=12;while(r>=cen+6)r-=12;return[r,r+7,r+12]}
const toneOf=(ts,i)=>ts[i%ts.length]+12*Math.floor(i/ts.length);
function bassRoot(ch){let r=ch.r;while(r>=40)r-=12;while(r<28)r+=12;return r}

/* превращает описание квадрата в функцию p(шаг, время, глобальный шаг) */
function makePlay(p){
  if(p.L!=null){const l=LL[p.L],drum=l.r==='drums'||l.r==='perc',vol=LVOL[l.r]||.7,bb=l.r==='bass'?'b':'s',ins=drum?'':'xg:'+gmKey(l.g,l.r);p.len=4*BAR();p.abs=1;
    return(s,t)=>{const ev=luisEvents(p.L)[s];if(!ev)return;
      for(const e of ev){if(drum)hit(e.k,t,Math.min(1,e.v*1.15));else smp(ins,e.p,t,Math.max(1,e.d)*sd()*.95,e.v*vol,bb,bb==='b'?0:K.wet*.6)}}}
  if(p.d){const L=Math.max(...Object.values(p.d).map(x=>x.length)),V={x:1,o:.6,'-':.35};p.len=L;
    return(s,t)=>{for(const k in p.d){const c=p.d[k][s%p.d[k].length];if(c==='r'){hit(k,t,.45);hit(k,t+sd()/2,.35)}else if(V[c])hit(k,t,V[c])}}}
  if(p.pd){const o=p.pd;p.len=BAR();return(s,t,st)=>{const span=BAR()*K.cb,pos=st%span;if(pos!==0&&s!==0)return;voice(chordAt(st),o.cen).forEach(m=>padNote(o,m,t,(span-pos)*sd()))}}
  if(p.fx){const l=FX[p.fx].len;p.len=typeof l==='function'?l():l;return FX[p.fx].p}
  if(p.b){const B=p.b;p.len=BAR();return(s,t,st)=>{for(const n of B.p){if(n[0]!==s)continue;const ch=chordAt(st),r=bassRoot(ch)+(B.oc||0);
      const m=B.hz?bassRoot({r:K.tonic||40})+HICAZ[n[2]%7]+12*Math.floor(n[2]/7):typeof n[2]==='string'?r+ch.iv[+n[2].slice(1)]:r+n[2],dur=n[1]*sd(),o=n[3]?{...B,...n[3]}:B;
      if(B.t==='smp')smp(B.i,m,t,dur*.92,1,'b',0);else if(B.t==='sub')sub(t,dur,mf(m));else if(B.t==='808')b808(t,dur,mf(m),o);else wob(t,dur,mf(m),o)}}}
  if(p.c){const c=p.c;p.len=c.len||BAR();return(s,t,st)=>{for(const h of c.h){if(h[0]!==s)continue;(c.pw?power(chordAt(st),c.cen):voice(chordAt(st),c.cen)).forEach((m,i)=>smp(c.i,m,t+i*(c.s||0),h[1]*sd(),h[2]*(c.v||1)*.75,'s',K.wet*.6))}}}
  if(p.a){const a=p.a;p.len=BAR();return(s,t,st)=>{if(s%a.g)return;const ts=voice(chordAt(st),a.cen),i=a.seq[(s/a.g)%a.seq.length];smp(a.i,toneOf(ts,i),t,(a.l||a.g)*sd(),a.v||.75,'s',K.wet*.5)}}
  if(p.m){const m=p.m,ph=typeof m.ph==='string'?PH[m.ph]:m.ph;p.len=m.len||4*BAR();let tb=(K.tonic||40);while(tb<m.cen-6)tb+=12;while(tb>=m.cen+6)tb-=12;
    return(s,t,st)=>{for(const n of ph){if(n[0]!==s)continue;smp(m.i,m.hz?tb+HICAZ[n[2]%7]+12*Math.floor(n[2]/7):toneOf(voice(chordAt(st),m.cen),n[2]),t,n[1]*sd()*.95,m.v||.8,'s',K.wet*.7)}}}
  return()=>{};
}


/* ---------- textos ---------- */
const TX={
 es:{title:'Caja musical',lead:'Tocá un cuadrado: el loop entra al empezar el compás siguiente. Tocalo otra vez y se apaga.',back:'← Gran Compositor',
  play:'▶ Tocar',stop:'■ Parar',rec:'Grabar',clr:'Apagar todo',slower:'Más lento',faster:'Más rápido',chords:'Acordes',song:'Canción de Luis',reroll:'🎲 Otros loops',
  loading:'Cargando sonidos',takesH:'Tus grabaciones',takesP:'Tocá «Grabar», armá tu tema y volvé a tocar el mismo botón para parar. Las grabaciones quedan mientras la página esté abierta: bajalas en MP3 antes de cerrarla.',
  recording:'Grabando…',saving:'Guardando en MP3…',none:'No se grabó nada.',download:'Descargar',del:'Borrar',track:'tema',
  noLuis:'No se pudieron cargar los MIDIs de Luis.',
  luisNote:'«{t}» — {a}. Loops de 4 compases sacados de tus MIDIs: los que tienen ★ son de esta canción, los demás vienen de otras canciones tuyas y se adaptan a su armonía. Acordes: {c}.',
  chordsNote:' Acordes: {c}.',
  banks:{drums:'Batería',bass:'Bajo',mel:'Melodía',guit:'Guitarras y melodía',east:'Guitarras y Oriente',apoc:'Coros y ruinas',pads:'Pads',ldrums:'Baterías de Luis',lbass:'Bajos de Luis',lmel:'Melodías de Luis',lcomp:'Acordes y arpegios de Luis'},
  hints:{all:'se pueden todos',one:'uno a la vez'}},
 ru:{title:'Музыкальная коробка',lead:'Нажми квадрат — луп вступит с начала следующего такта. Нажми ещё раз — выключится.',back:'← Великий Композитор',
  play:'▶ Играть',stop:'■ Стоп',rec:'Запись',clr:'Выключить всё',slower:'Медленнее',faster:'Быстрее',chords:'Аккорды',song:'Песня Луиса',reroll:'🎲 Другие лупы',
  loading:'Загрузка звуков',takesH:'Твои записи',takesP:'Нажми «Запись», собери трек и нажми ту же кнопку, чтобы остановить. Записи хранятся, пока страница открыта — скачай их в MP3, прежде чем закрыть.',
  recording:'Идёт запись…',saving:'Сохраняю в MP3…',none:'Ничего не записалось.',download:'Скачать',del:'Удалить',track:'трек',
  noLuis:'Не удалось загрузить MIDI Луиса.',
  luisNote:'«{t}» — {a}. Лупы на 4 такта из твоих MIDI: со ★ — из этой песни, остальные — из других твоих песен, подстроенные под её гармонию. Аккорды: {c}.',
  chordsNote:' Аккорды: {c}.',
  banks:{drums:'Ударные',bass:'Бас',mel:'Мелодия',guit:'Гитары и мелодия',east:'Гитары и Восток',apoc:'Хоры и руины',pads:'Пэды',ldrums:'Ударные Луиса',lbass:'Басы Луиса',lmel:'Мелодии Луиса',lcomp:'Аккорды и арпеджио Луиса'},
  hints:{all:'можно все',one:'один за раз'}},
 en:{title:'Beat Box',lead:'Tap a square: the loop comes in at the start of the next bar. Tap it again to switch it off.',back:'← Gran Compositor',
  play:'▶ Play',stop:'■ Stop',rec:'Record',clr:'All off',slower:'Slower',faster:'Faster',chords:'Chords',song:'Luis song',reroll:'🎲 Other loops',
  loading:'Loading sounds',takesH:'Your recordings',takesP:'Tap “Record”, build your track and tap the same button to stop. Recordings stay while the page is open — download them as MP3 before closing it.',
  recording:'Recording…',saving:'Saving as MP3…',none:'Nothing was recorded.',download:'Download',del:'Delete',track:'track',
  noLuis:'Luis’s MIDIs could not be loaded.',
  luisNote:'“{t}” — {a}. 4-bar loops taken from your MIDIs: the ones with ★ come from this song, the rest come from your other songs and adapt to its harmony. Chords: {c}.',
  chordsNote:' Chords: {c}.',
  banks:{drums:'Drums',bass:'Bass',mel:'Melody',guit:'Guitars & melody',east:'Guitars & the East',apoc:'Choirs & ruins',pads:'Pads',ldrums:'Luis’s drums',lbass:'Luis’s basses',lmel:'Luis’s melodies',lcomp:'Luis’s chords & arpeggios'},
  hints:{all:'all at once',one:'one at a time'}},
 it:{title:'Scatola dei ritmi',lead:'Tocca un quadrato: il loop entra all’inizio della battuta successiva. Toccalo di nuovo e si spegne.',back:'← Gran Compositor',
  play:'▶ Suona',stop:'■ Stop',rec:'Registra',clr:'Spegni tutto',slower:'Più lento',faster:'Più veloce',chords:'Accordi',song:'Canzone di Luis',reroll:'🎲 Altri loop',
  loading:'Caricamento suoni',takesH:'Le tue registrazioni',takesP:'Tocca «Registra», costruisci il brano e tocca lo stesso tasto per fermare. Le registrazioni restano finché la pagina è aperta: scaricale in MP3 prima di chiuderla.',
  recording:'Registrazione…',saving:'Salvataggio in MP3…',none:'Non è stato registrato niente.',download:'Scarica',del:'Elimina',track:'brano',
  noLuis:'Impossibile caricare i MIDI di Luis.',
  luisNote:'«{t}» — {a}. Loop di 4 battute presi dai tuoi MIDI: quelli con ★ vengono da questa canzone, gli altri da altre tue canzoni e si adattano alla sua armonia. Accordi: {c}.',
  chordsNote:' Accordi: {c}.',
  banks:{drums:'Batteria',bass:'Basso',mel:'Melodia',guit:'Chitarre e melodia',east:'Chitarre e Oriente',apoc:'Cori e rovine',pads:'Pad',ldrums:'Batterie di Luis',lbass:'Bassi di Luis',lmel:'Melodie di Luis',lcomp:'Accordi e arpeggi di Luis'},
  hints:{all:'tutti insieme',one:'uno alla volta'}}
};
let lang='es';try{const s=localStorage.getItem('lfgc_caja_lang');if(TX[s])lang=s}catch(e){}
const T=()=>TX[lang],tr=x=>typeof x==='string'?x:(x[lang]||x.es),fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);

/* ---------- interfaz ---------- */
let pads=[],playing=false,step=0,nextT=0,timer=null,vis=[];
const leds=$('leds');
const TABS=[KITS[0],KITS[1],KITS[2],KITS[3],{id:'luis',name:L('Luis Fader','Луис Фадер','Luis Fader','Luis Fader'),sub:L('tus MIDIs','твои MIDI','your MIDIs','i tuoi MIDI')}].filter(k=>k.id!=='luis'||HAS_LUIS);
let songIdx=LUIS_SONGS[0]||0,seed=0;
function renderKits(){$('kits').innerHTML=TABS.map(k=>`<button class="kit" data-k="${k.id}" aria-pressed="${!!K&&k.id===K.id}"><b>${tr(k.name)}</b><small>${tr(k.sub)}</small></button>`).join('')}
function noteText(){
  const c=K.prog.map(x=>x.n).join(' → ');
  if(K.id==='luis')return fill(T().luisNote,{t:K.title,a:K.album,c}).replace(`» — ${K.title}. `,'». ').replace(`” — ${K.title}. `,'”. ');
  return tr(K.note)+(K.progs?fill(T().chordsNote,{c}):'');
}
function renderText(){
  document.documentElement.lang=lang;const t=T();
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
  $('bm').setAttribute('aria-label',t.slower);$('bp').setAttribute('aria-label',t.faster);
  playB.textContent=playing?t.stop:t.play;if(!R.on)$('rl').textContent=t.rec;
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  document.title='Luis Fader · '+t.title;
}
function renderBanks(){
  const t=T();
  $('banks').innerHTML=K.banks.map((b,bi)=>`<div class="bank" style="--c:var(--${BCOL[bi]});--t:var(--${BCOL[bi]}t)"><h2><b></b>${t.banks[b.name]||b.name} <em>· ${t.hints[b.hint]}</em></h2><div class="grid">${b.pads.map((p,i)=>`<button class="pad" data-b="${bi}" data-i="${i}"><span></span><small></small></button>`).join('')}</div></div>`).join('');
  pads=[];K.banks.forEach((b,bi)=>b.pads.forEach((p,i)=>{p.bank=bi;p.on=false;p.want=undefined;p.start=0;p.play=p.play||makePlay(p);p.el=document.querySelector(`.pad[data-b="${bi}"][data-i="${i}"]`);
    p.el.querySelector('span').textContent=p.n;p.el.querySelector('small').textContent=p.k;pads.push(p)}));
  leds.innerHTML='<i></i>'.repeat(BAR());leds.style.gridTemplateColumns=`repeat(${BAR()},1fr)`;
  $('kitNote').textContent=noteText();$('chord').textContent='';
  $('songPick').hidden=K.id!=='luis';$('reroll').hidden=K.id!=='luis';
  const pb=$('prog');pb.hidden=!(K.progs&&K.progs.length>1);if(!pb.hidden)pb.textContent=`${t.chords} ${K.pi+1}/${K.progs.length}`;
}
function setKit(id,force){
  if(!TABS.some(x=>x.id===id))return;if(!force&&K&&K.id===id&&pads.length)return;
  if(playing)stop();
  K=id==='luis'?luisKit(songIdx,seed):withPads(KITS.find(x=>x.id===id));
  bpm=K.bpm;$('bv').textContent=bpm+' BPM';document.body.dataset.kit=K.id;
  if(revOut)revOut.gain.value=K.wet;if(bus.d)bus.d.gain.value=.9*(K.dv||1);
  renderKits();renderBanks();loadKitSounds(K).then(showLoad);
  try{localStorage.setItem('lfgc_caja_kit',K.id)}catch(e){}
}
if(HAS_LUIS){const sel=$('song');let oa=-1,html='';LUIS_SONGS.forEach(i=>{const s=LSONG[i];if(s.a!==oa){if(oa>=0)html+='</optgroup>';html+=`<optgroup label="${LALB[s.a].replace(/"/g,'')}">`;oa=s.a}html+=`<option value="${i}">${s.t.replace(/</g,'')}</option>`});sel.innerHTML=html+'</optgroup>';
  try{const v=+localStorage.getItem('lfgc_caja_song');if(LUIS_SONGS.includes(v))songIdx=v}catch(e){}sel.value=songIdx;
  sel.onchange=()=>{songIdx=+sel.value;seed=0;try{localStorage.setItem('lfgc_caja_song',songIdx)}catch(e){}setKit('luis',true)};
  $('reroll').onclick=()=>{seed++;setKit('luis',true)};}
$('prog').onclick=()=>{if(!K.progs)return;K.pi=(K.pi+1)%K.progs.length;K.prog=K.progs[K.pi];$('prog').textContent=`${T().chords} ${K.pi+1}/${K.progs.length}`;$('kitNote').textContent=noteText()};
function paint(p){p.el.classList.toggle('on',p.on);p.el.classList.toggle('q',!p.on&&p.want===true);p.el.classList.toggle('qo',p.on&&p.want===false);if(!p.on)p.el.style.setProperty('--p','0%')}
function tap(p){
  init();if(ctx.state==='suspended')ctx.resume();
  if(p.want!==undefined)p.want=undefined;
  else if(p.on)p.want=false;
  else{p.want=true;if(p.bank===1)pads.forEach(q=>{if(q!==p&&q.bank===1){q.want=q.on?false:undefined;paint(q)}})}
  paint(p);if(!playing&&p.want)start();
}
function sched(st,t){
  if(st%BAR()===0){for(const p of pads)if(p.want!==undefined){p.on=p.want;p.want=undefined;p.start=st;vis.push({t,f:()=>paint(p)})}
    const ch=chordAt(st);vis.push({t,f:()=>{$('chord').textContent=ch.n}})}
  const tt=t+(st%2?K.swing*sd():0);
  for(const p of pads)if(p.on){const s=p.abs?st%p.len:(st-p.start)%p.len;try{p.play(s,tt,st)}catch(e){console.warn(e)}if(st%2===0)vis.push({t,f:()=>p.on&&p.el.style.setProperty('--p',(s+1)/p.len*100+'%')})}
  vis.push({t,f:()=>{[...leds.children].forEach((l,i)=>l.classList.toggle('l',i===st%BAR()));if(st%4===0){const g=document.querySelectorAll('.grid');g.forEach(x=>x.classList.add('b'));setTimeout(()=>g.forEach(x=>x.classList.remove('b')),90)}}});
}
function tick(){while(nextT<ctx.currentTime+.12){sched(step,nextT);nextT+=sd();step++}}
const playB=$('play');
function start(){init();ctx.resume();playing=true;step=0;nextT=ctx.currentTime+.06;tick();timer=setInterval(tick,25);playB.classList.add('on');playB.textContent=T().stop}
function stop(){playing=false;clearInterval(timer);vis=[];pads.forEach(p=>{p.on=false;p.want=undefined;paint(p)});[...leds.children].forEach(l=>l.classList.remove('l'));$('chord').textContent='';playB.classList.remove('on');playB.textContent=T().play}
(function loop(){if(ctx&&ctx.currentTime!=null){const now=ctx.currentTime;vis=vis.filter(v=>{if(v.t<=now){v.f();return false}return true})}requestAnimationFrame(loop)})();

$('kits').addEventListener('click',e=>{const b=e.target.closest('.kit');if(b)setKit(b.dataset.k)});
$('banks').addEventListener('pointerdown',e=>{const el=e.target.closest('.pad');if(!el)return;e.preventDefault();tap(K.banks[+el.dataset.b].pads[+el.dataset.i])});
$('banks').addEventListener('keydown',e=>{const el=e.target.closest('.pad');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(K.banks[+el.dataset.b].pads[+el.dataset.i])}});
playB.onclick=()=>{if(playing){stop();return}init();if(!pads.some(p=>p.want)){K.banks.slice(0,K.id==='luis'?4:3).forEach(b=>{const p=b.pads[0];if(p){p.want=true;paint(p)}})}start()};
$('clr').onclick=()=>pads.forEach(p=>{p.want=p.on?false:undefined;paint(p)});
const setB=d=>{bpm=Math.min(180,Math.max(60,bpm+d));$('bv').textContent=bpm+' BPM'};
$('bm').onclick=()=>setB(-5);$('bp').onclick=()=>setB(5);
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.lang;try{localStorage.setItem('lfgc_caja_lang',lang)}catch(e){}
  /* renderBanks reinicia los cuadrados: si estaba sonando, se recupera el estado */
  const keep=pads.map(p=>[p,p.on,p.want,p.start]);renderText();renderKits();renderBanks();
  keep.forEach(([p,on,want,st])=>{p.on=on;p.want=want;p.start=st;paint(p)})});

/* ---------- grabación en MP3 ---------- */
const R={on:false,ch:[[],[]],len:0,n:0,t0:0,iv:null},recB=$('rec'),rl=$('rl'),msg=$('msg');
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function loadLame(){if(window.lamejs)return Promise.resolve(true);return new Promise(res=>{const s=document.createElement('script');s.src='vendor/lame.min.js';s.onload=()=>res(!!window.lamejs);s.onerror=()=>res(false);document.head.appendChild(s)})}
function joinCh(c,len){const a=new Float32Array(len);let o=0;for(const x of c){a.set(x.subarray(0,Math.min(x.length,len-o)),o);o+=x.length;if(o>=len)break}return a}
const i16=f=>{const a=new Int16Array(f.length);for(let i=0;i<f.length;i++){const c=Math.max(-1,Math.min(1,f[i]));a[i]=c<0?c*0x8000:c*0x7fff}return a};
async function encode(Lc,Rc,sr){
  if(await loadLame()){const enc=new lamejs.Mp3Encoder(2,sr,192),l=i16(Lc),r=i16(Rc),o=[];
    for(let i=0;i<l.length;i+=1152){const m=enc.encodeBuffer(l.subarray(i,i+1152),r.subarray(i,i+1152));if(m.length)o.push(new Uint8Array(m))}
    const e=enc.flush();if(e.length)o.push(new Uint8Array(e));return{blob:new Blob(o,{type:'audio/mpeg'}),ext:'mp3'}}
  const n=Lc.length,buf=new ArrayBuffer(44+n*4),v=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
  const l=i16(Lc),r=i16(Rc);for(let i=0,o=44;i<n;i++,o+=4){v.setInt16(o,l[i],true);v.setInt16(o+2,r[i],true)}
  return{blob:new Blob([buf],{type:'audio/wav'}),ext:'wav'};
}
recB.onclick=async()=>{
  init();ctx.resume();const t=T();
  if(!R.on){R.ch=[[],[]];R.len=0;R.on=true;R.t0=Date.now();recB.classList.add('on');rl.textContent='0:00';R.iv=setInterval(()=>rl.textContent=fmt((Date.now()-R.t0)/1000),250);msg.textContent=t.recording;return}
  R.on=false;clearInterval(R.iv);recB.classList.remove('on');rl.textContent=t.rec;
  if(!R.len){msg.textContent=t.none;return}
  msg.textContent=t.saving;
  const len=R.len,Lc=joinCh(R.ch[0],len),Rc=joinCh(R.ch[1],len);R.ch=[[],[]];
  const{blob,ext}=await encode(Lc,Rc,ctx.sampleRate),url=URL.createObjectURL(blob),n=++R.n,name=`caja-musical-${K.id}-${n}.${ext}`;
  const d=document.createElement('div');d.className='take';
  d.innerHTML=`<b></b><audio controls src="${url}"></audio><a class="btn" href="${url}" download="${name}"></a><button class="btn del"></button>`;
  d.querySelector('b').textContent=`${tr(K.name)}${K.id==='luis'?' · '+K.title:''} · ${t.track} ${n} · ${fmt(len/ctx.sampleRate)}`;
  d.querySelector('a').textContent=`${t.download} ${ext.toUpperCase()}`;d.querySelector('.del').textContent=t.del;
  d.querySelector('.del').onclick=()=>{URL.revokeObjectURL(url);d.remove()};
  $('list').prepend(d);msg.textContent='';
};

/* ---------- inicio ---------- */
let saved='numetal';try{saved=localStorage.getItem('lfgc_caja_kit')||'numetal'}catch(e){}
K=null;renderText();setKit(TABS.some(k=>k.id===saved)?saved:'numetal');

/* prueba de volumen sin sonido (para desarrollo): CAJA.render('apoc',0,0) · CAJA.render('luis',1,0) */
window.CAJA={KITS,TABS,luisKit,async render(kid,bi,pi,bars=4){
  const k=kid==='luis'?luisKit(songIdx,seed):withPads(KITS.find(x=>x.id===kid));await loadKitSounds(k);const prevK=K,G=[ctx,master,comp,revIn,revOut,bus,noiseBuf];K=k;bus={};
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new O(2,Math.ceil(44100*(bars*BAR()*60/k.bpm/4+3)),44100);bpm=k.bpm;build(c);bus.d.gain.value=.9*(k.dv||1);
  const p=k.banks[bi].pads[pi],play=p.play||makePlay(p);let t=.05;for(let st=0;st<bars*BAR();st++){play(p.abs?st%p.len:st%p.len,t+(st%2?k.swing*sd():0),st);t+=sd()}
  const buf=await c.startRendering(),d=buf.getChannelData(0);let s=0,pk=0;for(const x of d){s+=x*x;pk=Math.max(pk,Math.abs(x))}
  K=prevK;[ctx,master,comp,revIn,revOut,bus,noiseBuf]=G;bpm=K.bpm;
  return{name:p.n,rms:+(20*Math.log10(Math.sqrt(s/d.length)+1e-9)).toFixed(1),peak:+(20*Math.log10(pk+1e-9)).toFixed(1)}}};
}

