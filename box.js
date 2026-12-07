/* Луис Фадер · Бит-бокс
   Квадраты с лупами в четырёх темах. Лупы вступают с начала следующего такта.
   Мелодические партии строятся по аккордам темы, поэтому всё звучит вместе.
   Звуки: записанные инструменты из samples/ (FluidR3 GM) + несколько синтезированных. */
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

const KITS=[
 {id:'chill',name:'Чиллстеп',sub:'мягко и мелодично',bpm:140,cb:2,kit:'Kit3',swing:0,wet:.55,
  note:'Ля минор · Am7 → Fmaj7 → Cmaj7 → Gadd9, по два такта. Всё на тёплых записанных инструментах.',
  prog:[C(45,m7,'Am7'),C(41,M7,'Fmaj7'),C(48,M7,'Cmaj7'),C(43,[0,4,7,14],'Gadd9')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Мягкий бит',k:'основа',d:{kick:'x.........o.....',snare:'........o.......'}},
    {n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Шейкер',k:'шуршит',d:{shk:'-o-o-o-o-o-o-o-o'}},
    {n:'Хлопок',k:'с эхом',d:{clap:'........o.......'}},
    {n:'Рим',k:'лёгкий',d:{rim:'...o...o...o.o..'}},
    {n:'Перкуссия',k:'томы',d:{tom3:'......o.......-.',tom2:'..........-.....'}},
    {n:'Брейк',k:'живее',d:{kick:'x.....o...x.....',snare:'....o.......o..-',hihat:'-.-.-.-.-.-.-.-.'}},
    {n:'Роллы',k:'хэты дробью',d:{hihat:'-.-.-.-.-.-.rrrr'}},
    {n:'Тарелка',k:'волна',fx:'swell'}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,10,0],[10,6,0]]}},
    {n:'Тёплый бас',k:'синт',b:{t:'smp',i:'synthBass',p:[[0,8,0],[8,4,7],[12,4,12]]}},
    {n:'Пальцевый',k:'живой',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[6,2,7],[8,4,0],[12,2,7],[14,2,12]]}},
    {n:'Мягкая волна',k:'1/4',b:{t:'wob',r:1,lo:90,hi:650,q:2,p:[[0,16,0]]}},
    {n:'Медленная волна',k:'1/2',b:{t:'wob',r:.5,lo:80,hi:520,q:1.5,p:[[0,16,0]]}},
    {n:'Фретлесс',k:'поёт',b:{t:'smp',i:'fretless',p:[[0,12,0],[12,4,7]]}},
    {n:'808',k:'с ударом',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'Пульс',k:'восьмые',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,7],[14,2,0]]}},
    {n:'Октавы',k:'прыгают',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,12]]}}]},
   {name:'Мелодия',hint:'можно все',pads:[
    {n:'Пэд',k:'облако',c:{i:'pad',h:[[0,16,.8]],cen:60}},
    {n:'Пианино',k:'аккорды',c:{i:'piano',h:[[0,4,.8],[6,2,.45],[8,4,.65],[14,2,.45]],cen:62,s:.012}},
    {n:'Арфа',k:'арпеджио',a:{i:'harp',g:2,seq:ARP1,cen:67}},
    {n:'Мелодия',k:'пианино',m:{i:'piano',ph:PH.lyr,cen:74}},
    {n:'Звоночки',k:'высоко',m:{i:'musicBox',ph:PH.bell,cen:79,v:.8}},
    {n:'Хор',k:'аа-аа',c:{i:'choir',h:[[0,16,.6]],cen:64}},
    {n:'Флейта',k:'дыхание',m:{i:'flute',ph:PH.long,cen:76,v:.7}},
    {n:'Э-пиано',k:'мягкое',c:{i:'epiano',h:[[2,2,.55],[6,2,.45],[10,2,.55],[14,2,.45]],cen:62}},
    {n:'Подъём',k:'2 такта',fx:'riser'}]}
  ]},
 {id:'tango',name:'Электротанго',sub:'рок, бандонеон, ню-метал',bpm:98,cb:1,kit:'Kit8',swing:0,wet:.22,dv:1.15,
  note:'В стиле «Предчувствия»: танго + рок и ню-метал. Рок-барабаны, гитара с перегрузом, бас медиатором и бандонеон.',
  progRom:[['i','iv','bII','V'],['iv','VII','III','III'],['iv','bII','VII','I'],['i','VI','iv','V'],['i','iv','V7','i'],['i','VII','VI','V7']],
  prog:[C(38,mi,'Dm'),C(43,mi,'Gm'),C(39,MA,'Eb'),C(45,MA,'A')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Рок-бит',k:'как в «Предчувствии»',d:{kick:'x......x..x.....',snare:'....x.......x...',hihat:'o.o.o.o.o.o.o.o.'}},
    {n:'Ню-метал',k:'двойная бочка',d:{kick:'x.x...x.x.x...x.',snare:'....x.......x...'}},
    {n:'Марш',k:'бочка на доли',d:{kick:'x...x...x...x...'}},
    {n:'Малый',k:'2 и 4',d:{snare:'....x.......x...'}},
    {n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Синкопа',k:'танго 3-3-2',d:{tom2:'x..o..o.x..o..o.',rim:'x..x..x.........'}},
    {n:'Сбивка',k:'раз в 2 такта',d:{snare:'....x.......x...'+'....x.......xoxx',tom1:'.'.repeat(24)+'x.x.....',tom3:'.'.repeat(28)+'..x.'}},
    {n:'Тарелка',k:'крэш',fx:'crash'},
    {n:'Хлопок',k:'с эхом',d:{clap:'....o.......o..-'}}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'Предчувствие',k:'бас медиатором',b:{t:'smp',i:'pickBass',p:[[0,3,0],[4,2,7],[7,1,0],[8,2,0],[10,2,0],[12,2,7],[15,1,12]]}},
    {n:'Рок-восьмые',k:'медиатор',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,0],[14,2,0]]}},
    {n:'Маркато',k:'синт',b:{t:'smp',i:'synthBass',p:[[0,3,0],[4,3,7],[8,3,0],[12,2,7],[15,1,12]]}},
    {n:'Синкопа',k:'3-3-2',b:{t:'smp',i:'pickBass',p:[[0,3,0],[3,3,0],[6,2,7],[8,3,0],[11,3,0],[14,2,7]]}},
    {n:'Контрабас',k:'танго',b:{t:'smp',i:'upright',p:[[0,4,0],[4,4,7],[8,4,0],[12,4,7]]}},
    {n:'Шаги',k:'пальцевый',b:{t:'smp',i:'fingerBass',p:[[0,4,0],[4,4,'T1'],[8,4,7],[12,4,'T1']]}},
    {n:'Октавы',k:'восьмые',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,12]]}},
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,8,0],[8,8,7]]}},
    {n:'Протяжка',k:'808',b:{t:'808',p:[[0,4,0],[6,2,0],[8,8,7]]}}]},
   {name:'Мелодия',hint:'можно все',pads:[
    {n:'Перегруз',k:'как в «Предчувствии»',c:{i:'distGuitar',pw:1,h:[[0,1,1],[4,1,.85],[8,1,1],[12,1,.85],[14,1,.7],[15,1,.6]],cen:52}},
    {n:'Риффы',k:'гитара восьмыми',c:{i:'distGuitar',pw:1,h:[[0,1,1],[2,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],cen:52}},
    {n:'Бандонеон соло',k:'мелодия',m:{i:'bandoneon',ph:PH.tango,cen:72}},
    {n:'Бандонеон',k:'маркато',c:{i:'bandoneon',h:[[0,1,1],[4,1,.8],[8,1,1],[12,1,.8]],cen:62}},
    {n:'Скрипка',k:'мелодия',m:{i:'violin',ph:PH.long,cen:76,v:.8}},
    {n:'Пианино',k:'3-3-2',c:{i:'piano',h:[[0,2,1],[3,2,.8],[6,2,.9],[8,2,1],[11,2,.8],[14,2,.9]],cen:60}},
    {n:'Струнные',k:'длинные',c:{i:'strings',h:[[0,16,.7]],cen:64}},
    {n:'Гитара',k:'нейлон',a:{i:'nylon',g:2,seq:ARP2,cen:64}},
    {n:'Подъём',k:'2 такта',fx:'riser'}]}
  ]},
 {id:'rap',name:'Таинственный рэп',sub:'Волны любви',bpm:80,cb:1,kit:'acoustic-kit',swing:.18,wet:.4,
  note:'Ми минор · Em → Cmaj7 → G → D. Шкатулка, скрипка, хор и мягкий 808 — ночь, море и тайна.',
  prog:[C(40,[0,3,7,14],'Em(add9)'),C(36,M7,'Cmaj7'),C(43,MA,'G'),C(38,MA,'D')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Бум-бэп',k:'классика',d:{kick:'x......x..x.....',snare:'....x.......x...'}},
    {n:'Медленный',k:'вполовину',d:{kick:'x......x..x.....',snare:'........x.......'}},
    {n:'Хэты',k:'с качем',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Трэп-хэты',k:'дробь',d:{hihat:'-.-.-.-r-.-.rrr-'}},
    {n:'Шейкер',k:'шуршит',d:{shk:'..o...o...o...o.'}},
    {n:'Щелчки',k:'с эхом',d:{clap:'....o.......o...'}},
    {n:'Рим',k:'тихо',d:{rim:'..-...-..-...-..'}},
    {n:'Винил',k:'треск',fx:'vinyl'},
    {n:'Тарелка',k:'волна',fx:'swell'}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'808',k:'с ударом',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'808 длинный',k:'гудит',b:{t:'808',p:[[0,16,0]]}},
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,6,0],[8,8,0]]}},
    {n:'808 вверх',k:'скользит',b:{t:'808',p:[[0,6,0],[6,4,0,{up:12}],[10,6,7]]}},
    {n:'Пальцевый',k:'живой',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[8,4,7],[12,4,0]]}},
    {n:'Фретлесс',k:'поёт',b:{t:'smp',i:'fretless',p:[[0,10,0],[10,6,7]]}},
    {n:'Тёмный',k:'синт',b:{t:'smp',i:'synthBass',p:[[0,3,0],[3,3,0],[8,8,0]]}},
    {n:'Волна',k:'медленная',b:{t:'wob',r:.5,lo:70,hi:480,q:2,p:[[0,16,0]]}},
    {n:'Синкопа',k:'808',b:{t:'808',p:[[0,3,0],[3,3,0],[6,2,7],[10,4,0]]}}]},
   {name:'Мелодия',hint:'можно все',pads:[
    {n:'Шкатулка',k:'тайна',m:{i:'musicBox',ph:PH.box,cen:79,v:.85}},
    {n:'Пианино',k:'арпеджио',a:{i:'piano',g:2,seq:ARP1,cen:67,v:.7}},
    {n:'Скрипка',k:'волны',m:{i:'violin',ph:PH.long,cen:74,v:.75}},
    {n:'Хор',k:'ночь',c:{i:'choir',h:[[0,16,.55]],cen:62}},
    {n:'Тёмный пэд',k:'туман',c:{i:'darkPad',h:[[0,16,.7]],cen:57}},
    {n:'Э-пиано',k:'аккорды',c:{i:'epiano',h:[[0,6,.6],[7,3,.4],[10,6,.5]],cen:62,s:.015}},
    {n:'Колокол',k:'редко',m:{i:'bell',ph:PH.call,cen:76,v:.6}},
    {n:'Арфа',k:'перебор',a:{i:'harp',g:2,seq:ARP3,cen:64,v:.7}},
    {n:'Свирель',k:'зов',m:{i:'panFlute',ph:PH.lyr,cen:76,v:.65}}]}
  ]},
 {id:'numetal',name:'Ню-метал',sub:'тяжёлые гитары',bpm:100,cb:1,kit:'acoustic-kit',swing:0,wet:.2,dv:.7,
  note:'Ми минор, тяжело и низко: гитары с перегрузом, слэп-бас, двойная бочка и вертушка диджея. Внутри — оттенки Kern, King Dark, Lame Cookie и Sistema Abajo.',
  progRom:[['i','i','bII','i'],['i','VI','bII','VII'],['i','i','VI','V'],['i','iv','bII','i'],['i','VI','III','VII'],['i','bII','i','V']],tonic:40,
  prog:[C(40,mi,'Em'),C(40,mi,'Em'),C(41,MA,'F'),C(40,mi,'Em')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Ню-метал',k:'основной бит',d:{kick:'x..x..x...x.x...',snare:'....x.......x...',hihat:'o.o.o.o.o.o.o.o.'}},
    {n:'Двойная бочка',k:'молотит',d:{kick:'xoxoxoxoxoxoxoxo',snare:'....x.......x...'}},
    {n:'Хип-хоп грув',k:'Lame Cookie',d:{kick:'x......x..x.....',snare:'....x.......x...',hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Безумный',k:'Sistema Abajo',d:{kick:'x.xx..x.x.xx..x.',snare:'....x..x....x...',hihat:'x.x.x.x.x.x.x.x.'}},
    {n:'Малый',k:'2 и 4',d:{snare:'....x.......x...'}},
    {n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Томы',k:'проход',d:{tom1:'.'.repeat(24)+'x.x.....',tom2:'.'.repeat(28)+'x.x.',tom3:'.'.repeat(30)+'xx'}},
    {n:'Крэш',k:'раз в 2 такта',fx:'crash'},
    {n:'Вертушка',k:'скретч диджея',fx:'scratch'}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'Kern',k:'бас медиатором',b:{t:'smp',i:'pickBass',p:[[0,1,0],[1,1,0],[3,2,0],[6,1,0],[8,1,0],[10,1,0],[11,2,0],[14,2,12]]}},
    {n:'Слэп',k:'щёлкает',b:{t:'smp',i:'slapBass',p:[[0,1,0],[2,1,12],[3,1,0],[6,1,0],[8,1,0],[10,1,12],[11,1,0],[14,2,7]]}},
    {n:'Восьмые',k:'медиатор',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,0],[14,2,0]]}},
    {n:'Грув',k:'пальцевый',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[7,1,0],[10,2,7],[12,4,0]]}},
    {n:'Октавы',k:'медиатор',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,12]]}},
    {n:'Синт-бас',k:'электро',b:{t:'smp',i:'synthBass',p:[[0,3,0],[3,3,0],[6,2,0],[8,3,0],[11,3,0],[14,2,12]]}},
    {n:'Гроул',k:'грязный',b:{t:'wob',r:2,lo:180,hi:1600,q:8,saw:1,dist:1,p:[[0,8,0],[8,8,0]]}},
    {n:'808',k:'с ударом',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,8,0],[8,8,0]]}}]},
   {name:'Гитары и мелодия',hint:'можно все',pads:[
    {n:'Риффы',k:'перегруз',c:{i:'distGuitar',pw:1,h:[[0,1,1],[1,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],cen:46}},
    {n:'Чаги',k:'глушёные',c:{i:'distGuitar',pw:1,h:[[0,1,1],[1,1,.55],[2,1,.55],[3,1,.9],[4,1,.55],[5,1,.55],[6,2,.95],[8,1,1],[9,1,.55],[10,1,.55],[11,1,.9],[12,4,1]],cen:46}},
    {n:'Длинные',k:'аккорды',c:{i:'distGuitar',pw:1,h:[[0,8,.9],[8,8,.85]],cen:52}},
    {n:'Колокол',k:'Kern',m:{i:'bell',ph:PH.call,cen:76,v:.7}},
    {n:'Пианино',k:'King Dark',m:{i:'piano',ph:PH.lyr,cen:72}},
    {n:'Чистая гитара',k:'Lame Cookie',a:{i:'cleanGuitar',g:2,seq:ARP2,cen:64,v:.8}},
    {n:'Восток',k:'Sistema Abajo',m:{i:'distGuitar',ph:PH.tango,cen:64,v:.8}},
    {n:'Тёмный пэд',k:'туман',c:{i:'darkPad',h:[[0,16,.7]],cen:57}},
    {n:'Хор',k:'мрачный',c:{i:'choir',h:[[0,16,.6]],cen:60}}]}
  ]},
 {id:'anatolia',name:'Анатолийский ню-метал',sub:'саз и перегруз',bpm:96,cb:1,kit:'acoustic-kit',swing:0,wet:.3,dv:.7,
  note:'Ми хиджаз (восточный лад): гитары с перегрузом, саз, кларнет, дарбука и тяжёлый бас. Внутри — оттенки meNgo, Hexagram, Karşılama, тёмного турецкого рэпа и Barış Mango.',
  progRom:[['I','bII','I','I'],['I','bII','iv','I'],['iv','bII','I','I'],['I','I','bII','bII'],['I','iv','bII','I']],tonic:40,
  prog:[C(40,MA,'E'),C(41,MA,'F'),C(40,MA,'E'),C(40,MA,'E')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Ню-мистерия',k:'основной бит',d:{kick:'x..x..x...x.x...',snare:'....x.......x...',rim:'..o...o.....o.o.'}},
    {n:'Дарбука',k:'максум',d:{dum:'x.......x.......',tek:'..x...x.....x...',ka:'...o.......o...o'}},
    {n:'Саиди',k:'дарбука',d:{dum:'x.....x.x.......',tek:'..x.........x...',ka:'.o..o.....o...o.'}},
    {n:'Hexagram',k:'рок',d:{kick:'x.......x.x.....',snare:'....x.......x...',hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Двойная бочка',k:'молотит',d:{kick:'xoxoxoxoxoxoxoxo',snare:'....x.......x...'}},
    {n:'Бендир',k:'рамочный барабан',d:{dum:'o...o...o...o...'}},
    {n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Томы',k:'проход',d:{tom1:'.'.repeat(24)+'x.x.....',tom2:'.'.repeat(28)+'x.x.',tom3:'.'.repeat(30)+'xx'}},
    {n:'Крэш',k:'раз в 2 такта',fx:'crash'}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'meNgo',k:'бас медиатором',b:{t:'smp',i:'pickBass',p:[[0,1,0],[1,1,0],[3,2,0],[6,1,0],[8,1,0],[10,1,0],[11,2,0],[14,2,12]]}},
    {n:'Слэп',k:'щёлкает',b:{t:'smp',i:'slapBass',p:[[0,1,0],[2,1,12],[3,1,0],[6,1,0],[8,1,0],[10,1,12],[11,1,0],[14,2,7]]}},
    {n:'Восьмые',k:'медиатор',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,0],[14,2,0]]}},
    {n:'Barış Mango',k:'октавы 70-х',b:{t:'smp',i:'fingerBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,7]]}},
    {n:'Тёмный рэп',k:'808',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'Синт-бас',k:'электро',b:{t:'smp',i:'synthBass',p:[[0,3,0],[3,3,0],[6,2,0],[8,3,0],[11,3,0],[14,2,12]]}},
    {n:'Гроул',k:'грязный',b:{t:'wob',r:2,lo:180,hi:1600,q:8,saw:1,dist:1,p:[[0,8,0],[8,8,0]]}},
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,8,0],[8,8,0]]}},
    {n:'Грув',k:'пальцевый',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[7,1,0],[10,2,7],[12,4,0]]}}]},
   {name:'Гитары и Восток',hint:'можно все',pads:[
    {n:'Риффы',k:'перегруз',c:{i:'distGuitar',pw:1,h:[[0,1,1],[1,1,.7],[3,2,.9],[6,1,.85],[8,1,1],[10,1,.75],[11,2,.9],[14,1,.8]],cen:46}},
    {n:'Саз',k:'хиджаз',m:{i:'saz',hz:1,ph:PH.hicaz,cen:64,v:.9}},
    {n:'Hexagram',k:'гитара хиджаз',m:{i:'distGuitar',hz:1,ph:PH.hicaz,cen:64,v:.8}},
    {n:'Кларнет',k:'Karşılama',m:{i:'clarinet',hz:1,ph:PH.hicaz2,cen:68,v:.8}},
    {n:'Гобой',k:'как зурна',m:{i:'oboe',hz:1,ph:PH.hicazLong,cen:70,v:.75}},
    {n:'Чаги',k:'глушёные',c:{i:'distGuitar',pw:1,h:[[0,1,1],[1,1,.55],[2,1,.55],[3,1,.9],[4,1,.55],[5,1,.55],[6,2,.95],[8,1,1],[9,1,.55],[10,1,.55],[11,1,.9],[12,4,1]],cen:46}},
    {n:'Орган',k:'Barış Mango',c:{i:'organ',h:[[0,2,.9],[2,2,.6],[4,2,.8],[6,2,.6],[8,2,.9],[10,2,.6],[12,2,.8],[14,2,.6]],cen:60}},
    {n:'Тёмный пэд',k:'тёмный рэп',c:{i:'darkPad',h:[[0,16,.7]],cen:57}},
    {n:'Струнные',k:'длинные',c:{i:'strings',h:[[0,16,.7]],cen:62}}]}
  ]},
 {id:'popfr',name:'Французский мрачный поп',sub:'тёмный и драматичный',bpm:116,cb:1,kit:'LINN',swing:0,wet:.4,dv:1.25,
  note:'Ля минор, гармонический: драма, ночь и синтезаторы 80-х. Внутри — оттенки Myriam Fermier, Alizia, Indocéane, Indira, Désirable и Stromo.',
  progRom:[['i','VI','III','VII'],['i','iv','VI','V'],['i','VI','VII','i'],['iv','i','VII','III'],['i','III','VI','V'],['VI','VII','i','i']],tonic:45,
  prog:[C(45,mi,'Am'),C(41,MA,'F'),C(48,MA,'C'),C(43,MA,'G')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Мрачный поп',k:'Myriam Fermier',d:{kick:'x.......x.x.....',snare:'....x.......x...',hihat:'o.-.o.-.o.-.o.-.',shk:'..o...o...o...o.'}},
    {n:'Электро',k:'Alizia',d:{kick:'x...x...x...x...',clap:'....x.......x...',ohat:'..o...o...o...o.'}},
    {n:'Баллада',k:'вполовину',d:{kick:'x.........x.....',snare:'........x.......',hihat:'-.-.-.-.-.-.-.-.'}},
    {n:'Stromo',k:'сухой бит',d:{kick:'x...x...x...x...',clap:'....o.......o...',hihat:'..o...o...o...o.'}},
    {n:'80-е',k:'Désirable',d:{kick:'x...x...x...x...',snare:'....x.......x...',hihat:'-o-o-o-o-o-o-o-o'}},
    {n:'Малый',k:'2 и 4',d:{snare:'....x.......x...'}},
    {n:'Шейкер',k:'шуршит',d:{shk:'-o-o-o-o-o-o-o-o'}},
    {n:'Томы',k:'проход',d:{tom1:'.'.repeat(24)+'x.x.....',tom2:'.'.repeat(28)+'x.x.',tom3:'.'.repeat(30)+'xx'}},
    {n:'Тарелка',k:'крэш',fx:'crash'}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'Myriam',k:'синт-бас',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,0],[4,2,12],[6,2,0],[8,2,0],[10,2,0],[12,2,12],[14,2,7]]}},
    {n:'Désirable',k:'октавы 80-х',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,7]]}},
    {n:'Indocéane',k:'медиатор',b:{t:'smp',i:'pickBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,7],[14,2,12]]}},
    {n:'Stromo',k:'восьмые',b:{t:'smp',i:'synthBass',p:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,0],[14,2,0]]}},
    {n:'Виолончель',k:'драма',b:{t:'smp',i:'cello',oc:12,p:[[0,8,0],[8,8,7]]}},
    {n:'Пальцевый',k:'живой',b:{t:'smp',i:'fingerBass',p:[[0,3,0],[3,3,0],[6,2,7],[8,4,0],[12,2,7],[14,2,12]]}},
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,8,0],[8,8,7]]}},
    {n:'808',k:'с ударом',b:{t:'808',p:[[0,7,0],[7,1,0],[10,6,7]]}},
    {n:'Волна',k:'мягкая',b:{t:'wob',r:1,lo:100,hi:800,q:3,p:[[0,8,0],[8,8,0]]}}]},
   {name:'Мелодия',hint:'можно все',pads:[
    {n:'Плак',k:'арпеджио',a:{i:'pluck',g:1,seq:[0,1,2,3,2,1,2,3],cen:64}},
    {n:'Струнные',k:'мелодия',m:{i:'strings',ph:PH.long,cen:72,v:.9}},
    {n:'Синт-лид',k:'Alizia',m:{i:'synthLead',ph:PH.box,cen:74,v:.7}},
    {n:'Гитара',k:'Indocéane',c:{i:'cleanGuitar',h:[[0,2,1],[2,2,.7],[4,2,.85],[6,2,.7],[8,2,.95],[10,2,.7],[12,2,.85],[14,2,.7]],cen:60,s:.018}},
    {n:'Стаккато',k:'струнные Indira',c:{i:'strings',h:[[0,1,1],[2,1,.7],[4,1,.85],[6,1,.7],[8,1,.95],[10,1,.7],[12,1,.85],[14,1,.7]],cen:64,v:1.4}},
    {n:'Пианино',k:'Stromo',c:{i:'piano',h:[[0,2,1],[3,1,.7],[6,2,.85],[10,2,.8],[14,2,.7]],cen:62}},
    {n:'Квадрат',k:'Désirable',m:{i:'squareLead',ph:PH.lyr,cen:74,v:.6}},
    {n:'Синт-пэд',k:'ночь',c:{i:'synthLead',h:[[0,8,.6],[8,8,.55]],cen:62,v:1}},
    {n:'Хор',k:'баллада',c:{i:'choir',h:[[0,16,.6]],cen:64}}]}
  ]},
 {id:'dub',name:'Дабстеп',sub:'жёсткий, как раньше',bpm:140,cb:2,kit:'Techno',swing:0,wet:.3,
  note:'Фа минор · Fm → Db → Ab → Eb. Воблы, гроул и лазеры — первая версия бокса.',
  prog:[C(41,mi,'Fm'),C(37,MA,'Db'),C(44,MA,'Ab'),C(39,MA,'Eb')],
  banks:[
   {name:'Ударные',hint:'можно все',pads:[
    {n:'Бочка',k:'вполовину',d:{kick:'x.........x.....'}},
    {n:'Малый',k:'на 3',d:{snare:'........x.......'}},
    {n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.o.-.'}},
    {n:'Хэты 16',k:'с дробью',d:{hihat:'-o-o-o-o-o-o-orr'}},
    {n:'Хлопок',k:'с эхом',d:{clap:'........x.......'}},
    {n:'Открытый',k:'хэт',d:{ohat:'......o.......o.'}},
    {n:'Брейк',k:'быстрый',d:{kick:'x.....x...x.....',snare:'....x.......x..-'}},
    {n:'Томы',k:'проход',d:{tom1:'........................x.x.....',tom2:'............................x.x.',tom3:'..............................xx'}},
    {n:'Рим',k:'перкуссия',d:{rim:'...o...o...o.o..'}}]},
   {name:'Бас',hint:'один за раз',pads:[
    {n:'Саб',k:'глубокий',b:{t:'sub',p:[[0,6,0],[8,4,0],[12,4,0]]}},
    {n:'Вобл 1/4',k:'медленный',b:{t:'wob',r:1,lo:110,hi:1900,q:9,saw:1,p:[[0,16,0]]}},
    {n:'Вобл 1/8',k:'классика',b:{t:'wob',r:2,lo:110,hi:2200,q:9,saw:1,p:[[0,8,0],[8,8,0]]}},
    {n:'Вобл 1/16',k:'быстрый',b:{t:'wob',r:4,lo:140,hi:2400,q:9,saw:1,p:[[0,6,0],[6,4,0],[10,6,0]]}},
    {n:'Триоль',k:'вобл 1/12',b:{t:'wob',r:3,lo:120,hi:2000,q:9,saw:1,p:[[0,16,0]]}},
    {n:'Гроул',k:'грязный',b:{t:'wob',r:4,lo:300,hi:2600,q:13,saw:1,dist:1,p:[[0,2,0],[3,1,0],[6,2,12],[10,2,0],[12,4,7]]}},
    {n:'Риз',k:'тёмный',b:{t:'wob',r:.25,lo:160,hi:900,q:4,saw:1,det:22,p:[[0,16,0]]}},
    {n:'Падение',k:'вниз',b:{t:'wob',r:2,lo:150,hi:2000,q:9,saw:1,slide:.5,p:[[0,6,12],[8,8,12]]}},
    {n:'Йой',k:'скорости',b:{t:'wob',lo:120,hi:2300,q:9,saw:1,p:[[0,4,0,{r:1}],[4,4,0,{r:2}],[8,4,7,{r:4}],[12,4,0,{r:3}]]}}]},
   {name:'Синты и FX',hint:'можно все',pads:[
    {n:'Аккорды',k:'пэд',c:{i:'pad',h:[[0,16,.7]],cen:60}},
    {n:'Арпеджио',k:'квадрат',a:{i:'squareLead',g:1,seq:[0,1,2,1,0,1,2,3,0,1,2,1,0,1,2,3],cen:72,v:.45,l:.8}},
    {n:'Лид',k:'мелодия',m:{i:'synthLead',ph:PH.lyr,cen:74,v:.6}},
    {n:'Хор',k:'нарезка',c:{i:'choir',h:[[0,2,.7],[3,2,.6],[6,2,.7],[8,2,.7],[11,2,.6],[14,2,.7]],cen:67}},
    {n:'Сирена',k:'тревога',fx:'siren'},
    {n:'Лазер',k:'пиу',fx:'laser'},
    {n:'Подъём',k:'2 такта',fx:'riser'},
    {n:'Колокола',k:'блеск',m:{i:'bell',ph:PH.bell,cen:79,v:.6}},
    {n:'Удар',k:'раз в 2 такта',fx:'impact'}]}
  ]}
];
const BCOL=['d','b','s','ink'];


