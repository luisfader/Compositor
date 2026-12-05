'use strict';
/* =========================================================
   Luis Fader MELÓDICO
   Recibe una canción terminada (del Compositor, de «Armar la
   canción» o del Jam) como una sola pista de notas, liviana
   como un MIDI, y deja dibujarle la melodía encima.
   Después se guarda todo en MP3, WAV o MIDI.
   ========================================================= */
const $=id=>document.getElementById(id);
const MKEY='lfgc_melodico';
const G={LO:48,HI:84,ROW:12,STEP:18,RULER:22};

/* ---------------------- idioma ---------------------- */
let LANG='es';
try{const s=JSON.parse(localStorage.getItem('lfgc_state'));if(s&&s.lang)LANG=s.lang;if(s&&s.bank)SOUND.bank=s.bank;}catch(e){}
const TX={
  es:{appName:'Melódico',subtitle:'Tu canción ya está lista: ahora agregale la melodía',back:'← Compositor',
    emptyTitle:'Todavía no hay ninguna canción',emptyText:'Terminá una canción en el Compositor, en «Armar la canción» o en el Jam y tocá «🎤 Terminar en Melódico». La canción llega acá entera, como una sola pista, para que le dibujes la melodía.',
    goCompositor:'Ir al Compositor',goJam:'Ir al Jam',
    songTitle:'Tu canción',from_compositor:'del Compositor',from_cancion:'de «Armar la canción»',from_jam:'del Jam',
    tempo:'Tempo',key:'Tonalidad',bars:'Compases',length:'Duración',notes:'notas',major:'mayor',minor:'menor',myMelody:'Mi melodía',drums:'Batería',
    songVol:'Volumen de la canción',mineVol:'Volumen de tu melodía',muteOrig:'Quitar la melodía que ya tenía la canción',
    play:'Reproducir',pause:'Pausa',stop:'Stop',playHere:'Desde lo que ves',select:'Seleccionar',semiUp:'Semitono',semiDown:'Semitono',octUp:'Octava',octDown:'Octava',dup:'Duplicar',del:'Borrar',unsel:'Quitar selección',selCount:'seleccionadas',selNone:'Ninguna nota seleccionada',loading:'Cargando sonidos…',ready:'Sonidos listos',
    meloTitle:'Tu melodía',meloHint:'Dibujá con el lápiz sobre la canción (tocá una nota para borrarla). Con ⬚ Seleccionar arrastrá un recuadro para elegir varias notas y después movelas, duplicalas, transportalas o borralas (también con el teclado: flechas, Supr, Ctrl+A, Ctrl+C / Ctrl+V). Tocá la regla de acordes para elegir desde dónde suena.',
    dLen:'Duración de la nota',lens:['1/16 (semicorchea)','1/8 (corchea)','1/4 (negra)','1/2 (blanca)','1 (redonda)'],instrument:'Instrumento',
    pen:'Lápiz',erase:'Goma',move:'Mover',undo:'Deshacer',clear:'Borrar mi melodía',copyOrig:'Copiar la melodía de la canción',clearQ:'¿Borrar toda tu melodía?',
    lgMine:'tu melodía',lgOrig:'melodía que traía la canción',lgAcc:'acompañamiento',barTxt:'Compases',
    saveTitle:'Guardar la canción terminada',mp3:'MP3',wav:'WAV',midi:'MIDI',toVoz:'Grabar la voz sobre esta canción',vozLink:'Voz',download:'Descargar',rendering:'Mezclando…',encoding:'Codificando MP3…',
    footer:'Hecho para Luis Fader · todo se genera en tu navegador'},
  ru:{appName:'Мелодика',subtitle:'Песня готова: теперь добавьте мелодию',back:'← Композитор',
    emptyTitle:'Пока нет ни одной песни',emptyText:'Закончите песню в Композиторе, в «Собрать песню» или в Джеме и нажмите «🎤 Закончить в «Мелодике»». Песня придёт сюда целиком, одной дорожкой, чтобы нарисовать к ней мелодию.',
    goCompositor:'В Композитор',goJam:'В Джем',
    songTitle:'Ваша песня',from_compositor:'из Композитора',from_cancion:'из «Собрать песню»',from_jam:'из Джема',
    tempo:'Темп',key:'Тональность',bars:'Такты',length:'Длительность',notes:'нот',major:'мажор',minor:'минор',myMelody:'Моя мелодия',drums:'Ударные',
    songVol:'Громкость песни',mineVol:'Громкость вашей мелодии',muteOrig:'Убрать мелодию, которая уже была в песне',
    play:'Играть',pause:'Пауза',stop:'Стоп',playHere:'С видимого места',select:'Выделить',semiUp:'Полутон',semiDown:'Полутон',octUp:'Октава',octDown:'Октава',dup:'Дублировать',del:'Удалить',unsel:'Снять выделение',selCount:'выделено',selNone:'Ничего не выделено',loading:'Загружаю звуки…',ready:'Звуки готовы',
    meloTitle:'Ваша мелодия',meloHint:'Рисуйте карандашом поверх песни (нажмите на ноту, чтобы стереть). Инструментом ⬚ Выделить обведите рамкой несколько нот и затем двигайте, дублируйте, транспонируйте или удаляйте их (также с клавиатуры: стрелки, Del, Ctrl+A, Ctrl+C / Ctrl+V). Нажмите на линейку аккордов, чтобы выбрать, откуда играть.',
    dLen:'Длительность ноты',lens:['1/16 (шестнадцатая)','1/8 (восьмая)','1/4 (четверть)','1/2 (половинная)','1 (целая)'],instrument:'Инструмент',
    pen:'Карандаш',erase:'Ластик',move:'Двигать',undo:'Отменить',clear:'Стереть мою мелодию',copyOrig:'Скопировать мелодию песни',clearQ:'Стереть всю вашу мелодию?',
    lgMine:'ваша мелодия',lgOrig:'мелодия, которая была в песне',lgAcc:'аккомпанемент',barTxt:'Такты',
    saveTitle:'Сохранить готовую песню',mp3:'MP3',wav:'WAV',midi:'MIDI',toVoz:'Записать голос на эту песню',vozLink:'Голос',download:'Скачать',rendering:'Свожу…',encoding:'Кодирую MP3…',
    footer:'Сделано для Луиса Фадера · всё создаётся прямо в браузере'},
  en:{appName:'Melódico',subtitle:'Your song is ready: now add the melody',back:'← Composer',
    emptyTitle:'There is no song yet',emptyText:'Finish a song in the Composer, in «Build the song» or in the Jam and tap «🎤 Finish in Melódico». The whole song arrives here as a single track so you can draw its melody.',
    goCompositor:'Go to the Composer',goJam:'Go to the Jam',
    songTitle:'Your song',from_compositor:'from the Composer',from_cancion:'from «Build the song»',from_jam:'from the Jam',
    tempo:'Tempo',key:'Key',bars:'Bars',length:'Length',notes:'notes',major:'major',minor:'minor',
    songVol:'Song volume',mineVol:'Your melody volume',muteOrig:'Remove the melody the song already had',
    play:'Play',pause:'Pause',stop:'Stop',playHere:'From what you see',select:'Select',semiUp:'Semitone',semiDown:'Semitone',octUp:'Octave',octDown:'Octave',dup:'Duplicate',del:'Delete',unsel:'Clear selection',selCount:'selected',selNone:'No notes selected',
    loading:'Loading sounds…',ready:'Sounds ready',
    meloTitle:'Your melody',meloHint:'Draw with the pencil over the song (tap a note to erase it). With ⬚ Select drag a box to pick several notes, then move, duplicate, transpose or delete them (also with the keyboard: arrows, Del, Ctrl+A, Ctrl+C / Ctrl+V). Tap the chord ruler to choose where playback starts.',
    dLen:'Note length',lens:['1/16 (sixteenth)','1/8 (eighth)','1/4 (quarter)','1/2 (half)','1 (whole)'],instrument:'Instrument',
    pen:'Pencil',erase:'Eraser',move:'Move',undo:'Undo',clear:'Erase my melody',copyOrig:'Copy the song’s melody',clearQ:'Erase your whole melody?',
    lgMine:'your melody',lgOrig:'melody the song already had',lgAcc:'accompaniment',barTxt:'Bars',
    saveTitle:'Save the finished song',mp3:'MP3',wav:'WAV',midi:'MIDI',toVoz:'Record your voice over this song',vozLink:'Voice',download:'Download',rendering:'Mixing…',encoding:'Encoding MP3…',myMelody:'My melody',drums:'Drums',
    footer:'Made for Luis Fader · everything is created in your browser'},
  tr:{appName:'Melódico',subtitle:'Şarkın hazır: şimdi melodisini ekle',back:'← Besteci',
    emptyTitle:'Henüz bir şarkı yok',emptyText:'Bestecide, «Şarkıyı kur» bölümünde ya da Jam’de bir şarkıyı bitir ve «🎤 Melódico’da bitir» düğmesine dokun. Şarkının tamamı tek bir kanal olarak buraya gelir, sen de melodisini çizersin.',
    goCompositor:'Besteciye git',goJam:'Jam’e git',
    songTitle:'Şarkın',from_compositor:'Besteciden',from_cancion:'«Şarkıyı kur» bölümünden',from_jam:'Jam’den',
    tempo:'Tempo',key:'Ton',bars:'Ölçü',length:'Süre',notes:'nota',major:'majör',minor:'minör',
    songVol:'Şarkının ses düzeyi',mineVol:'Melodinin ses düzeyi',muteOrig:'Şarkıda zaten olan melodiyi kaldır',
    play:'Çal',pause:'Duraklat',stop:'Durdur',playHere:'Gördüğün yerden',select:'Seç',semiUp:'Yarım ses',semiDown:'Yarım ses',octUp:'Oktav',octDown:'Oktav',dup:'Çoğalt',del:'Sil',unsel:'Seçimi kaldır',selCount:'seçili',selNone:'Seçili nota yok',
    loading:'Sesler yükleniyor…',ready:'Sesler hazır',
    meloTitle:'Senin melodin',meloHint:'Şarkının üzerine kalemle çiz (silmek için notaya dokun). ⬚ Seç ile bir kutu çizerek birkaç nota seç; sonra onları taşı, çoğalt, transpoze et ya da sil (klavyeyle de olur: oklar, Del, Ctrl+A, Ctrl+C / Ctrl+V). Çalmanın nereden başlayacağını seçmek için akor cetveline dokun.',
    dLen:'Nota süresi',lens:['1/16 (onaltılık)','1/8 (sekizlik)','1/4 (dörtlük)','1/2 (ikilik)','1 (birlik)'],instrument:'Enstrüman',
    pen:'Kalem',erase:'Silgi',move:'Taşı',undo:'Geri al',clear:'Melodimi sil',copyOrig:'Şarkının melodisini kopyala',clearQ:'Tüm melodin silinsin mi?',
    lgMine:'senin melodin',lgOrig:'şarkıda olan melodi',lgAcc:'eşlik',barTxt:'Ölçü',
    saveTitle:'Bitmiş şarkıyı kaydet',mp3:'MP3',wav:'WAV',midi:'MIDI',toVoz:'Bu şarkının üzerine sesini kaydet',vozLink:'Ses',download:'İndir',rendering:'Miksleniyor…',encoding:'MP3 kodlanıyor…',myMelody:'Benim melodim',drums:'Davul',
    footer:'Luis Fader için yapıldı · her şey tarayıcında oluşturulur'}
};
const T=k=>(TX[LANG]||TX.es)[k]??(TX.es[k]??k);
const INST_X={
  en:{'Piano':'Piano','Piano eléctrico':'Electric piano','Órgano':'Organ','Cuerdas':'Strings','Colchón (pad)':'Pad','Pad oscuro':'Dark pad','Sinte lead':'Synth lead','Lead cuadrado':'Square lead','Pluck':'Pluck',
    'Guitarra criolla':'Nylon guitar','Guitarra acústica':'Acoustic guitar','Guitarra limpia':'Clean electric guitar','Guitarra distorsionada':'Distorted guitar','Clavinet':'Clavinet','Metales':'Brass',
    'Bandoneón':'Bandoneon','Flauta':'Flute','Saxo':'Sax','Violín':'Violin','Balalaika':'Balalaika','Flauta dulce':'Recorder','Salterio':'Dulcimer','Clavecín':'Harpsichord','Guitarra portuguesa':'Portuguese guitar',
    'Quena':'Quena','Bağlama (saz)':'Bağlama (saz)','Charango':'Charango','Campanas':'Bells','Caja de música':'Music box','Marimba':'Marimba','Trompeta':'Trumpet','Trombón':'Trombone','Acordeón / bayán':'Accordion',
    'Violonchelo':'Cello','Arpa':'Harp','Arpa celta':'Celtic harp','Gusli':'Gusli','Coro':'Choir','Flauta de pan / zampoña':'Pan flute','Silbato irlandés':'Tin whistle','Gaita':'Bagpipe','Violín folk':'Fiddle','Armónica':'Harmonica',
    'Vibráfono':'Vibraphone','Clarinete':'Clarinet','Oboe':'Oboe'},
  tr:{'Piano':'Piyano','Piano eléctrico':'Elektrikli piyano','Órgano':'Org','Cuerdas':'Yaylılar','Colchón (pad)':'Pad','Pad oscuro':'Karanlık pad','Sinte lead':'Synth lead','Lead cuadrado':'Kare dalga lead','Pluck':'Pluck',
    'Guitarra criolla':'Klasik gitar','Guitarra acústica':'Akustik gitar','Guitarra limpia':'Temiz elektro gitar','Guitarra distorsionada':'Distorsiyonlu gitar','Clavinet':'Clavinet','Metales':'Nefesliler',
    'Bandoneón':'Bandoneon','Flauta':'Flüt','Saxo':'Saksafon','Violín':'Keman','Balalaika':'Balalayka','Flauta dulce':'Blok flüt','Salterio':'Kanun (psalteryum)','Clavecín':'Klavsen','Guitarra portuguesa':'Portekiz gitarı',
    'Quena':'Quena','Bağlama (saz)':'Bağlama (saz)','Charango':'Charango','Campanas':'Çanlar','Caja de música':'Müzik kutusu','Marimba':'Marimba','Trompeta':'Trompet','Trombón':'Trombon','Acordeón / bayán':'Akordeon',
    'Violonchelo':'Viyolonsel','Arpa':'Arp','Arpa celta':'Kelt arpı','Gusli':'Gusli','Coro':'Koro','Flauta de pan / zampoña':'Pan flütü','Silbato irlandés':'İrlanda düdüğü','Gaita':'Gayda','Violín folk':'Halk kemanı','Armónica':'Mızıka',
    'Vibráfono':'Vibrafon','Clarinete':'Klarnet','Oboe':'Obua'}
};
function instLabel(k){const a=INST_NAMES[k]||[k,k];if(LANG==='ru')return a[1];if(INST_X[LANG])return INST_X[LANG][a[0]]||a[0];return a[0];}
const NOTE_X={en:['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B']};
const keyNames=()=>NOTE_X[LANG]||KEY_NAMES[LANG]||KEY_NAMES.es;

