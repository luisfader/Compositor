'use strict';
/* =========================================================
   Luis Fader Gran Compositor — armador de canción
   Partes (intro, estrofa, estribillo, puente, outro) que se
   pegan en orden; la canción entera se escucha, se exporta
   en MP3 / WAV / MIDI y se guarda como proyecto.
   ========================================================= */

Object.assign(I18N.es,{
  sSong:'Armar la canción',
  songIntro:'Guardá lo que armaste arriba como una parte, o dejá que se genere sola. Después pegá las partes en el orden que quieras.',
  saveAs:'Guardar lo de arriba como:', autoGen:'Generar a partir de lo de arriba:',
  k_intro:'Intro', k_verse:'Estrofa', k_chorus:'Estribillo', k_bridge:'Puente', k_outro:'Outro',
  fullSong:'Armar canción completa', parts:'Partes', song:'Canción', noParts:'Todavía no hay partes.',
  emptySong:'Tocá ➕ en una parte para pegarla acá.', addToSong:'Agregar a la canción', editPart:'Abrir arriba para editar',
  delPart:'Borrar parte', listen:'Escuchar', playSong:'Escuchar canción', songMp3:'MP3 de la canción', songWav:'WAV',
  songMidi:'MIDI de la canción', saveProj:'Guardar proyecto', openProj:'Abrir proyecto', newSong:'Nueva canción',
  editing:'Editando', saveChanges:'Guardar cambios en esta parte', closeEdit:'Terminar',
  confirmFull:'¿Reemplazar la canción actual por una canción completa nueva?', confirmNew:'¿Borrar todas las partes y la canción?',
  projOk:'Proyecto abierto', projBad:'Ese archivo no es un proyecto de Luis Fader Gran Compositor.',
  saved:'Parte guardada', bars_s:'compases', total:'Duración',
  hintKinds:'Intro: sin melodía y la batería entra a la mitad · Estribillo: otros acordes y otra melodía, más fuerte · Puente: acordes nuevos, más tranquilo · Outro: cierra en la tónica y se apaga de a poco.'
});
Object.assign(I18N.ru,{
  sSong:'Собрать песню',
  songIntro:'Сохраните то, что собрали выше, как часть песни, или создайте её автоматически. Потом соберите части в любом порядке.',
  saveAs:'Сохранить то, что выше, как:', autoGen:'Создать на основе того, что выше:',
  k_intro:'Интро', k_verse:'Куплет', k_chorus:'Припев', k_bridge:'Бридж', k_outro:'Аутро',
  fullSong:'Собрать всю песню', parts:'Части', song:'Песня', noParts:'Пока нет частей.',
  emptySong:'Нажмите ➕ у части, чтобы добавить её сюда.', addToSong:'Добавить в песню', editPart:'Открыть наверху для редактирования',
  delPart:'Удалить часть', listen:'Слушать', playSong:'Слушать песню', songMp3:'MP3 песни', songWav:'WAV',
  songMidi:'MIDI песни', saveProj:'Сохранить проект', openProj:'Открыть проект', newSong:'Новая песня',
  editing:'Редактируется', saveChanges:'Сохранить изменения в этой части', closeEdit:'Готово',
  confirmFull:'Заменить текущую песню новой полной песней?', confirmNew:'Удалить все части и песню?',
  projOk:'Проект открыт', projBad:'Этот файл не является проектом Луис Фадер Великий Композитор.',
  saved:'Часть сохранена', bars_s:'тактов', total:'Длительность',
  hintKinds:'Интро: без мелодии, ударные вступают с середины · Припев: другие аккорды и мелодия, громче · Бридж: новые аккорды, спокойнее · Аутро: заканчивается на тонике и постепенно затихает.'
});

const KINDS=['intro','verse','chorus','bridge','outro'];
const KIND_ICON={intro:'🌅',verse:'📜',chorus:'🔥',bridge:'🌉',outro:'🌙'};
const KIND_COLOR={intro:'#7cc6fe',verse:'#9be59b',chorus:'#f2c14e',bridge:'#c49bff',outro:'#ff7a90'};
let SONG=loadSong()||{parts:[],order:[],next:1};
let EDIT=null;          // id de la parte abierta en el editor

