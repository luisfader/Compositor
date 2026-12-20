'use strict';
/* =========================================================
   Luis Fader Gran Compositor — interfaz
   ========================================================= */
const $=id=>document.getElementById(id);
const TRACKS=['melody','comp','bass','drums'];
const COLORS={melody:'#f2c14e',comp:'#7cc6fe',bass:'#ff7a90',drums:'#9be59b'};
const TRACK_ICONS={melody:'🎵',comp:'🎹',bass:'🎸',drums:'🥁'};

/* otra página (por ejemplo argentino.html) puede usar su propio guardado y estilo inicial */
const PAGE_KEY=(typeof window!=='undefined'&&window.LF_PAGE_KEY)||'lfgc';
let S=loadState()||defaultState((typeof window!=='undefined'&&window.LF_DEFAULT_STYLE)||'ondedamore');
let GEN=null;
const player=new Player();

function defaultState(styleId,keep){
  const st=styleById(styleId);
  const s={lang:keep?keep.lang:'es',style:st.id,key:keep?keep.key:0,mode:st.mode,bpm:st.bpm,bars:keep?keep.bars:(st.progs[0].length>4?st.progs[0].length:8),
    progIdx:0,prog:null,ending:keep?keep.ending:true,loop:keep?keep.loop:true,bank:keep&&keep.bank?keep.bank:'real',tracks:{}};
  s.prog=expandProg(st.progs[0],s.bars);
  const prevTV=keep&&styleById(keep.style).trackVol||{};
  for(const t of TRACKS){
    const old=keep&&prevTV[t]==null&&keep.tracks[t];
    s.tracks[t]={inst:t==='melody'?st.mel.inst:t==='comp'?st.comp.inst:t==='bass'?st.bass.inst:'drums',
      vol:st.trackVol&&st.trackVol[t]!=null?st.trackVol[t]:old?old.vol:(t==='drums'?.85:t==='bass'?.85:t==='melody'?.8:.7),mute:old?old.mute:false,solo:false,seed:newSeed()};
    if(t==='melody')s.tracks[t].type=st.melType!=null?st.melType:(old&&old.type!=null?old.type:0);
  }
  s.tracks.drums.kit=st.sampleKit||KIT_DEFAULT[st.kit]||'synth';
  return s;
}
function expandProg(p,bars){const out=[];for(let i=0;i<bars;i++)out.push(p[i%p.length]);return out;}
function saveState(){try{localStorage.setItem(PAGE_KEY+'_state',JSON.stringify(S));}catch(e){}}
function loadState(){
  try{const s=JSON.parse(localStorage.getItem(PAGE_KEY+'_state'));if(s&&s.tracks&&s.prog&&validStyle(s.style)){
    if(!s.bank)s.bank='real';
    if(!s.tracks.drums.kit)s.tracks.drums.kit=KIT_DEFAULT[styleById(s.style).kit]||'synth';
    for(const t of ['melody','comp'])if(!MELODIC.includes(s.tracks[t].inst))s.tracks[t].inst='piano';
    if(!BASSES.includes(s.tracks.bass.inst))s.tracks.bass.inst='fingerBass';
    return s;}}catch(e){}
  return null;
}
const T=k=>(I18N[S.lang]||I18N.es)[k]||k;
const instName=k=>(INST_NAMES[k]||[k,k])[S.lang==='ru'?1:0];
const styleName=st=>S.lang==='ru'?st.ru:st.es;
const kitName=k=>(DRUM_KITS[k]||[k,k])[S.lang==='ru'?1:0];

/* ------------------------- textos ------------------------- */
function applyLang(){
  document.documentElement.lang=S.lang;document.title=T('appName');
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=T(el.dataset.i);});
  $('helpSteps').innerHTML=T('help').map(h=>`<li>${h}</li>`).join('');
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===S.lang));
  renderThemes();
  if($('jamList'))$('jamList').innerHTML=Object.keys(JAM_THEMES).map(k=>`<a href="${jamUrl(k)}">${JAM_THEMES[k].icon} ${S.lang==='ru'?JAM_THEMES[k].ru:JAM_THEMES[k].es}</a>`).join('');
  renderStyles();renderKey();renderProg();renderTracks();renderAdapt();updatePlayBtn();drawRoll();renderSoundStatus();if(typeof renderDraw==='function')renderDraw();
}

/* ------------------------- diseños ------------------------- */
function curTheme(){try{return localStorage.getItem('lfgc_theme')||'night';}catch(e){return 'night';}}
function renderThemes(){
  const cur=curTheme();
  $('theme').innerHTML=Object.keys(THEMES).map(k=>`<option value="${k}"${k===cur?' selected':''}>${THEMES[k][S.lang==='ru'?1:0]}</option>`).join('');
}
$('theme').addEventListener('change',e=>{
  const th=e.target.value;try{localStorage.setItem('lfgc_theme',th);}catch(_){}
  if(th==='night')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=th;
});