/* ---------------------- estado ---------------------- */
function loadState(){
  let inc=null;try{inc=JSON.parse(localStorage.getItem(MELO_IN));localStorage.removeItem(MELO_IN);}catch(e){}
  let st=null;try{st=JSON.parse(localStorage.getItem(MKEY));}catch(e){}
  if(inc&&inc.ev&&inc.ev.length){
    const keep=st&&st.mine?st.mine.inst:'violin';
    st={pkg:inc,mine:{inst:keep,notes:[],len:2},songVol:.8,mineVol:1,muteOrig:inc.ev.some(e=>e.m)};
  }
  if(!st||!st.pkg||!st.pkg.ev)return null;
  return st;
}
let M=loadState();
if(M&&M.pkg.lang&&TX[M.pkg.lang]&&!M.langSet){LANG=M.pkg.lang;}
try{const d=new URLSearchParams(location.search).get('dil');if(d&&TX[d])LANG=d;}catch(e){}
function save(){try{localStorage.setItem(MKEY,JSON.stringify(M));}catch(e){}}
const sp=()=>60/M.pkg.bpm/4;
const steps=()=>bars()*16;
function bars(){return Math.max(1,Math.ceil((M.pkg.len-1e-3)/(16*sp())));}
let tool='pen',undo=[],drag=null;
let SEL=new Set(),clip=null;     // notas seleccionadas y portapapeles

