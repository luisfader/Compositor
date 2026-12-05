'use strict';
/* =========================================================
   Luis Fader Gran Compositor — motor: teoría, generación,
   síntesis, reproducción y exportación (MP3 / MIDI / WAV)
   ========================================================= */

/* ------------------------- utilidades ------------------------- */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
function wpick(r,items,w){let s=0;for(const x of w)s+=x;let v=r()*s;for(let i=0;i<items.length;i++){v-=w[i];if(v<=0)return items[i];}return items[items.length-1];}
const newSeed=()=>Math.floor(Math.random()*2147483647);
const mtof=m=>440*Math.pow(2,(m-69)/12);
/* un estilo puede llevar variante: 'tango~2' = Tango, variante 3 (ver variants.js) */
const baseId=id=>String(id||'').split('~')[0];
const varIdx=id=>{const k=String(id||'').split('~')[1];return k?+k:0;};
const variantsOf=id=>(typeof VARIANTS!=='undefined'&&VARIANTS[baseId(id)])||[];
const validStyle=id=>STYLES.some(s=>s.id===baseId(id));
const _stCache={};
function styleById(id){
  if(_stCache[id])return _stCache[id];
  const b=STYLES.find(s=>s.id===baseId(id))||STYLES[0];
  const k=varIdx(id),v=variantsOf(b.id)[k];
  if(!k||!v||!v.o)return b;
  const o=v.o;
  const st=Object.assign({},b,o,{id:b.id+'~'+k,base:b.id,variant:k,
    mel:Object.assign({},b.mel,o.mel||{}),comp:o.comp?Object.assign({},b.comp,o.comp):b.comp,
    bass:o.bass?Object.assign({},b.bass,o.bass):b.bass,drums:o.drums||b.drums});
  return _stCache[id]=st;
}

/* --------------------------- teoría --------------------------- */
const NOTE_NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const QUAL={maj:[0,4,7],min:[0,3,7],dim:[0,3,6],aug:[0,4,8],'7':[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],m7b5:[0,3,6,10],sus4:[0,5,7],sus2:[0,2,7],five:[0,7]};
const QSYM={maj:'',min:'m',dim:'°',aug:'+','7':'7',maj7:'maj7',m7:'m7',m7b5:'m7♭5',sus4:'sus4',sus2:'sus2',five:'5'};
const SCALES={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],pentaMajor:[0,2,4,7,9],pentaMinor:[0,3,5,7,10],blues:[0,3,5,6,7,10],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10],harmonic:[0,2,3,5,7,8,11],hicaz:[0,1,4,5,7,8,10],phrygian:[0,1,3,5,7,8,10]};

function chordDef(mode,id){const t=CHORDS[mode];const d=t[id]||t[mode==='major'?'I':'i'];return{off:d[0],q:d[1]};}
function colorize(c,flavor){
  if(flavor==='fifths')return{off:c.off,q:'five'};   // quintas vacías (música medieval)
  if(flavor!=='seventh')return c;
  let q=c.q;
  if(q==='maj')q=(c.off===7)?'7':'maj7'; else if(q==='min')q='m7'; else if(q==='dim')q='m7b5';
  return{off:c.off,q};
}
function chordInfo(song,id,st){
  const c=colorize(chordDef(song.mode,id),st.flavor);
  const rootPc=(song.key+c.off)%12;
  const ints=QUAL[c.q];
  return{id,rootPc,q:c.q,ints,pcs:ints.map(i=>(rootPc+i)%12),name:NOTE_NAMES[rootPc]+QSYM[c.q]};
}
function chordAt(song,bar,st){return chordInfo(song,song.prog[bar%song.prog.length],st);}

function barScale(song,chord,st){
  const kind=st.mel.scale;
  let base;
  if(kind==='penta')base=song.mode==='major'?SCALES.pentaMajor:SCALES.pentaMinor;
  else if(kind==='blues')base=SCALES.blues;
  else if(kind==='phrygian')base=SCALES.phrygian;   // frigio: oscuro y oriental
  else if(kind==='hicaz')base=SCALES.hicaz;   // makam Hicaz (turco)
  else if(kind==='harmonic')base=song.mode==='major'?SCALES.major:SCALES.harmonic;
  else if(kind==='dorian')base=song.mode==='major'?SCALES.mixolydian:SCALES.dorian;
  else base=SCALES[song.mode];
  const pcs=new Set(base.map(i=>(song.key+i)%12));
  for(const cp of chord.pcs){
    if(!pcs.has(cp)){
      if(kind==='diatonic'){pcs.delete((cp+1)%12);pcs.delete((cp+11)%12);}
      pcs.add(cp);
    }
  }
  return[...pcs];
}
function snapPitch(p,allowed){
  if(allowed.includes(((p%12)+12)%12))return p;
  for(let d=1;d<7;d++){
    if(allowed.includes(((p-d)%12+12)%12))return p-d;
    if(allowed.includes(((p+d)%12+12)%12))return p+d;
  }
  return p;
}
function nearestWithPc(prev,pc,lo,hi){
  let best=null,bd=1e9;
  for(let p=lo-5;p<=hi+5;p++){if(((p%12)+12)%12!==pc)continue;const d=Math.abs(p-prev);if(d<bd){bd=d;best=p;}}
  return best;
}

/* ------------------- adaptación al tempo ------------------- */
function melMinLen(st,bpm){
  let m=st.mel.min;
  if(bpm<=80)m=1;
  if(bpm>=150)m=Math.max(m,2);
  if(bpm>=185)m=4;
  return m;
}
function laneSteps(str){const a=[];for(let i=0;i<16;i++)if(str[i]&&str[i]!=='.')a.push(i);return a;}
function minGap(steps){if(steps.length<2)return 16;let g=16;for(let i=1;i<steps.length;i++)g=Math.min(g,steps[i]-steps[i-1]);return g;}

/* Devuelve el patrón de batería adaptado + notas de adaptación */
function adaptDrums(st,bpm){
  const lanes={};for(const k in st.drums)lanes[k]=st.drums[k].split('');
  const notes=[];
  for(const L of ['H','Y','P']){
    if(!lanes[L])continue;
    const g=minGap(laneSteps(lanes[L].join('')));
    if(bpm>=185&&g<4){for(let i=0;i<16;i++)if(i%4!==0)lanes[L][i]='.';notes.push('a_h4');}
    else if(bpm>=150&&g<2){for(let i=0;i<16;i++)if(i%2===1)lanes[L][i]='.';notes.push('a_h8');}
    else if(bpm<=80&&L==='H'){
      if(g>=4){for(let i=2;i<16;i+=4)lanes[L][i]='x';notes.push('a_h8');}
      else if(g===2&&st.adapt16){for(let i=1;i<16;i+=2)if(lanes[L][i]==='.')lanes[L][i]='g';notes.push('a_h16');}
    }
  }
  if(lanes.K&&bpm>=170&&minGap(laneSteps(lanes.K.join('')))<2){for(let i=1;i<16;i+=2)lanes.K[i]='.';notes.push('a_k8');}
  const out={};for(const k in lanes)out[k]=lanes[k].join('');
  return{lanes:out,notes};
}
function adaptBassPat(pat,bpm){
  if(bpm<160)return{pat,changed:false};
  const p=pat.filter(n=>n[0]%2===0).map(n=>n.slice());
  for(let i=0;i<p.length;i++){const next=i+1<p.length?p[i+1][0]:16;p[i][1]=Math.max(p[i][1],Math.min(2,next-p[i][0]));}
  return{pat:p.length?p:pat,changed:p.length!==pat.length};
}
function tempoNotes(st,bpm){
  const n=adaptDrums(st,bpm).notes.slice();
  const m=melMinLen(st,bpm);n.push(m===1?'a_m16':m===2?'a_m8':'a_m4');
  if(st.comp.type==='arp'&&st.comp.grid===1&&bpm>=140)n.push('a_arp8');
  if(adaptBassPat(st.bass.pat,bpm).changed)n.push('a_bass');
  return[...new Set(n)];
}

/* -------------------------- swing -------------------------- */
function swingOff(step,sw){
  if(!sw||!sw.a)return 0;
  const s=Math.round(step);
  if(Math.abs(step-s)>1e-6)return 0;
  if(sw.g===8&&((s%4)+4)%4===2)return sw.a*0.667;
  if(sw.g===16&&((s%2)+2)%2===1)return sw.a*0.333;
  return 0;
}

