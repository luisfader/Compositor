/* Luis Fader Gran Compositor — Aprendé piano con la música de Luis Fader.
   Usa los pasajes de 4 compases de luisdata.js (melodía + acompañamiento de sus MIDIs, en La menor / Do mayor)
   y los arregla para piano en 4 niveles. Sonido: piano del banco «Estilo XG» (samples/xg/inst/piano). */
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- textos ---------- */
const TX={
es:{back:'← Gran Compositor',allPieces:'← Todas las piezas',eyebrow:'Luis Fader · escuela de piano',h1a:'Aprendé piano',h1b:'con mi música',
 tagline:'Las piezas de Horizonte, Llantos desde el norte y toda mi música, arregladas para piano en cuatro niveles. Las notas caen sobre el teclado: tocás con el mouse, el teclado de la compu, la pantalla táctil o un teclado MIDI de verdad.',
 chooseLevel:'1 · Elegí tu nivel',featured:'2 · Empezá por acá',album:'Álbum',allMusic:'Toda mi música',
 howTitle:'Cómo practicar',how:['Escuchá el pasaje entero con ▶ Escuchar.','Practicá cada mano por separado con 🎹 Practicar: la música se detiene y te espera hasta que tocás la nota correcta.','Juntá las dos manos, todavía en modo espera.','Pasá a ⏱ A tiempo: la música no se detiene. Empezá lento y subí la velocidad cuando tengas 3 estrellas.','Cuando domines los pasajes A, B y C, tocá «Toda la pieza».'],
 keyNote:'Todas las piezas están pasadas a La menor / Do mayor: casi todo se toca en las teclas blancas.',
 lv:[['Primeros pasos','Solo la mano derecha. La melodía simplificada en negras.'],['Dos manos','Melodía en corcheas y una nota grave por compás en la izquierda.'],['Acordes','Melodía original y acordes de tres notas en la izquierda.'],['Como en el disco','Melodía original con el acompañamiento de Luis Fader en la izquierda.']],
 tips:['Nivel 1: solo la mano derecha. La melodía va en negras (una nota por pulso). Poné el pulgar en Do central y dejá que cada dedo tenga su tecla.','Nivel 2: la mano izquierda toca la nota grave del acorde, una vez por compás, y se queda apretada. La derecha toca la melodía en corcheas.','Nivel 3: la izquierda toca tríadas (acordes de 3 notas: dedos 5-3-1) dos veces por compás; la derecha, la melodía original. El nombre del acorde aparece a la izquierda de cada compás.','Nivel 4: la melodía original con el acompañamiento del disco (arpegios y acordes de Luis Fader) adaptado a la mano izquierda. Practicá las manos por separado antes de juntarlas.'],
 pass:'Pasaje',all:'Toda la pieza',lvl:'Nivel',right:'Mano derecha',left:'Mano izquierda',both:'Las dos',
 listen:'Escuchar',practice:'Practicar (te espera)',onTime:'A tiempo',stop:'Parar',speed:'Velocidad',
 metro:'Metrónomo',loop:'Repetir',names:'Nombres de notas',pcKeys:'Letras del teclado de la compu',octave:'octava',midi:'Teclado MIDI',
 midiOn:'Teclado MIDI conectado',midiNone:'No encontré ningún teclado MIDI. Conectalo por USB y volvé a tocar el botón.',midiNo:'Este navegador no puede usar teclados MIDI (probá con Chrome o Edge).',
 loading:'Cargando el piano…',play:'Tocá',waitMsg:'Tocá',ready:'Listo. Elegí cómo practicar.',countIn:'Preparados…',
 resTitle:['Seguí practicando','¡Bien!','¡Muy bien!','¡Perfecto!'],resHits:'Notas correctas',resWrong:'Teclas de más',resMiss:'Notas perdidas',again:'Otra vez',next:'Siguiente nivel',
 slower:'Probá un poco más lento.',pass1:'pasaje',passes:'pasajes',notes:'notas',
 foot:'Música de Luis Fader (MIDIs 2002–2014). Piano: GeneralUser GS (ver samples/CREDITS.md).',
 noteNames:['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','La#','Si'],minor:'m'},
ru:{back:'← Великий Композитор',allPieces:'← Все пьесы',eyebrow:'Луис Фадер · школа фортепиано',h1a:'Учись играть',h1b:'на моей музыке',
 tagline:'Пьесы из «Horizonte», «Llantos desde el norte» и вся моя музыка, переложенные для фортепиано в четырёх уровнях. Ноты падают на клавиатуру: играйте мышкой, клавиатурой компьютера, на сенсорном экране или на настоящей MIDI-клавиатуре.',
 chooseLevel:'1 · Выберите уровень',featured:'2 · Начните отсюда',album:'Альбом',allMusic:'Вся моя музыка',
 howTitle:'Как заниматься',how:['Послушайте отрывок целиком: ▶ Слушать.','Учите каждую руку отдельно в режиме 🎹 Учить: музыка останавливается и ждёт, пока вы не нажмёте правильную ноту.','Соедините руки, всё ещё в режиме ожидания.','Перейдите к ⏱ В темпе: музыка не останавливается. Начните медленно и ускоряйтесь, когда получите 3 звезды.','Когда освоите отрывки A, B и C, сыграйте «Всю пьесу».'],
 keyNote:'Все пьесы переведены в ля минор / до мажор: почти всё играется на белых клавишах.',
 lv:[['Первые шаги','Только правая рука. Упрощённая мелодия четвертями.'],['Две руки','Мелодия восьмыми и одна басовая нота в такте левой рукой.'],['Аккорды','Оригинальная мелодия и трезвучия в левой руке.'],['Как на альбоме','Оригинальная мелодия с аккомпанементом Луиса Фадера в левой руке.']],
 tips:['Уровень 1: только правая рука. Мелодия четвертями (одна нота на долю). Поставьте первый палец на до первой октавы.','Уровень 2: левая рука играет басовую ноту аккорда раз в такт и держит её. Правая играет мелодию восьмыми.','Уровень 3: левая рука играет трезвучия (пальцы 5-3-1) два раза в такт, правая — оригинальную мелодию. Название аккорда видно слева у каждого такта.','Уровень 4: оригинальная мелодия с аккомпанементом альбома (арпеджио и аккорды Луиса Фадера) для левой руки. Сначала учите руки отдельно.'],
 pass:'Отрывок',all:'Вся пьеса',lvl:'Уровень',right:'Правая рука',left:'Левая рука',both:'Обе',
 listen:'Слушать',practice:'Учить (с ожиданием)',onTime:'В темпе',stop:'Стоп',speed:'Скорость',
 metro:'Метроном',loop:'Повторять',names:'Названия нот',pcKeys:'Буквы клавиатуры компьютера',octave:'октава',midi:'MIDI-клавиатура',
 midiOn:'MIDI-клавиатура подключена',midiNone:'MIDI-клавиатура не найдена. Подключите её по USB и нажмите кнопку ещё раз.',midiNo:'Этот браузер не поддерживает MIDI (попробуйте Chrome или Edge).',
 loading:'Загружается фортепиано…',play:'Нажмите',waitMsg:'Нажмите',ready:'Готово. Выберите, как заниматься.',countIn:'Внимание…',
 resTitle:['Продолжайте заниматься','Хорошо!','Очень хорошо!','Отлично!'],resHits:'Верные ноты',resWrong:'Лишние нажатия',resMiss:'Пропущенные ноты',again:'Ещё раз',next:'Следующий уровень',
 slower:'Попробуйте чуть медленнее.',pass1:'отрывок',passes:'отрывка',notes:'нот',
 foot:'Музыка Луиса Фадера (MIDI 2002–2014). Фортепиано: GeneralUser GS (см. samples/CREDITS.md).',
 noteNames:['До','До#','Ре','Ре#','Ми','Фа','Фа#','Соль','Соль#','Ля','Ля#','Си'],minor:'m'}};