/* ------------------------- estilos ------------------------- */
function renderStyles(){
  renderVariants();
  $('styles').innerHTML=STYLES.map(st=>`<button type="button" class="style${st.id===baseId(S.style)?' on':''}" data-id="${st.id}"><span class="si">${st.icon}</span><span>${styleName(st)}</span><small>${st.bpm}</small></button>`).join('');
}
/* variantes del estilo elegido: cada una inspirada en un artista o canción */
function variantId(base,k){return k?base+'~'+k:base;}
function renderVariants(){
  const b=baseId(S.style),cur=varIdx(S.style),vs=variantsOf(b);
  if(!vs.length){$('variants').innerHTML='';return;}
  $('variants').innerHTML=`<div class="varHead"><b>${styleById(b).icon} ${styleName(styleById(b))}</b> · ${T('variants')}</div>
    <div class="varList">${vs.map((v,k)=>`<button type="button" class="var${k===cur?' on':''}" data-v="${k}"><span class="vn">${k+1}. ${v.n}</span><small>${v.ref}</small></button>`).join('')}</div>
    <p class="hint">${T('varHint')}</p>`;
}
$('variants').addEventListener('click',e=>{
  const b=e.target.closest('.var');if(!b)return;
  chooseStyle(variantId(baseId(S.style),+b.dataset.v));
});
$('styles').addEventListener('click',e=>{
  const b=e.target.closest('.style');if(!b)return;
  if(b.dataset.id===baseId(S.style)&&varIdx(S.style)===0)return;
  chooseStyle(b.dataset.id);
});
function chooseStyle(id){
  const keep=S;S=defaultState(id,keep);for(const t of TRACKS)HIST[t]=[];
  if(styleById(S.style).progs[0].length===12&&keep.bars%12!==0){S.bars=12;S.prog=expandProg(styleById(S.style).progs[0],12);}
  const um=keep.tracks.melody.user;
  if(um&&um.length){S.key=keep.key;S.mode=keep.mode;S.bars=keep.bars;S.prog=keep.prog.slice();S.tracks.melody.user=um;S.tracks.melody.inst=keep.tracks.melody.inst;}
  syncControls();regenerate();renderStyles();renderTracks();preloadSounds();
}

/* -------------------- tonalidad y tempo -------------------- */
function renderKey(){
  $('key').innerHTML=KEY_NAMES[S.lang].map((n,i)=>`<option value="${i}">${n} (${NOTE_NAMES[i]})</option>`).join('');
  syncControls();
}
function syncControls(){
  $('key').value=S.key;$('mode').value=S.mode;$('bars').value=S.bars;$('bpm').value=S.bpm;$('bpmVal').textContent=S.bpm;
  $('ending').checked=S.ending;$('bank').value=S.bank;$('loop').classList.toggle('on',S.loop);$('loop').setAttribute('aria-pressed',S.loop);player.loop=S.loop;
}
$('key').addEventListener('change',e=>{
  const nk=+e.target.value;let d=((nk-S.key)%12+12)%12;if(d>6)d-=12;
  const u=S.tracks.melody.user;if(u)for(const n of u)n.p+=d;   // la melodía propia se transporta con la tonalidad
  S.key=nk;regenerate();
});
$('mode').addEventListener('change',e=>{
  const nm=e.target.value;if(nm===S.mode)return;
  const map=nm==='minor'?MODE_MAP.toMinor:MODE_MAP.toMajor;
  S.prog=S.prog.map(id=>map[id]||(nm==='minor'?'i':'I'));S.mode=nm;regenerate();
});
$('bars').addEventListener('change',e=>{
  const nb=+e.target.value;
  S.prog=expandProg(S.prog.slice(0,Math.min(S.prog.length,nb)),nb);
  S.bars=nb;regenerate();
});
let bpmTimer=null;
function setBpm(v){
  S.bpm=Math.max(50,Math.min(200,Math.round(v)));$('bpm').value=S.bpm;$('bpmVal').textContent=S.bpm;
  clearTimeout(bpmTimer);bpmTimer=setTimeout(regenerate,120);
}
$('bpm').addEventListener('input',e=>setBpm(+e.target.value));
$('bpmDown').addEventListener('click',()=>setBpm(S.bpm-2));
$('bpmUp').addEventListener('click',()=>setBpm(S.bpm+2));
$('bpmReset').addEventListener('click',()=>setBpm(styleById(S.style).bpm));
function renderAdapt(){
  $('adaptInfo').textContent=tempoNotes(styleById(S.style),S.bpm).map(T).join(' · ')||T('a_none');
}