/* ======================= GENERADORES ======================= */
function genRhythm(r,density,minLen){
  const lens=minLen===1?[1,2,3,4,6,8]:minLen===2?[2,4,6,8]:[4,8];
  const w=lens.map(l=>l<=2?density*3+.2:l<=4?1.5:(1-density)*2+.3);
  const out=[];let s=0;
  if(r()<.25)s=minLen*(r()<.5?1:2);
  while(s<16){
    if(out.length&&r()<(1-density)*.35){s+=minLen*(r()<.6?1:2);continue;}
    let l=wpick(r,lens,w);
    if(s+l>16)l=16-s;
    if(l<=0)break;
    out.push([s,l]);s+=l;
  }
  if(!out.length)out.push([0,8]);
  return out;
}
function cadenceRhythm(r,minLen){
  const opts=minLen===1?[[[0,2],[2,2],[4,12]],[[0,4],[4,12]],[[0,3],[3,1],[4,12]],[[0,16]]]
                       :[[[0,4],[4,12]],[[0,2],[2,2],[4,12]],[[0,8],[8,8]],[[0,16]]];
  return pick(r,opts).map(x=>x.slice());
}

/* compás de 12/8 (tonada, celta): lleva la melodía a corcheas de tresillo */
const TRI=4/3;
function toTriplets(notes){
  const out=[];let last=-1;
  for(const n of notes){
    const s=Math.round(n.s/TRI)*TRI;if(s<=last+1e-6||s>=16)continue;
    out.push({s,d:Math.max(TRI,Math.round(n.d/TRI)*TRI),p:n.p});last=s;
  }
  for(let i=0;i<out.length-1;i++)out[i].d=Math.min(out[i].d,out[i+1].s-out[i].s);
  return out;
}

/* ---------- 12 tipos de melodía (sirven para todos los estilos) ----------
   contour: forma de la línea · dens: más o menos notas · leap: saltos (arpegio) · hook: motivo repetido
   sync: ritmo sincopado · call: pregunta y respuesta · long: notas largas · fast: corridas rápidas · oct: registro */
const MEL_TYPES=[
  {id:'canto',   es:'Cantable',               ru:'Напевная',               contour:'arch'},
  {id:'sube',    es:'Ascendente',             ru:'Восходящая',             contour:'rise', dens:1.2},
  {id:'baja',    es:'Descendente',            ru:'Нисходящая',             contour:'fall', dens:.8},
  {id:'ola',     es:'En olas',                ru:'Волнами',                contour:'wave', dens:1.35},
  {id:'arpegio', es:'Arpegiada (saltos)',     ru:'Арпеджио (скачки)',      contour:'wave', leap:true, dens:1.15},
  {id:'gancho',  es:'Gancho pegadizo',        ru:'Цепляющий мотив',        contour:'flat', hook:true},
  {id:'pregunta',es:'Pregunta y respuesta',   ru:'Вопрос и ответ',         contour:'arch', call:true},
  {id:'sincopa', es:'Sincopada',              ru:'Синкопированная',        contour:'arch', sync:true},
  {id:'lirica',  es:'Lírica (notas largas)',  ru:'Лирическая (долгие ноты)',contour:'arch', long:true, dens:.5},
  {id:'rapida',  es:'Rápida (corridas)',      ru:'Быстрая (пассажи)',      contour:'wave', fast:true, dens:1.7},
  {id:'grave',   es:'Grave y oscura',         ru:'Низкая и тёмная',        contour:'valley', oct:-7, dens:.85},
  {id:'aguda',   es:'Aguda y brillante',      ru:'Высокая и яркая',        contour:'rise', oct:5}
];
function contourAt(kind,pos){
  switch(kind){
    case 'rise':return -6+pos*12;
    case 'fall':return 6-pos*12;
    case 'wave':return Math.sin(Math.PI*4*pos)*5;
    case 'valley':return 2-Math.sin(Math.PI*pos)*6;
    case 'flat':return 0;
    default:return Math.round(Math.sin(Math.PI*pos)*6)-2;
  }
}
/* células rítmicas sincopadas (en semicorcheas) */
const SYNC_CELLS=[[[0,3],[3,3],[6,2],[8,3],[11,3],[14,2]],[[2,2],[4,3],[7,3],[10,2],[12,4]],[[0,2],[3,3],[6,4],[11,2],[14,2]],
  [[1,2],[3,2],[6,3],[9,3],[12,2],[14,2]],[[0,3],[3,5],[10,2],[12,4]],[[2,4],[6,2],[8,3],[11,5]]];
function rhythmFor(r,mt,dens,minLen){
  if(mt.sync){
    let c=pick(r,SYNC_CELLS).map(x=>x.slice());
    if(minLen>=2)c=c.filter(([s])=>s%2===0).map(([s],i,a)=>[s,(i+1<a.length?a[i+1][0]:16)-s]);
    return c.length?c:[[0,8],[8,8]];
  }
  if(mt.long){const opts=[[[0,8],[8,8]],[[0,12],[12,4]],[[0,4],[4,12]],[[0,6],[6,10]],[[0,16]],[[0,4],[4,4],[8,8]]];return pick(r,opts).map(x=>x.slice());}
  if(mt.fast&&minLen===1&&r()<.6){
    const out=[];for(let s=0;s<16;s++){if(s>=12&&r()<.5){out.push([s,16-s]);break;}out.push([s,1]);}return out;
  }
  return genRhythm(r,dens,minLen);
}

function genMelody(song,st,seed){
  const ti=song.tracks.melody.type|0;
  const mt=MEL_TYPES[ti]||MEL_TYPES[0];
  const r=mulberry32((seed+ti*1013904223)|0);   // cada tipo tiene su propio azar
  let minLen=melMinLen(st,song.bpm);
  if(mt.fast&&song.bpm<150)minLen=Math.max(1,minLen/2|0);
  if(mt.long)minLen=Math.max(minLen,2);
  let dens=st.mel.density*(mt.dens||1);if(song.bpm>=150)dens*=.8;if(song.bpm<=75)dens*=.9;dens=Math.min(.95,dens);
  const center=st.mel.oct+(mt.oct||0),lo=center-8,hi=center+9;
  const motif=[rhythmFor(r,mt,dens,minLen),rhythmFor(r,mt,dens,minLen),rhythmFor(r,mt,dens,minLen)];
  const motifB=[rhythmFor(r,mt,dens*1.1,minLen),rhythmFor(r,mt,dens,minLen)];
  const cad=mt.long?[[0,16]]:cadenceRhythm(r,minLen);
  const phrases=Math.ceil(song.bars/4);
  const store=[];const out=[];
  let prev=center;
  let hookShape=null;   // gancho: intervalos del primer compás, se repiten en todos
  for(let ph=0;ph<phrases;ph++){
    const type=mt.hook?['A','A2','A2','B'][ph%4]:['A','A2','B','A2'][ph%4];
    const nb=Math.min(4,song.bars-ph*4);
    store[ph]=[];
    for(let k=0;k<nb;k++){
      const bar=ph*4+k;
      const chord=chordAt(song,bar,st);
      const scale=barScale(song,chord,st);
      const lastOfPhrase=k===nb-1;
      const lastOfSong=bar===song.bars-1;
      const answer=mt.call&&k%2===1;
      let src=null;
      if(ph>=4&&store[ph-4]&&store[ph-4][k]&&!lastOfSong)src=store[ph-4][k];
      else if(type==='A2'&&store[0]&&store[0][k]&&!lastOfPhrase)src=store[0][k];
      let notes=[];
      if(src){
        notes=src.map(n=>{const strong=n.s%8===0||n.d>=4;return{s:n.s,d:n.d,p:snapPitch(n.p,strong?chord.pcs:scale)};});
        if(notes.length)prev=notes[notes.length-1].p;
      }else if(mt.hook&&hookShape&&!(lastOfPhrase&&(lastOfSong||type==='B'))){
        // mismo dibujo rítmico y melódico, adaptado al acorde de este compás
        const start=nearestWithPc(prev,chord.pcs[0],lo,hi);let base=start;
        if(Math.abs(start-center)>7)base=start+(start>center?-12:12);
        notes=hookShape.map(h=>({s:h.s,d:h.d,p:snapPitch(base+h.iv,h.strong?chord.pcs:scale)}));
        if(notes.length)prev=notes[notes.length-1].p;
      }else{
        let rh;
        if(answer)rh=r()<.5?cad:[[0,4],[4,12]];
        else if(lastOfPhrase&&(type!=='A'||lastOfSong||nb<4))rh=cad;
        else if(type==='B')rh=motifB[k%2];
        else rh=mt.hook?motif[0]:[motif[0],motif[1],motif[0],motif[2]][k];
        const shift=(type==='B'?3:0)+(answer?-3:0);
        rh.forEach(([s,d],i)=>{
          const strong=mt.leap||s%8===0||d>=4||(s%4===0&&r()<.7);
          const allowed=strong?chord.pcs:scale;
          const pos=(k*16+s)/64;
          const target=center+shift+contourAt(mt.contour,pos);
          let p;
          const isFinal=lastOfPhrase&&i===rh.length-1;
          if(isFinal&&(type==='A2'||lastOfSong)){
            const tpc=chord.pcs.includes(song.key)?song.key:chord.rootPc;
            p=nearestWithPc(prev,tpc,lo,hi);
          }else{
            const c=[],w=[];
            for(let q=lo;q<=hi;q++){
              if(!allowed.includes(q%12))continue;
              const dd=Math.abs(q-prev);
              let ww;
              if(mt.leap)ww=dd===0?.2:dd<=2?.6:dd<=7?3:dd<=12?1.2:.1;
              else if(mt.fast)ww=dd===0?.1:dd<=2?5:dd<=4?1:.1;
              else ww=dd===0?.5:dd<=2?3:dd<=4?2:dd<=7?.8:.15;
              if(Math.abs(q-target)<Math.abs(prev-target))ww*=mt.contour==='flat'?1.2:mt.contour==='arch'?1.8:2.6;
              c.push(q);w.push(ww);
            }
            p=c.length?wpick(r,c,w):prev;
          }
          notes.push({s,d,p});prev=p;
        });
        if(mt.hook&&!hookShape&&notes.length){
          const b0=notes[0].p;hookShape=notes.map(n=>({s:n.s,d:n.d,iv:n.p-b0,strong:n.s%8===0||n.d>=4}));
        }
      }
      store[ph][k]=notes;
      for(const n of (st.tri?toTriplets(notes):notes)){
        const strong=n.s%4===0;
        out.push({t:bar*16+n.s+swingOff(n.s,st.swing),d:n.d*(mt.long?1:st.mel.legato),p:n.p,v:(strong?.9:.75)+(r()-.5)*.1});
      }
    }
  }
  return out;
}