/* ---------------------- interfaz ---------------------- */
function applyLang(){
  document.documentElement.lang=LANG;document.title='Luis Fader '+T('appName');
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=T(el.dataset.i);});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===LANG));
  if(M)render();
}
function showTime(sec){const s=Math.max(0,Math.floor(sec));$('mTime').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function renderSel(){
  for(const n of [...SEL])if(!M.mine.notes.includes(n))SEL.delete(n);
  $('selBar').classList.toggle('empty',!SEL.size);$('selCount').textContent=SEL.size?`${SEL.size} ${T('selCount')}`:T('selNone');
  document.querySelectorAll('#selBar [data-sel]').forEach(b=>b.disabled=!SEL.size);
}
function render(){
  const P=M.pkg,mode=T(P.mode==='minor'?'minor':'major');
  const secs=Math.round(P.len),mm=Math.floor(secs/60),ss=String(secs%60).padStart(2,'0');
  $('mInfo').innerHTML=`<span>🎵 <b>${P.title||''}</b> · ${T('from_'+P.from)||''}</span><span>${T('tempo')}: <b>${P.bpm} BPM</b></span>
    <span>${T('key')}: <b>${keyNames()[P.key]} ${mode}</b></span><span>${T('bars')}: <b>${bars()}</b></span><span>${T('length')}: <b>${mm}:${ss}</b></span>
    <span>✏️ <b>${M.mine.notes.length}</b> ${T('notes')}</span>`;
  $('songVol').value=M.songVol;$('mineVol').value=M.mineVol;$('muteOrig').checked=M.muteOrig;
  $('mLen').innerHTML=[1,2,4,8,16].map((v,i)=>`<option value="${v}"${v===M.mine.len?' selected':''}>${T('lens')[i]}</option>`).join('');
  $('mInst').innerHTML=MELODIC.map(k=>`<option value="${k}"${k===M.mine.inst?' selected':''}>${instLabel(k)}</option>`).join('');
  document.querySelectorAll('.dtool').forEach(b=>b.classList.toggle('on',b.dataset.tool===tool));
  $('mGrid').style.touchAction=tool==='move'?'pan-x pan-y':'none';
  $('mUndo').disabled=!undo.length;
  $('mPlay').classList.toggle('on',MP.playing);$('mPause').disabled=!MP.playing;
  renderSel();showTime(M.cursor||0);
  draw();setTimeout(syncBar,0);
}

/* ---------------------- dibujo ---------------------- */
const BLACK=new Set([1,3,6,8,10]);
function noteName(p){return keyNames()[p%12]+(Math.floor(p/12)-1);}
function sizeCanvas(c,w,h){const d=window.devicePixelRatio||1;if(c.width!==w*d||c.height!==h*d){c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return x;}
function draw(head){
  const rows=G.HI-G.LO+1,W=steps()*G.STEP,H=rows*G.ROW,P=M.pkg,stepSec=sp();
  const scale=new Set((P.mode==='minor'?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]).map(x=>(x+P.key)%12));
  // teclado (con un espacio arriba a la altura de la regla de acordes)
  let c=sizeCanvas($('mKeys'),46,H+G.RULER);c.clearRect(0,0,46,H+G.RULER);c.font='10px system-ui,sans-serif';c.textBaseline='middle';
  for(let p=G.LO;p<=G.HI;p++){const y=G.RULER+(G.HI-p)*G.ROW;c.fillStyle=BLACK.has(p%12)?'#1b1626':'#e9e3f3';c.fillRect(0,y,46,G.ROW-1);
    if(p%12===0){c.fillStyle='#7b5cff';c.fillText(noteName(p),4,y+G.ROW/2);}}
  // regla de acordes
  c=sizeCanvas($('mRuler'),W,G.RULER);c.clearRect(0,0,W,G.RULER);c.font='bold 11px system-ui,sans-serif';c.textBaseline='middle';
  for(let b=0;b<bars();b++){c.fillStyle='rgba(255,255,255,.45)';c.fillText(String(b+1),b*16*G.STEP+4,G.RULER/2);}
  for(const ch of P.chords||[]){const x=ch.t/stepSec*G.STEP;c.fillStyle='#7cc6fe';c.fillText(ch.n,x+20,G.RULER/2);}
  // cuadrícula
  c=sizeCanvas($('mGrid'),W,H);c.clearRect(0,0,W,H);
  for(let p=G.LO;p<=G.HI;p++){const y=(G.HI-p)*G.ROW;
    c.fillStyle=scale.has(p%12)?'rgba(242,193,78,.07)':BLACK.has(p%12)?'rgba(0,0,0,.28)':'rgba(255,255,255,.02)';c.fillRect(0,y,W,G.ROW);
    if(p%12===0){c.fillStyle='rgba(155,92,255,.35)';c.fillRect(0,y+G.ROW-1,W,1);}}
  for(let s=0;s<=steps();s++){c.fillStyle=s%16===0?'rgba(255,255,255,.45)':s%4===0?'rgba(255,255,255,.16)':'rgba(255,255,255,.05)';c.fillRect(s*G.STEP,0,s%16===0?2:1,H);}
  // lo que toca la canción (acompañamiento en celeste, melodía original en violeta)
  const fit=p=>{while(p<G.LO)p+=12;while(p>G.HI)p-=12;return p;};
  for(const e of P.ev){if(e.k!=null||e.p==null)continue;
    const x=e.t/stepSec*G.STEP,w=Math.max(3,e.d/stepSec*G.STEP),y=(G.HI-fit(e.p))*G.ROW;
    c.fillStyle=e.m?(M.muteOrig?'rgba(180,150,255,.18)':'rgba(180,150,255,.55)'):'rgba(124,198,254,.16)';c.fillRect(x,y+2,w,G.ROW-4);}
  for(const n of M.mine.notes){const x=n.t*G.STEP,y=(G.HI-n.p)*G.ROW,w=n.d*G.STEP;
    if(SEL.has(n)){c.fillStyle='#ffffff';c.fillRect(x,y,w,G.ROW);}
    c.fillStyle=SEL.has(n)?'#ffb347':'#f2c14e';c.beginPath();if(c.roundRect)c.roundRect(x+1,y+1,w-2,G.ROW-2,3);else c.rect(x+1,y+1,w-2,G.ROW-2);c.fill();
    c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+w-4,y+2,2,G.ROW-4);}
  if(drag&&drag.mode==='box'){const x=Math.min(drag.x0,drag.x1),y=Math.min(drag.y0,drag.y1),w=Math.abs(drag.x1-drag.x0),h=Math.abs(drag.y1-drag.y0);
    c.fillStyle='rgba(124,198,254,.15)';c.fillRect(x,y,w,h);c.strokeStyle='#7cc6fe';c.setLineDash([5,4]);c.strokeRect(x+.5,y+.5,w,h);c.setLineDash([]);}
  if(head!=null){c.fillStyle='#ff5d8f';c.fillRect(head*G.STEP,0,2,H);}
  else if(M.cursor){c.fillStyle='#5be0a0';c.fillRect(M.cursor/stepSec*G.STEP,0,2,H);}
}