const CH_RU=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

/* ---------- estado guardado ---------- */
const SKEY='lfpiano_v1';
const S={lang:'es',level:1,album:21,best:{},oNames:true,oMetro:false,oLoop:false,oKeys:false};
try{const s=JSON.parse(localStorage.getItem(SKEY));if(s)Object.assign(S,s);}catch(e){}
if(!TX[S.lang])S.lang='es';
function save(){try{localStorage.setItem(SKEY,JSON.stringify(S));}catch(e){}}
const T=k=>TX[S.lang][k]??TX.es[k]??k;
const noteName=p=>T('noteNames')[((p%12)+12)%12];
const chordName=h=>S.lang==='ru'?CH_RU[h[0]]+(h[1]==='m'?'m':''):T('noteNames')[h[0]]+(h[1]==='m'?'m':'');

/* ---------- datos: pasajes por canción ---------- */
const SONGS=LUIS.songs,LOOPS=LUIS.loops;
const bySong=new Map(),secBySong=new Map();
LOOPS.forEach((l,i)=>{if(!bySong.has(l.s))bySong.set(l.s,[]);bySong.get(l.s).push(i);});
LUIS.sections.forEach(x=>{if(!secBySong.has(x.s))secBySong.set(x.s,[]);secBySong.get(x.s).push(x);});
function notesOf(i){const d=LOOPS[i].d,o=[];for(let k=0;k<d.length;k+=4)o.push({s:d[k],d:d[k+1],p:d[k+2]});return o;}
const median=a=>{const b=[...a].sort((x,y)=>x-y);return b[b.length>>1];};
function prepMel(ns){
  ns.sort((a,b)=>a.s-b.s||b.p-a.p);
  const m=[];for(const n of ns){if(m.length&&m[m.length-1].s===n.s)continue;m.push({...n});}
  for(let i=0;i<m.length;i++){const nx=i+1<m.length?m[i+1].s:64;m[i].d=Math.max(1,Math.min(m[i].d,nx-m[i].s));}
  if(m.length<6||new Set(m.map(n=>n.p)).size<3)return null;
  const med=median(m.map(n=>n.p));let sh=0;while(med+sh<64)sh+=12;while(med+sh>=76)sh-=12;
  m.forEach(n=>n.p+=sh);
  const ps=m.map(n=>n.p);if(Math.max(...ps)-Math.min(...ps)>31)return null;
  return m;
}
const PC=new Map();
function passages(si){
  if(PC.has(si))return PC.get(si);
  const ids=bySong.get(si)||[],secs=secBySong.get(si)||[],out=[],seen=new Set();
  for(const mi of ids){
    const L=LOOPS[mi];if(L.r!=='mel')continue;
    const mel=prepMel(notesOf(mi));if(!mel)continue;
    const key=mel.map(n=>n.s+':'+n.p).join(',');if(seen.has(key))continue;seen.add(key);
    const sec=secs.find(x=>x.ids.mel===mi);
    let acc=sec?(sec.ids.comp??sec.ids.arp??sec.ids.pad):null;
    if(acc==null){
      const H=JSON.stringify(L.h),cand=ids.filter(i=>['comp','arp','pad'].includes(LOOPS[i].r));
      acc=cand.find(i=>JSON.stringify(LOOPS[i].h)===H)??null;
    }
    out.push({mel,h:L.h,acc:acc!=null?notesOf(acc):null});
    if(out.length>=4)break;
  }
  PC.set(si,out);return out;
}