function voicing(chord,prev,power){
  if(power){let root=chord.rootPc+36;while(root<40)root+=12;while(root>51)root-=12;return[root,root+7,root+12];}
  const ints=chord.ints,n=ints.length;let best=null,bd=1e9;
  const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
  for(let inv=0;inv<n;inv++){
    for(let base=50;base<=66;base++){
      if(base%12!==(chord.rootPc+ints[inv])%12)continue;
      const v=[base];
      for(let j=1;j<n;j++){const pc=(chord.rootPc+ints[(inv+j)%n])%12;let p=v[j-1]+1;while(p%12!==pc)p++;v.push(p);}
      if(v[n-1]>77)continue;
      let d;
      if(prev){d=0;for(const p of v){let m=99;for(const q of prev)m=Math.min(m,Math.abs(p-q));d+=m;}d+=Math.abs(avg(v)-63)*.6;}
      else d=Math.abs(avg(v)-63);
      if(d<bd){bd=d;best=v;}
    }
  }
  return best||[60,64,67];
}

function genComp(song,st,seed){
  const r=mulberry32(seed);const c=st.comp;const out=[];let prev=null;
  const stepSec=60/song.bpm/4;
  for(let bar=0;bar<song.bars;bar++){
    const chord=chordAt(song,bar,st);
    const v=voicing(chord,prev,c.type==='power');prev=c.type==='power'?prev:v;
    if(c.type==='arp'){
      let grid=c.grid||2;if(song.bpm>=140&&grid===1)grid=2;
      const pool=[...v,v[0]+12];const seq=c.seq||[0,1,2,3];
      for(let s=0,i=0;s<16;s+=grid,i++){
        out.push({t:bar*16+s+swingOff(s,st.swing),d:grid*1.8,p:pool[seq[i%seq.length]%pool.length],v:.55+(s%4===0?.2:0)+r()*.05});
      }
    }else{
      let hits=c.hits;
      if(c.alt)hits=pick(r,c.alt);
      const strum=c.type==='strum'?.014/stepSec:0;
      for(const h of hits){
        const[s,len,vel=.8]=h;
        if(song.bpm>=175&&s%2===1)continue;
        v.forEach((p,i)=>out.push({t:bar*16+s+swingOff(s,st.swing)+i*strum,d:len*(c.legato||.9),p,v:vel*(.88+r()*.12)}));
      }
    }
  }
  return out;
}

function bassRoot(pc){let r=pc+36;if(r>44)r-=12;return r;}
function genBass(song,st,seed){
  const r=mulberry32(seed);const out=[];
  const{pat}=adaptBassPat(st.bass.pat,song.bpm);
  for(let bar=0;bar<song.bars;bar++){
    const ch=chordAt(song,bar,st);const next=chordAt(song,bar+1,st);
    const R=bassRoot(ch.rootPc);const NR=nearestWithPc(R,next.rootPc,R-7,R+7);
    const scale=barScale(song,ch,{mel:{scale:'diatonic'}});
    pat.forEach(([s,len,deg],i)=>{
      let p=R;
      switch(deg){
        case '5':p=R+ch.ints[Math.min(2,ch.ints.length-1)];if(p>47)p-=12;break;
        case '8':p=R+12;break;
        case '3':p=R+ch.ints[1];break;
        case 'b7':p=R+10;break;
        case '6':p=R+9;break;
        case 'A':p=NR+(r()<.5?-1:1);break;
        case 'W':{
          const beat=Math.floor(s/4);
          if(beat===0)p=R;
          else if(beat===3)p=NR+(r()<.6?-1:1);
          else{
            const cands=[];for(let q=R-5;q<=R+12;q++)if(scale.includes(((q%12)+12)%12))cands.push(q);
            const prevP=out.length?out[out.length-1].p:R;
            const w=cands.map(q=>{const d=Math.abs(q-prevP);return d===0?.1:d<=2?3:d<=5?1.5:.3;});
            p=wpick(r,cands,w);
          }
          break;}
      }
      const accent=s%4===0?.95:.8;
      out.push({t:bar*16+s+swingOff(s,st.swing),d:len*.92,p,v:accent+(r()-.5)*.08});
    });
  }
  return out;
}

function genDrums(song,st,seed){
  const r=mulberry32(seed);const out=[];
  const{lanes}=adaptDrums(st,song.bpm);
  const vmap={X:1,x:.8,g:.35};
  const dv=st.drumVol||1;
  for(let bar=0;bar<song.bars;bar++){
    const fillBar=st.fill&&song.bars>=4&&bar%4===3;
    for(const L in lanes){
      if(lanes[L].length===12){   // carril en tresillos (12/8)
        for(let i=0;i<12;i++){const ch=lanes[L][i];if(!ch||ch==='.')continue;
          out.push({t:bar*16+i*4/3,k:L,v:(vmap[ch]||.8)*(.92+r()*.08)*dv});}
        continue;
      }
      for(let s=0;s<16;s++){
        const ch=lanes[L][s];if(!ch||ch==='.')continue;
        if(fillBar&&s>=12&&(L==='S'||L==='K'||L==='C'))continue;
        let v=(vmap[ch]||.8)*(.92+r()*.08);
        if(L==='H'&&s%4!==0)v*=.8;
        // redobles de hi-hat (trap)
        if(st.rolls&&L==='H'&&s%4===0&&r()<.22){
          const n=r()<.5?6:8;
          for(let i=0;i<n;i++)out.push({t:bar*16+s+i*(4/n),k:'H',v:(.45+.45*i/n)*dv});
          s+=3;continue;
        }
        out.push({t:bar*16+s+swingOff(s,st.swing),k:L,v:v*dv});
      }
    }
    // variaciones
    if(st.jazzComp){for(let i=0;i<2;i++){const s=pick(r,[2,6,7,10,14,15]);out.push({t:bar*16+s+swingOff(s,st.swing),k:'S',v:.3*dv});}}
    if(!fillBar&&lanes.K&&['rock','rapmist','rapmist2','numetal','electrotango','reggaetonit','rocknacional','rockruso','chillstep','melodicdub','rockfin','rocknor','popsa','numisterio','poptr','volny3','volny4','predch','rockmist','etnorock'].includes(baseId(st.id))&&bar%2===1&&r()<.35)
      out.push({t:bar*16+14+swingOff(14,st.swing),k:'K',v:.7*dv});
    if(fillBar){
      const f=Math.floor(r()*3);
      const seq=f===0?[['S',12,.5],['S',13,.65],['S',14,.8],['S',15,1]]
               :f===1?[['M',12,.8],['M',13,.75],['T',14,.9],['T',15,1]]
               :[['S',12,.9],['M',13,.7],['T',14,.9],['K',14,.8],['S',15,1]];
      for(const[k,s,v]of seq)out.push({t:bar*16+s,k,v:v*dv});
    }
    if(st.crash&&bar%4===0)out.push({t:bar*16,k:'Cr',v:(bar===0?.7:.85)*dv});
  }
  return out;
}