/* ---------------------- barra para moverse ---------------------- */
function syncBar(){const sc=$('mScroll');const max=sc.scrollWidth-sc.clientWidth;$('mBar').hidden=max<=4;if(max<=4)return;
  $('mPos').value=Math.round(sc.scrollLeft/max*1000);
  const a=Math.floor(sc.scrollLeft/(16*G.STEP))+1,b=Math.min(bars(),Math.ceil((sc.scrollLeft+sc.clientWidth)/(16*G.STEP)));
  $('mPosTxt').textContent=`${T('barTxt')} ${a}–${b} / ${bars()}`;}

/* ---------------------- edición ---------------------- */
function pushUndo(){undo.push(JSON.stringify(M.mine.notes));if(undo.length>80)undo.shift();}
function noteAt(st,p){return M.mine.notes.findIndex(n=>n.p===p&&st>=n.t&&st<n.t+n.d);}
function place(st,p){
  const L=M.mine.len,snap=Math.min(L,4),t=Math.floor(st/snap)*snap,d=Math.min(L,steps()-t);if(d<=0)return null;
  M.mine.notes=M.mine.notes.filter(n=>n.t+n.d<=t||n.t>=t+d);M.mine.notes.push({t,d,p,v:.85});M.mine.notes.sort((a,b)=>a.t-b.t);
  previewNote(p,d);return t;
}
function gridPos(e){const r=$('mGrid').getBoundingClientRect();
  return{st:Math.max(0,Math.min(steps()-1,Math.floor((e.clientX-r.left)/G.STEP))),p:Math.max(G.LO,Math.min(G.HI,G.HI-Math.floor((e.clientY-r.top)/G.ROW)))};}