function loadSong(){try{const s=JSON.parse(localStorage.getItem(PAGE_KEY+'_song'));if(s&&Array.isArray(s.parts)&&Array.isArray(s.order))return s;}catch(e){}return null;}
function saveSong(){try{localStorage.setItem(PAGE_KEY+'_song',JSON.stringify(SONG));}catch(e){}}
const clone=o=>JSON.parse(JSON.stringify(o));
const partById=id=>SONG.parts.find(p=>p.id===id);
function partName(p){return`${T('k_'+p.kind)} ${p.num}`;}
function snapOf(s){const c=clone(s);delete c.lang;delete c.loop;delete c.ending;return c;}

/* ---------------- partes derivadas de lo que está en el editor ---------------- */
function derive(kind){
  const sn=snapOf(S);const st=styleById(sn.style);const maj=sn.mode==='major';
  const n=sn.prog.length>=12&&sn.bars%12===0?12:Math.min(4,sn.prog.length);
  const loop=sn.prog.slice(0,n);
  const ok=id=>!!CHORDS[sn.mode][id];
  const fix=p=>{const q=p.filter(ok);return q.length?q:loop;};
  const R=Math.random;
  switch(kind){
    case 'intro':sn.bars=4;sn.prog=expandProg(loop.slice(0,4),4);break;
    case 'chorus':{
      let p=null;
      if(sn.mode===st.mode){const alts=st.progs.filter(x=>x.length===4&&x.join()!==loop.slice(0,4).join());if(alts.length)p=alts[Math.floor(R()*alts.length)];}
      if(!p){p=loop.length>=4?[loop[2],loop[3],loop[0],loop[1]]:null;}
      if(!p||p.join()===loop.slice(0,4).join())p=maj?['IV','V','I','vi']:['VI','VII','i','V'];
      sn.bars=8;sn.prog=expandProg(fix(p),8);
      sn.tracks.melody.seed=newSeed();sn.tracks.comp.seed=newSeed();break;}
    case 'bridge':{
      const opts=maj?[['vi','IV','ii','V'],['IV','iii','vi','V'],['ii','vi','IV','V7']]:[['VI','iv','VII','V7'],['iv','VI','III','V'],['III','VII','iv','V7']];
      sn.bars=sn.bars>=8?8:4;sn.prog=expandProg(fix(opts[Math.floor(R()*opts.length)]),sn.bars);
      sn.tracks.melody.seed=newSeed();sn.tracks.bass.seed=newSeed();sn.tracks.comp.seed=newSeed();break;}
    case 'outro':
      sn.bars=4;sn.prog=fix([loop[0],maj?'IV':'iv',maj?'V':'V7',maj?'I':'i']);while(sn.prog.length<4)sn.prog.unshift(loop[0]);
      sn.tracks.melody.seed=newSeed();break;
  }
  return sn;
}
function addPart(kind,snap){
  const num=SONG.parts.filter(p=>p.kind===kind).length+1;
  const p={id:'p'+(SONG.next++),kind,num,snap};
  SONG.parts.push(p);saveSong();return p;
}

/* ---------------- notas de una parte (con su carácter) ---------------- */
function partNotes(p,isLast){
  const sn=p.snap,k=p.kind;const gen=generateAll(sn);const st=styleById(sn.style);
  if(k==='intro'){if(!(sn.tracks.melody.user&&sn.tracks.melody.user.length))gen.melody=[];const half=Math.floor(sn.bars/2)*16;gen.drums=gen.drums.filter(n=>n.t>=half);}
  if(k==='bridge'){gen.drums=gen.drums.filter(n=>n.k!=='Cr').map(n=>Object.assign({},n,{v:n.v*.75}));}
  const withEnd=k==='outro'||(isLast&&S.ending);
  if(withEnd){const ex=genEnding(sn,st,gen);for(const t of TRACKS)gen[t]=gen[t].concat(ex[t]);}
  const steps=sn.bars*16+(withEnd?16:0);const body=sn.bars*16;
  const out={};
  for(const t of TRACKS){
    const tr=sn.tracks[t];
    if(tr.mute){out[t]=[];continue;}
    out[t]=gen[t].map(n=>{
      let v=n.v*tr.vol*(k==='chorus'?1.1:1);
      if(k==='outro'){const f=n.t/body;if(f>.5)v*=Math.max(.35,1-(f-.5)*1.3);}
      return Object.assign({},n,{v});
    });
  }
  return{gen:out,steps,sn};
}
const FLAT={tracks:{melody:{vol:1,mute:false},comp:{vol:1,mute:false},bass:{vol:1,mute:false},drums:{vol:1,mute:false}}};
function songEvents(ids){
  const ev=[];let off=0;const marks=[];
  ids.forEach((id,i)=>{
    const p=partById(id);if(!p)return;
    const{gen,steps,sn}=partNotes(p,i===ids.length-1);
    const sp=60/sn.bpm/4;const kit=trackStyle('drums',sn).kit;
    for(const t of TRACKS)for(const n of gen[t]){
      if(t==='drums')ev.push({time:off+n.t*sp,tr:t,k:n.k,v:n.v,song:sn,kit});
      else ev.push({time:off+n.t*sp,tr:t,p:n.p,d:n.d*sp,v:n.v,song:sn,kit});
    }
    marks.push({id,from:off,to:off+steps*sp});off+=steps*sp;
  });
  ev.sort((a,b)=>a.time-b.time);
  return{ev,len:off,marks};
}
async function loadAllSounds(ids){
  const seen=new Set();
  for(const id of ids){const p=partById(id);if(!p)continue;const key=JSON.stringify([p.snap.tracks.melody.inst,p.snap.tracks.comp.inst,p.snap.tracks.bass.inst,p.snap.tracks.drums.kit]);
    if(seen.has(key))continue;seen.add(key);if(!soundsReady(p.snap))await loadSounds(p.snap);}
}