/* ---------- «Волны любви»: те же звуки, что в песнях Луиса (стили ondedamore, volny2–4, rapmist2 из data.js и variants.js) ---------- */
PH.waltz=[[0,8,2],[8,4,1],[12,12,0],[24,8,3],[32,4,2],[36,12,1]];
PH.waltz2=[[0,12,0],[12,12,1],[24,6,2],[30,6,3],[36,12,2]];
const TRI_PH={lyr:'waltz',long:'waltz2',box:'waltz',bell:'waltz2',tango:'waltz',call:'waltz2'};
const HITS={pad2:[[0,8,.8],[8,8,.75]],off:[[2,1,.9],[6,1,.85],[10,1,.9],[14,1,.85]],eighth:[[0,2,1],[2,2,.7],[4,2,.85],[6,2,.7],[8,2,.95],[10,2,.7],[12,2,.85],[14,2,.7]],
  pluck:[[2,1,.9],[3,1,.6],[6,1,.85],[7,1,.6],[10,1,.9],[11,1,.6],[14,1,.85],[15,1,.6]],whole:[[0,16,.8]]};
const HITS3={pad2:[[0,12,.8]],off:[[4,2,.7],[8,2,.7]],eighth:[[0,2,1],[2,2,.7],[4,2,.85],[6,2,.7],[8,2,.85],[10,2,.7]],pluck:[[4,1,.9],[5,1,.6],[8,1,.9],[9,1,.6]],whole:[[0,12,.8]],waltz:[[0,4,.9],[4,4,.5],[8,4,.5]]};
const BP={long:[[0,8,0],[8,8,7]],oct8:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,12],[12,2,0],[14,2,7]],root8:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0],[12,2,7],[14,2,12]],
  one3:[[0,4,0],[4,4,7],[8,4,0],[12,4,7]],b808:[[0,7,0],[7,1,0],[10,6,7]],fing:[[0,4,0],[6,2,0],[8,4,7],[12,4,0]]};