/* ---------------------- selección ---------------------- */
function gridXY(e){const r=$('mGrid').getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function boxSelect(add){
  const x0=Math.min(drag.x0,drag.x1),x1=Math.max(drag.x0,drag.x1),y0=Math.min(drag.y0,drag.y1),y1=Math.max(drag.y0,drag.y1);
  if(!add)SEL.clear();
  for(const n of M.mine.notes){const nx=n.t*G.STEP,nx2=nx+n.d*G.STEP,ny=(G.HI-n.p)*G.ROW,ny2=ny+G.ROW;
    if(nx2>x0&&nx<x1&&ny2>y0&&ny<y1)SEL.add(n);}
}
/* después de mover: las notas no seleccionadas que quedan debajo se quitan (una nota a la vez) */
function resolveOverlaps(){
  const keep=M.mine.notes.filter(n=>SEL.has(n)||![...SEL].some(s=>s.t<n.t+n.d&&n.t<s.t+s.d));
  M.mine.notes=keep.sort((a,b)=>a.t-b.t);
}
function shiftSel(dt,dp){
  if(!SEL.size)return;const list=[...SEL];
  const minT=Math.min(...list.map(n=>n.t)),maxE=Math.max(...list.map(n=>n.t+n.d)),minP=Math.min(...list.map(n=>n.p)),maxP=Math.max(...list.map(n=>n.p));
  dt=Math.max(-minT,Math.min(steps()-maxE,dt));dp=Math.max(G.LO-minP,Math.min(G.HI-maxP,dp));
  for(const n of list){n.t+=dt;n.p+=dp;}
}
function selAction(a){
  if(!SEL.size&&a!=='all')return;
  pushUndo();
  if(a==='up')shiftSel(0,1);else if(a==='down')shiftSel(0,-1);else if(a==='octUp')shiftSel(0,12);else if(a==='octDown')shiftSel(0,-12);
  else if(a==='left')shiftSel(-1,0);else if(a==='right')shiftSel(1,0);
  else if(a==='del'){M.mine.notes=M.mine.notes.filter(n=>!SEL.has(n));SEL.clear();}
  else if(a==='none'){SEL.clear();undo.pop();}
  else if(a==='all'){SEL=new Set(M.mine.notes);undo.pop();}
  else if(a==='dup'){const list=[...SEL];const a0=Math.min(...list.map(n=>n.t)),e0=Math.max(...list.map(n=>n.t+n.d));const len=e0-a0;
    if(e0+len>steps()){undo.pop();return;}
    const copies=list.map(n=>({t:n.t+len,d:n.d,p:n.p,v:n.v}));M.mine.notes.push(...copies);SEL=new Set(copies);}
  if(['up','down','octUp','octDown','left','right','dup'].includes(a))resolveOverlaps();
  if(['up','down','octUp','octDown'].includes(a)){const n=[...SEL][0];if(n)previewNote(n.p,n.d);}
  save();render();
}
function copySel(){if(!SEL.size)return;const list=[...SEL];const a0=Math.min(...list.map(n=>n.t));clip=list.map(n=>({t:n.t-a0,d:n.d,p:n.p,v:n.v}));}
function pasteClip(){
  if(!clip||!clip.length)return;pushUndo();
  let at=SEL.size?Math.max(...[...SEL].map(n=>n.t+n.d)):Math.round((M.cursor||0)/sp());
  const len=Math.max(...clip.map(n=>n.t+n.d));if(at+len>steps())at=Math.max(0,steps()-len);
  const copies=clip.map(n=>({t:n.t+at,d:n.d,p:n.p,v:n.v}));M.mine.notes.push(...copies);SEL=new Set(copies);resolveOverlaps();save();render();
}

/* ---------------------- sonido ---------------------- */
const MP={ctx:null,G:null,playing:false,list:null,idx:0,t0:0,timer:null,raf:0};
function ensureCtx(){if(!MP.ctx){const AC=window.AudioContext||window.webkitAudioContext;try{MP.ctx=new AC({latencyHint:'playback'});}catch(e){MP.ctx=new AC();}}
  if(MP.ctx.state==='suspended')MP.ctx.resume();return MP.ctx;}
function buildMGraph(ctx){
  const master=ctx.createGain();master.gain.value=.7;
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=2.5;comp.knee.value=8;comp.attack.value=.01;comp.release.value=.25;
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
  const out=ctx.createGain();out.gain.value=.9;master.connect(comp);comp.connect(lim);lim.connect(out);out.connect(ctx.destination);
  const rev=ctx.createConvolver();rev.buffer=makeImpulse(ctx,2.2,2.6);const rg=ctx.createGain();rg.gain.value=.6;rev.connect(rg);rg.connect(master);
  const bus=n=>{const g=ctx.createGain();g.connect(master);const s=ctx.createGain();s.gain.value=.14;g.connect(s);s.connect(rev);return g;};
  const g={master,song:bus(),orig:bus(),mine:bus(),vols:{}};
  g.song.gain.value=M.songVol;g.orig.gain.value=M.muteOrig?0:M.songVol;g.mine.gain.value=M.mineVol;
  return g;
}
function outFor(ctx,g,bus,vol){const k=bus+'|'+vol;if(!g.vols[k]){const n=ctx.createGain();n.gain.value=vol;n.connect(g[bus]);g.vols[k]=n;}return g.vols[k];}
function fireM(ctx,g,e,when){
  const out=outFor(ctx,g,e.b,e.g==null?.8:e.g);
  if(e.k!=null){if(!playDrumSample(ctx,out,e.k,when,e.v,e.kit))playDrum(ctx,out,e.k,when,e.v,e.sk||'acoustic');}
  else playNote(ctx,out,e.i,e.p,when,e.d,e.v);
}
function allEvents(){
  const out=[];const s=sp();
  for(const e of M.pkg.ev){if(e.m&&M.muteOrig)continue;out.push(Object.assign({b:e.m?'orig':'song'},e));}
  for(const n of M.mine.notes)out.push({t:n.t*s,i:M.mine.inst,p:n.p,d:n.d*s,v:n.v,g:1,b:'mine'});
  return out.sort((a,b)=>a.t-b.t);
}
function neededSounds(){
  const inst=new Set([M.mine.inst]),kits=new Set();
  for(const e of M.pkg.ev){if(e.k!=null){if(e.kit&&e.kit!=='synth')kits.add(e.kit);}else inst.add(e.i);}
  return{inst:[...inst],kits:[...kits]};
}
let soundsOk=false;
async function loadSoundsM(){
  if(!isSampled()){soundsOk=true;return;}
  $('mStatus').textContent='⏳ '+T('loading');$('mStatus').className='soundStatus busy';
  const n=neededSounds();
  await Promise.all([...n.inst.map(k=>loadInstrument(k)),...n.kits.map(k=>loadKit(k))]);
  soundsOk=true;$('mStatus').textContent='✓ '+T('ready');$('mStatus').className='soundStatus ok';
}
async function play(fromSec){
  if(MP.playing)return;
  const ctx=ensureCtx();
  if(!soundsOk)await Promise.race([loadSoundsM(),new Promise(r=>setTimeout(r,9000))]);
  MP.G=buildMGraph(ctx);MP.list=allEvents();MP.idx=MP.list.findIndex(e=>e.t>=fromSec-1e-3);if(MP.idx<0)MP.idx=MP.list.length;
  MP.t0=ctx.currentTime+.12-fromSec;MP.playing=true;
  MP.timer=setInterval(tick,25);tick();MP.raf=requestAnimationFrame(anim);render();
}
function tick(){
  const ctx=MP.ctx,ahead=ctx.currentTime+(document.hidden?1.6:.4);
  while(MP.idx<MP.list.length){const e=MP.list[MP.idx];const when=MP.t0+e.t;if(when>ahead)break;
    if(when>=ctx.currentTime-.03)fireM(ctx,MP.G,e,Math.max(when,ctx.currentTime));MP.idx++;}
  if(MP.idx>=MP.list.length&&ctx.currentTime>MP.t0+M.pkg.len+1.5){stop();M.cursor=0;save();render();}
}
function anim(){
  if(!MP.playing)return;const pos=MP.ctx.currentTime-MP.t0;const head=Math.max(0,pos/sp());draw(head);showTime(pos);
  const sc=$('mScroll'),x=head*G.STEP;if(x>sc.scrollLeft+sc.clientWidth-40||x<sc.scrollLeft)sc.scrollLeft=x-40;
  MP.raf=requestAnimationFrame(anim);
}
/* pausa: se detiene y recuerda dónde quedó */
function pause(){if(!MP.playing)return;const pos=MP.ctx.currentTime-MP.t0;M.cursor=Math.max(0,Math.min(M.pkg.len,pos));stop();save();render();}
function stop(){
  if(!MP.playing)return;MP.playing=false;clearInterval(MP.timer);cancelAnimationFrame(MP.raf);
  const g=MP.G;g.master.gain.setTargetAtTime(0,MP.ctx.currentTime,.03);setTimeout(()=>{try{g.master.disconnect();}catch(e){}},500);
  render();
}
function previewNote(p,d){try{const ctx=ensureCtx();if(!MP.prev){MP.prev=buildMGraph(ctx);}playNote(ctx,MP.prev.mine,M.mine.inst,p,ctx.currentTime+.01,Math.min(.5,d*sp()),.8);}catch(e){}}
function updateMix(){
  for(const g of [MP.G,MP.prev]){if(!g)continue;g.song.gain.value=M.songVol;g.orig.gain.value=M.muteOrig?0:M.songVol;g.mine.gain.value=M.mineVol;}
}

/* ---------------------- guardar ---------------------- */
function baseName(){return(`LuisFader_${LANG==='ru'?'Melodika':'Melodico'}_${M.pkg.title||'cancion'}_${M.pkg.bpm}bpm`).replace(/[^\p{L}\p{N}_-]+/gu,'_').replace(/_+/g,'_').slice(0,90);}
function progress(show,f,txt){$('mProg').hidden=!show;if(!show)return;$('mProgBar').style.width=Math.round(f*100)+'%';$('mProgText').textContent=txt||'';}
let lastFile=null,lastUrl=null;
function showResult(blob,ext){
  const name=`${baseName()}.${ext}`;lastFile=new File([blob],name,{type:{mp3:'audio/mpeg',wav:'audio/wav',mid:'audio/midi'}[ext]});
  if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(lastFile);
  $('mResName').textContent=name;const au=$('mResAudio');au.hidden=ext==='mid';if(ext!=='mid')au.src=lastUrl;else au.removeAttribute('src');
  $('mResult').hidden=false;progress(false);$('mResult').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);}