/* ---------- arreglos por nivel ---------- */
function snap(m,grid,maxD){
  const o=[],used=new Set();
  for(const n of m){const s=Math.round(n.s/grid)*grid;if(s>=64||used.has(s))continue;used.add(s);o.push({s,p:n.p});}
  for(let i=0;i<o.length;i++){const nx=i+1<o.length?o[i+1].s:64;o[i].d=Math.max(grid,Math.min(maxD,nx-o[i].s));}
  return o;
}
function fold(m,lo,hi){return m.map(n=>{let p=n.p;while(p>hi)p-=12;while(p<lo)p+=12;return{...n,p};});}
function under(pc,top){let p=pc;while(p+12<=top)p+=12;return p;}       // la nota más alta con esa clase ≤ top
function thirdOf(h){return h[1]==='m'?3:4;}
function arrange(ps,level){
  const m=ps.mel,H=ps.h,med=median(m.map(n=>n.p));let R,Lh=[];
  if(level===1)R=snap(fold(m,med-9,med+9),4,8);
  else if(level===2)R=snap(fold(m,med-10,med+12),2,8);
  else R=m.map(n=>({s:n.s,d:n.d,p:n.p}));
  const rMin=Math.min(...R.map(n=>n.p)),top=Math.min(59,rMin-1);
  if(level===2){for(let b=0;b<4;b++)Lh.push({s:b*16,d:16,p:under(H[b][0],top)});}
  else if(level===3){
    for(let b=0;b<4;b++){const r=under(H[b][0],top-7),t=thirdOf(H[b]);for(const hs of[0,8])for(const iv of[0,t,7])Lh.push({s:b*16+hs,d:8,p:r+iv});}
  }else if(level===4){
    if(ps.acc){
      const byS=new Map();
      for(const n of fold(ps.acc,top-14,top)){if(!byS.has(n.s))byS.set(n.s,new Map());byS.get(n.s).set(n.p,n.d);}
      for(const [s,mp] of byS){[...mp.keys()].sort((a,b)=>a-b).slice(0,3).forEach(p=>Lh.push({s,p,d:mp.get(p)}));}
    }else{
      for(let b=0;b<4;b++){const r=under(H[b][0],top-12),t=thirdOf(H[b]);const up=r+12+t<=top?r+12+t:r+t;
        [r,r+7,up,r+7,r,r+7,up,r+7].forEach((p,i)=>Lh.push({s:b*16+i*2,d:2,p}));}
    }
    Lh.sort((a,b)=>a.s-b.s);
    const ons=[...new Set(Lh.map(n=>n.s))].sort((a,b)=>a-b);
    Lh.forEach(n=>{const nx=ons.find(x=>x>n.s)??64;n.d=Math.max(1,Math.min(n.d,nx-n.s,16));});
  }
  return[...R.map(n=>({...n,h:'R'})),...Lh.map(n=>({...n,h:'L'}))].sort((a,b)=>a.s-b.s||a.p-b.p);
}