/* ------------------------- acordes ------------------------- */
function renderProg(){
  const st=styleById(S.style);
  $('prog').innerHTML=S.prog.map((id,i)=>{
    const c=chordInfo(S,id,st);
    return`<button type="button" class="bar" data-i="${i}"><small>${i+1}</small><strong>${c.name}</strong><em>${id}</em></button>`;
  }).join('');
}
let editBar=0;
$('prog').addEventListener('click',e=>{
  const b=e.target.closest('.bar');if(!b)return;editBar=+b.dataset.i;
  const st=styleById(S.style);
  $('chordDlgTitle').textContent=`${S.lang==='ru'?'Такт':'Compás'} ${editBar+1}`;
  $('chordOpts').innerHTML=Object.keys(CHORDS[S.mode]).map(id=>{
    const c=chordInfo(S,id,st);
    return`<button type="button" class="opt${id===S.prog[editBar]?' on':''}" data-id="${id}"><strong>${c.name}</strong><em>${id}</em></button>`;
  }).join('');
  $('chordDlg').showModal();
});
$('chordOpts').addEventListener('click',e=>{
  const b=e.target.closest('.opt');if(!b)return;
  S.prog[editBar]=b.dataset.id;$('chordDlg').close();
  previewChord(b.dataset.id);
  regenerate();
});
function previewChord(id){
  try{
    player.ensure();const ctx=player.ctx;if(player.playing)return;
    const st=styleById(S.style);const v=voicing(chordInfo(S,id,st),null,false);
    const t=ctx.currentTime+.02;
    v.forEach((p,i)=>playNote(ctx,player.graph.tracks.comp,S.tracks.comp.inst,p,t+i*.02,.8,.7));
    player.graph.tracks.comp.gain.value=S.tracks.comp.vol;
  }catch(e){}
}
$('styleProg').addEventListener('click',()=>{
  const st=styleById(S.style);S.progIdx=(S.progIdx+1)%st.progs.length;
  let p=st.progs[S.progIdx];
  if(S.mode!==st.mode){const map=S.mode==='minor'?MODE_MAP.toMinor:MODE_MAP.toMajor;p=p.map(id=>map[id]||id);}
  if(p.length===12&&S.bars%12!==0){S.bars=12;}
  S.prog=expandProg(p,S.bars);syncControls();regenerate();
});
$('randomProg').addEventListener('click',()=>{
  const r=Math.random;const mk=MARKOV[S.mode];const tonic=S.mode==='major'?'I':'i';
  const loop=[tonic];
  while(loop.length<4){const prev=loop[loop.length-1];const opts=mk[prev]||Object.keys(mk);loop.push(opts[Math.floor(r()*opts.length)]);}
  if(loop[3]===tonic)loop[3]=S.mode==='major'?'V':'VII';
  S.prog=expandProg(loop,S.bars);regenerate();
});