const BP3={long:[[0,12,0]],oct8:[[0,2,0],[2,2,12],[4,2,0],[6,2,12],[8,2,0],[10,2,7]],root8:[[0,2,0],[2,2,0],[4,2,0],[6,2,0],[8,2,0],[10,2,0]],
  one3:[[0,4,0],[4,4,7],[8,4,7]],b808:[[0,8,0],[8,4,7]],fing:[[0,4,0],[6,2,0],[8,4,7]]};
const INAME={piano:'Пианино',violin:'Скрипка',cello:'Виолончель',choir:'Хор',strings:'Струнные',harp:'Арфа',nylon:'Гитара',pluck:'Плак',bell:'Колокол',musicBox:'Шкатулка',
  synthBass:'Синт-бас',pickBass:'Бас-медиатор',upright:'Контрабас',fingerBass:'Пальцевый',fretless:'Фретлесс',cleanGuitar:'Чистая гитара',steel:'Акустика',distGuitar:'Перегруз',
  brass:'Медь',whistle:'Свистулька',synthLead:'Синт-лид',pad:'Пэд',sub:'Саб','808':'808',wob:'Волна'};
const ST={
 ondedamore:{album:'Волны любви',bpm:76,kit:'Kit3',dv:.55,wet:.5,dr:{kick:'x.......x.......',rim:'............o...',shk:'..o...o...o...o.'},
  progs:[['i','VI','III','VII'],['VI','III','VII','i'],['i','iv','VI','V'],['i','VI','iv','V7'],['VI','VII','III','i'],['i','VII','VI','VII']],
  comp:{a:{i:'piano',g:2,seq:[0,1,2,3,2,1,2,1],cen:64}},bass:{t:'smp',i:'cello',oc:12,p:'long'},mel:{i:'violin',ph:'lyr',cen:74}},
 volny2:{album:'Волны любви 2 · Крепость в полумраке',bpm:76,kit:'acoustic-kit',dv:.65,wet:.55,dr:{kick:'x.......x.......',snare:'........o.......',tom3:'............o.o.',tom2:'..............o.'},
  progs:[['i','bII','i','i'],['i','iv','i','bII'],['VI','iv','V','i'],['VI','VII','i','i'],['i','VII','VI','v'],['i','III','iv','bII']],
  comp:{c:{i:'strings',h:'pad2',cen:62}},bass:{t:'smp',i:'cello',oc:12,p:[[0,8,0],[8,6,0],[14,2,7]]},mel:{i:'choir',ph:'long',cen:69}},
 volny3:{album:'Волны любви 3 · Город без улыбок',bpm:104,kit:'Techno',dv:1,wet:.35,dr:{kick:'x...x...x...x...',clap:'....o.......o...',ohat:'..o...o...o...o.',hihat:'-.-.-.-.-.-.-.-.'},
  progs:[['i','VI','III','V'],['i','VI','iv','v'],['i','VII','iv','i'],['i','V','iv','i'],['VI','VII','i','i'],['i','VI','iv','V']],
  comp:{c:{i:'pluck',h:'pluck',cen:64}},bass:{t:'smp',i:'synthBass',p:'oct8'},mel:{i:'piano',ph:'box',cen:74}},
 volny4:{album:'Волны любви 4 · Нарисованный мир',bpm:128,kit:'acoustic-kit',dv:1,wet:.3,dr:{kick:'x.......x.x.....',snare:'....x.......x...',hihat:'o.-.o.-.o.-.o.-.'},
  progs:[['VI','iv','i','i'],['i','VI','ii°','V'],['iv','V','i','VI'],['i','VII','VI','V'],['VI','VII','i','i'],['VI','iv','VI','VII']],
  comp:{c:{i:'cleanGuitar',h:'eighth',cen:60,s:.018}},bass:{t:'smp',i:'pickBass',p:'root8'},mel:{i:'synthLead',ph:'lyr',cen:74}},
 rapmist2:{album:'Таинственный рэп 2 (Волны любви)',bpm:80,kit:'acoustic-kit',dv:.9,wet:.45,swing:.2,dr:{kick:'x......x..x.....',snare:'........x.......',hihat:'o.-.o.-.o.-.o.-.',shk:'..o...o...o...o.'},
  progs:[['i','VI','III','VII'],['VI','III','VII','i'],['i','iv','VI','V'],['i','VI','iv','V7'],['VI','VII','III','i'],['i','VII','VI','VII']],
  comp:{a:{i:'piano',g:2,seq:[0,1,2,3,2,1,2,1],cen:64}},bass:{t:'808',p:'b808'},mel:{i:'violin',ph:'long',cen:74}}
};
const SONGS=[
 ['ondedamore','«Волны любви»',{}],
 ['ondedamore','«Глубина любви»',{bpm:68,mel:{i:'choir',ph:'long',cen:69},comp:{a:{i:'harp',g:2,seq:[0,1,2,3,2,1,2,1],cen:64}}}],
 ['ondedamore','«Дождь»',{bpm:82,comp:{a:{i:'piano',g:1,seq:[0,2,1,3,2,1,3,2],cen:72,v:.6}},mel:{i:'strings',ph:'long',cen:72},progs:[['i','VI','iv','V'],['i','VII','VI','V'],['i','III','VII','i']]}],
 ['ondedamore','«Тайна в твоих слезах»',{bpm:84,comp:{a:{i:'nylon',g:2,seq:[0,1,2,1,3,1,2,1],cen:62}},mel:{i:'violin',ph:'lyr',cen:74},progs:[['i','VII','VI','V'],['i','iv','V','i'],['VI','V','i','i']]}],
 ['volny2','«Крепость в полумраке»',{}],
 ['volny2','«Вердеград»',{bpm:80,progs:[['i','VII','VI','v'],['i','v','VI','VII'],['i','VII','i','v']],mel:{i:'cello',ph:'long',cen:60}}],
 ['volny2','«Танцуй со мной под луной»',{bpm:96,tri:1,dr:{kick:'x...........',rim:'....o...o...'},comp:{c:{i:'strings',h:'waltz',cen:62}},bass:{t:'smp',i:'cello',oc:12,p:'one3'},mel:{i:'violin',ph:'lyr',cen:74}}],
 ['volny2','«Гимн Вердеграда»',{bpm:84,dv:.9,dr:{kick:'x.......x.......',snare:'....x.......x...',tom3:'............xoxo'},comp:{c:{i:'brass',h:'pad2',cen:60}},mel:{i:'choir',ph:'long',cen:69},progs:[['i','VI','III','VII'],['VI','VII','i','i'],['i','iv','V','i']]}],
 ['volny3','«Город без улыбок»',{}],
 ['volny3','«Улыбаюсь без страха»',{bpm:100,progs:[['i','VI','III','V'],['i','VI','III','VII']],comp:{c:{i:'piano',h:'off',cen:62}},mel:{i:'synthLead',ph:'box',cen:74}}],
 ['volny3','«Я твоя»',{bpm:92,dr:{kick:'x.........x.....',snare:'........x.......',hihat:'-.-.-.-.-.-.-.-.'},comp:{c:{i:'pad',h:'pad2',cen:60}},mel:{i:'piano',ph:'long',cen:74}}],
 ['volny3','«Однажды мы поедем к морю»',{bpm:108,major:1,progs:[['I','V','vi','IV'],['vi','IV','I','V'],['I','iii','IV','V']],comp:{c:{i:'steel',h:'eighth',cen:60,s:.018}},mel:{i:'whistle',ph:'lyr',cen:79}}],
 ['volny4','«Нарисованный мир»',{}],
 ['volny4','«Бури сердца»',{bpm:136,progs:[['i','VI','ii°','V'],['i','iv','ii°','V']],comp:{c:{i:'distGuitar',h:'eighth',cen:52,pw:1}},mel:{i:'violin',ph:'lyr',cen:76}}],
 ['volny4','«Миражи»',{bpm:124,kit:'Techno',progs:[['iv','V','i','VI'],['VI','iv','V','i']],comp:{a:{i:'pluck',g:1,seq:[0,1,2,3,2,1,2,3],cen:67}}}],
 ['volny4','«Каменный сон»',{bpm:118,progs:[['i','VII','VI','V'],['VI','V','i','i']],comp:{c:{i:'strings',h:'pad2',cen:62}},mel:{i:'cello',ph:'long',cen:60}}],
 ['rapmist2','«Таинственный рэп 2»',{}]
];
const NN=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
function roman(sym,tonic,major){
  let s=sym,flat=0;if(s[0]==='b'){flat=1;s=s.slice(1)}
  const sev=/7$/.test(s);s=s.replace('7','');const dim=s.includes('°');s=s.replace('°','');
  const up=s===s.toUpperCase(),deg=['I','II','III','IV','V','VI','VII'].indexOf(s.toUpperCase());
  const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],semi=flat?MAJ[deg]-1:(major?MAJ:MIN)[deg];
  let iv=dim?[0,3,6]:up?[0,4,7]:[0,3,7];if(sev)iv=[...iv,10];
  const r=tonic+semi;return C(r,iv,NN[r%12]+(dim?'°':up?'':'m')+(sev?'7':''));
}
for(const t of KITS)if(t.progRom){t.progs=t.progRom.map(pr=>pr.map(r=>roman(r,t.tonic||38,false)));t.pi=0;t.prog=t.progs[0]}
function songKit(si){
  const [sid,title,o]=SONGS[si],base=ST[sid],S={...base,...o},tri=!!S.tri,B=tri?12:16,H=tri?HITS3:HITS,P=tri?BP3:BP;
  const ph=x=>tri?(TRI_PH[x]||x):x,hits=h=>typeof h==='string'?H[h]||H.pad2:h,bp=p=>typeof p==='string'?P[p]:p;
  const fix=sp=>{if(sp.c)return{c:{...sp.c,h:hits(sp.c.h)}};if(sp.a)return{a:{...sp.a}};if(sp.m)return{m:{...sp.m,ph:ph(sp.m.ph)}};return sp};
  const dots=n=>'.'.repeat(n);
  const drums=[{n:'Ритм песни',k:'как в песне',d:S.dr}].concat(tri?[
    {n:'Бочка',k:'на раз',d:{kick:'x.....-.....'}},{n:'Малый',k:'на два и три',d:{snare:'....o...o...'}},{n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.'}},
    {n:'Шейкер',k:'шуршит',d:{shk:'-o-o-o-o-o-o'}},{n:'Рим',k:'тихо',d:{rim:'........o...'}},{n:'Литавры',k:'раскат',d:{tom3:dots(18)+'o.x.x.'}},
    {n:'Хлопок',k:'с эхом',d:{clap:'....o.......'}},{n:'Тарелка',k:'волна',fx:'swell'}]:[
    {n:'Тихий',k:'бочка и рим',d:{kick:'x.......x.......',rim:'....o.......o...'}},{n:'Бочка',k:'основа',d:{kick:'x.......x.x.....'}},{n:'Малый',k:'2 и 4',d:{snare:'....o.......o...'}},
    {n:'Хэты',k:'восьмые',d:{hihat:'o.-.o.-.o.-.o.-.'}},{n:'Шейкер',k:'шуршит',d:{shk:'..o...o...o...o.'}},{n:'Рим',k:'тихо',d:{rim:'............o...'}},
    {n:'Литавры',k:'раскат',d:{tom2:dots(24)+'o.o.....',tom3:dots(28)+'x.xx'}},{n:'Тарелка',k:'волна',fx:'swell'}]);
  const sb={...S.bass,p:bp(S.bass.p)},bn=INAME[sb.t==='smp'?sb.i:sb.t]||'Бас';
  const balt=[
    {n:'Виолончель',k:'длинно',b:{t:'smp',i:'cello',oc:12,p:P.long}},{n:'Синт-бас',k:'октавы',b:{t:'smp',i:'synthBass',p:P.oct8}},
    {n:'Бас-медиатор',k:'восьмые',b:{t:'smp',i:'pickBass',p:P.root8}},{n:'Контрабас',k:'шаги',b:{t:'smp',i:'upright',p:P.one3}},
    {n:'808',k:'с ударом',b:{t:'808',p:P.b808}},{n:'Саб',k:'глубокий',b:{t:'sub',p:P.long}},{n:'Пальцевый',k:'живой',b:{t:'smp',i:'fingerBass',p:P.fing}},
    {n:'Фретлесс',k:'поёт',b:{t:'smp',i:'fretless',p:P.long}},{n:'Волна',k:'мягкая',b:{t:'wob',r:.5,lo:80,hi:520,q:1.5,p:P.long}}
  ].filter(x=>(x.b.t==='smp'?x.b.i:x.b.t)!==(sb.t==='smp'?sb.i:sb.t)).slice(0,8);
  const ci=(S.comp.c||S.comp.a).i,mi=S.mel.i;
  const malt=[
    {n:'Пианино',k:'волны',a:{i:'piano',g:2,seq:[0,1,2,3,2,1,2,1],cen:64,v:.7}},{n:'Скрипка',k:'мелодия',m:{i:'violin',ph:ph('long'),cen:76,v:.8}},
    {n:'Хор',k:'аа-аа',c:{i:'choir',h:H.whole,cen:64,v:.8}},{n:'Струнные',k:'длинные',c:{i:'strings',h:H.pad2,cen:62,v:.9}},
    {n:'Арфа',k:'перебор',a:{i:'harp',g:2,seq:ARP3,cen:64,v:.7}},{n:'Виолончель',k:'мелодия',m:{i:'cello',ph:ph('long'),cen:60}},
    {n:'Гитара',k:'нейлон',a:{i:'nylon',g:2,seq:ARP2,cen:62}},{n:'Шкатулка',k:'тайна',m:{i:'musicBox',ph:ph('box'),cen:79,v:.8}},
    {n:'Колокол',k:'редко',m:{i:'bell',ph:ph('call'),cen:76,v:.6}},{n:'Плак',k:'синт',c:{i:'pluck',h:H.pluck,cen:64}}
  ].filter(x=>{const i=(x.a||x.m||x.c).i;return i!==ci&&i!==mi}).slice(0,7);
  const progs=S.progs.map(pr=>pr.map(r=>roman(r,S.major?48:45,S.major)));
  return{id:'volny',song:si,name:'Волны любви',sub:'песни Луиса',title,album:S.album,bpm:S.bpm,cb:1,kit:S.kit,swing:S.swing||0,wet:S.wet,bar:B,dv:S.dv,progs,pi:0,prog:progs[0],
    banks:[{name:'Ударные',hint:'можно все',pads:drums},
      {name:'Бас',hint:'один за раз',pads:[{n:bn,k:'как в песне',b:sb},...balt]},
      {name:'Мелодия',hint:'можно все',pads:[{n:INAME[ci]||'Аккомпанемент',k:'как в песне',...fix(S.comp)},{n:INAME[mi]||'Мелодия',k:'мелодия песни',...fix({m:S.mel})},...malt]}]};
}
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
const BANK=typeof SAMPLE_BANK!=='undefined'?SAMPLE_BANK:null;
let loadDone=0,loadTotal=0;
function tickLoad(){loadDone++;showLoad()}
function showLoad(){const el=$('load');if(!el)return;el.textContent=loadDone<loadTotal?`Загрузка звуков: ${Math.round(loadDone/loadTotal*100)}%`:''}
function loadInst(k){
  if(k==='saz')k='steel';
  if(SAMP[k])return Promise.resolve(true);if(_ld[k])return _ld[k];
  const info=BANK&&BANK.inst[k];if(!info)return Promise.resolve(false);
  loadTotal+=info.notes.length;showLoad();
  return _ld[k]=Promise.all(info.notes.map(n=>fetchBuf(`samples/inst/${k}/${n}.mp3`).then(b=>{tickLoad();return[n,b]})))
   .then(l=>{SAMP[k]={notes:info.notes,bufs:new Map(l),gain:dbGain(info.db,(BASS_INST.includes(k)?-19:-23)+(TRIM[k]||0))};return true})
   .catch(e=>{console.warn('звук',k,e);delete _ld[k];return false});
}
function loadKit(kit){
  if(DRUM[kit])return Promise.resolve(true);if(_ld['kit:'+kit])return _ld['kit:'+kit];
  const lv=BANK&&BANK.drums[kit];if(!lv)return Promise.resolve(false);
  const T={kick:-16,snare:-19,hihat:-28,tom1:-21,tom2:-21,tom3:-21};loadTotal+=6;showLoad();
  return _ld['kit:'+kit]=Promise.all(Object.keys(T).map(f=>fetchBuf(`samples/drums/${kit}/${f}.mp3`).then(b=>{tickLoad();return[f,{buf:b,gain:dbGain(lv[f],T[f])}]})))
   .then(l=>{DRUM[kit]=Object.fromEntries(l);return true}).catch(e=>{console.warn('кит',kit,e);delete _ld['kit:'+kit];return false});
}
function kitInstruments(k){const s=new Set(['choir','strings','pad','darkPad']);k.banks.forEach(b=>b.pads.forEach(p=>{const i=(p.c||p.a||p.m||{}).i||(p.b&&p.b.i);if(i)s.add(i)}));return[...s]}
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
  const I=SAMP[inst],rel=REL[inst]||.2;
  if(inst==='pluck'){pluck(m,t,dur,v,b,send);return}
  if(inst==='saz'){const step=.065;if(dur<=step*2){smp('steel',m,t,dur,v,b,send);return}for(let x=0,i=0;x<dur-.02;x+=step,i++)smp('steel',m,t+x,Math.min(step,dur-x),v*(i?.6:1),b,send);return}
  if(!I){const o=osc(inst&&BASS_INST.includes(inst)?'triangle':'sine',mf(m),t,dur+rel),g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12*v,t+.01);g.gain.setValueAtTime(.12*v,t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+rel);o.connect(g);out(g,b,send);return}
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
function hit(name,t,v){if(name==='dum')return dum(t,v);if(name==='tek')return tek(t,v);if(name==='ka')return tek(t,v,1);if(name==='shk')shk(t,v);else if(name==='rim')rim(t,v);else if(name==='clap')clap(t,v);else if(name==='ohat')ohat(t,v);else dsmp(name,t,v)}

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
const FX={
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
 {n:'Воздушный',k:'высоко и легко',pd:{osc:[{w:'triangle',det:-7},{w:'triangle',det:7},{w:'sine',oct:12,g:.35}],f:3200,cen:76,a:1.4,r:1.8,rv:1,v:.05,air:.02}},
 {n:'Эфирный',k:'хор и сияние',pd:{i:'choir',vs:.4,osc:[{w:'sine',oct:12,g:1},{w:'sine',oct:19,g:.35}],f:6000,cen:69,a:1,r:2,rv:1.1,v:.018}},
 {n:'Низкий',k:'глубина',pd:{osc:[{w:'sawtooth',det:-5},{w:'sawtooth',det:5},{w:'sine',oct:-12,g:.8}],f:380,q:1,cen:45,a:.6,r:1.2,rv:.3,v:.04}},
 {n:'Высокий',k:'струнные вверху',pd:{i:'strings',vs:.4,cen:84,a:.8,r:1.4,rv:.8}},
 {n:'Тёплый',k:'мягкое облако',pd:{i:'pad',vs:.35,osc:[{w:'sawtooth',det:-9},{w:'sawtooth',det:9}],f:900,cen:62,a:.7,r:1.4,rv:.6,v:.01}},
 {n:'Тёмный',k:'туман',pd:{i:'darkPad',vs:.6,cen:55,a:.8,r:1.6,rv:.6}},
 {n:'Свип',k:'фильтр дышит',pd:{osc:[{w:'sawtooth',det:-8},{w:'sawtooth',det:8},{w:'square',det:0,g:.4}],f:300,sweep:2600,q:5,cen:60,a:.4,r:1.2,rv:.6,v:.045}},
 {n:'Стеклянный',k:'звенит',pd:{osc:[{w:'sine'},{w:'sine',oct:12,g:.3},{w:'sine',oct:24,g:.12}],f:9000,cen:79,a:.25,r:2.2,rv:1,v:.05,trem:4}},
 {n:'Космос',k:'ветер и звёзды',pd:{osc:[{w:'sawtooth',det:-14},{w:'sawtooth',det:14},{w:'triangle',oct:12,g:.5}],f:1500,cen:64,a:1.6,r:2.2,rv:1.2,v:.05,vib:12,air:.035}}
];
const padBank=()=>({name:'Пэды',hint:'можно все',pads:PADDEF.map(x=>({n:x.n,k:x.k,pd:x.pd}))});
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
  if(p.d){const L=Math.max(...Object.values(p.d).map(x=>x.length)),V={x:1,o:.6,'-':.35};p.len=L;
    return(s,t)=>{for(const k in p.d){const c=p.d[k][s%p.d[k].length];if(c==='r'){hit(k,t,.45);hit(k,t+sd()/2,.35)}else if(V[c])hit(k,t,V[c])}}}
  if(p.pd){const o=p.pd;p.len=BAR();return(s,t,st)=>{const span=BAR()*K.cb,pos=st%span;if(pos!==0&&s!==0)return;voice(chordAt(st),o.cen).forEach(m=>padNote(o,m,t,(span-pos)*sd()))}}
  if(p.fx){const l=FX[p.fx].len;p.len=typeof l==='function'?l():l;return FX[p.fx].p}
  if(p.b){const B=p.b;p.len=BAR();return(s,t,st)=>{for(const n of B.p){if(n[0]!==s)continue;const ch=chordAt(st),r=bassRoot(ch)+(B.oc||0);
      const m=typeof n[2]==='string'?r+ch.iv[+n[2].slice(1)]:r+n[2],dur=n[1]*sd(),o=n[3]?{...B,...n[3]}:B;
      if(B.t==='smp')smp(B.i,m,t,dur*.92,1,'b',0);else if(B.t==='sub')sub(t,dur,mf(m));else if(B.t==='808')b808(t,dur,mf(m),o);else wob(t,dur,mf(m),o)}}}
  if(p.c){const c=p.c;p.len=c.len||BAR();return(s,t,st)=>{for(const h of c.h){if(h[0]!==s)continue;(c.pw?power(chordAt(st),c.cen):voice(chordAt(st),c.cen)).forEach((m,i)=>smp(c.i,m,t+i*(c.s||0),h[1]*sd(),h[2]*(c.v||1)*.75,'s',K.wet*.6))}}}
  if(p.a){const a=p.a;p.len=BAR();return(s,t,st)=>{if(s%a.g)return;const ts=voice(chordAt(st),a.cen),i=a.seq[(s/a.g)%a.seq.length];smp(a.i,toneOf(ts,i),t,(a.l||a.g)*sd(),a.v||.75,'s',K.wet*.5)}}
  if(p.m){const m=p.m,ph=typeof m.ph==='string'?PH[m.ph]:m.ph;p.len=m.len||4*BAR();let tb=(K.tonic||40);while(tb<m.cen-6)tb+=12;while(tb>=m.cen+6)tb-=12;
    return(s,t,st)=>{for(const n of ph){if(n[0]!==s)continue;smp(m.i,m.hz?tb+HICAZ[n[2]%7]+12*Math.floor(n[2]/7):toneOf(voice(chordAt(st),m.cen),n[2]),t,n[1]*sd()*.95,m.v||.8,'s',K.wet*.7)}}}
  return()=>{};
}