/* ---------- audio ---------- */
const AU={ctx:null,out:null,buf:{},loading:null,base:1,ready:false};
function ac(){
  if(!AU.ctx){
    const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();
    const ctx=AU.ctx,comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;
    const master=ctx.createGain();master.gain.value=.9;
    const dry=ctx.createGain(),wet=ctx.createGain();wet.gain.value=.22;
    const rv=ctx.createConvolver(),len=ctx.sampleRate*1.8|0,ir=ctx.createBuffer(2,len,ctx.sampleRate);
    for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);}
    rv.buffer=ir;AU.out=ctx.createGain();AU.out.connect(dry);AU.out.connect(rv);rv.connect(wet);dry.connect(comp);wet.connect(comp);comp.connect(master);master.connect(ctx.destination);
    loadPiano();
  }
  if(AU.ctx.state==='suspended')AU.ctx.resume();
  return AU.ctx;
}
function decode(ab){return new Promise((res,rej)=>{const p=AU.ctx.decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej);});}
function loadPiano(){
  if(AU.loading)return AU.loading;
  const b=(typeof SAMPLE_BANK_XG!=='undefined')?SAMPLE_BANK_XG.inst.piano:null;
  if(!b){AU.loading=Promise.resolve();return AU.loading;}
  AU.base=Math.pow(10,(-27-b.db)/20);setStatus(T('loading'));
  AU.loading=Promise.all(b.notes.map(n=>fetch(`samples/xg/inst/piano/${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(decode).then(x=>{AU.buf[n]=x;}).catch(()=>{})))
    .then(()=>{AU.ready=true;if(!RUN.playing)setStatus(T('ready'));});
  return AU.loading;
}
function voice(midi,t,vel){
  const ctx=AU.ctx,g=ctx.createGain(),ks=Object.keys(AU.buf).map(Number);let src;
  if(ks.length){
    let n=ks[0];for(const k of ks)if(Math.abs(k-midi)<Math.abs(n-midi))n=k;
    src=ctx.createBufferSource();src.buffer=AU.buf[n];src.playbackRate.value=Math.pow(2,(midi-n)/12);
    g.gain.setValueAtTime(AU.base*(.35+vel*.55),t);
  }else{
    src=ctx.createOscillator();src.type='triangle';src.frequency.value=440*Math.pow(2,(midi-69)/12);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18*vel,t+.005);g.gain.exponentialRampToValueAtTime(.002,t+2.5);
  }
  src.connect(g);g.connect(AU.out);src.start(t);
  return{stop(t2){t2=Math.max(t2,t+.05);g.gain.cancelScheduledValues(t2);g.gain.setTargetAtTime(0,t2,.09);src.stop(t2+.8);}};
}
function playNote(midi,t,dur,vel){voice(midi,t,vel).stop(t+dur);}
function click(t,down){
  const ctx=AU.ctx,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=down?1900:1250;
  g.gain.setValueAtTime(down?.32:.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.06);
}

/* ---------- catálogo ---------- */
const HORIZONTE_ALBUM=LUIS.albums.indexOf('Horizonte');
const LLANTOS=SONGS.findIndex(s=>s.t==='Llantos desde el norte');
function starsOf(si,lvl){let b=-1;for(const k in S.best){const [a,,l]=k.split('|');if(+a===si&&+l===lvl)b=Math.max(b,S.best[k]);}return b;}
function starCount(p){return p>=.95?3:p>=.8?2:p>=.6?1:0;}
function starStr(si){const b=starsOf(si,S.level);if(b<0)return'';const n=starCount(b);return'★'.repeat(n)+'☆'.repeat(3-n);}
function card(si,big){
  const s=SONGS[si],ps=passages(si);
  return`<button type="button" class="card${big?' big':''}" data-si="${si}"><small>${esc(LUIS.albums[s.a])}</small><b>${esc(s.t)}</b><small>${ps.length} ${ps.length===1?T('pass1'):T('passes')} · ${s.b} BPM</small><span class="st">${starStr(si)}</span></button>`;
}
function songsOfAlbum(a){const o=[];SONGS.forEach((s,i)=>{if(s.a===a&&passages(i).length)o.push(i);});return o;}
function renderCat(){
  $('levels').innerHTML=T('lv').map((x,i)=>`<button type="button" class="lvl${S.level===i+1?' on':''}" data-l="${i+1}"><span class="n">${T('lvl')} ${i+1}</span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></button>`).join('');
  const hz=songsOfAlbum(HORIZONTE_ALBUM);
  const ht=hz.find(i=>SONGS[i].t==='Horizonte tema central');
  $('featured').innerHTML=(ht!=null?card(ht,true):'')+(LLANTOS>=0&&passages(LLANTOS).length?card(LLANTOS,true):'');
  $('horizonte').innerHTML=hz.filter(i=>i!==ht).map(i=>card(i)).join('');
  const albums=LUIS.albums.map((a,i)=>[a,i]).filter(([,i])=>songsOfAlbum(i).length);
  if(!albums.some(([,i])=>i===S.album))S.album=albums[0][1];
  $('albumSel').innerHTML=albums.map(([a,i])=>`<option value="${i}"${i===S.album?' selected':''}>${esc(a)}</option>`).join('');
  $('allList').innerHTML=songsOfAlbum(S.album).map(i=>card(i)).join('')||`<p class="empty">—</p>`;
  $('howList').innerHTML=T('how').map(x=>`<li>${esc(x)}</li>`).join('');
}
document.addEventListener('click',e=>{
  const c=e.target.closest('.card[data-si]');if(c){openSong(+c.dataset.si);return;}
  const l=e.target.closest('.lvl[data-l]');if(l){S.level=+l.dataset.l;save();renderCat();}
});
$('albumSel').addEventListener('change',e=>{S.album=+e.target.value;save();renderCat();});

/* ---------- estudio ---------- */
const P={si:-1,pass:0,hands:'R',notes:[],len:64,chords:[],lo:48,hi:83,kbBase:48};
const RUN={mode:null,playing:false,pos:0,lastT:0,waiting:false,groups:[],gi:0,sched:0,nextBeat:0,missIdx:0,hits:0,wrong:0,miss:0,total:0,user:[],countIn:false};
const held=new Map();      // midi -> voice
const badUntil=new Map();  // midi -> ms
function openSong(si){
  stop();P.si=si;P.pass=0;
  const ps=passages(si);if(!ps.length)return;
  if(S.level===1)P.hands='R';
  $('cat').hidden=true;$('studio').hidden=false;$('toCat').hidden=false;
  history.replaceState(null,'','#p='+si);window.scrollTo(0,0);
  buildPiece();renderStudio();layout();
}
function backToCat(){stop();$('cat').hidden=false;$('studio').hidden=true;$('toCat').hidden=true;history.replaceState(null,'',location.pathname);renderCat();}
$('toCat').addEventListener('click',backToCat);
function buildPiece(){
  const ps=passages(P.si),list=P.pass==='all'?ps:[ps[P.pass]];
  P.notes=[];P.chords=[];
  list.forEach((x,k)=>{arrange(x,S.level).forEach(n=>P.notes.push({...n,s:n.s+k*64}));P.chords.push(...x.h);});
  P.len=list.length*64;
  P.notes.sort((a,b)=>a.s-b.s||a.p-b.p);
  if(S.level===1)P.hands='R';
  const ps_=P.notes.map(n=>n.p),mn=Math.min(...ps_),mx=Math.max(...ps_);
  P.lo=Math.floor((mn-1)/12)*12;P.hi=Math.ceil((mx+2)/12)*12-1;
  if(P.hi-P.lo<35)P.hi=P.lo+35;
  const rMin=Math.min(...P.notes.filter(n=>n.h==='R').map(n=>n.p));
  P.kbBase=Math.max(24,Math.floor(rMin/12)*12-12);
  RUN.pos=0;
}
function speedDefault(){return[0,60,70,80,90][S.level];}
function speedKey(){return P.si+'|'+S.level;}
function curSpeed(){return+$('speed').value/100;}
function bpm(){return SONGS[P.si].b*curSpeed();}
function updSpeed(){$('speedVal').textContent=`${$('speed').value}% · ${Math.round(bpm())} BPM`;}
function renderStudio(){
  const s=SONGS[P.si],ps=passages(P.si);
  $('stAlbum').textContent=LUIS.albums[s.a];$('stTitle').textContent=s.t;
  $('passPills').innerHTML=ps.map((_,i)=>`<button type="button" data-p="${i}" class="${P.pass===i?'on':''}">${T('pass')} ${'ABCD'[i]}</button>`).join('')+(ps.length>1?`<button type="button" data-p="all" class="${P.pass==='all'?'on':''}">${T('all')}</button>`:'');
  $('lvlPills').innerHTML=[1,2,3,4].map(l=>`<button type="button" data-l="${l}" class="${S.level===l?'on':''}" title="${esc(T('lv')[l-1][0])}">${T('lvl')} ${l}</button>`).join('');
  $('handPills').innerHTML=[['R',T('right')],['L',T('left')],['B',T('both')]].map(([h,t])=>`<button type="button" data-h="${h}" class="${P.hands===h?'on':''}"${S.level===1&&h!=='R'?' disabled':''}>${esc(t)}</button>`).join('');
  $('lvlTip').textContent=T('tips')[S.level-1];
  const sp=S.speed&&S.speed[speedKey()];$('speed').value=sp||speedDefault();updSpeed();
}
$('passPills').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;stop();P.pass=b.dataset.p==='all'?'all':+b.dataset.p;buildPiece();renderStudio();layout();});
$('lvlPills').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;stop();S.level=+b.dataset.l;save();buildPiece();renderStudio();layout();});
$('handPills').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;stop();P.hands=b.dataset.h;renderStudio();});
$('speed').addEventListener('input',()=>{S.speed=S.speed||{};S.speed[speedKey()]=+$('speed').value;save();updSpeed();});

/* opciones */
for(const id of['oMetro','oLoop','oNames','oKeys']){$(id).checked=!!S[id];$(id).addEventListener('change',()=>{S[id]=$(id).checked;save();if(id==='oKeys'){$('octBox').hidden=!S.oKeys;layout();}});}
$('octBox').hidden=!S.oKeys;
$('octDn').addEventListener('click',()=>{P.kbBase=Math.max(24,P.kbBase-12);layout();});
$('octUp').addEventListener('click',()=>{P.kbBase=Math.min(84,P.kbBase+12);layout();});

/* ---------- teclado en pantalla ---------- */
const isBlack=p=>[1,3,6,8,10].includes(((p%12)+12)%12);
const KEYMAP={KeyZ:0,KeyS:1,KeyX:2,KeyD:3,KeyC:4,KeyV:5,KeyG:6,KeyB:7,KeyH:8,KeyN:9,KeyJ:10,KeyM:11,Comma:12,KeyL:13,Period:14,Semicolon:15,Slash:16,
  KeyQ:12,Digit2:13,KeyW:14,Digit3:15,KeyE:16,KeyR:17,Digit5:18,KeyT:19,Digit6:20,KeyY:21,Digit7:22,KeyU:23,KeyI:24,Digit9:25,KeyO:26,Digit0:27,KeyP:28,BracketLeft:29,Equal:30,BracketRight:31};
const KEYLBL={KeyZ:'Z',KeyS:'S',KeyX:'X',KeyD:'D',KeyC:'C',KeyV:'V',KeyG:'G',KeyB:'B',KeyH:'H',KeyN:'N',KeyJ:'J',KeyM:'M',Comma:',',KeyL:'L',Period:'.',Semicolon:';',Slash:'/',
  KeyQ:'Q',Digit2:'2',KeyW:'W',Digit3:'3',KeyE:'E',KeyR:'R',Digit5:'5',KeyT:'T',Digit6:'6',KeyY:'Y',Digit7:'7',KeyU:'U',KeyI:'I',Digit9:'9',KeyO:'O',Digit0:'0',KeyP:'P',BracketLeft:'[',Equal:'=',BracketRight:']'};
let KX={},keyEls={},W=0;
function layout(){
  const kb=$('kbd');W=kb.clientWidth||800;
  const whites=[];for(let p=P.lo;p<=P.hi;p++)if(!isBlack(p))whites.push(p);
  const ww=W/whites.length,bw=ww*.62;KX={};
  whites.forEach((p,i)=>KX[p]={x:i*ww,w:ww,b:false});
  for(let p=P.lo;p<=P.hi;p++)if(isBlack(p)&&KX[p-1])KX[p]={x:KX[p-1].x+ww-bw/2,w:bw,b:true};
  const lbl={};
  if(S.oKeys)for(const c in KEYMAP){const p=P.kbBase+KEYMAP[c];if(p>=P.lo&&p<=P.hi&&!(lbl[p]&&KEYMAP[c]<12))lbl[p]=KEYLBL[c];}
  kb.innerHTML='';keyEls={};
  for(let p=P.lo;p<=P.hi;p++){
    const k=KX[p];if(!k)continue;const el=document.createElement('div');
    el.className='key '+(k.b?'b':'w');el.style.left=k.x+'px';el.style.width=k.w+'px';el.dataset.p=p;
    const nm=!k.b&&S.oNames&&(ww>=26||p%12===0)?(p%12===0?noteName(p)+(Math.floor(p/12)-1):noteName(p)):'';
    el.innerHTML=(lbl[p]?`<span class="pk">${esc(lbl[p])}</span>`:'')+(nm?`<span>${esc(nm)}</span>`:'');
    kb.appendChild(el);keyEls[p]=el;
  }
  sizeCanvas();
}
function sizeCanvas(){const c=$('fall'),r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);}
window.addEventListener('resize',()=>{if(!$('studio').hidden)layout();});
$('oNames').addEventListener('change',layout);

const ptrs=new Map();
$('kbd').addEventListener('pointerdown',e=>{const k=e.target.closest('.key');if(!k)return;e.preventDefault();$('kbd').setPointerCapture?.(e.pointerId);const p=+k.dataset.p;ptrs.set(e.pointerId,p);noteOn(p,.75);});
$('kbd').addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const el=document.elementFromPoint(e.clientX,e.clientY);const k=el&&el.closest&&el.closest('.key');if(!k)return;const p=+k.dataset.p,o=ptrs.get(e.pointerId);if(p!==o){noteOff(o);ptrs.set(e.pointerId,p);noteOn(p,.75);}});
for(const ev of['pointerup','pointercancel'])$('kbd').addEventListener(ev,e=>{if(ptrs.has(e.pointerId)){noteOff(ptrs.get(e.pointerId));ptrs.delete(e.pointerId);}});

window.addEventListener('keydown',e=>{
  if($('studio').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target.matches&&e.target.matches('input[type=range],select'))return;
  if(e.code==='Space'){e.preventDefault();if(e.repeat)return;if(RUN.playing)stop();else start('wait');return;}
  if(!(e.code in KEYMAP))return;e.preventDefault();if(e.repeat)return;
  noteOn(P.kbBase+KEYMAP[e.code],.75,'k'+e.code);
});
const kbHeld={};
window.addEventListener('keyup',e=>{if(e.code in KEYMAP){const p=kbHeld[e.code];if(p!=null){noteOff(p);delete kbHeld[e.code];}}});

/* MIDI */
let midiOn=false;
$('bMidi').addEventListener('click',async()=>{
  if(!navigator.requestMIDIAccess){setStatus(T('midiNo'));return;}
  try{
    const acc=await navigator.requestMIDIAccess();
    const hook=()=>{let n=0;acc.inputs.forEach(inp=>{n++;inp.onmidimessage=m=>{const [st,d1,d2]=m.data,c=st&0xf0;
      if(c===0x90&&d2>0)noteOn(d1,d2/127);else if(c===0x80||(c===0x90&&d2===0))noteOff(d1);};});
      midiOn=n>0;$('bMidi').classList.toggle('on',midiOn);setStatus(midiOn?T('midiOn'):T('midiNone'));};
    acc.onstatechange=hook;hook();
  }catch(e){setStatus(T('midiNo'));}
});

/* ---------- tocar / practicar ---------- */
function userHand(n){return RUN.mode&&RUN.mode!=='listen'&&(P.hands==='B'||n.h===P.hands);}
function noteOn(p,vel,tag){
  ac();
  if(tag&&tag[0]==='k')kbHeld[tag.slice(1)]=p;
  if(held.has(p))held.get(p).stop(AU.ctx.currentTime);
  held.set(p,voice(p,AU.ctx.currentTime,vel));
  if(!RUN.playing||RUN.mode==='listen')return;
  const rate=stepRate();
  if(RUN.mode==='wait'){
    const g=RUN.groups[RUN.gi];
    if(g&&(RUN.waiting||(g.s-RUN.pos)/rate<.3)&&g.need.has(p)){
      g.need.delete(p);g.notes.filter(n=>n.p===p).forEach(n=>n.st=1);RUN.hits++;
      if(!g.need.size){RUN.gi++;RUN.waiting=false;RUN.lastT=AU.ctx.currentTime;}
    }else{RUN.wrong++;badUntil.set(p,performance.now()+300);}
  }else if(RUN.mode==='rhythm'){
    const win=.2*rate;let best=null;
    for(const n of RUN.user){if(n.st||n.p!==p)continue;const d=Math.abs(n.s-RUN.pos);if(d<=win&&(!best||d<Math.abs(best.s-RUN.pos)))best=n;}
    if(best){best.st=1;RUN.hits++;}else{RUN.wrong++;badUntil.set(p,performance.now()+300);}
  }
}
function noteOff(p){const v=held.get(p);if(v&&AU.ctx){v.stop(AU.ctx.currentTime);held.delete(p);}}
function stepRate(){return bpm()/60*4;}

function start(mode){
  ac();stop(true);$('result').hidden=true;
  RUN.mode=mode;RUN.playing=true;RUN.waiting=false;RUN.gi=0;RUN.sched=0;RUN.missIdx=0;RUN.hits=RUN.wrong=RUN.miss=0;
  P.notes.forEach(n=>n.st=0);
  RUN.user=P.notes.filter(userHand);RUN.total=RUN.user.length;
  const gm=new Map();for(const n of RUN.user){if(!gm.has(n.s))gm.set(n.s,{s:n.s,need:new Set(),notes:[]});const g=gm.get(n.s);g.need.add(n.p);g.notes.push(n);}
  RUN.groups=[...gm.values()].sort((a,b)=>a.s-b.s);
  RUN.pos=mode==='rhythm'?-16:mode==='listen'?-2:-.5;RUN.nextBeat=Math.ceil(RUN.pos/4)*4;
  RUN.lastT=AU.ctx.currentTime;
  for(const id of['bListen','bWait','bRhythm'])$(id).classList.remove('on');
  $({listen:'bListen',wait:'bWait',rhythm:'bRhythm'}[mode]).classList.add('on');$('bStop').disabled=false;
  setStatus('');
}
function stop(silent){
  RUN.playing=false;RUN.waiting=false;RUN.mode=null;
  for(const id of['bListen','bWait','bRhythm'])$(id).classList.remove('on');$('bStop').disabled=true;
  if(!silent)$('msg').textContent='';
}
$('bListen').addEventListener('click',()=>start('listen'));
$('bWait').addEventListener('click',()=>start('wait'));
$('bRhythm').addEventListener('click',()=>start('rhythm'));
$('bStop').addEventListener('click',()=>{stop();RUN.pos=0;});

function finish(){
  const mode=RUN.mode;
  if(mode==='listen'){if(S.oLoop){start('listen');return;}stop();RUN.pos=0;return;}
  const tot=Math.max(1,RUN.total);
  const pct=mode==='wait'?RUN.hits/(tot+RUN.wrong):Math.max(0,(RUN.hits-RUN.wrong*.5)/tot);
  const n=starCount(pct);
  // solo cuenta como récord si se practicó con las dos manos o en nivel 1
  if(P.hands==='B'||S.level===1){const k=`${P.si}|${P.pass}|${S.level}`;S.best[k]=Math.max(S.best[k]||0,pct);save();}
  if(S.oLoop){setStatus(`${'★'.repeat(n)}${'☆'.repeat(3-n)}  ${Math.round(pct*100)}%`);start(mode);return;}
  stop();RUN.pos=0;
  const r=$('result');r.hidden=false;
  r.innerHTML=`<div class="stars">${'★'.repeat(n)}${'☆'.repeat(3-n)}</div><h3>${esc(T('resTitle')[n])} · ${Math.round(pct*100)}%</h3>
    <p>${T('resHits')}: <b>${RUN.hits}</b> / ${RUN.total}</p>${RUN.wrong?`<p>${T('resWrong')}: ${RUN.wrong}</p>`:''}${mode==='rhythm'&&RUN.miss?`<p>${T('resMiss')}: ${RUN.miss}</p>`:''}
    ${n<2&&mode==='rhythm'?`<p>${T('slower')}</p>`:''}
    <button type="button" class="tbtn" id="rAgain">${T('again')}</button>${n>=2&&S.level<4?`<button type="button" class="tbtn gold" id="rNext">${T('next')}</button>`:''}`;
  $('rAgain').onclick=()=>start(mode);
  if($('rNext'))$('rNext').onclick=()=>{S.level++;save();buildPiece();renderStudio();layout();r.hidden=true;};
}

function tick(){
  if(!RUN.playing||!AU.ctx)return;
  const ctx=AU.ctx,now=ctx.currentTime,rate=stepRate();
  const dt=Math.min(.1,now-RUN.lastT);RUN.lastT=now;
  if(!RUN.waiting){
    let np=RUN.pos+dt*rate;
    if(RUN.mode==='wait'){const g=RUN.groups[RUN.gi];if(g&&np>=g.s){np=g.s;RUN.waiting=true;}}
    RUN.pos=np;
  }
  // programar notas automáticas y metrónomo
  let limit=RUN.pos+.12*rate;
  if(RUN.mode==='wait'){const g=RUN.groups[RUN.gi];if(g)limit=Math.min(limit,g.s-1e-6);}
  for(;RUN.sched<P.notes.length&&P.notes[RUN.sched].s<limit;RUN.sched++){
    const n=P.notes[RUN.sched];if(userHand(n)||n.s<RUN.pos-.5)continue;
    playNote(n.p,now+Math.max(0,(n.s-RUN.pos)/rate),n.d/rate*.97,n.h==='L'?.5:.62);
  }
  if(RUN.mode!=='wait'||RUN.nextBeat<0)while(RUN.nextBeat<limit){
    if(RUN.nextBeat<0||S.oMetro)click(now+Math.max(0,(RUN.nextBeat-RUN.pos)/rate),((RUN.nextBeat%16)+16)%16===0);
    RUN.nextBeat+=4;
  }else RUN.nextBeat=Math.max(RUN.nextBeat,Math.ceil(RUN.pos/4)*4);
  if(RUN.mode==='rhythm'){const win=.2*rate;for(const n of RUN.user){if(!n.st&&RUN.pos>n.s+win){n.st=2;RUN.miss++;}}}
  if(RUN.pos>=P.len)finish();
}

/* ---------- dibujo ---------- */
const COL={R:'#5ee6ff',L:'#ffb14a'};
function draw(){
  tick();
  if(!$('studio').hidden){
    const c=$('fall'),g=c.getContext('2d'),d=window.devicePixelRatio||1,Wc=c.width,Hc=c.height,sx=Wc/(W||1);
    g.clearRect(0,0,Wc,Hc);
    const vis=28,pps=Hc/vis,pos=RUN.pos;
    // carriles de teclas negras
    g.fillStyle='rgba(255,255,255,.025)';
    for(const p in KX)if(KX[p].b)g.fillRect(KX[p].x*sx,0,KX[p].w*sx,Hc);
    // compases y acordes
    for(let b=Math.floor(Math.max(0,pos)/4)*4;b<pos+vis;b+=4){
      if(b<0||b>P.len)continue;const y=Hc-(b-pos)*pps;
      g.strokeStyle=b%16===0?'rgba(200,190,255,.28)':'rgba(200,190,255,.08)';g.lineWidth=d;g.beginPath();g.moveTo(0,y);g.lineTo(Wc,y);g.stroke();
      if(b%16===0&&b<P.len&&S.level>=2){g.fillStyle='rgba(246,201,98,.9)';g.font=`700 ${12*d}px system-ui`;g.fillText(chordName(P.chords[b/16]),6*d,y-5*d);}
    }
    // notas
    g.font=`700 ${10*d}px system-ui`;g.textAlign='center';
    for(const n of P.notes){
      if(n.s>pos+vis)break;if(n.s+n.d<pos-1)continue;
      const k=KX[n.p];if(!k)continue;
      const y0=Hc-(n.s-pos)*pps,y1=Hc-(n.s+n.d-pos)*pps,x=k.x*sx+1.5*d,w=k.w*sx-3*d,h=Math.max(4*d,y0-y1-2*d);
      const mine=userHand(n),col=COL[n.h];
      g.globalAlpha=RUN.mode&&RUN.mode!=='listen'&&!mine?.35:1;
      g.fillStyle=n.st===1?'#5dffa8':n.st===2?'#ff6b9a':col;
      roundRect(g,x,y0-h,w,h,4*d);g.fill();
      if(mine&&!n.st){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.2*d;g.stroke();}
      if(S.oNames&&h>14*d&&w>14*d){g.fillStyle='#120e2a';g.fillText(noteName(n.p).replace('#','♯'),x+w/2,y0-5*d);}
      g.globalAlpha=1;
    }
    g.textAlign='left';
    // línea de golpe
    const grd=g.createLinearGradient(0,Hc-6*d,0,Hc);grd.addColorStop(0,'rgba(246,201,98,0)');grd.addColorStop(1,'rgba(246,201,98,.7)');g.fillStyle=grd;g.fillRect(0,Hc-6*d,Wc,6*d);
    paintKeys();
    // mensaje
    let m='';
    if(RUN.playing&&RUN.pos<0&&RUN.mode==='rhythm')m=T('countIn')+' '+(Math.floor(-RUN.pos/4)+1);
    else if(RUN.waiting){const gr=RUN.groups[RUN.gi];if(gr)m=T('waitMsg')+': '+[...gr.need].sort((a,b)=>a-b).map(noteName).join(' + ');}
    if($('msg').textContent!==m)$('msg').textContent=m;
  }
  requestAnimationFrame(draw);
}
function roundRect(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
const lastCls={};
function paintKeys(){
  const want={},now=performance.now(),pos=RUN.pos;
  if(RUN.playing){
    for(const n of P.notes){if(n.s>pos+.01)break;if(n.s+n.d>pos&&!userHand(n))want[n.p]='a'+n.h;}
    if(RUN.waiting){const gr=RUN.groups[RUN.gi];if(gr)for(const p of gr.need)want[p]='e'+gr.notes.find(n=>n.p===p).h;}
  }
  for(const p of held.keys())want[p]='on';
  for(const [p,t] of badUntil){if(t>now)want[p]='bad';else badUntil.delete(p);}
  for(const p in keyEls){const w=want[p]||'';if(lastCls[p]!==w){const el=keyEls[p];el.classList.remove('on','aR','aL','eR','eL','bad');if(w)el.classList.add(w);lastCls[p]=w;}}
}
function setStatus(s){$('status').textContent=s;}

/* ---------- idioma ---------- */
function applyLang(){
  document.documentElement.lang=S.lang;document.title=S.lang==='ru'?'Учись играть на фортепиано с Луисом Фадером':'Aprendé piano con Luis Fader';
  document.querySelectorAll('[data-i]').forEach(el=>{const v=T(el.dataset.i);if(typeof v==='string')el.textContent=v;});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===S.lang));
  renderCat();if(!$('studio').hidden){renderStudio();layout();}
}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{S.lang=b.dataset.lang;save();applyLang();}));

applyLang();
const hm=location.hash.match(/^#p=(\d+)/);
if(hm&&SONGS[+hm[1]]&&passages(+hm[1]).length)openSong(+hm[1]);
requestAnimationFrame(draw);