/* -------------------------- pistas -------------------------- */
/* lista de todos los estilos para elegir el ritmo de una pista */
function styleSelect(t){
  const cur=S.mix&&S.mix[t]||'';const main=styleById(S.style);
  const mv=variantsOf(S.style)[varIdx(S.style)];
  const opts=[`<option value=""${cur?'':' selected'}>${main.icon} ${styleName(main)}${mv?' · '+mv.n:''} · ${T('mainStyle')}</option>`]
    .concat([...STYLES].sort((a,b)=>styleName(a).localeCompare(styleName(b),S.lang)).map(x=>{
      const vs=variantsOf(x.id);
      if(!vs.length)return`<option value="${x.id}"${x.id===cur?' selected':''}>${x.icon} ${styleName(x)}</option>`;
      return`<optgroup label="${x.icon} ${styleName(x)}">${vs.map((v,k)=>{const id=variantId(x.id,k);
        return id===S.style?'':`<option value="${id}"${id===cur?' selected':''}>${v.n}</option>`;}).join('')}</optgroup>`;}));
  return`<select data-t="${t}" class="tstyle${cur?' mixed':''}">${opts.join('')}</select>`;
}
/* la pista toma el ritmo, el instrumento (y el tipo de melodía) del estilo elegido */
function setTrackStyle(t,id){
  pushHist(t);
  const src=styleById(id||S.style);S.mix=S.mix||{};
  if(!id||id===S.style)delete S.mix[t];else S.mix[t]=id;
  const tr=S.tracks[t];
  if(t==='melody'){tr.inst=src.mel.inst;if(src.melType!=null)tr.type=src.melType;}
  else if(t==='comp')tr.inst=src.comp.inst;
  else if(t==='bass')tr.inst=src.bass.inst;
  else tr.kit=src.sampleKit||KIT_DEFAULT[src.kit]||tr.kit;
  if(t!=='drums'){const list=t==='bass'?BASSES:MELODIC;if(list.indexOf(tr.inst)<0)tr.inst=list[0];}
  tr.seed=newSeed();
  GEN[t]=generateTrack(t,S);afterGen();renderTracks();preloadSounds();
}
function renderTracks(){
  $('tracks').innerHTML=TRACKS.map(t=>{
    const tr=S.tracks[t];
    const list=t==='drums'?null:(t==='bass'?BASSES:MELODIC);
    const sel=list?`<select data-t="${t}" class="inst">${list.map(k=>`<option value="${k}"${k===tr.inst?' selected':''}>${instName(k)}</option>`).join('')}</select>`
                  :`<select data-t="drums" class="kit">${Object.keys(DRUM_KITS).map(k=>`<option value="${k}"${k===tr.kit?' selected':''}>${kitName(k)}</option>`).join('')}</select>`;
    return`<div class="track" style="--c:${COLORS[t]}">
      <div class="th"><span class="dot"></span><strong>${TRACK_ICONS[t]} ${T(t)}</strong>${t==='melody'&&tr.user&&tr.user.length?`<span class="mixTag">✏️ ${T('dYours')}</span>`:''}</div>
      <label class="lbl"><span>${T('trackStyle')}</span>${styleSelect(t)}</label>
      <label class="lbl"><span>${T('instrument')}</span>${sel}</label>${t==='melody'?`<label class="lbl"><span>${T('melType')}</span><select data-t="melody" class="mtype">${MEL_TYPES.map((m,i)=>`<option value="${i}"${i===(tr.type|0)?' selected':''}>${i+1}. ${S.lang==='ru'?m.ru:m.es}</option>`).join('')}</select></label>`:''}
      <div class="tc">
        <input type="range" min="0" max="1.2" step="0.01" value="${tr.vol}" data-t="${t}" class="vol" aria-label="${T('volume')}">
        <button type="button" class="mute${tr.mute?' on':''}" data-t="${t}" title="${T('mute')}">${tr.mute?'🔇':'🔊'}</button>
        <button type="button" class="regen" data-t="${t}" title="${T('regen')}">🎲</button>
        <button type="button" class="tmagic" data-t="${t}" title="${T('trackMagicHint')}">🪄 ${T('magic')}</button>
        <button type="button" class="undo" data-t="${t}" title="${T('undo')}"${HIST[t]&&HIST[t].length?'':' disabled'}>↩</button>
      </div></div>`;
  }).join('');
}
$('tracks').addEventListener('input',e=>{
  const t=e.target.dataset.t;if(!t)return;
  if(e.target.classList.contains('vol')){S.tracks[t].vol=+e.target.value;if(player.graph)applyMix(player.graph,S);saveState();}
});
$('tracks').addEventListener('change',e=>{
  const t=e.target.dataset.t;if(!t)return;
  if(e.target.classList.contains('inst')){S.tracks[t].inst=e.target.value;hideResult();saveState();preloadSounds();}
  if(e.target.classList.contains('mtype')){pushHist('melody');S.tracks.melody.type=+e.target.value;S.tracks.melody.seed=newSeed();GEN.melody=generateTrack('melody',S);afterGen();}
  if(e.target.classList.contains('kit')){S.tracks.drums.kit=e.target.value;hideResult();saveState();preloadSounds();}
  if(e.target.classList.contains('tstyle'))setTrackStyle(t,e.target.value);
});
$('tracks').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  if(b.classList.contains('mute')){S.tracks[t].mute=!S.tracks[t].mute;hideResult();renderTracks();if(player.graph)applyMix(player.graph,S);drawRoll();saveState();}
  if(b.classList.contains('regen')){pushHist(t);S.tracks[t].seed=newSeed();GEN[t]=generateTrack(t,S);afterGen();renderTracks();}
  if(b.classList.contains('tmagic')){trackMagic(t);flash(b);}
  if(b.classList.contains('undo')){undoTrack(t);}
});

/* --------------------- banco de sonidos --------------------- */
let soundState='';
function renderSoundStatus(){
  const el=$('soundStatus');if(!el)return;
  el.className='soundStatus'+(soundState==='busy'?' busy':soundState==='ok'?' ok':'');
  el.textContent=SOUND.bank==='synth'?'':soundState==='busy'?'⏳ '+T('loadingSounds'):soundState==='ok'?'✓ '+T('soundsReady'):soundState==='fail'?'⚠ '+T('soundsFail'):'';
}
function preloadSounds(){
  SOUND.bank=S.bank;
  if(soundsReady(S)){soundState=S.bank!=='synth'?'ok':'';renderSoundStatus();return Promise.resolve(true);}
  soundState='busy';renderSoundStatus();
  const want=JSON.stringify([S.tracks.melody.inst,S.tracks.comp.inst,S.tracks.bass.inst,S.tracks.drums.kit,S.bank]);
  return loadSounds(S).then(ok=>{
    const now=JSON.stringify([S.tracks.melody.inst,S.tracks.comp.inst,S.tracks.bass.inst,S.tracks.drums.kit,S.bank]);
    if(now===want){soundState=ok?'ok':'fail';renderSoundStatus();}
    return ok;
  });
}
$('bank').addEventListener('change',e=>{S.bank=e.target.value;SOUND.bank=S.bank;hideResult();saveState();preloadSounds();});