/* ---------- интерфейс ---------- */
let pads=[],playing=false,step=0,nextT=0,timer=null,vis=[];
const leds=$('leds');
const KK=id=>KITS.find(k=>k.id===id),TABS=[KK('chill'),KK('tango'),KK('numetal'),KK('anatolia'),KK('popfr'),KK('rap'),{id:'volny',name:'Волны любви',sub:'звуки песен Луиса'},KK('dub')];
let songIdx=0;
function renderKits(){$('kits').innerHTML=TABS.map(k=>`<button class="kit" data-k="${k.id}" aria-pressed="${!!K&&k.id===K.id}"><b>${k.name}</b><small>${k.sub}</small></button>`).join('')}
function noteText(){
  if(K.id!=='volny')return K.note+(K.progs?` Аккорды: ${K.prog.map(c=>c.n).join(' → ')}.`:'');
  return `${K.title} — ${K.album}. Аккорды: ${K.prog.map(c=>c.n).join(' → ')}. Те же инструменты, ритм и аккорды, что в песне${K.bar===12?' (вальс на 3)':''}.`;
}
function renderBanks(){
  $('banks').innerHTML=K.banks.map((b,bi)=>`<div class="bank" style="--c:var(--${BCOL[bi]});--t:var(--${BCOL[bi]}t)"><h2><b></b>${b.name} <em>· ${b.hint}</em></h2><div class="grid">${b.pads.map((p,i)=>`<button class="pad" data-b="${bi}" data-i="${i}"><span></span><small></small></button>`).join('')}</div></div>`).join('');
  pads=[];K.banks.forEach((b,bi)=>b.pads.forEach((p,i)=>{p.bank=bi;p.on=false;p.want=undefined;p.start=0;p.play=p.play||makePlay(p);p.el=document.querySelector(`.pad[data-b="${bi}"][data-i="${i}"]`);
    p.el.querySelector('span').textContent=p.n;p.el.querySelector('small').textContent=p.k;pads.push(p)}));
  leds.innerHTML='<i></i>'.repeat(BAR());leds.style.gridTemplateColumns=`repeat(${BAR()},1fr)`;
  $('kitNote').textContent=noteText();$('chord').textContent='';
  const sp=$('songPick');sp.hidden=K.id!=='volny';
  const pb=$('prog');pb.hidden=!(K.progs&&K.progs.length>1);if(!pb.hidden)pb.textContent=`Аккорды ${K.pi+1}/${K.progs.length}`;
}
function setKit(id,force){
  if(!TABS.some(x=>x.id===id))return;if(!force&&K&&K.id===id&&id!=='volny'&&pads.length)return;
  if(playing)stop();
  K=withPads(id==='volny'?songKit(songIdx):KITS.find(x=>x.id===id));
  bpm=K.bpm;$('bv').textContent=bpm+' BPM';document.body.dataset.kit=K.id;
  if(revOut)revOut.gain.value=K.wet;if(bus.d)bus.d.gain.value=.9*(K.dv||1);
  renderKits();renderBanks();loadKitSounds(K).then(showLoad);
  try{localStorage.setItem('lfgc_box_kit',K.id)}catch(e){}
}
{const sel=$('song');let og='',html='';SONGS.forEach((x,i)=>{const al=ST[x[0]].album;if(al!==og){if(og)html+='</optgroup>';html+=`<optgroup label="${al}">`;og=al}html+=`<option value="${i}">${x[1]}</option>`});sel.innerHTML=html+'</optgroup>';
  try{songIdx=Math.min(SONGS.length-1,+localStorage.getItem('lfgc_box_song')||0)}catch(e){}sel.value=songIdx;
  sel.onchange=()=>{songIdx=+sel.value;try{localStorage.setItem('lfgc_box_song',songIdx)}catch(e){}setKit('volny',true)};}
