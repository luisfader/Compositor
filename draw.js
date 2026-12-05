'use strict';
/* =========================================================
   Creá tu propia melodía: se dibuja con el lápiz, se escucha,
   se adapta (acompañamiento, bajo y batería) y se exporta.
   ========================================================= */
const DRAW={LO:48,HI:84,ROW:12,STEP:18};      // notas Do3–Do6, alto de fila, ancho de semicorchea
let D=loadDraw();
let dTool='pen',dUndo=[],dPlay=null;

/* cada parte (intro, estrofa, estribillo, puente, outro) tiene su propio dibujo;
   D.bars y D.notes son siempre los de la parte abierta (D.active) */
function loadDraw(){
  let d=null;try{d=JSON.parse(localStorage.getItem('lfgc_draw'));}catch(e){}
  if(!d||!Array.isArray(d.notes))d={bars:4,len:2,inst:'piano',notes:[]};
  if(!d.parts)d.parts={};if(!d.active)d.active='verse';
  d.parts[d.active]={bars:d.bars,notes:d.notes};
  return d;
}
function saveDraw(){D.parts[D.active]={bars:D.bars,notes:D.notes};try{localStorage.setItem('lfgc_draw',JSON.stringify(D));}catch(e){}}
function partOf(k){return D.parts[k]||{bars:k==='verse'||k==='chorus'?8:4,notes:[]};}
function switchPart(k){
  if(k===D.active)return;
  stopDraft();saveDraw();D.active=k;const p=partOf(k);D.bars=p.bars;D.notes=p.notes;dUndo=[];saveDraw();renderDraw();
}
function renderParts(){
  $('dParts').innerHTML=KINDS.map(k=>{const n=(k===D.active?D.notes:partOf(k).notes).length;
    return`<button type="button" class="dPart${k===D.active?' on':''}" style="--c:${KIND_COLOR[k]}" data-k="${k}">${KIND_ICON[k]} ${T('k_'+k)}${n?` <small>${n}♪</small>`:''}</button>`;}).join('');
}
const dSteps=()=>D.bars*16;
const dSp=()=>60/S.bpm/4;