function genEnding(song,st,gen){
  const end=song.bars*16;
  const tonic=chordInfo(song,song.mode==='major'?'I':'i',st);
  const lastMel=gen.melody.length?gen.melody[gen.melody.length-1].p:st.mel.oct;
  const v=voicing(tonic,null,st.comp.type==='power');
  return{
    melody:[{t:end,d:12,p:nearestWithPc(lastMel,song.key,lastMel-7,lastMel+7),v:.9}],
    comp:v.map(p=>({t:end,d:14,p,v:.85})),
    bass:[{t:end,d:14,p:bassRoot(tonic.rootPc),v:1}],
    drums:[{t:end,k:'K',v:1},{t:end,k:'Cr',v:1}]
  };
}

/* estilo de una pista: con «Magia» cada pista puede tomar el ritmo de otro estilo,
   pero la armonía y el swing siguen siendo los del estilo principal */
function trackStyle(name,song){
  const base=styleById(song.style);
  const id=song.mix&&song.mix[name];
  if(!id||id===base.id)return base;
  const src=styleById(id);
  return Object.assign({},src,{flavor:base.flavor,progs:base.progs,swing:base.swing,mode:base.mode});
}
function generateTrack(name,song){
  const st=trackStyle(name,song);const seed=song.tracks[name].seed;
  if(name==='melody'){const u=song.tracks.melody.user;if(u&&u.length)return u.filter(n=>n.t<song.bars*16).map(n=>({t:n.t,d:n.d,p:n.p,v:n.v}));return genMelody(song,st,seed);}
  if(name==='comp')return genComp(song,st,seed);
  if(name==='bass')return genBass(song,st,seed);
  return genDrums(song,st,seed);
}
function generateAll(song){
  return{melody:generateTrack('melody',song),comp:generateTrack('comp',song),bass:generateTrack('bass',song),drums:generateTrack('drums',song)};
}

/* ======================= SÍNTESIS ======================= */
const INST={
  piano:{osc:[{t:'triangle'},{t:'sine',o:1,g:.35},{t:'square',g:.05}],a:.003,d:1.6,s:0,r:.3,f:{f:900,track:1.5,env:3500,dec:.5,q:.5},g:.5,gm:0},
  epiano:{osc:[{t:'sine'},{t:'sine',o:1,g:.1}],fm:{ratio:1,index:1.6,dec:.4},a:.004,d:2.2,s:.12,r:.4,trem:{rate:4.5,depth:.22},g:.45,gm:4},
  organ:{osc:[{t:'sine'},{t:'sine',o:1,g:.6},{t:'sine',o:2,g:.25},{t:'sine',o:-1,g:.45}],a:.008,d:.1,s:1,r:.08,vib:{rate:6.2,depth:6},g:.22,gm:16},
  strings:{osc:[{t:'sawtooth',det:-9},{t:'sawtooth',det:9},{t:'sawtooth',o:-1,g:.35}],a:.22,d:.4,s:.85,r:.6,f:{f:1600,track:.5,q:.8},vib:{rate:5,depth:9,delay:.3},g:.15,gm:48},
  pad:{osc:[{t:'sawtooth',det:-12},{t:'sawtooth',det:12},{t:'triangle',o:-1,g:.5}],a:.6,d:1,s:.8,r:1.2,f:{f:900,track:.3,q:2},g:.15,gm:89},
  darkPad:{osc:[{t:'sawtooth',det:-7},{t:'square',det:7,g:.6}],a:.9,d:1,s:.8,r:1.5,f:{f:480,track:.2,q:4},g:.2,gm:95},
  synthLead:{osc:[{t:'sawtooth',det:-6},{t:'sawtooth',det:6}],a:.01,d:.3,s:.7,r:.15,f:{f:1400,track:1,env:2400,dec:.2,q:3},vib:{rate:5.5,depth:12,delay:.25},g:.2,gm:81},
  squareLead:{osc:[{t:'square'},{t:'square',o:1,g:.2}],a:.01,d:.2,s:.7,r:.12,f:{f:2200,track:1,q:1},vib:{rate:5.5,depth:10,delay:.3},g:.15,gm:80},
  pluck:{osc:[{t:'sawtooth'},{t:'square',det:7,g:.5}],a:.002,d:.45,s:0,r:.15,f:{f:400,track:1,env:4000,dec:.12,q:3},g:.3,gm:84},
  nylon:{osc:[{t:'triangle'},{t:'sawtooth',g:.25}],a:.002,d:1.3,s:0,r:.2,f:{f:700,track:1,env:2500,dec:.15,q:1},g:.45,gm:24},
  steel:{osc:[{t:'sawtooth'},{t:'triangle',o:1,g:.3}],a:.002,d:1.5,s:0,r:.2,f:{f:1200,track:1,env:4000,dec:.2,q:1.5},g:.28,gm:25},
  cleanGuitar:{osc:[{t:'sawtooth'},{t:'square',g:.3}],a:.002,d:.8,s:.1,r:.12,f:{f:900,track:1,env:2500,dec:.12,q:2},g:.26,gm:27},
  distGuitar:{osc:[{t:'sawtooth',det:-5},{t:'square',det:5,g:.7}],a:.004,d:1.5,s:.6,r:.15,drive:30,f:{f:2600,track:.4,q:1.2},g:.13,gm:30},
  clav:{osc:[{t:'square'},{t:'sawtooth',o:1,g:.4}],a:.001,d:.25,s:0,r:.06,f:{f:1200,track:1,env:3000,dec:.08,q:5},g:.25,gm:7},
  brass:{osc:[{t:'sawtooth',det:-4},{t:'sawtooth',det:4}],a:.04,d:.3,s:.75,r:.15,f:{f:600,track:1.2,env:2500,dec:.12,q:1},vib:{rate:5,depth:8,delay:.35},g:.2,gm:61},
  bandoneon:{osc:[{t:'sawtooth',det:-8},{t:'square',det:8,g:.6},{t:'sawtooth',o:1,g:.25}],a:.05,d:.2,s:.85,r:.12,f:{f:1500,track:.8,q:1.5},trem:{rate:6.5,depth:.12},g:.14,gm:23},
  flute:{osc:[{t:'sine'},{t:'triangle',o:1,g:.12}],a:.06,d:.2,s:.85,r:.15,vib:{rate:5,depth:14,delay:.25},g:.36,gm:73},
  sax:{osc:[{t:'sawtooth'},{t:'square',g:.4}],a:.04,d:.3,s:.8,r:.12,f:{f:850,track:1,env:1500,dec:.15,q:2.5},vib:{rate:5,depth:15,delay:.3},g:.17,gm:65},
  violin:{osc:[{t:'sawtooth',det:-3},{t:'sawtooth',det:3}],a:.1,d:.3,s:.85,r:.25,f:{f:2100,track:.6,q:2},vib:{rate:5.8,depth:18,delay:.2},g:.16,gm:40},
  bell:{osc:[{t:'sine'}],fm:{ratio:3.5,index:2.5,dec:1},a:.002,d:2.4,s:0,r:.6,g:.33,gm:14},
  musicBox:{osc:[{t:'sine'},{t:'sine',o:2,g:.2}],fm:{ratio:5,index:1.2,dec:.4},a:.001,d:1.8,s:0,r:.5,g:.32,gm:10},
  balalaika:{osc:[{t:'sawtooth'},{t:'triangle',o:1,g:.35}],a:.001,d:.55,s:.05,r:.1,f:{f:1400,track:1.2,env:4500,dec:.08,q:2.5},trem:{rate:14,depth:.35},g:.3,gm:105},
  marimba:{osc:[{t:'sine'},{t:'sine',o:2,g:.12}],fm:{ratio:4,index:1.2,dec:.05},a:.001,d:.5,s:0,r:.1,g:.5,gm:12},
  fingerBass:{osc:[{t:'triangle'},{t:'sawtooth',g:.35}],a:.005,d:.9,s:.45,r:.08,f:{f:300,track:.8,env:900,dec:.12,q:1},g:.6,gm:33},
  pickBass:{osc:[{t:'sawtooth'},{t:'square',g:.3}],a:.002,d:.7,s:.5,r:.06,f:{f:500,track:.8,env:2000,dec:.1,q:2},g:.4,gm:34},
  synthBass:{osc:[{t:'sawtooth'},{t:'square',o:-1,g:.5}],a:.003,d:.3,s:.6,r:.05,f:{f:250,track:.5,env:1600,dec:.1,q:6},g:.38,gm:38},
  bass808:{osc:[{t:'sine'},{t:'triangle',g:.15}],pdrop:{st:12,t:.045},a:.002,d:2.5,s:.55,r:.2,drive:3,g:.22,gm:38},
  upright:{osc:[{t:'triangle'},{t:'sine',g:.6}],a:.005,d:.8,s:.15,r:.12,f:{f:500,track:.5,env:600,dec:.08,q:1},g:.7,gm:32}
};