/* ---------------- reproducción de la canción o de una parte ---------------- */
let MARKS=[];
async function playIds(ids,loop){
  if(!ids.length)return;
  if(player.playing)player.stop();
  player.ensure();
  await Promise.race([loadAllSounds(ids),new Promise(r=>setTimeout(r,8000))]);
  const{ev,len,marks}=songEvents(ids);MARKS=marks;
  player.songMode=true;player.loop=!!loop;player.start(FLAT,ev,len,0);
  updatePlayBtn();requestAnimationFrame(songAnim);
}
function songAnim(){
  const on=player.playing&&player.songMode;
  const pos=on?player.position():-1;
  document.querySelectorAll('#songLine .blk').forEach((b,i)=>{const m=MARKS[i];b.classList.toggle('now',!!(on&&m&&pos>=m.from&&pos<m.to&&MARKS.length===SONG.order.length));});
  if(on)requestAnimationFrame(songAnim);
}

/* ---------------- exportación de la canción ---------------- */
function songBase(){return`${S.lang==='ru'?'LuisFader_VelikiyKompozitor':'LuisFader_GranCompositor'}_Cancion_${SONG.order.length}partes`;}
/* la canción armada pasa entera a «Melódico» o al «Estudio de voz» */
function songToMelodico(){const p=songPackage();if(p)sendToMelodico(p);}
function songToVoz(){const p=songPackage();if(p){p.lang=S.lang;sendToVoz(p);}}
function songPackage(){
  if(!SONG.order.length)return null;if(player.playing)player.stop();
  const{ev,marks}=songEvents(SONG.order);const out=[];const chords=[];
  for(const e of ev){const tr=e.song.tracks[e.tr];if(tr.mute)continue;
    out.push(e.tr==='drums'?meloDrum(e.time,e.k,e.v,tr.vol,tr.kit,e.kit):meloNote(e.time,tr.inst,e.p,e.d,e.v,tr.vol,e.tr==='melody'));}
  for(const m of marks){const p=partById(m.id);if(!p)continue;const sn=p.snap,st=styleById(sn.style),sp=60/sn.bpm/4;
    sn.prog.slice(0,sn.bars).forEach((id,b)=>chords.push({t:_r4(m.from+b*16*sp),n:chordInfo(sn,id,st).name}));}
  const first=partById(SONG.order[0]).snap;
  const fs=styleById(first.style),fv=variantsOf(first.style)[varIdx(first.style)];
  return{v:1,from:'cancion',title:styleName(fs)+(fv?' · '+fv.n:''),bpm:first.bpm,key:first.key,mode:first.mode,len:meloLen(out),chords,ev:out};
}
async function exportSong(kind){
  if(busy||!SONG.order.length)return;lockExport(true);hideResult();
  try{
    progress(true,.02,T('loadingSounds'));await loadAllSounds(SONG.order);
    const{ev,len}=songEvents(SONG.order);
    progress(true,.05,T('rendering'));
    const buf=await renderOffline(FLAT,ev,len+2.5);
    let blob=null,ext='wav';
    if(kind==='mp3'){
      blob=await encodeMp3(buf,f=>progress(true,.15+f*.85,T('encoding')+' '+Math.round(f*100)+'%'));
      if(blob)ext='mp3';else alert(T('mp3fail'));
    }
    if(!blob)blob=encodeWav(buf);
    showResult(blob,ext,songBase());
  }catch(err){console.error(err);progress(true,0,'⚠ '+err.message);}
  finally{lockExport(false);}
}
function buildSongMidi(){
  const TPS=120,TPQ=480;const chans={melody:0,comp:1,bass:2,drums:9};
  const meta=[{tick:0,ord:0,data:[0xFF,0x58,4,4,2,24,8]}];const per={melody:[],comp:[],bass:[],drums:[]};
  let off=0;
  SONG.order.forEach((id,i)=>{
    const p=partById(id);if(!p)return;
    const{gen,steps,sn}=partNotes(p,i===SONG.order.length-1);
    const tempo=Math.round(60000000/sn.bpm);
    meta.push({tick:off,ord:0,data:[0xFF,0x51,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255]});
    const nm=[...new TextEncoder().encode(partName(p))];meta.push({tick:off,ord:0,data:[0xFF,0x06,...vlq(nm.length),...nm]});
    for(const t of TRACKS){
      const ch=chans[t];
      if(t!=='drums'){const gm=((INST[sn.tracks[t].inst]||{}).gm)|0;per[t].push({tick:off,ord:0,data:[0xC0|ch,gm]});}
      for(const n of gen[t]){
        const on=off+Math.max(0,Math.round(n.t*TPS));const note=t==='drums'?GM_DRUM[n.k]:n.p;if(note==null)continue;
        const dur=t==='drums'?60:Math.max(10,Math.round(n.d*TPS));const vel=Math.max(1,Math.min(127,Math.round(n.v*110)+10));
        per[t].push({tick:on,ord:2,data:[0x90|ch,note,vel]});per[t].push({tick:on+dur,ord:1,data:[0x80|ch,note,0]});
      }
    }
    off+=steps*TPS;
  });
  const names={melody:T('melody'),comp:T('comp'),bass:T('bass'),drums:T('drums')};
  const tracks=[midiTrack(meta,T('appName'))];for(const t of TRACKS)tracks.push(midiTrack(per[t],names[t]));
  const head=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,0,tracks.length,(TPQ>>8)&255,TPQ&255];
  return new Blob([new Uint8Array([...head,...tracks.flat()])],{type:'audio/midi'});
}