/* ---------------------- interfaz ---------------------- */
function renderDraw(){
  renderParts();
  setTimeout(syncBar,0);
  $('dBars').value=D.bars;
  $('dLen').innerHTML=[1,2,4,8,16].map((v,i)=>`<option value="${v}"${v===D.len?' selected':''}>${T('dLens')[i]}</option>`).join('');
  $('dInst').innerHTML=MELODIC.map(k=>`<option value="${k}"${k===D.inst?' selected':''}>${instName(k)}</option>`).join('');
  document.querySelectorAll('#drawCard .dtool').forEach(b=>b.classList.toggle('on',b.dataset.tool===dTool));
  $('dGrid').style.touchAction=dTool==='move'?'pan-x pan-y':'none';
  $('dUndoBtn').disabled=!dUndo.length;
  $('dPlayBtn').innerHTML=dPlay?'■ '+T('dStop'):'▶ '+T('dPlay');
  drawDraft();
}
function noteName(p){return(S.lang==='ru'?KEY_NAMES.ru:KEY_NAMES.es)[p%12]+(Math.floor(p/12)-1);}
function drawDraft(head){
  const g=$('dGrid'),k=$('dKeys');if(!g)return;
  const rows=DRAW.HI-DRAW.LO+1,W=dSteps()*DRAW.STEP,H=rows*DRAW.ROW,dpr=window.devicePixelRatio||1;
  for(const [c,w] of [[g,W],[k,46]]){
    if(c.width!==w*dpr||c.height!==H*dpr){c.width=w*dpr;c.height=H*dpr;c.style.width=w+'px';c.style.height=H+'px';}
  }
  const scale=new Set((S.mode==='minor'?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]).map(x=>(x+S.key)%12));
  const black=new Set([1,3,6,8,10]);
  // teclado
  let c=k.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,46,H);
  c.font='10px system-ui,sans-serif';c.textBaseline='middle';
  for(let p=DRAW.LO;p<=DRAW.HI;p++){
    const y=(DRAW.HI-p)*DRAW.ROW;
    c.fillStyle=black.has(p%12)?'#1b1626':'#e9e3f3';c.fillRect(0,y,46,DRAW.ROW-1);
    if(p%12===0||p===DRAW.HI){c.fillStyle='#7b5cff';c.fillText(noteName(p),4,y+DRAW.ROW/2);}
  }
  // cuadrícula
  c=g.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  for(let p=DRAW.LO;p<=DRAW.HI;p++){
    const y=(DRAW.HI-p)*DRAW.ROW;
    c.fillStyle=scale.has(p%12)?'rgba(242,193,78,.07)':black.has(p%12)?'rgba(0,0,0,.28)':'rgba(255,255,255,.02)';
    c.fillRect(0,y,W,DRAW.ROW);
    if(p%12===0){c.fillStyle='rgba(155,92,255,.35)';c.fillRect(0,y+DRAW.ROW-1,W,1);}
  }
  for(let s=0;s<=dSteps();s++){
    c.fillStyle=s%16===0?'rgba(255,255,255,.45)':s%4===0?'rgba(255,255,255,.16)':'rgba(255,255,255,.05)';
    c.fillRect(s*DRAW.STEP,0,s%16===0?2:1,H);
  }
  c.font='bold 11px system-ui,sans-serif';c.fillStyle='rgba(255,255,255,.55)';
  for(let b=0;b<D.bars;b++)c.fillText(String(b+1),b*16*DRAW.STEP+5,12);
  for(const n of D.notes){
    if(n.t>=dSteps())continue;
    const x=n.t*DRAW.STEP,y=(DRAW.HI-n.p)*DRAW.ROW,w=Math.min(n.d,dSteps()-n.t)*DRAW.STEP;
    c.fillStyle='#f2c14e';c.beginPath();
    if(c.roundRect)c.roundRect(x+1,y+1,w-2,DRAW.ROW-2,3);else c.rect(x+1,y+1,w-2,DRAW.ROW-2);
    c.fill();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+w-4,y+2,2,DRAW.ROW-4);
  }
  if(head!=null){c.fillStyle='#ff5d8f';c.fillRect(head*DRAW.STEP,0,2,H);}
}

/* ------------- barra para moverse (sirve con el dedo) ------------- */
function syncBar(){
  const sc=document.querySelector('#drawCard .dScroll');if(!sc)return;
  const max=sc.scrollWidth-sc.clientWidth;
  $('dBar').hidden=max<=4;
  if(max<=4)return;
  $('dPos').value=Math.round(sc.scrollLeft/max*1000);
  const first=Math.floor(sc.scrollLeft/(16*DRAW.STEP))+1,last=Math.min(D.bars,Math.ceil((sc.scrollLeft+sc.clientWidth)/(16*DRAW.STEP)));
  $('dPosTxt').textContent=`${T('dBars')} ${first}–${last} / ${D.bars}`;
}
function scrollGridTo(x,smooth){
  const sc=document.querySelector('#drawCard .dScroll');
  sc.scrollTo({left:Math.max(0,x),behavior:smooth?'smooth':'auto'});
}
function initBar(){
  const sc=document.querySelector('#drawCard .dScroll');
  sc.addEventListener('scroll',syncBar,{passive:true});
  $('dPos').addEventListener('input',e=>{const max=sc.scrollWidth-sc.clientWidth;sc.scrollLeft=+e.target.value/1000*max;syncBar();});
  const page=dir=>scrollGridTo(sc.scrollLeft+dir*16*DRAW.STEP,true);
  $('dLeft').addEventListener('click',()=>page(-1));
  $('dRight').addEventListener('click',()=>page(1));
  addEventListener('resize',syncBar);
}