$('prog').onclick=()=>{if(!K.progs)return;K.pi=(K.pi+1)%K.progs.length;K.prog=K.progs[K.pi];$('prog').textContent=`Аккорды ${K.pi+1}/${K.progs.length}`;$('kitNote').textContent=noteText()};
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
  for(const p of pads)if(p.on){const s=(st-p.start)%p.len;try{p.play(s,tt,st)}catch(e){console.warn(e)}if(st%2===0)vis.push({t,f:()=>p.on&&p.el.style.setProperty('--p',(s+1)/p.len*100+'%')})}
  vis.push({t,f:()=>{[...leds.children].forEach((l,i)=>l.classList.toggle('l',i===st%BAR()));if(st%4===0){const g=document.querySelectorAll('.grid');g.forEach(x=>x.classList.add('b'));setTimeout(()=>g.forEach(x=>x.classList.remove('b')),90)}}});
}
function tick(){while(nextT<ctx.currentTime+.12){sched(step,nextT);nextT+=sd();step++}}
const playB=$('play');
function start(){init();ctx.resume();playing=true;step=0;nextT=ctx.currentTime+.06;tick();timer=setInterval(tick,25);playB.classList.add('on');playB.textContent='■ Стоп'}
function stop(){playing=false;clearInterval(timer);vis=[];pads.forEach(p=>{p.on=false;p.want=undefined;paint(p)});[...leds.children].forEach(l=>l.classList.remove('l'));$('chord').textContent='';playB.classList.remove('on');playB.textContent='▶ Играть'}
(function loop(){if(ctx&&ctx.currentTime!=null){const now=ctx.currentTime;vis=vis.filter(v=>{if(v.t<=now){v.f();return false}return true})}requestAnimationFrame(loop)})();