let busy=false;
async function exportAudio(kind){
  if(busy)return;busy=true;['mMp3','mWav','mMidi'].forEach(id=>$(id).disabled=true);
  try{
    if(MP.playing)stop();
    progress(true,.02,T('loading'));if(!soundsOk)await loadSoundsM();
    progress(true,.06,T('rendering'));
    const total=M.pkg.len+3,sr=44100,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
    const ctx=new OAC(2,Math.ceil(total*sr),sr);const g=buildMGraph(ctx);
    for(const e of allEvents())fireM(ctx,g,e,e.t+.05);
    const buf=await ctx.startRendering();
    let peak=0;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>peak)peak=a;}}
    if(peak>0){const k=.95/peak;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=k;}}
    let blob=null,ext='wav';
    if(kind==='mp3'){progress(true,.2,T('encoding'));blob=await encodeMp3(buf,f=>progress(true,.2+f*.8,T('encoding')+' '+Math.round(f*100)+'%'));if(blob)ext='mp3';}
    if(!blob)blob=encodeWav(buf);
    showResult(blob,ext);
  }catch(err){console.error(err);progress(true,0,'⚠ '+err.message);}
  finally{busy=false;['mMp3','mWav','mMidi'].forEach(id=>$(id).disabled=false);}
}
function buildMidiM(){
  const TPQ=480,TPS=TPQ*M.pkg.bpm/60,tempo=Math.round(60000000/M.pkg.bpm);
  const meta=[{tick:0,ord:0,data:[0xFF,0x51,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255]},{tick:0,ord:0,data:[0xFF,0x58,4,4,2,24,8]}];
  const tracks=[midiTrack(meta,'Luis Fader '+T('appName'))];
  const groups=new Map();   // instrumento -> notas
  for(const e of allEvents()){const key=e.k!=null?'__drums':(e.b==='mine'?'__mine':e.i);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(e);}
  let ch=1;
  for(const [key,list] of groups){
    const drum=key==='__drums',c=drum?9:key==='__mine'?0:(ch===9?++ch:ch)&15;if(!drum&&key!=='__mine')ch++;
    const inst=key==='__mine'?M.mine.inst:key;const out=[];
    if(!drum)out.push({tick:0,ord:0,data:[0xC0|c,gmProgram(inst)]});
    for(const e of list){const note=drum?GM_DRUM[e.k]:e.p;if(note==null)continue;const on=Math.max(0,Math.round(e.t*TPS));
      const dur=drum?60:Math.max(10,Math.round(e.d*TPS));const vel=Math.max(1,Math.min(127,Math.round(e.v*(e.g||.8)*120)+8));
      out.push({tick:on,ord:2,data:[0x90|c,note,vel]});out.push({tick:on+dur,ord:1,data:[0x80|c,note,0]});}
    const nm=key==='__drums'?T('drums'):key==='__mine'?T('myMelody'):instLabel(key);
    tracks.push(midiTrack(out,nm));
  }
  const head=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,0,tracks.length,(TPQ>>8)&255,TPQ&255];
  return new Blob([new Uint8Array([...head,...tracks.flat()])],{type:'audio/midi'});
}