const _noise=new WeakMap();
function noiseBuf(ctx){
  let b=_noise.get(ctx);
  if(!b){b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;_noise.set(ctx,b);}
  return b;
}
const _curves={};
function driveCurve(k){
  if(_curves[k])return _curves[k];
  const n=2048,c=new Float32Array(n);
  for(let i=0;i<n;i++){const x=i*2/n-1;c[i]=(1+k)*x/(1+k*Math.abs(x));}
  return _curves[k]=c;
}

function playVoice(ctx,out,def,midi,t,dur,vel){
  const f=mtof(midi);
  const a=def.a,end=Math.max(t+dur,t+a+.01),R=def.r,stopAt=end+R*2.5+.05;
  const amp=ctx.createGain();amp.gain.setValueAtTime(0,t);
  let node=amp;
  if(def.trem){
    const tg=ctx.createGain();tg.gain.value=1-def.trem.depth;
    const l=ctx.createOscillator();l.frequency.value=def.trem.rate;const lg=ctx.createGain();lg.gain.value=def.trem.depth;
    l.connect(lg);lg.connect(tg.gain);l.start(t);l.stop(stopAt);
    node.connect(tg);node=tg;
  }
  if(def.drive){const ws=ctx.createWaveShaper();ws.curve=driveCurve(def.drive);node.connect(ws);node=ws;}
  if(def.f){
    const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.Q.value=def.f.q||.7;
    const base=Math.min(16000,def.f.f+(def.f.track||0)*f);
    if(def.f.env){fl.frequency.setValueAtTime(Math.min(18000,base+def.f.env*vel),t);fl.frequency.setTargetAtTime(base,t+.002,def.f.dec/2);}
    else fl.frequency.setValueAtTime(base,t);
    node.connect(fl);node=fl;
  }
  node.connect(out);
  const peak=Math.max(.0001,vel*def.g);
  amp.gain.linearRampToValueAtTime(peak,t+a);
  amp.gain.setTargetAtTime(peak*def.s,t+a,def.d/3);
  amp.gain.setTargetAtTime(0,end,R/3);
  const carriers=[];
  for(const o of def.osc){
    const os=ctx.createOscillator();os.type=o.t;
    const fr=f*Math.pow(2,o.o||0);
    if(def.pdrop){os.frequency.setValueAtTime(fr*Math.pow(2,def.pdrop.st/12),t);os.frequency.exponentialRampToValueAtTime(fr,t+def.pdrop.t);}
    else os.frequency.setValueAtTime(fr,t);
    if(o.det)os.detune.setValueAtTime(o.det,t);
    const g=ctx.createGain();g.gain.value=o.g==null?1:o.g;
    os.connect(g);g.connect(amp);os.start(t);os.stop(stopAt);carriers.push(os);
  }
  if(def.fm){
    const m=ctx.createOscillator();m.frequency.setValueAtTime(f*def.fm.ratio,t);
    const mg=ctx.createGain();mg.gain.setValueAtTime(f*def.fm.index*vel,t);mg.gain.setTargetAtTime(f*def.fm.index*.06,t,def.fm.dec/3);
    m.connect(mg);carriers.forEach(c=>mg.connect(c.frequency));m.start(t);m.stop(stopAt);
  }
  if(def.vib&&dur>.18){
    const l=ctx.createOscillator();l.frequency.value=def.vib.rate;const lg=ctx.createGain();
    lg.gain.setValueAtTime(0,t);lg.gain.setValueAtTime(0,t+(def.vib.delay||0));lg.gain.linearRampToValueAtTime(def.vib.depth,t+(def.vib.delay||0)+.25);
    l.connect(lg);carriers.forEach(c=>lg.connect(c.detune));l.start(t);l.stop(stopAt);
  }
}

const KITS={
  acoustic:{kf:[160,50,.11],kd:.42,sf:1500,sd:.18,st:190,bright:1},
  soft:{kf:[130,48,.1],kd:.35,sf:900,sd:.16,st:180,bright:.7},
  brush:{kf:[120,50,.08],kd:.3,sf:500,sd:.28,st:170,bright:.6,brush:true},
  electro:{kf:[150,45,.09],kd:.5,sf:1800,sd:.2,st:200,bright:1.1},
  e808:{kf:[120,42,.12],kd:.9,sf:1600,sd:.17,st:210,bright:1},
  boombap:{kf:[140,46,.09],kd:.5,sf:1200,sd:.2,st:180,bright:.8},
  lofi:{kf:[120,45,.1],kd:.4,sf:900,sd:.18,st:170,bright:.5}
};
function noiseSrc(ctx,t,dur){const s=ctx.createBufferSource();s.buffer=noiseBuf(ctx);s.loop=true;s.start(t,Math.random()*1.5);s.stop(t+dur+.02);return s;}
function envGain(ctx,t,peak,dec,att=.001){const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.exponentialRampToValueAtTime(.0005,t+att+dec);return g;}
function filt(ctx,type,f,q=1){const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b;}