/* ---------------------- edición ---------------------- */
function pushUndo(){dUndo.push(JSON.stringify(D.notes));if(dUndo.length>60)dUndo.shift();}
function noteAt(step,p){return D.notes.findIndex(n=>n.p===p&&step>=n.t&&step<n.t+n.d);}
function place(step,p){
  const snap=Math.min(D.len,4);const t=Math.floor(step/snap)*snap;const d=Math.min(D.len,dSteps()-t);
  if(d<=0)return null;
  D.notes=D.notes.filter(n=>n.t+n.d<=t||n.t>=t+d);   // una nota a la vez (melodía)
  D.notes.push({t,d,p,v:.85});D.notes.sort((a,b)=>a.t-b.t);
  preview(p,d);
  return t;
}
function preview(p,d){
  try{player.ensure();const ctx=player.ctx;playNote(ctx,player.graph.tracks.melody,D.inst,p,ctx.currentTime+.01,Math.min(.5,d*dSp()),.8);}catch(e){}
}
let drag=null;
function gridPos(e){
  const r=$('dGrid').getBoundingClientRect();
  const step=Math.max(0,Math.min(dSteps()-1,Math.floor((e.clientX-r.left)/DRAW.STEP)));
  const p=Math.max(DRAW.LO,Math.min(DRAW.HI,DRAW.HI-Math.floor((e.clientY-r.top)/DRAW.ROW)));
  return{step,p};
}
function initDraw(){
  const g=$('dGrid');
  g.addEventListener('pointerdown',e=>{
    if(dTool==='move')return;
    e.preventDefault();g.setPointerCapture(e.pointerId);
    const {step,p}=gridPos(e);pushUndo();
    const i=noteAt(step,p);
    if(dTool==='erase'||i>=0){if(i>=0)D.notes.splice(i,1);drag={mode:'erase'};}
    else{const t=place(step,p);drag={mode:'draw',t,p};}
    drawDraft();
  });
  g.addEventListener('pointermove',e=>{
    if(!drag)return;
    const {step,p}=gridPos(e);
    if(drag.mode==='erase'){const i=noteAt(step,p);if(i>=0){D.notes.splice(i,1);drawDraft();}return;}
    const snap=Math.min(D.len,4);const t=Math.floor(step/snap)*snap;
    if(t!==drag.t||p!==drag.p){place(step,p);drag.t=t;drag.p=p;drawDraft();}
  });
  const end=()=>{if(drag){drag=null;saveDraw();renderDraw();}};
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);

  document.querySelectorAll('#drawCard .dtool').forEach(b=>b.addEventListener('click',()=>{dTool=b.dataset.tool;renderDraw();}));
  $('dBars').addEventListener('change',e=>{
    const nb=+e.target.value;if(D.notes.some(n=>n.t>=nb*16))pushUndo();
    D.bars=nb;D.notes=D.notes.filter(n=>n.t<nb*16).map(n=>({...n,d:Math.min(n.d,nb*16-n.t)}));saveDraw();renderDraw();
  });
  $('dLen').addEventListener('change',e=>{D.len=+e.target.value;saveDraw();});
  $('dInst').addEventListener('change',e=>{D.inst=e.target.value;saveDraw();if(SOUND.bank!=='synth')loadInstrument(D.inst);});
  $('dUndoBtn').addEventListener('click',()=>{const u=dUndo.pop();if(u!=null){D.notes=JSON.parse(u);saveDraw();renderDraw();}});
  $('dClear').addEventListener('click',()=>{if(!D.notes.length||!confirm(T('dClearQ')))return;pushUndo();D.notes=[];saveDraw();renderDraw();});
  $('dImport').addEventListener('click',importMelody);
  $('dPlayBtn').addEventListener('click',()=>{if(dPlay)stopDraft();else playDraft();});
  $('dAdapt').addEventListener('click',adaptDraft);
  $('dUnifyBtn').addEventListener('click',unifyDraft);
  $('dParts').addEventListener('click',e=>{const b=e.target.closest('.dPart');if(b)switchPart(b.dataset.k);});
  $('dMp3').addEventListener('click',()=>exportDraft('mp3'));
  $('dMidi').addEventListener('click',()=>exportDraft('mid'));
  if(SOUND.bank!=='synth')loadInstrument(D.inst);
  initBar();
  renderDraw();
}
/* trae al editor la melodía que está arriba (para retocarla) */
function importMelody(){
  const src=(GEN&&GEN.melody)||[];if(!src.length)return;
  pushUndo();
  const bars=[4,8,12,16].find(b=>b>=S.bars)||16;
  const out=[];
  for(const n of src){
    const t=Math.round(n.t),d=Math.max(1,Math.round(n.d));let p=n.p;
    while(p<DRAW.LO)p+=12;while(p>DRAW.HI)p-=12;
    if(t<bars*16&&!out.some(o=>o.t===t))out.push({t,d:Math.min(d,bars*16-t),p,v:.85});
  }
  out.sort((a,b)=>a.t-b.t);
  for(let i=0;i<out.length-1;i++)out[i].d=Math.min(out[i].d,out[i+1].t-out[i].t);
  D.bars=bars;D.notes=out;D.inst=S.tracks.melody.inst;saveDraw();renderDraw();
}