/* ------------------------ generación ------------------------ */
function loopLen(){return S.bars*16*60/S.bpm/4;}
function regenerate(){GEN=generateAll(S);renderProg();renderAdapt();afterGen();}
function afterGen(){
  hideResult();drawRoll();saveState();
  if(player.playing&&!player.songMode)player.update(S,flatten(S,GEN),loopLen());
}
$('genAll').addEventListener('click',()=>{for(const t of TRACKS)S.tracks[t].seed=newSeed();regenerate();flash($('genAll'));});
/* ---------- Magia de una sola pista (con historial para volver atrás) ---------- */
const HIST={melody:[],comp:[],bass:[],drums:[]};
function snapTrack(t){return{tr:JSON.parse(JSON.stringify(S.tracks[t])),mix:S.mix?S.mix[t]||null:null};}
function pushHist(t){HIST[t].push(snapTrack(t));if(HIST[t].length>30)HIST[t].shift();if(t==='melody')delete S.tracks.melody.user;}
function undoTrack(t){
  const h=HIST[t].pop();if(!h)return;
  S.tracks[t]=h.tr;S.mix=S.mix||{};if(h.mix)S.mix[t]=h.mix;else delete S.mix[t];
  GEN[t]=generateTrack(t,S);afterGen();renderTracks();if(typeof preloadSounds==='function')preloadSounds();
}
/* un estilo cualquiera, en una de sus variantes */
function randomVariant(){const b=STYLES[Math.floor(Math.random()*STYLES.length)];const n=variantsOf(b.id).length;return styleById(variantId(b.id,n?Math.floor(Math.random()*n):0));}
function trackMagic(t){
  pushHist(t);
  const R=Math.random,pk=a=>a[Math.floor(R()*a.length)];
  const src=randomVariant();S.mix=S.mix||{};
  if(src.id===S.style)delete S.mix[t];else S.mix[t]=src.id;
  const tr=S.tracks[t];
  if(t==='melody'){
    tr.inst=R()<.6?src.mel.inst:pk(MELODIC.filter(i=>!['pad','darkPad','strings','organ'].includes(i)));
    tr.type=src.melType!=null&&R()<.5?src.melType:Math.floor(R()*MEL_TYPES.length);
  }else if(t==='comp')tr.inst=R()<.6?src.comp.inst:pk(MELODIC);
  else if(t==='bass')tr.inst=R()<.6?src.bass.inst:pk(BASSES);
  else tr.kit=src.sampleKit||KIT_DEFAULT[src.kit]||tr.kit;
  if(t!=='drums'){const list=t==='bass'?BASSES:MELODIC;if(list.indexOf(tr.inst)<0)tr.inst=list[0];}
  tr.seed=newSeed();
  GEN[t]=generateTrack(t,S);afterGen();renderTracks();if(typeof preloadSounds==='function')preloadSounds();
}

/* ---------- Magia: combinación aleatoria ---------- */
function randomProgLoop(mode){
  const mk=MARKOV[mode];const tonic=mode==='major'?'I':'i';const loop=[tonic];
  while(loop.length<4){const prev=loop[loop.length-1];const o=mk[prev]||Object.keys(mk);loop.push(o[Math.floor(Math.random()*o.length)]);}
  if(loop[3]===tonic)loop[3]=mode==='major'?'V':'VII';
  return loop;
}
function magic(){
  for(const t of TRACKS)HIST[t]=[];
  const R=Math.random,pk=a=>a[Math.floor(R()*a.length)];
  const st=randomVariant();
  const keep=S;S=defaultState(st.id,keep);
  S.key=Math.floor(R()*12);
  if(R()<.25)S.mode=S.mode==='major'?'minor':'major';
  // cada pista toma el ritmo de un estilo cualquiera (entre todos los estilos)
  S.mix={};
  const srcs={};
  for(const t of TRACKS){const src=R()<.25?st:randomVariant();srcs[t]=src;if(src.id!==st.id)S.mix[t]=src.id;}
  // tempo: entre el del estilo principal y el del estilo de la batería
  const b2=srcs.drums.bpm;S.bpm=Math.max(50,Math.min(200,Math.round((st.bpm+b2)/2*(0.9+R()*0.2))));
  S.bars=st.progs[0].length===12?12:pk([8,8,16]);
  let base;
  if(R()<.5){base=pk(pk(STYLES.filter(x=>x.progs[0].length!==12||S.bars%12===0)).progs);const srcMode=base.some(id=>/^(i|iv|VI|VII|III|bII|i7|iv7)$/.test(id))?'minor':'major';
    if(srcMode!==S.mode){const map=S.mode==='minor'?MODE_MAP.toMinor:MODE_MAP.toMajor;base=base.map(id=>map[id]||id);}
    base=base.filter(id=>CHORDS[S.mode][id]);if(!base.length)base=randomProgLoop(S.mode);}
  else base=randomProgLoop(S.mode);
  S.prog=expandProg(base,S.bars);
  // instrumentos del estilo de origen de cada pista, a veces otro cualquiera
  S.tracks.melody.inst=R()<.7?srcs.melody.mel.inst:pk(MELODIC.filter(i=>!['pad','darkPad','strings','organ'].includes(i)));
  S.tracks.comp.inst=R()<.7?srcs.comp.comp.inst:pk(MELODIC);
  S.tracks.bass.inst=R()<.7?srcs.bass.bass.inst:pk(BASSES);
  if(MELODIC.indexOf(S.tracks.melody.inst)<0)S.tracks.melody.inst=st.mel.inst;
  if(MELODIC.indexOf(S.tracks.comp.inst)<0)S.tracks.comp.inst=st.comp.inst;
  if(BASSES.indexOf(S.tracks.bass.inst)<0)S.tracks.bass.inst=st.bass.inst;
  S.tracks.drums.kit=srcs.drums.sampleKit||KIT_DEFAULT[srcs.drums.kit]||S.tracks.drums.kit;
  if(srcs.melody.melType!=null)S.tracks.melody.type=srcs.melody.melType;else if(R()<.5)S.tracks.melody.type=Math.floor(R()*MEL_TYPES.length);
  for(const t of TRACKS)S.tracks[t].seed=newSeed();
  syncControls();regenerate();renderStyles();renderTracks();
  if(typeof preloadSounds==='function')preloadSounds();
  flash($('magic'));
}
$('magic').addEventListener('click',magic);
function flash(el){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}