function playDrum(ctx,out,k,t,vel,kitName){
  const K=KITS[kitName]||KITS.acoustic;
  switch(k){
    case 'K':{
      const o=ctx.createOscillator();o.frequency.setValueAtTime(K.kf[0],t);o.frequency.exponentialRampToValueAtTime(K.kf[1],t+K.kf[2]);
      const g=envGain(ctx,t,vel*1.1,K.kd);o.connect(g);g.connect(out);o.start(t);o.stop(t+K.kd+.05);
      const n=noiseSrc(ctx,t,.02),ng=envGain(ctx,t,vel*.25*K.bright,.015),nf=filt(ctx,'lowpass',3000);n.connect(nf);nf.connect(ng);ng.connect(out);
      break;}
    case 'S':{
      const o=ctx.createOscillator();o.type='triangle';o.frequency.setValueAtTime(K.st,t);o.frequency.exponentialRampToValueAtTime(K.st*.8,t+.08);
      const g=envGain(ctx,t,vel*(K.brush?.15:.45),.1);o.connect(g);g.connect(out);o.start(t);o.stop(t+.15);
      const n=noiseSrc(ctx,t,K.sd+.05),nf=filt(ctx,'highpass',K.sf),ng=envGain(ctx,t,vel*(K.brush?.35:.6),K.sd,K.brush?.01:.001);
      n.connect(nf);if(K.brush){const lp=filt(ctx,'lowpass',4500);nf.connect(lp);lp.connect(ng);}else nf.connect(ng);ng.connect(out);
      break;}
    case 'C':{
      const n=noiseSrc(ctx,t,.25),nf=filt(ctx,'bandpass',1200,1.2),g=ctx.createGain();
      g.gain.setValueAtTime(0,t);
      for(let i=0;i<3;i++){const tt=t+i*.011;g.gain.setValueAtTime(vel*.8,tt);g.gain.exponentialRampToValueAtTime(.05,tt+.009);}
      g.gain.setValueAtTime(vel*.7,t+.033);g.gain.exponentialRampToValueAtTime(.0005,t+.22);
      n.connect(nf);nf.connect(g);g.connect(out);break;}
    case 'R':{
      const o=ctx.createOscillator();o.type='triangle';o.frequency.value=1700;const g=envGain(ctx,t,vel*.3,.04);o.connect(g);g.connect(out);o.start(t);o.stop(t+.06);
      const n=noiseSrc(ctx,t,.05),nf=filt(ctx,'bandpass',2500,2),ng=envGain(ctx,t,vel*.3,.035);n.connect(nf);nf.connect(ng);ng.connect(out);break;}
    case 'H':case 'O':{
      const d=k==='H'?.045:.32;const n=noiseSrc(ctx,t,d+.05),hp=filt(ctx,'highpass',7000),bp=filt(ctx,'peaking',10000,1);bp.gain.value=6;
      const g=envGain(ctx,t,vel*.3*K.bright,d);n.connect(hp);hp.connect(bp);bp.connect(g);g.connect(out);break;}
    case 'Y':{
      const n=noiseSrc(ctx,t,.8),hp=filt(ctx,'highpass',5000),g=envGain(ctx,t,vel*.16,.7);n.connect(hp);hp.connect(g);g.connect(out);
      const o=ctx.createOscillator();o.type='square';o.frequency.value=5100;const og=envGain(ctx,t,vel*.02,.5);const ohp=filt(ctx,'highpass',4000);o.connect(ohp);ohp.connect(og);og.connect(out);o.start(t);o.stop(t+.55);break;}
    case 'Cr':{
      const n=noiseSrc(ctx,t,1.7),hp=filt(ctx,'highpass',3500),g=envGain(ctx,t,vel*.3*K.bright,1.6,.002);n.connect(hp);hp.connect(g);g.connect(out);break;}
    case 'P':{
      const n=noiseSrc(ctx,t,.08),bp=filt(ctx,'bandpass',7000,2),g=envGain(ctx,t,vel*.3,.05,.012);n.connect(bp);bp.connect(g);g.connect(out);break;}
    case 'G':{
      const n=noiseSrc(ctx,t,.1),bp=filt(ctx,'bandpass',3200,3),g=ctx.createGain();g.gain.setValueAtTime(0,t);
      for(let i=0;i<4;i++){const tt=t+i*.016;g.gain.setValueAtTime(vel*.45,tt);g.gain.exponentialRampToValueAtTime(.02,tt+.013);}
      g.gain.exponentialRampToValueAtTime(.0005,t+.09);n.connect(bp);bp.connect(g);g.connect(out);break;}
    case 'T':case 'M':{
      const f0=k==='T'?110:165;const o=ctx.createOscillator();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*.7,t+.3);
      const g=envGain(ctx,t,vel*.75,.35);o.connect(g);g.connect(out);o.start(t);o.stop(t+.4);break;}
  }
}

function makeImpulse(ctx,sec,decay){
  const len=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,len,ctx.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay);}
  return b;
}
const SENDS={melody:.28,comp:.22,bass:.03,drums:.08};
function buildGraph(ctx){
  const master=ctx.createGain();master.gain.value=.7;
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=2.5;comp.knee.value=8;comp.attack.value=.01;comp.release.value=.25;
  // limitador: frena los picos antes de que saturen (la estática viene de pasar de 0 dB)
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
  const out=ctx.createGain();out.gain.value=.9;
  master.connect(comp);comp.connect(lim);lim.connect(out);out.connect(ctx.destination);
  const rev=ctx.createConvolver();rev.buffer=makeImpulse(ctx,2.2,2.6);const rg=ctx.createGain();rg.gain.value=.7;rev.connect(rg);rg.connect(master);
  const tracks={};
  for(const n of ['melody','comp','bass','drums']){
    const g=ctx.createGain();g.connect(master);const s=ctx.createGain();s.gain.value=SENDS[n];g.connect(s);s.connect(rev);tracks[n]=g;
  }
  return{master,tracks};
}


/* ================= BANCO DE SONIDOS GRABADOS =================
   Dos bancos grabados: 'real' (FluidR3 GM) y 'xg' (Estilo XG, GeneralUser GS), más kits de batería.
   Se cargan solo los que usa la canción; mientras tanto suena el sintetizador. */
const SOUND={bank:'real'};               // 'real' | 'xg' | 'synth'
const isSampled=()=>SOUND.bank!=='synth';
/* datos y carpeta del banco elegido */
function curBank(){
  if(SOUND.bank==='xg'&&typeof SAMPLE_BANK_XG!=='undefined')return{data:SAMPLE_BANK_XG,dir:'samples/xg/inst',id:'xg'};
  return{data:typeof SAMPLE_BANK!=='undefined'?SAMPLE_BANK:null,dir:'samples/inst',id:'real'};
}
const sk=key=>curBank().id+':'+key;      // clave de caché por banco
/* kits grabados: los del banco XG están en otra carpeta y se pueden usar con cualquier banco */
function kitInfo(kit){
  if(typeof SAMPLE_BANK_XG!=='undefined'&&SAMPLE_BANK_XG.drums[kit])return{lv:SAMPLE_BANK_XG.drums[kit],dir:'samples/xg/drums'};
  if(typeof SAMPLE_BANK!=='undefined'&&SAMPLE_BANK.drums[kit])return{lv:SAMPLE_BANK.drums[kit],dir:'samples/drums'};
  return null;
}
const SAMPLES={},DRUMSAMP={};            // buffers ya decodificados
const _loading={};
/* instrumentos que usan las grabaciones de otro */
const SAMPLE_ALIAS={celticHarp:'harp',gusli:'dulcimer',saz:'steel',portGuitar:'steel',quena:'flute',charango:'steel'};
/* instrumentos que solo existen grabados: con qué sintetizador suenan hasta que cargan */
const SYNTH_FALLBACK={celticHarp:'nylon',gusli:'nylon',trumpet:'brass',trombone:'brass',accordion:'bandoneon',cello:'violin',harp:'nylon',choir:'pad',panFlute:'flute',
  whistle:'flute',bagpipe:'bandoneon',fiddle:'violin',harmonica:'bandoneon',vibraphone:'marimba',clarinet:'flute',oboe:'flute',
  tuba:'upright',slapBass:'fingerBass',fretless:'fingerBass',saz:'steel',portGuitar:'steel',quena:'flute',charango:'steel',recorder:'flute',dulcimer:'nylon',harpsichord:'clav'};
/* programa General MIDI de cada instrumento (para exportar MIDI) */
const GM_PROG={celticHarp:46,gusli:15,trumpet:56,trombone:57,accordion:21,cello:42,harp:46,choir:52,panFlute:75,whistle:78,bagpipe:109,fiddle:110,
  harmonica:22,vibraphone:11,clarinet:71,oboe:68,tuba:58,slapBass:36,fretless:35,balalaika:105,saz:105,portGuitar:25,quena:73,charango:24,recorder:74,dulcimer:15,harpsichord:6};
const gmProgram=k=>GM_PROG[k]!=null?GM_PROG[k]:(INST[k]||INST.piano).gm;
const synthDef=k=>INST[k]||INST[SYNTH_FALLBACK[k]]||INST.piano;
/* cola de cada nota grabada (segundos) */
const SAMPLE_REL={dulcimer:.7,harpsichord:.3,piano:.5,epiano:.5,nylon:.4,steel:.4,harp:.6,bell:.8,musicBox:.8,marimba:.4,vibraphone:.8,cleanGuitar:.3,
  pad:.6,darkPad:.8,strings:.4,choir:.4};