/* ---------------------- escuchar ---------------------- */
async function playDraft(){
  if(!D.notes.length){dStatus(T('dEmpty'));return;}
  if(player.playing)player.stop();
  player.ensure();
  if(SOUND.bank!=='synth')await Promise.race([loadInstrument(D.inst),new Promise(r=>setTimeout(r,6000))]);
  const ctx=player.ctx,out=ctx.createGain();out.gain.value=.7;
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
  out.connect(lim);lim.connect(ctx.destination);
  const sp=dSp(),t0=ctx.currentTime+.1,len=dSteps()*sp;
  for(const n of D.notes)if(n.t<dSteps())playNote(ctx,out,D.inst,n.p,t0+n.t*sp,n.d*sp*.95,n.v);
  dPlay={out,t0,len};renderDraw();
  const anim=()=>{
    if(!dPlay)return;const pos=ctx.currentTime-dPlay.t0;
    if(pos>dPlay.len+.2){stopDraft();return;}
    const head=Math.max(0,pos/sp);drawDraft(head);
    const sc=document.querySelector('#drawCard .dScroll'),x=head*DRAW.STEP;
    if(x>sc.scrollLeft+sc.clientWidth-40||x<sc.scrollLeft)sc.scrollLeft=x-40;
    requestAnimationFrame(anim);
  };
  requestAnimationFrame(anim);
}
function stopDraft(){
  if(!dPlay)return;const {out}=dPlay;const ctx=player.ctx;
  out.gain.setTargetAtTime(0,ctx.currentTime,.03);setTimeout(()=>{try{out.disconnect();}catch(e){}},400);
  dPlay=null;renderDraw();
}