/* ------------------------ reproducción ------------------------ */
function updatePlayBtn(){
  $('playIco').textContent=player.playing?'■':'▶';$('playTxt').textContent=player.playing?T('stop'):T('play');
  $('play').classList.toggle('on',player.playing);
}
player.onStop=updatePlayBtn;
$('play').addEventListener('click',()=>{
  if(player.playing){player.stop();updatePlayBtn();return;}
  player.ensure();   // el audio se habilita con este toque
  const go=()=>{if(player.playing)return;player.songMode=false;player.loop=S.loop;player.start(S,flatten(S,GEN),loopLen(),0);requestAnimationFrame(anim);updatePlayBtn();};
  if(soundsReady(S)){go();return;}
  $('play').disabled=true;
  Promise.race([preloadSounds(),new Promise(r=>setTimeout(r,8000))]).then(()=>{$('play').disabled=false;go();});
});
$('loop').addEventListener('click',()=>{S.loop=!S.loop;player.loop=S.loop;syncControls();saveState();});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!['INPUT','SELECT','TEXTAREA','BUTTON'].includes(document.activeElement.tagName)){e.preventDefault();$('play').click();}});

/* ------------------------ piano roll ------------------------ */
const cv=$('roll'),g2=cv.getContext('2d');
function drawRoll(pos){
  if(!GEN)return;
  const wrap=$('rollWrap');const dpr=window.devicePixelRatio||1;
  const W=Math.max(wrap.clientWidth,S.bars*70),H=230;
  if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.style.width=W+'px';cv.style.height=H+'px';}
  g2.setTransform(dpr,0,0,dpr,0,0);g2.clearRect(0,0,W,H);
  const steps=S.bars*16,sx=W/steps;
  const lanes={melody:[22,80],comp:[84,140],bass:[144,184],drums:[188,226]};
  const st=styleById(S.style);
  // compases
  for(let b=0;b<S.bars;b++){
    const x=b*16*sx;g2.fillStyle=b%2?'rgba(255,255,255,.025)':'rgba(255,255,255,.05)';g2.fillRect(x,0,16*sx,H);
    g2.fillStyle='rgba(255,255,255,.12)';g2.fillRect(x,0,1,H);
    for(let q=1;q<4;q++){g2.fillStyle='rgba(255,255,255,.05)';g2.fillRect(x+q*4*sx,18,1,H-18);}
    g2.fillStyle='#e8e1f2';g2.font='600 12px system-ui,sans-serif';g2.fillText(chordAt(S,b,st).name,x+5,13);
  }
  for(const t of ['melody','comp','bass']){
    const notes=GEN[t];if(!notes.length)continue;const[y0,y1]=lanes[t];
    let lo=127,hi=0;for(const n of notes){lo=Math.min(lo,n.p);hi=Math.max(hi,n.p);}
    const range=Math.max(12,hi-lo+1);const nh=Math.max(2,(y1-y0)/range);
    g2.fillStyle=COLORS[t];g2.globalAlpha=S.tracks[t].mute?.18:.9;
    for(const n of notes){const y=y1-(n.p-lo+1)*((y1-y0)/range);g2.fillRect(n.t*sx,y,Math.max(2,n.d*sx-1),Math.min(nh,5));}
  }
  const drows={K:0,S:1,C:1,R:1,T:1,M:1,H:2,O:2,Y:2,P:3,G:3,Cr:3};
  const[d0,d1]=lanes.drums;g2.fillStyle=COLORS.drums;g2.globalAlpha=S.tracks.drums.mute?.18:.85;
  for(const n of GEN.drums){const row=drows[n.k]||0;const y=d0+row*((d1-d0)/4);g2.fillRect(n.t*sx,y+1,Math.max(2,sx*.7),(d1-d0)/4-3);}
  g2.globalAlpha=1;
  if(pos!=null){const x=pos/loopLen()*W;g2.fillStyle='#fff';g2.fillRect(x,0,2,H);}
}
function anim(){
  if(!player.playing){drawRoll();return;}
  const p=player.position();drawRoll(p);
  const wrap=$('rollWrap');const x=p/loopLen()*cv.clientWidth;
  if(cv.clientWidth>wrap.clientWidth&&(x<wrap.scrollLeft||x>wrap.scrollLeft+wrap.clientWidth-40))wrap.scrollLeft=Math.max(0,x-40);
  requestAnimationFrame(anim);
}
window.addEventListener('resize',()=>drawRoll());