$('kits').addEventListener('click',e=>{const b=e.target.closest('.kit');if(b)setKit(b.dataset.k)});
$('banks').addEventListener('pointerdown',e=>{const el=e.target.closest('.pad');if(!el)return;e.preventDefault();tap(K.banks[+el.dataset.b].pads[+el.dataset.i])});
$('banks').addEventListener('keydown',e=>{const el=e.target.closest('.pad');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(K.banks[+el.dataset.b].pads[+el.dataset.i])}});
playB.onclick=()=>{if(playing)stop();else{start();if(!pads.some(p=>p.want)){const B=K.banks;[B[0].pads[0],B[1].pads[0],B[2].pads[0]].forEach(p=>{p.want=true;paint(p)})}}};
$('clr').onclick=()=>pads.forEach(p=>{p.want=p.on?false:undefined;paint(p)});
const setB=d=>{bpm=Math.min(180,Math.max(60,bpm+d));$('bv').textContent=bpm+' BPM'};
$('bm').onclick=()=>setB(-5);$('bp').onclick=()=>setB(5);

/* ---------- запись в MP3 ---------- */
const R={on:false,ch:[[],[]],len:0,n:0,t0:0,iv:null},recB=$('rec'),rl=$('rl'),msg=$('msg');
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function loadLame(){if(window.lamejs)return Promise.resolve(true);return new Promise(res=>{const s=document.createElement('script');s.src='vendor/lame.min.js';s.onload=()=>res(!!window.lamejs);s.onerror=()=>res(false);document.head.appendChild(s)})}
function joinCh(c,len){const a=new Float32Array(len);let o=0;for(const x of c){a.set(x.subarray(0,Math.min(x.length,len-o)),o);o+=x.length;if(o>=len)break}return a}
const i16=f=>{const a=new Int16Array(f.length);for(let i=0;i<f.length;i++){const c=Math.max(-1,Math.min(1,f[i]));a[i]=c<0?c*0x8000:c*0x7fff}return a};
async function encode(L,Rr,sr){
  if(await loadLame()){const enc=new lamejs.Mp3Encoder(2,sr,192),l=i16(L),r=i16(Rr),out=[];
    for(let i=0;i<l.length;i+=1152){const m=enc.encodeBuffer(l.subarray(i,i+1152),r.subarray(i,i+1152));if(m.length)out.push(new Uint8Array(m))}
    const e=enc.flush();if(e.length)out.push(new Uint8Array(e));return{blob:new Blob(out,{type:'audio/mpeg'}),ext:'mp3'}}
  const n=L.length,buf=new ArrayBuffer(44+n*4),v=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
  const l=i16(L),r=i16(Rr);for(let i=0,o=44;i<n;i++,o+=4){v.setInt16(o,l[i],true);v.setInt16(o+2,r[i],true)}
  return{blob:new Blob([buf],{type:'audio/wav'}),ext:'wav'};
}
recB.onclick=async()=>{
  init();ctx.resume();
  if(!R.on){R.ch=[[],[]];R.len=0;R.on=true;R.t0=Date.now();recB.classList.add('on');rl.textContent='0:00';R.iv=setInterval(()=>rl.textContent=fmt((Date.now()-R.t0)/1000),250);msg.textContent='Идёт запись…';return}
  R.on=false;clearInterval(R.iv);recB.classList.remove('on');rl.textContent='Запись';
  if(!R.len){msg.textContent='Ничего не записалось.';return}
  msg.textContent='Сохраняю в MP3…';
  const len=R.len,L=joinCh(R.ch[0],len),Rr=joinCh(R.ch[1],len);R.ch=[[],[]];
  const{blob,ext}=await encode(L,Rr,ctx.sampleRate),url=URL.createObjectURL(blob),n=++R.n,name=`bit-boks-${K.id}-${n}.${ext}`;
  const d=document.createElement('div');d.className='take';
  d.innerHTML=`<b></b><audio controls src="${url}"></audio><a class="btn" href="${url}" download="${name}">Скачать ${ext.toUpperCase()}</a><button class="btn del">Удалить</button>`;
  d.querySelector('b').textContent=`${K.name} · трек ${n} · ${fmt(len/ctx.sampleRate)}`;
  d.querySelector('.del').onclick=()=>{URL.revokeObjectURL(url);d.remove()};
  $('list').prepend(d);msg.textContent='';
};