/* ---------------------- adaptar ---------------------- */
const KS_MAJOR=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88];
const KS_MINOR=[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
function corr(a,b){const n=a.length,ma=a.reduce((x,y)=>x+y)/n,mb=b.reduce((x,y)=>x+y)/n;let s=0,sa=0,sb=0;
  for(let i=0;i<n;i++){s+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2;}return sa&&sb?s/Math.sqrt(sa*sb):0;}
/* tonalidad más probable (perfiles de Krumhansl-Schmuckler, pesando la duración) */
function detectKey(notes){
  const h=new Array(12).fill(0);
  for(const n of notes)h[n.p%12]+=n.d*(n.t%4===0?1.3:1);
  const first=notes[0].p%12,last=notes[notes.length-1].p%12;
  let best={score:-9};
  for(let k=0;k<12;k++)for(const mode of ['major','minor']){
    const prof=mode==='major'?KS_MAJOR:KS_MINOR;
    const rot=h.map((_,i)=>h[(i+k)%12]);
    let sc=corr(rot,prof);if(last===k)sc+=.15;if(first===k)sc+=.05;
    if(sc>best.score)best={key:k,mode,score:sc};
  }
  return best;
}
/* acorde que mejor acompaña cada compás */
function chooseChords(notes,key,mode,bars){
  const cands=mode==='major'?['I','ii','iii','IV','V','vi']:['i','iv','v','V','VI','III','VII','ii°'];
  const song={key,mode},st={flavor:'triad'};
  const info=Object.fromEntries(cands.map(id=>[id,chordInfo(song,id,st)]));
  const tonic=cands[0];const out=[];
  for(let b=0;b<bars;b++){
    const a=b*16,z=a+16;
    const inBar=notes.filter(n=>n.t<z&&n.t+n.d>a);
    if(!inBar.length){out.push(out.length?out[out.length-1]:tonic);continue;}
    let best=null,bs=-1e9;
    for(const id of cands){
      const ch=info[id];let sc=0;
      for(const n of inBar){
        const w=(Math.min(z,n.t+n.d)-Math.max(a,n.t))*(n.t===a?2:n.t%4===0?1.4:1);
        const pc=n.p%12;
        sc+=w*(pc===ch.rootPc?1.25:ch.pcs.includes(pc)?1:-.7);
      }
      if(id===tonic&&(b===0||b===bars-1))sc+=3;
      if(b===bars-2&&(id==='V'||id==='v'))sc+=1.5;
      if(id==='V'&&mode==='minor'&&!inBar.some(n=>n.p%12===(key+11)%12))sc-=1;
      if(out.length&&out[out.length-1]===id)sc-=.4;
      if(['iii','ii°'].includes(id))sc-=.6;
      if(sc>bs){bs=sc;best=id;}
    }
    out.push(best);
  }
  return out;
}
/* une todas las partes dibujadas en una canción (en el armador de canción) */
function unifyDraft(){
  saveDraw();stopDraft();
  const kinds=KINDS.filter(k=>partOf(k).notes.some(n=>n.t<partOf(k).bars*16));
  if(!kinds.length){dStatus(T('dEmpty'));return;}
  const mine=SONG.parts.filter(p=>p.drawn).map(p=>p.id);
  if(SONG.order.some(id=>!mine.includes(id))&&!confirm(T('confirmFull')))return;
  if(player.playing)player.stop();
  // misma tonalidad para toda la canción (se detecta con todas las partes juntas)
  const all=[];let off=0;for(const k of kinds){const p=partOf(k);for(const n of p.notes)if(n.t<p.bars*16)all.push({...n,t:n.t+off});off+=p.bars*16;}
  const key=detectKey(all);
  SONG.parts=SONG.parts.filter(p=>!p.drawn);SONG.order=SONG.order.filter(id=>!mine.includes(id));
  const ids={};
  for(const k of kinds){
    const pd=partOf(k);const notes=pd.notes.filter(n=>n.t<pd.bars*16);
    const sn=snapOf(S);sn.key=key.key;sn.mode=key.mode;sn.bars=pd.bars;sn.prog=chooseChords(notes,key.key,key.mode,pd.bars);
    sn.tracks.melody.user=notes.map(n=>({t:n.t,d:n.d,p:n.p,v:n.v}));sn.tracks.melody.inst=D.inst;
    if(k==='chorus'){sn.tracks.comp.seed=newSeed();}
    const part=addPart(k,sn);part.drawn=true;ids[k]=part.id;
  }
  // orden habitual con las partes que existen
  const has=k=>!!ids[k];const order=[];
  if(has('intro'))order.push(ids.intro);
  if(has('verse')&&has('chorus'))order.push(ids.verse,ids.chorus,ids.verse,ids.chorus);
  else if(has('verse'))order.push(ids.verse,ids.verse);
  else if(has('chorus'))order.push(ids.chorus,ids.chorus);
  if(has('bridge'))order.push(ids.bridge);
  if(has('chorus')&&(has('bridge')||has('verse')))order.push(ids.chorus);
  if(has('outro'))order.push(ids.outro);
  SONG.order=order;saveSong();renderSong();
  dStatus(`✅ ${T('dDetected')} ${KEY_NAMES[S.lang][key.key]} ${T(key.mode).toLowerCase()} · ${T('dUnified')}`);
  setTimeout(()=>$('songCard').scrollIntoView({behavior:'smooth',block:'start'}),700);
}
function adaptDraft(){
  const notes=D.notes.filter(n=>n.t<dSteps());
  if(!notes.length){dStatus(T('dEmpty'));return;}
  stopDraft();if(player.playing)player.stop();
  const k=detectKey(notes);
  const chords=chooseChords(notes,k.key,k.mode,D.bars);
  HIST.melody.push(snapTrack('melody'));
  S.key=k.key;S.mode=k.mode;S.bars=D.bars;S.prog=chords;
  S.tracks.melody.user=notes.map(n=>({t:n.t,d:n.d,p:n.p,v:n.v}));S.tracks.melody.inst=D.inst;
  syncControls();regenerate();renderTracks();preloadSounds();
  const names=chords.map(id=>chordInfo(S,id,styleById(S.style)).name).join(' · ');
  dStatus(`✅ ${T('dDetected')} ${KEY_NAMES[S.lang][S.key]} ${T(S.mode).toLowerCase()} · ${names}. ${T('dAdapted')}`);
  setTimeout(()=>$('tracks').scrollIntoView({behavior:'smooth',block:'start'}),900);
}

/* ---------------------- exportar ---------------------- */
let dBusy=false;
function draftSong(){
  const song=JSON.parse(JSON.stringify(S));song.bars=D.bars;
  for(const t of TRACKS){song.tracks[t].mute=t!=='melody';song.tracks[t].solo=false;}
  song.tracks.melody.inst=D.inst;song.tracks.melody.vol=1;delete song.tracks.melody.user;
  const gen={melody:D.notes.filter(n=>n.t<dSteps()).map(n=>({t:n.t,d:n.d,p:n.p,v:n.v})),comp:[],bass:[],drums:[]};
  return{song,gen};
}
async function exportDraft(kind){
  if(dBusy)return;
  if(!D.notes.length){dStatus(T('dEmpty'));return;}
  const base=`LuisFader_${S.lang==='ru'?'MoyaMelodiya':'MiMelodia'}_${S.bpm}bpm`;
  const {song,gen}=draftSong();
  if(kind==='mid'){
    download(buildMidi(song,gen,null,{melody:T('melody'),comp:T('comp'),bass:T('bass'),drums:T('drums')},T('dTitle')),base+'.mid');
    dStatus('✅ '+base+'.mid');return;
  }
  dBusy=true;$('dMp3').disabled=true;
  try{
    dStatus('⏳ '+T('rendering'));
    if(SOUND.bank!=='synth')await loadInstrument(D.inst);
    const buf=await renderOffline(song,flatten(song,gen),D.bars*16*dSp()+2);
    dStatus('⏳ '+T('encoding'));
    let blob=await encodeMp3(buf,f=>dStatus('⏳ '+T('encoding')+' '+Math.round(f*100)+'%')),ext='mp3';
    if(!blob){blob=encodeWav(buf);ext='wav';}
    download(blob,`${base}.${ext}`);dStatus(`✅ ${base}.${ext}`);
  }catch(err){console.error(err);dStatus('⚠ '+err.message);}
  finally{dBusy=false;$('dMp3').disabled=false;}
}
function dStatus(txt){const el=$('dStatus');el.textContent=txt;el.hidden=!txt;}

initDraw();