/* ---------------------- eventos ---------------------- */
function init(){
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{LANG=b.dataset.lang;if(M){M.pkg.lang=LANG;save();}
    if(LANG==='es'||LANG==='ru')try{const s=JSON.parse(localStorage.getItem('lfgc_state'))||{};s.lang=LANG;localStorage.setItem('lfgc_state',JSON.stringify(s));}catch(e){}applyLang();}));
  if(!M){$('emptyCard').hidden=false;applyLang();return;}
  for(const id of ['songCard','meloCard','saveCard'])$(id).hidden=false;
  const g=$('mGrid');
  g.addEventListener('pointerdown',e=>{if(tool==='move')return;e.preventDefault();g.setPointerCapture(e.pointerId);
    const {st,p}=gridPos(e);
    if(tool==='select'){
      const i=noteAt(st,p);const xy=gridXY(e);
      if(i>=0){const n=M.mine.notes[i];if(!SEL.has(n)){if(!e.shiftKey)SEL.clear();SEL.add(n);}
        pushUndo();drag={mode:'moveSel',st0:st,p0:p,orig:[...SEL].map(n=>[n,n.t,n.p]),dt:0,dp:0};}
      else drag={mode:'box',x0:xy.x,y0:xy.y,x1:xy.x,y1:xy.y,add:e.shiftKey};
      renderSel();draw();return;
    }
    pushUndo();const i=noteAt(st,p);
    if(tool==='erase'||i>=0){if(i>=0)M.mine.notes.splice(i,1);drag={mode:'erase'};}else{drag={mode:'draw',t:place(st,p),p};}
    draw();});
  g.addEventListener('pointermove',e=>{if(!drag)return;const {st,p}=gridPos(e);
    if(drag.mode==='box'){const xy=gridXY(e);drag.x1=xy.x;drag.y1=xy.y;draw();return;}
    if(drag.mode==='moveSel'){
      let dt=st-drag.st0,dp=p-drag.p0;
      const o=drag.orig,minT=Math.min(...o.map(x=>x[1])),maxE=Math.max(...o.map(x=>x[1]+x[0].d)),minP=Math.min(...o.map(x=>x[2])),maxP=Math.max(...o.map(x=>x[2]));
      dt=Math.max(-minT,Math.min(steps()-maxE,dt));dp=Math.max(G.LO-minP,Math.min(G.HI-maxP,dp));
      if(dt!==drag.dt||dp!==drag.dp){for(const [n,t0,p0] of o){n.t=t0+dt;n.p=p0+dp;}if(dp!==drag.dp)previewNote(o[0][2]+dp,o[0][0].d);drag.dt=dt;drag.dp=dp;draw();}
      return;}
    if(drag.mode==='erase'){const i=noteAt(st,p);if(i>=0){M.mine.notes.splice(i,1);draw();}return;}
    const snap=Math.min(M.mine.len,4),t=Math.floor(st/snap)*snap;if(t!==drag.t||p!==drag.p){place(st,p);drag.t=t;drag.p=p;draw();}});
  const end=()=>{if(!drag)return;
    if(drag.mode==='box'){boxSelect(drag.add);}
    else if(drag.mode==='moveSel'){if(!drag.dt&&!drag.dp)undo.pop();else resolveOverlaps();}
    drag=null;save();render();};g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
  document.querySelectorAll('.dtool').forEach(b=>b.addEventListener('click',()=>{tool=b.dataset.tool;$('mGrid').style.cursor=tool==='select'?'default':'crosshair';render();}));
  $('selBar').addEventListener('click',e=>{const b=e.target.closest('[data-sel]');if(b)selAction(b.dataset.sel);});
  addEventListener('keydown',e=>{
    if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;
    const k=e.key,ctrl=e.ctrlKey||e.metaKey;
    if(ctrl&&(k==='a'||k==='A')){e.preventDefault();selAction('all');return;}
    if(ctrl&&(k==='c'||k==='C')){copySel();return;}
    if(ctrl&&(k==='v'||k==='V')){e.preventDefault();pasteClip();return;}
    if(ctrl&&(k==='z'||k==='Z')){e.preventDefault();$('mUndo').click();return;}
    if(k===' '){e.preventDefault();MP.playing?pause():play(M.cursor||0);return;}
    if(!SEL.size)return;
    const map={Delete:'del',Backspace:'del',Escape:'none',ArrowUp:e.shiftKey?'octUp':'up',ArrowDown:e.shiftKey?'octDown':'down',ArrowLeft:'left',ArrowRight:'right'};
    if(map[k]){e.preventDefault();selAction(map[k]);}
  });
  $('mUndo').addEventListener('click',()=>{const u=undo.pop();if(u!=null){M.mine.notes=JSON.parse(u);save();render();}});
  $('mClear').addEventListener('click',()=>{if(!M.mine.notes.length||!confirm(T('clearQ')))return;pushUndo();M.mine.notes=[];save();render();});
  $('mCopyOrig').addEventListener('click',()=>{const s=sp();pushUndo();const out=[];
    for(const e of M.pkg.ev){if(!e.m)continue;const t=Math.round(e.t/s),d=Math.max(1,Math.round(e.d/s));let p=e.p;while(p<G.LO)p+=12;while(p>G.HI)p-=12;
      if(t<steps()&&!out.some(o=>o.t===t))out.push({t,d:Math.min(d,steps()-t),p,v:.85});}
    out.sort((a,b)=>a.t-b.t);for(let i=0;i<out.length-1;i++)out[i].d=Math.min(out[i].d,out[i+1].t-out[i].t);
    M.mine.notes=out;M.muteOrig=true;updateMix();save();render();});
  $('mLen').addEventListener('change',e=>{M.mine.len=+e.target.value;save();});
  $('mInst').addEventListener('change',e=>{M.mine.inst=e.target.value;save();if(isSampled())loadInstrument(M.mine.inst);});
  $('songVol').addEventListener('input',e=>{M.songVol=+e.target.value;updateMix();save();});
  $('mineVol').addEventListener('input',e=>{M.mineVol=+e.target.value;updateMix();save();});
  $('muteOrig').addEventListener('change',e=>{M.muteOrig=e.target.checked;updateMix();save();draw();});
  $('mPlay').addEventListener('click',()=>{if(!MP.playing)play(M.cursor||0);});
  $('mPause').addEventListener('click',pause);
  $('mStop').addEventListener('click',()=>{if(MP.playing)stop();M.cursor=0;save();render();$('mScroll').scrollLeft=0;});
  $('mPlayHere').addEventListener('click',()=>{const sc=$('mScroll');const bar=Math.floor(sc.scrollLeft/(16*G.STEP));if(MP.playing)stop();M.cursor=bar*16*sp();play(M.cursor);});
  $('mRuler').addEventListener('click',e=>{const r=$('mRuler').getBoundingClientRect();const st=Math.max(0,Math.min(steps()-1,Math.round((e.clientX-r.left)/G.STEP/4)*4));
    M.cursor=st*sp();save();if(MP.playing){stop();play(M.cursor);}else render();});
  const sc=$('mScroll');sc.addEventListener('scroll',syncBar,{passive:true});
  $('mPos').addEventListener('input',e=>{const max=sc.scrollWidth-sc.clientWidth;sc.scrollLeft=+e.target.value/1000*max;syncBar();});
  $('mLeft').addEventListener('click',()=>sc.scrollTo({left:sc.scrollLeft-16*G.STEP,behavior:'smooth'}));
  $('mRight').addEventListener('click',()=>sc.scrollTo({left:sc.scrollLeft+16*G.STEP,behavior:'smooth'}));
  addEventListener('resize',syncBar);
  $('mMp3').addEventListener('click',()=>exportAudio('mp3'));
  $('mWav').addEventListener('click',()=>exportAudio('wav'));
  $('mMidi').addEventListener('click',()=>showResult(buildMidiM(),'mid'));
  $('mDownload').addEventListener('click',()=>{if(lastFile)download(lastFile,lastFile.name);});
  $('mToVoz').addEventListener('click',()=>{if(MP.playing)stop();save();const p=meloStateToPkg(M);if(p){p.lang=LANG;sendToVoz(p);}});
  save();applyLang();loadSoundsM();
}
init();