/* ---------------- proyecto ---------------- */
function saveProject(){
  const data={app:'LuisFaderGranCompositor',version:1,saved:new Date().toISOString(),editor:snapOf(S),song:SONG};
  const d=new Date(),pad=x=>String(x).padStart(2,'0');
  download(new Blob([JSON.stringify(data,null,1)],{type:'application/json'}),`LuisFader_Proyecto_${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}.json`);
}
function openProject(file){
  const rd=new FileReader();
  rd.onload=()=>{
    try{
      const d=JSON.parse(rd.result);
      if(d.app!=='LuisFaderGranCompositor'||!d.song||!d.editor)throw 0;
      if(player.playing)player.stop();
      SONG=d.song;EDIT=null;
      Object.assign(S,clone(d.editor));S.mix=clone(d.editor.mix||{});
      saveSong();regenerate();applyLang();
      flashMsg(T('projOk'));
    }catch(e){alert(T('projBad'));}
  };
  rd.readAsText(file);
}

/* ---------------- edición de una parte en el editor de arriba ---------------- */
function editPart(id){
  const p=partById(id);if(!p)return;
  if(player.playing)player.stop();
  Object.assign(S,clone(p.snap));S.mix=clone(p.snap.mix||{});
  if(typeof HIST!=='undefined')for(const t of TRACKS)HIST[t]=[];
  EDIT=id;regenerate();applyLang();if(typeof preloadSounds==='function')preloadSounds();
  window.scrollTo({top:0,behavior:'smooth'});
}
function saveEdit(){
  const p=partById(EDIT);if(!p)return;p.snap=snapOf(S);saveSong();flashMsg(T('saved'));renderSong();
}