/* ajuste fino de volumen por instrumento (dB), según el banco */
const SAMPLE_TRIM={quena:4,charango:-4,dulcimer:-5,cello:-6,recorder:3,flute:3,whistle:-2,bagpipe:-2};
const SAMPLE_TRIM_XG={dulcimer:-3,whistle:-3,musicBox:2};
let _decCtx=null;
function decodeCtx(){if(!_decCtx){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;_decCtx=new O(2,1,44100);}return _decCtx;}
function decodeBuf(ab){const c=decodeCtx();return new Promise((res,rej)=>{const p=c.decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej);});}
async function fetchBuf(url){const r=await fetch(url);if(!r.ok)throw new Error(url);return decodeBuf(await r.arrayBuffer());}
const dbGain=(db,target)=>Math.pow(10,(target-db)/20);
function loadInstrument(key){
  const B=curBank(),id=B.id+':'+key;
  if(SAMPLES[id])return Promise.resolve(true);
  const dir=SAMPLE_ALIAS[key]||key;
  if(!B.data||!B.data.inst[dir])return Promise.resolve(false);
  if(_loading[id])return _loading[id];
  const info=B.data.inst[dir],trim=(B.id==='xg'?SAMPLE_TRIM_XG:SAMPLE_TRIM)[key]||0;
  return _loading[id]=Promise.all(info.notes.map(n=>fetchBuf(`${B.dir}/${dir}/${n}.mp3`).then(b=>[n,b])))
    .then(list=>{SAMPLES[id]={notes:info.notes,bufs:new Map(list),gain:dbGain(info.db,(BASSES.includes(key)?-24:-30)+trim)};return true;})
    .catch(e=>{console.warn('sonido',key,e);delete _loading[id];return false;});
}
function loadKit(kit){
  if(!kit||kit==='synth'||DRUMSAMP[kit])return Promise.resolve(true);
  const K=kitInfo(kit);if(!K)return Promise.resolve(false);
  const id='kit:'+kit;if(_loading[id])return _loading[id];
  const lv=K.lv;const T={kick:-16,snare:-19,hihat:-28,tom1:-21,tom2:-21,tom3:-21};
  return _loading[id]=Promise.all(Object.keys(T).map(f=>fetchBuf(`${K.dir}/${kit}/${f}.mp3`).then(b=>[f,{buf:b,gain:dbGain(lv[f],T[f])}])))
    .then(list=>{DRUMSAMP[kit]=Object.fromEntries(list);return true;})
    .catch(e=>{console.warn('kit',kit,e);delete _loading[id];return false;});
}
/* carga todo lo que necesita la canción */
function loadSounds(song){
  if(!isSampled())return Promise.resolve(true);
  const jobs=['melody','comp','bass'].map(t=>loadInstrument(song.tracks[t].inst));
  jobs.push(loadKit(song.tracks.drums.kit));
  return Promise.all(jobs).then(r=>r.every(x=>x!==false));
}
function soundsReady(song){
  if(!isSampled())return true;
  const B=curBank();
  for(const t of ['melody','comp','bass']){const k=song.tracks[t].inst;if(B.data&&B.data.inst[SAMPLE_ALIAS[k]||k]&&!SAMPLES[B.id+':'+k])return false;}
  const kit=song.tracks.drums.kit;return !kit||kit==='synth'||!!DRUMSAMP[kit];
}
const SAMPLE_LEVEL=4.5;   // volumen de las grabaciones frente al sintetizador
function playSample(ctx,out,key,midi,t,dur,vel){
  const S=SAMPLES[sk(key)];let best=S.notes[0];
  for(const n of S.notes)if(Math.abs(n-midi)<Math.abs(best-midi))best=n;
  const buf=S.bufs.get(best);
  const src=ctx.createBufferSource();src.buffer=buf;src.playbackRate.value=Math.pow(2,(midi-best)/12);
  const g=ctx.createGain();const peak=Math.max(.0001,(.3+.7*vel)*vel*S.gain*SAMPLE_LEVEL);
  const rel=SAMPLE_REL[key]||.25,end=t+Math.max(dur,.06);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.004);g.gain.setValueAtTime(peak,end);g.gain.setTargetAtTime(0,end,rel/3);
  src.connect(g);g.connect(out);src.start(t);
  const len=buf.duration/src.playbackRate.value;src.stop(Math.min(t+len,end+rel*2.5)+.02);
}
/* toca una nota con el mejor sonido disponible */
const TREMOLO={saz:.06,portGuitar:.075,charango:.07};          // segundos entre púas en las notas largas
function playNote(ctx,out,key,midi,t,dur,vel){
  const tr=TREMOLO[key];
  if(tr&&dur>=.35){
    const n=Math.floor(dur/tr);
    for(let i=0;i<n;i++)playNote1(ctx,out,key,midi,t+i*tr,i===n-1?dur-i*tr:tr*1.3,vel*(i===0?1:.62+.08*Math.sin(i)));
    return;
  }
  playNote1(ctx,out,key,midi,t,dur,vel);
}
function playNote1(ctx,out,key,midi,t,dur,vel){
  if(isSampled()&&SAMPLES[sk(key)])playSample(ctx,out,key,midi,t,dur,vel);
  else playVoice(ctx,out,synthDef(key),midi,t,dur,vel);
}
const DRUM_FILE={K:'kick',S:'snare',H:'hihat',T:'tom3',M:'tom2'};
function playDrumSample(ctx,out,k,t,vel,kit){
  const ks=isSampled()&&kit&&DRUMSAMP[kit];const f=ks&&DRUM_FILE[k];
  if(!f)return false;
  const s=ks[f];const src=ctx.createBufferSource();src.buffer=s.buf;
  const g=ctx.createGain();g.gain.value=vel*s.gain*(k==='H'?.8:1);
  src.connect(g);g.connect(out);src.start(t);return true;
}

/* lista plana de eventos (en segundos) */
function flatten(song,gen,extra){
  const sp=60/song.bpm/4;const ev=[];const st=trackStyle('drums',song);
  const add=(tr,list)=>{for(const n of list){
    if(tr==='drums')ev.push({time:n.t*sp,tr,k:n.k,v:n.v});
    else ev.push({time:n.t*sp,tr,p:n.p,d:n.d*sp,v:n.v});
  }};
  for(const tr of ['melody','comp','bass','drums']){add(tr,gen[tr]);if(extra)add(tr,extra[tr]);}
  ev.sort((a,b)=>a.time-b.time);
  ev.kit=st.kit;
  return ev;
}
function fireEvent(ctx,graph,e,when,song,kit){
  // en modo canción cada evento trae su propia parte (instrumentos, kit)
  const sg=e.song||song;const tr=sg.tracks[e.tr];if(!e.song&&tr.mute)return;kit=e.kit||kit;
  const out=graph.tracks[e.tr];
  if(e.tr==='drums'){if(!playDrumSample(ctx,out,e.k,when,e.v,tr.kit))playDrum(ctx,out,e.k,when,e.v,kit);}
  else playNote(ctx,out,tr.inst,e.p,when,e.d,e.v);
}
function applyMix(graph,song){
  const solo=Object.values(song.tracks).some(t=>t.solo);
  for(const n in graph.tracks){const t=song.tracks[n];graph.tracks[n].gain.value=(t.mute||(solo&&!t.solo))?0:t.vol;}
}

/* ======================= REPRODUCTOR ======================= */
class Player{
  constructor(){this.ctx=null;this.playing=false;this.loop=true;this.timer=null;this.onStop=null;}
  ensure(){
    if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;
      try{this.ctx=new AC({latencyHint:'playback'});}catch(e){this.ctx=new AC();}
      this.graph=buildGraph(this.ctx);}
    if(this.ctx.state==='suspended')this.ctx.resume();
  }
  start(song,events,len,fromSec=0){
    this.ensure();this.song=song;this.events=events;this.len=len;
    this.startAt=this.ctx.currentTime+.08-fromSec;this.cycle=0;
    this.idx=events.findIndex(e=>e.time>=fromSec-1e-6);if(this.idx<0)this.idx=events.length;
    applyMix(this.graph,song);
    this.playing=true;clearInterval(this.timer);this.timer=setInterval(()=>this.tick(),25);this.tick();
  }
  tick(){
    const ctx=this.ctx,ahead=ctx.currentTime+(document.hidden?1.6:.4);this.horizon=ahead;const ev=this.events;
    let guard=0;
    while(guard++<5000){
      if(this.idx>=ev.length){
        if(this.loop&&ev.length){this.idx=0;this.cycle++;continue;}
        if(ctx.currentTime>this.startAt+(this.cycle+1)*this.len+.3){this.stop();}
        break;
      }
      const e=ev[this.idx];const when=this.startAt+this.cycle*this.len+e.time;
      if(when>ahead)break;
      if(when>=ctx.currentTime-.03)fireEvent(ctx,this.graph,e,Math.max(when,ctx.currentTime),this.song,ev.kit);
      this.idx++;
    }
  }
  position(){if(!this.playing)return 0;const p=this.ctx.currentTime-this.startAt;return p<0?0:(this.loop?p%this.len:Math.min(p,this.len));}
  update(song,events,len){
    if(!this.playing)return;
    if(Math.abs(len-this.len)>1e-6){const frac=this.position()/this.len;this.start(song,events,len,frac*len);return;}
    // ya está programado hasta "horizon": seguir desde ahí con las notas nuevas
    this.song=song;this.events=events;applyMix(this.graph,song);
    const done=(this.horizon||this.ctx.currentTime)-this.startAt-this.cycle*this.len;
    this.idx=events.findIndex(e=>e.time>done+1e-6);if(this.idx<0)this.idx=events.length;
  }
  stop(){
    clearInterval(this.timer);this.playing=false;
    if(this.ctx&&this.graph){ // corta las colas
      const old=this.graph;const t=this.ctx.currentTime;
      for(const n in old.tracks){old.tracks[n].gain.setTargetAtTime(0,t,.03);}
      setTimeout(()=>{try{for(const n in old.tracks)old.tracks[n].disconnect();}catch(e){}},400);
      this.graph=buildGraph(this.ctx);
    }
    if(this.onStop)this.onStop();
  }
}