/* ------------------------ exportación ------------------------ */
function fileBase(){
  const st=styleById(S.style);
  return`${S.lang==='ru'?'LuisFader_VelikiyKompozitor':'LuisFader_GranCompositor'}_${st.es.replace(/[^A-Za-z0-9]+/g,'')}_${NOTE_NAMES[S.key].replace('#','s')}${S.mode==='minor'?'m':''}_${S.bpm}bpm`;
}
function download(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);
}
function progress(show,frac,text){
  $('progress').hidden=!show;if(!show)return;$('progBar').style.width=Math.round(frac*100)+'%';$('progText').textContent=text||'';
}
/* archivo creado: se puede escuchar, descargar o enviar a otra app */
let lastFile=null,lastUrl=null;
const MIME={mp3:'audio/mpeg',wav:'audio/wav',mid:'audio/midi'};
function showResult(blob,ext,base){
  const name=`${base||fileBase()}.${ext}`;
  lastFile=new File([blob],name,{type:MIME[ext]||blob.type});
  if(lastUrl)URL.revokeObjectURL(lastUrl);
  lastUrl=URL.createObjectURL(lastFile);
  $('resName').textContent=name;
  const au=$('resAudio');au.hidden=ext==='mid';if(ext!=='mid')au.src=lastUrl;else au.removeAttribute('src');
  $('resHint').hidden=true;$('result').hidden=false;progress(false);
  $('result').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function hideResult(){
  if($('result').hidden)return;
  $('result').hidden=true;const au=$('resAudio');au.pause();au.removeAttribute('src');
}
function canShareFile(f){try{return !!(navigator.canShare&&navigator.share&&navigator.canShare({files:[f]}));}catch(e){return false;}}
function shareHint(key){const h=$('resHint');h.textContent=T(key);h.hidden=false;}
$('resDownload').addEventListener('click',()=>{if(lastFile)download(lastFile,lastFile.name);});
$('resShare').addEventListener('click',async()=>{
  if(!lastFile)return;
  if(canShareFile(lastFile)){
    try{await navigator.share({files:[lastFile],title:lastFile.name});return;}
    catch(e){if(e.name==='AbortError')return;console.warn(e);}
  }
  // el navegador no puede enviar archivos: se descarga y se explica cómo adjuntarlo
  download(lastFile,lastFile.name);shareHint('shareNo');
});

let busy=false;
function lockExport(on){busy=on;document.querySelectorAll('#expMp3,#expWav,#expMidi').forEach(b=>b.disabled=on);}
async function exportAudio(kind){
  if(busy)return;lockExport(true);hideResult();
  try{
    S.ending=$('ending').checked;
    const extra=S.ending?genEnding(S,styleById(S.style),GEN):null;
    const ev=flatten(S,GEN,extra);
    const total=loopLen()+(S.ending?16*60/S.bpm/4+2.5:2.5);
    if(!soundsReady(S)){progress(true,.02,T('loadingSounds'));await preloadSounds();}
    progress(true,.05,T('rendering'));
    const buf=await renderOffline(S,ev,total);
    let blob=null,ext='wav';
    if(kind==='mp3'){
      progress(true,.15,T('encoding'));
      blob=await encodeMp3(buf,f=>progress(true,.15+f*.85,T('encoding')+' '+Math.round(f*100)+'%'));
      if(blob)ext='mp3';else{alert(T('mp3fail'));}
    }
    if(!blob)blob=encodeWav(buf);
    showResult(blob,ext);
  }catch(err){console.error(err);progress(true,0,'⚠ '+err.message);}
  finally{lockExport(false);}
}
$('expMp3').addEventListener('click',()=>exportAudio('mp3'));
$('expWav').addEventListener('click',()=>exportAudio('wav'));
$('expMidi').addEventListener('click',()=>{
  if(busy)return;
  S.ending=$('ending').checked;
  const extra=S.ending?genEnding(S,styleById(S.style),GEN):null;
  const names={melody:T('melody'),comp:T('comp'),bass:T('bass'),drums:T('drums')};
  showResult(buildMidi(S,GEN,extra,names,T('appName')),'mid');
});
$('ending').addEventListener('change',e=>{S.ending=e.target.checked;hideResult();saveState();});


/* -------------- enviar al editor MIDI (luisfader.github.io/midi) -------------- */
const EDITOR_URL='../midi/';
const MIDI_PPQ=96;                       // resolución del editor: 24 tics por semicorchea
const KEY_FIFTHS=[0,-5,2,-3,4,-1,6,1,-4,3,-2,5];  // armadura de la tonalidad mayor de cada nota
const KIT_GM={'acoustic-kit':0,Kit3:8,Kit8:0,LINN:24,CR78:25,Techno:24,Stark:24,R8:0,KPR77:25,'4OP-FM':24,'XG-Standard':0,'XG-Room':8};
const STYLE_KIT_GM={brush:40,e808:25,electro:24};
function editorSong(){
  const st=styleById(S.style);
  const extra=S.ending?genEnding(S,st,GEN):null;
  const tick=x=>Math.max(0,Math.round(x*MIDI_PPQ/4));
  const tracks=[];
  for(const t of TRACKS){
    const tr=S.tracks[t];const list=[...GEN[t],...(extra?extra[t]:[])];
    const notes=list.map(n=>{
      const on=tick(n.t);
      if(t==='drums')return{p:GM_DRUM[n.k],t:on,d:24,v:Math.max(1,Math.min(127,Math.round(n.v*110)+10))};
      return{p:n.p,t:on,d:Math.max(6,tick(n.t+n.d)-on),v:Math.max(1,Math.min(127,Math.round(n.v*110)+10))};
    }).filter(n=>n.p>=21&&n.p<=108);
    const vol=Math.round(Math.min(1,tr.vol)*110)+10;
    if(t==='drums'){
      const kit=tr.kit==='synth'?(STYLE_KIT_GM[st.kit]||0):(KIT_GM[tr.kit]||0);
      tracks.push({name:T('drums'),prog:0,kit,drum:true,vol,mute:!!tr.mute,solo:false,notes});
    }else tracks.push({name:`${T(t)} · ${instName(tr.inst)}`,prog:gmProgram(tr.inst),drum:false,vol,mute:!!tr.mute,solo:false,notes});
  }
  const pc=S.mode==='minor'?(S.key+3)%12:S.key;
  return{title:`${styleName(st)} · ${KEY_NAMES[S.lang][S.key]} ${T(S.mode).toLowerCase()}`,bpm:S.bpm,num:4,
    bars:S.bars+(S.ending?1:0),key:KEY_FIFTHS[pc],tracks,from:'gran-compositor'};
}
$('toEditor').addEventListener('click',()=>{
  const song=editorSong();
  const sameSite=/github\.io$|^localhost$|^127\./.test(location.hostname);
  if(sameSite){
    try{localStorage.setItem('midi-fader-cancion',JSON.stringify(song));}catch(e){}
    if(player.playing)player.stop();
    location.href=EDITOR_URL;
  }else{
    // fuera del sitio publicado no se comparte el almacenamiento: se baja el .mid
    const names={melody:T('melody'),comp:T('comp'),bass:T('bass'),drums:T('drums')};
    S.ending=$('ending').checked;
    download(buildMidi(S,GEN,S.ending?genEnding(S,styleById(S.style),GEN):null,names,T('appName')),`${fileBase()}.mid`);
    alert(T('editorOffline'));
  }
});

/* -------------- terminar la canción en «Melódico» -------------- */
function compositorPackage(){
  S.ending=$('ending').checked;const st=styleById(S.style);
  const extra=S.ending?genEnding(S,st,GEN):null;const ev=flatten(S,GEN,extra);
  const solo=TRACKS.some(t=>S.tracks[t].solo);const out=[];
  for(const e of ev){const tr=S.tracks[e.tr];if(tr.mute||(solo&&!tr.solo))continue;
    out.push(e.tr==='drums'?meloDrum(e.time,e.k,e.v,tr.vol,tr.kit,ev.kit):meloNote(e.time,tr.inst,e.p,e.d,e.v,tr.vol,e.tr==='melody'));}
  const sp=60/S.bpm/4;
  const vv=variantsOf(S.style)[varIdx(S.style)];
  return{v:1,from:'compositor',title:styleName(st)+(vv?' · '+vv.n:''),bpm:S.bpm,key:S.key,mode:S.mode,len:meloLen(out),
    chords:S.prog.map((id,b)=>({t:_r4(b*16*sp),n:chordInfo(S,id,st).name})),ev:out};
}
$('toMelodico').addEventListener('click',()=>{if(player.playing)player.stop();sendToMelodico(compositorPackage());});
$('toVoz').addEventListener('click',()=>{if(player.playing)player.stop();const p=compositorPackage();p.lang=S.lang;sendToVoz(p);});

/* --------------------------- idioma --------------------------- */
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{S.lang=b.dataset.lang;saveState();applyLang();}));

/* --------------------------- inicio --------------------------- */
if(!loadState()){const nav=(navigator.language||'').toLowerCase();if(nav.startsWith('ru'))S.lang='ru';}
SOUND.bank=S.bank;
GEN=generateAll(S);
applyLang();
preloadSounds();