/* ---------------- interfaz ---------------- */
let msgTimer=null;
function flashMsg(t){const el=document.getElementById('songMsg');if(!el)return;el.textContent='✓ '+t;el.hidden=false;clearTimeout(msgTimer);msgTimer=setTimeout(()=>el.hidden=true,2500);}
function fmtTime(sec){const m=Math.floor(sec/60),s=Math.round(sec%60);return`${m}:${String(s).padStart(2,'0')}`;}
function partSec(p,isLast){const withEnd=p.kind==='outro'||(isLast&&S.ending);return(p.snap.bars*16+(withEnd?16:0))*60/p.snap.bpm/4;}

function renderSong(){
  const card=$('songCard');if(!card)return;
  SONG.order=SONG.order.filter(id=>partById(id));
  const editing=EDIT&&partById(EDIT);
  const total=SONG.order.reduce((a,id,i)=>a+partSec(partById(id),i===SONG.order.length-1),0);
  card.innerHTML=`
    <h2><b>5</b><span>${T('sSong')}</span></h2>
    <p class="hint top">${T('songIntro')}</p>
    ${editing?`<div class="editBar" style="--c:${KIND_COLOR[editing.kind]}">✏️ ${T('editing')}: <strong>${KIND_ICON[editing.kind]} ${partName(editing)}</strong>
      <button type="button" class="primary sm" data-a="saveEdit">💾 ${T('saveChanges')}</button>
      <button type="button" class="ghost sm" data-a="closeEdit">${T('closeEdit')}</button></div>`:''}
    <div class="sRow"><span class="sLbl">${T('saveAs')}</span>
      ${KINDS.map(k=>`<button type="button" class="kindBtn" style="--c:${KIND_COLOR[k]}" data-a="save" data-k="${k}">${KIND_ICON[k]} ${T('k_'+k)}</button>`).join('')}</div>
    <div class="sRow"><span class="sLbl">${T('autoGen')}</span>
      ${['intro','chorus','bridge','outro'].map(k=>`<button type="button" class="kindBtn auto" style="--c:${KIND_COLOR[k]}" data-a="gen" data-k="${k}">✨ ${T('k_'+k)}</button>`).join('')}
      <button type="button" class="tmagic" data-a="full">🪄 ${T('fullSong')}</button></div>
    <p class="hint">${T('hintKinds')}</p>
    <h3 class="sub">${T('parts')}</h3>
    <div class="partList">${SONG.parts.length?SONG.parts.map(p=>{
      const st=styleById(p.snap.style);
      return`<div class="part${p.id===EDIT?' editing':''}" style="--c:${KIND_COLOR[p.kind]}">
        <div class="pn">${KIND_ICON[p.kind]} <strong>${partName(p)}</strong></div>
        <div class="pi">${st.icon} ${styleName(st)} · ${p.snap.bars} ${T('bars_s')} · ${p.snap.bpm} BPM</div>
        <div class="pb">
          <button type="button" class="ic" data-a="play" data-id="${p.id}" title="${T('listen')}">▶</button>
          <button type="button" class="ic" data-a="edit" data-id="${p.id}" title="${T('editPart')}">✏️</button>
          <button type="button" class="ic add" data-a="add" data-id="${p.id}" title="${T('addToSong')}">➕</button>
          <button type="button" class="ic" data-a="del" data-id="${p.id}" title="${T('delPart')}">🗑</button>
        </div></div>`;}).join(''):`<p class="hint">${T('noParts')}</p>`}</div>
    <h3 class="sub">${T('song')} <small>${SONG.order.length?`· ${T('total')} ${fmtTime(total)}`:''}</small></h3>
    <div class="songLine" id="songLine">${SONG.order.length?SONG.order.map((id,i)=>{const p=partById(id);
      return`<div class="blk" style="--c:${KIND_COLOR[p.kind]};flex-grow:${p.snap.bars}">
        <span class="bn">${i+1}. ${KIND_ICON[p.kind]} ${partName(p)}</span>
        <span class="bb"><button type="button" data-a="left" data-i="${i}" ${i===0?'disabled':''}>◀</button><button type="button" data-a="right" data-i="${i}" ${i===SONG.order.length-1?'disabled':''}>▶</button><button type="button" data-a="dup" data-i="${i}">⧉</button><button type="button" data-a="rm" data-i="${i}">✕</button></span></div>`;}).join(''):`<p class="hint">${T('emptySong')}</p>`}</div>
    <div class="btnRow songBtns">
      <button type="button" class="primary" data-a="playSong" ${SONG.order.length?'':'disabled'}>▶ ${T('playSong')}</button>
      <button type="button" class="primary" data-a="mp3" ${SONG.order.length?'':'disabled'}>⬇ ${T('songMp3')}</button>
      <button type="button" class="meloBtn sm" data-a="melo" ${SONG.order.length?'':'disabled'}>🎤 ${T('toMelodico')}</button>
      <button type="button" class="vozBtn sm" data-a="voz" ${SONG.order.length?'':'disabled'}>🎙 ${T('toVoz')}</button>
      <button type="button" class="ghost" data-a="wav" ${SONG.order.length?'':'disabled'}>⬇ ${T('songWav')}</button>
      <button type="button" class="ghost" data-a="midi" ${SONG.order.length?'':'disabled'}>🎹 ${T('songMidi')}</button>
    </div>
    <div class="btnRow">
      <button type="button" class="ghost" data-a="saveProj">💾 ${T('saveProj')}</button>
      <button type="button" class="ghost" data-a="openProj">📂 ${T('openProj')}</button>
      <button type="button" class="ghost" data-a="new">🗑 ${T('newSong')}</button>
      <input type="file" id="projFile" accept=".json,application/json" hidden>
    </div>
    <p class="songMsg" id="songMsg" hidden></p>`;
}