/* ======================= EXPORTACIÓN ======================= */
async function renderOffline(song,events,totalSec){
  const sr=44100;const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const ctx=new OAC(2,Math.ceil(totalSec*sr),sr);
  const g=buildGraph(ctx);applyMix(g,song);
  for(const e of events)fireEvent(ctx,g,e,e.time+.05,song,events.kit);
  const buf=await ctx.startRendering();
  // normalizar
  let peak=0;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>peak)peak=a;}}
  if(peak>0){const k=.95/peak;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=k;}}
  return buf;
}
function toInt16(f){const o=new Int16Array(f.length);for(let i=0;i<f.length;i++){const s=Math.max(-1,Math.min(1,f[i]));o[i]=s<0?s*0x8000:s*0x7FFF;}return o;}

/* primero la copia local (funciona sin internet), después los CDN */
const LAME_URLS=['vendor/lame.min.js','https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js','https://unpkg.com/lamejs@1.2.1/lame.min.js','https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.0/lame.min.js'];
function loadLame(){
  if(window.lamejs)return Promise.resolve(true);
  return LAME_URLS.reduce((p,url)=>p.then(ok=>ok||new Promise(res=>{
    const s=document.createElement('script');s.src=url;s.onload=()=>res(!!window.lamejs);s.onerror=()=>res(false);document.head.appendChild(s);
  })),Promise.resolve(false));
}
async function encodeMp3(buf,onProgress){
  const ok=await loadLame();if(!ok)return null;
  const enc=new lamejs.Mp3Encoder(2,buf.sampleRate,192);
  const L=toInt16(buf.getChannelData(0)),R=toInt16(buf.getChannelData(1));
  const block=1152,chunks=[];
  for(let i=0;i<L.length;i+=block){
    const m=enc.encodeBuffer(L.subarray(i,i+block),R.subarray(i,i+block));
    if(m.length)chunks.push(new Uint8Array(m));
    if((i/block)%300===0){onProgress&&onProgress(i/L.length);await new Promise(r=>setTimeout(r,0));}
  }
  const e=enc.flush();if(e.length)chunks.push(new Uint8Array(e));
  return new Blob(chunks,{type:'audio/mpeg'});
}
function encodeWav(buf){
  const ch=2,sr=buf.sampleRate,L=toInt16(buf.getChannelData(0)),R=toInt16(buf.getChannelData(1)),n=L.length;
  const ab=new ArrayBuffer(44+n*4),v=new DataView(ab);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,ch,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
  let o=44;for(let i=0;i<n;i++){v.setInt16(o,L[i],true);v.setInt16(o+2,R[i],true);o+=4;}
  return new Blob([ab],{type:'audio/wav'});
}

/* --------------------------- MIDI --------------------------- */
const GM_DRUM={K:36,S:38,C:39,R:37,H:42,O:46,Y:51,Cr:49,P:70,G:73,T:45,M:48};
function vlq(n){const b=[n&0x7f];while(n>>=7)b.unshift((n&0x7f)|0x80);return b;}
function midiTrack(evs,name){
  evs.sort((a,b)=>a.tick-b.tick||a.ord-b.ord);
  const bytes=[];const nm=[...new TextEncoder().encode(name)];
  bytes.push(0,0xFF,0x03,...vlq(nm.length),...nm);
  let last=0;
  for(const e of evs){bytes.push(...vlq(e.tick-last),...e.data);last=e.tick;}
  bytes.push(0,0xFF,0x2F,0);
  return[0x4D,0x54,0x72,0x6B,(bytes.length>>>24)&255,(bytes.length>>>16)&255,(bytes.length>>>8)&255,bytes.length&255,...bytes];
}
function buildMidi(song,gen,extra,names,title){
  const TPQ=480,TPS=120;
  const tempo=Math.round(60000000/song.bpm);
  const meta=[{tick:0,ord:0,data:[0xFF,0x51,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255]},{tick:0,ord:0,data:[0xFF,0x58,4,4,2,24,8]}];
  const tracks=[midiTrack(meta,title||'Luis Fader Gran Compositor')];
  const chans={melody:0,comp:1,bass:2,drums:9};
  for(const tr of ['melody','comp','bass','drums']){
    const ch=chans[tr];const list=[...gen[tr],...(extra?extra[tr]:[])];const evs=[];
    if(tr!=='drums'){const gm=gmProgram(song.tracks[tr].inst);evs.push({tick:0,ord:0,data:[0xC0|ch,gm]});}
    const vol=Math.round(Math.min(1,song.tracks[tr].vol)*110);evs.push({tick:0,ord:0,data:[0xB0|ch,7,vol]});
    if(!song.tracks[tr].mute){
      for(const n of list){
        const on=Math.max(0,Math.round(n.t*TPS));const note=tr==='drums'?GM_DRUM[n.k]:n.p;
        const dur=tr==='drums'?60:Math.max(10,Math.round(n.d*TPS));
        const vel=Math.max(1,Math.min(127,Math.round(n.v*110)+10));
        evs.push({tick:on,ord:2,data:[0x90|ch,note,vel]});evs.push({tick:on+dur,ord:1,data:[0x80|ch,note,0]});
      }
    }
    tracks.push(midiTrack(evs,names[tr]));
  }
  const head=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,0,tracks.length,(TPQ>>8)&255,TPQ&255];
  return new Blob([new Uint8Array([...head,...tracks.flat()])],{type:'audio/midi'});
}


/* =========================================================
   MELÓDICO: una canción terminada pasa a «melodico.html»
   como una sola pista (lista de notas, liviana como un MIDI)
   para agregarle la melodía encima.
   Notas: {t,i,p,d,v,g,m}  · batería: {t,k,v,g,kit,sk}
   (t y d en segundos, g = volumen de la pista, m = melodía original)
   ========================================================= */
const MELO_IN='lfgc_melodico_in';
const _r4=x=>Math.round(x*1e4)/1e4,_r3=x=>Math.round(x*1e3)/1e3;
function meloNote(t,inst,p,d,v,g,mel){return{t:_r4(t),i:inst,p,d:_r4(d),v:_r3(v),g:_r3(g),m:mel?1:0};}
function meloDrum(t,k,v,g,kit,sk){return{t:_r4(t),k,v:_r3(v),g:_r3(g),kit,sk};}
function meloLen(ev){let m=0;for(const e of ev)m=Math.max(m,e.t+(e.d||.5));return _r4(m);}
function sendToMelodico(pkg){
  try{localStorage.setItem(MELO_IN,JSON.stringify(pkg));}
  catch(e){alert('No hay espacio para pasar la canción / Недостаточно места');return;}
  location.href='melodico.html';
}

/* =========================================================
   ESTUDIO DE VOZ: la canción terminada pasa a «voz.html»
   (mismo paquete que Melódico) para grabarle la voz encima
   con el micrófono.
   ========================================================= */
const VOZ_IN='lfgc_voz_in';
function sendToVoz(pkg){
  try{localStorage.setItem(VOZ_IN,JSON.stringify(pkg));}
  catch(e){alert('No hay espacio para pasar la canción / Недостаточно места');return;}
  location.href='voz.html';
}
/* la canción de Melódico (con la melodía dibujada) como un solo paquete */
function meloStateToPkg(st){
  if(!st||!st.pkg||!st.pkg.ev)return null;
  const P=st.pkg,sp=60/P.bpm/4,sv=st.songVol==null?.8:st.songVol,mv=st.mineVol==null?1:st.mineVol,ev=[];
  for(const e of P.ev){if(e.m&&st.muteOrig)continue;const c=Object.assign({},e);c.g=_r3((e.g==null?.8:e.g)*sv);ev.push(c);}
  if(st.mine)for(const n of st.mine.notes||[])ev.push(meloNote(n.t*sp,st.mine.inst,n.p,n.d*sp,n.v,mv,true));
  ev.sort((a,b)=>a.t-b.t);
  return{v:1,from:'melodico',lang:P.lang,title:P.title,bpm:P.bpm,key:P.key,mode:P.mode,len:meloLen(ev),chords:P.chords||[],ev};
}