/* ---------- старт ---------- */
let saved='chill';try{saved=localStorage.getItem('lfgc_box_kit')||'chill'}catch(e){}
K=null;setKit(TABS.some(k=>k.id===saved)?saved:'chill');

/* проверка громкости без звука (для разработки): BOX.render('chill',0,0) */
window.BOX={KITS,SONGS,async render(kid,bi,pi,bars=4){
  const k=withPads(kid.startsWith('volny:')?songKit(+kid.slice(6)):KITS.find(x=>x.id===kid));await loadKitSounds(k);const prevK=K,G=[ctx,master,comp,revIn,revOut,bus,noiseBuf];K=k;bus={};
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new O(2,Math.ceil(44100*(bars*BAR()*60/k.bpm/4+3)),44100);bpm=k.bpm;build(c);bus.d.gain.value=.9*(k.dv||1);
  const p=k.banks[bi].pads[pi],play=p.play||makePlay(p);let t=.05;for(let st=0;st<bars*BAR();st++){play(st%p.len,t+(st%2?k.swing*sd():0),st);t+=sd()}
  const buf=await c.startRendering(),d=buf.getChannelData(0);let s=0,pk=0;for(const x of d){s+=x*x;pk=Math.max(pk,Math.abs(x))}
  K=prevK;[ctx,master,comp,revIn,revOut,bus,noiseBuf]=G;bpm=K.bpm;
  return{name:p.n,rms:+(20*Math.log10(Math.sqrt(s/d.length)+1e-9)).toFixed(1),peak:+(20*Math.log10(pk+1e-9)).toFixed(1)}}};
}