$('songCard').addEventListener('change',e=>{if(e.target.id==='projFile'&&e.target.files[0]){openProject(e.target.files[0]);e.target.value='';}});
$('songCard').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset.a,id=b.dataset.id,i=+b.dataset.i;let pend=null;
  switch(a){
    case 'save':{const p=addPart(b.dataset.k,snapOf(S));SONG.order.push(p.id);saveSong();pend=T('saved')+': '+partName(p);break;}
    case 'gen':{const p=addPart(b.dataset.k,derive(b.dataset.k));SONG.order.push(p.id);saveSong();renderSong();playIds([p.id],false);flashMsg(partName(p));return;}
    case 'full':{
      if(SONG.order.length&&!confirm(T('confirmFull')))return;
      const v=addPart('verse',snapOf(S)),i1=addPart('intro',derive('intro')),c=addPart('chorus',derive('chorus')),
            br=addPart('bridge',derive('bridge')),o=addPart('outro',derive('outro'));
      SONG.order=[i1.id,v.id,c.id,v.id,c.id,br.id,c.id,o.id];saveSong();break;}
    case 'play':playIds([id],false);return;
    case 'edit':editPart(id);return;
    case 'add':SONG.order.push(id);saveSong();break;
    case 'del':SONG.parts=SONG.parts.filter(p=>p.id!==id);SONG.order=SONG.order.filter(x=>x!==id);if(EDIT===id)EDIT=null;saveSong();break;
    case 'left':if(i>0){[SONG.order[i-1],SONG.order[i]]=[SONG.order[i],SONG.order[i-1]];saveSong();}break;
    case 'right':if(i<SONG.order.length-1){[SONG.order[i+1],SONG.order[i]]=[SONG.order[i],SONG.order[i+1]];saveSong();}break;
    case 'dup':SONG.order.splice(i+1,0,SONG.order[i]);saveSong();break;
    case 'rm':SONG.order.splice(i,1);saveSong();break;
    case 'playSong':if(player.playing&&player.songMode){player.stop();updatePlayBtn();}else playIds(SONG.order,false);return;
    case 'melo':songToMelodico();return;
    case 'voz':songToVoz();return;
    case 'mp3':exportSong('mp3');return;
    case 'wav':exportSong('wav');return;
    case 'midi':if(!busy)showResult(buildSongMidi(),'mid',songBase());return;
    case 'saveProj':saveProject();return;
    case 'openProj':$('projFile').click();return;
    case 'new':if(!confirm(T('confirmNew')))return;if(player.playing)player.stop();SONG={parts:[],order:[],next:1};EDIT=null;saveSong();break;
    case 'saveEdit':saveEdit();return;
    case 'closeEdit':EDIT=null;break;
  }
  renderSong();if(pend)flashMsg(pend);
});

/* el idioma y los cambios de abajo vuelven a dibujar el armador */
const _applyLangOrig=applyLang;
applyLang=function(){_applyLangOrig();renderSong();};
renderSong();
