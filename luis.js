'use strict';
/* =========================================================
   Luis Fader Gran Compositor — Jam de Luis Fader (luis.html)
   Loops de 4 compases sacados de sus propios MIDIs (luisdata.js).
   La pista que «manda» (acordes > bajo > cuerdas > arpegio > melodía)
   pone la armonía; las demás se adaptan a esos acordes moviendo
   las notas por la escala (así encajan melodías de otras canciones).
   ========================================================= */
const $=id=>document.getElementById(id);
const ROWS=[
  {id:'drums',ico:'🥁',c:'#ff6b81',drum:true,vol:.85},
  {id:'perc', ico:'⚔️',c:'#ffa94d',drum:true,vol:.8},
  {id:'bass', ico:'🎸',c:'#ffd43b',vol:.9},
  {id:'comp', ico:'🎹',c:'#38d9a9',vol:.72},
  {id:'pad',  ico:'🌌',c:'#4dabf7',vol:.55},
  {id:'mel',  ico:'✨',c:'#da77f2',vol:.82},
  {id:'arp',  ico:'💠',c:'#66d9e8',vol:.6},
];
const RW=Object.fromEntries(ROWS.map(r=>[r.id,r]));
const LEAD=['comp','bass','pad','arp','mel'];
const LETTERS='ABCDEFGH';
const NPADS=8;
const LOOPS=LUIS.loops,SONGS=LUIS.songs,ALBUMS=LUIS.albums,SECTIONS=LUIS.sections;
const BY_ROLE={};for(const r of ROWS)BY_ROLE[r.id]=[];LOOPS.forEach((l,i)=>BY_ROLE[l.r]&&BY_ROLE[l.r].push(i));

/* ---------------- textos ---------------- */
const TX={
es:{back:'← Compositor',jamLink:'🎛 Jam',eyebrow:'Archivo MIDI · 2002 – 2014',jamWord:'Jam',
  tagline:'Tus melodías, tus bases y tus baterías: {n} MIDIs de {a} discos convertidos en {l} loops para combinar en vivo, siempre en tu estilo.',
  tempo:'Tempo',key:'Tono',bank:'Sonido',bankXG:'Estilo XG (como tus MIDIs)',bankReal:'Grabado',bankSynth:'Sintetizado',kit:'Batería',
  albums:'Discos',allAlbums:'Todos los discos',parts:'Partes y loops',harmony:'Armonía',harmAuto:'La que trae la pista que manda',
  section:'🎼 Sección de Luis',complete:'🪄 Completar',surprise:'🎲 Sorpresa',copyPart:'⧉ Copiar a la siguiente',clear:'🧹 Vaciar',
  rows:{drums:'Batería',perc:'Épico · timbales y taikos',bass:'Bajo',comp:'Guitarras y acordes',pad:'Cuerdas, coros y colchones',mel:'Melodías',arp:'Arpegios'},
  more:'Otros loops',inst:'Instrumento',instAuto:'El original del MIDI',vol:'Volumen',mute:'Silenciar',solo:'Solo',leads:'manda la armonía',
  origin:'Suena: {x}',originNone:'Prendé un loop o tocá «Sección de Luis».',originFrom:'armonía de «{s}»',
  song:'Canción',songHint:'Tocá las letras para sumar partes (cada parte dura 4 compases). Tocá una parte de la lista para sacarla.',
  playSong:'▶ Escuchar la canción',stopSong:'■ Parar',autoSong:'✨ Armar sola',clearSong:'Vaciar',save:'Guardar',midi:'MIDI',
  toMelodico:'🎤 Terminar en Melódico',toVoz:'🎙 Grabar la voz',download:'Descargar',share:'Enviar a otra app',
  rendering:'Creando el audio…',encoding:'Codificando MP3…',nothing:'Prendé algún loop primero.',mp3Fail:'No se pudo crear el MP3: se guardó en WAV.',
  shareNo:'Este navegador no puede enviar archivos: se descargó para adjuntarlo a mano.',empty:'vacía',
  loading:'Cargando sonidos…',ready:'Sonidos listos',synthOn:'Sintetizador',
  helpTitle:'💡 Cómo se usa',
  help:['Tocá ▶ y después «🎼 Sección de Luis»: suena un pedazo de una de tus canciones con todas sus pistas.',
    'Cada fila trae loops de tus MIDIs (con el nombre de la canción). Tocá uno para prenderlo o apagarlo; entra en el compás siguiente.',
    'La pista marcada con 👑 manda la armonía: las demás se acomodan a sus acordes, así una melodía de «Horizonte» suena sobre la base de «El dios azul».',
    'En «Armonía» podés elegir los acordes de cualquiera de tus canciones. «🎲 Otros loops» trae otros de la fila; «Discos» elige de qué disco salen.',
    'Armá hasta 8 partes (A–H), juntalas en «Canción» y guardala en MP3, WAV o MIDI (el MIDI lleva los instrumentos General MIDI originales).'],
  footer:'Luis Fader Gran Compositor · la música sale de los MIDIs de Luis Fader (2002–2014) y se combina en tu navegador'},
ru:{back:'← Композитор',jamLink:'🎛 Джем',eyebrow:'MIDI-архив · 2002 – 2014',jamWord:'Джем',
  tagline:'Твои мелодии, басы и ударные: {n} MIDI из {a} альбомов превращены в {l} лупов, чтобы смешивать их вживую — всегда в твоём стиле.',
  tempo:'Темп',key:'Тональность',bank:'Звук',bankXG:'В стиле XG (как твои MIDI)',bankReal:'Записанный',bankSynth:'Синтезатор',kit:'Ударные',
  albums:'Альбомы',allAlbums:'Все альбомы',parts:'Части и лупы',harmony:'Гармония',harmAuto:'Та, что у ведущей дорожки',
  section:'🎼 Фрагмент Луиса',complete:'🪄 Дополнить',surprise:'🎲 Сюрприз',copyPart:'⧉ Копировать в следующую',clear:'🧹 Очистить',
  rows:{drums:'Ударные',perc:'Эпика · литавры и тайко',bass:'Бас',comp:'Гитары и аккорды',pad:'Струнные, хоры и пэды',mel:'Мелодии',arp:'Арпеджио'},
  more:'Другие лупы',inst:'Инструмент',instAuto:'Как в MIDI',vol:'Громкость',mute:'Выкл. звук',solo:'Соло',leads:'ведёт гармонию',
  origin:'Звучит: {x}',originNone:'Включи луп или нажми «Фрагмент Луиса».',originFrom:'гармония из «{s}»',
  song:'Песня',songHint:'Нажимай буквы, чтобы добавлять части (каждая — 4 такта). Нажми на часть в списке, чтобы убрать её.',
  playSong:'▶ Слушать песню',stopSong:'■ Стоп',autoSong:'✨ Собрать самой',clearSong:'Очистить',save:'Сохранить',midi:'MIDI',
  toMelodico:'🎤 Закончить в «Мелодике»',toVoz:'🎙 Записать голос',download:'Скачать',share:'Отправить в приложение',
  rendering:'Создаю аудио…',encoding:'Кодирую MP3…',nothing:'Сначала включи какой-нибудь луп.',mp3Fail:'MP3 не получился: сохранено в WAV.',
  shareNo:'Браузер не умеет отправлять файлы: файл скачан.',empty:'пусто',
  loading:'Загружаю звуки…',ready:'Звуки готовы',synthOn:'Синтезатор',
  helpTitle:'💡 Как пользоваться',
  help:['Нажми ▶, потом «🎼 Фрагмент Луиса»: зазвучит кусок одной из твоих песен со всеми дорожками.',
    'В каждой строке — лупы из твоих MIDI (с названием песни). Нажми, чтобы включить или выключить; вступает со следующего такта.',
    'Дорожка с 👑 ведёт гармонию: остальные подстраиваются под её аккорды, и мелодия из «Horizonte» звучит на базе «El dios azul».',
    'В «Гармонии» можно выбрать аккорды любой твоей песни. «🎲 Другие лупы» меняет лупы строки, «Альбомы» — откуда они берутся.',
    'Собери до 8 частей (A–H), сложи их в «Песню» и сохрани в MP3, WAV или MIDI (в MIDI — оригинальные инструменты General MIDI).'],
  footer:'Luis Fader Gran Compositor · музыка взята из MIDI Луиса Фадера (2002–2014) и смешивается в браузере'},
en:{back:'← Composer',jamLink:'🎛 Jam',eyebrow:'MIDI archive · 2002 – 2014',jamWord:'Jam',
  tagline:'Your melodies, bass lines and beats: {n} MIDIs from {a} albums turned into {l} loops to mix live, always in your style.',
  tempo:'Tempo',key:'Key',bank:'Sound',bankXG:'XG style (like your MIDIs)',bankReal:'Recorded',bankSynth:'Synth',kit:'Drums',
  albums:'Albums',allAlbums:'All albums',parts:'Parts and loops',harmony:'Harmony',harmAuto:'From the leading track',
  section:'🎼 Luis section',complete:'🪄 Fill in',surprise:'🎲 Surprise',copyPart:'⧉ Copy to next',clear:'🧹 Clear',
  rows:{drums:'Drums',perc:'Epic · timpani and taiko',bass:'Bass',comp:'Guitars and chords',pad:'Strings, choirs and pads',mel:'Melodies',arp:'Arpeggios'},
  more:'Other loops',inst:'Instrument',instAuto:'Original from the MIDI',vol:'Volume',mute:'Mute',solo:'Solo',leads:'leads the harmony',
  origin:'Playing: {x}',originNone:'Turn on a loop or tap “Luis section”.',originFrom:'harmony from “{s}”',
  song:'Song',songHint:'Tap the letters to add parts (each part is 4 bars). Tap a part in the list to remove it.',
  playSong:'▶ Play the song',stopSong:'■ Stop',autoSong:'✨ Auto-arrange',clearSong:'Clear',save:'Save',midi:'MIDI',
  toMelodico:'🎤 Finish in Melódico',toVoz:'🎙 Record vocals',download:'Download',share:'Send to another app',
  rendering:'Rendering audio…',encoding:'Encoding MP3…',nothing:'Turn on a loop first.',mp3Fail:'MP3 failed: saved as WAV.',
  shareNo:'This browser can’t share files: it was downloaded instead.',empty:'empty',
  loading:'Loading sounds…',ready:'Sounds ready',synthOn:'Synth',
  helpTitle:'💡 How to use it',
  help:['Press ▶, then “🎼 Luis section”: a piece of one of your songs plays with all its tracks.',
    'Each row holds loops from your MIDIs (named after the song). Tap one to turn it on or off; it starts on the next bar.',
    'The track marked 👑 leads the harmony: the others follow its chords, so a melody from “Horizonte” fits over the groove of “El dios azul”.',
    'In “Harmony” you can pick the chords of any of your songs. “🎲 Other loops” refreshes a row; “Albums” chooses where loops come from.',
    'Build up to 8 parts (A–H), line them up in “Song” and save as MP3, WAV or MIDI (the MIDI keeps the original General MIDI instruments).'],
  footer:'Luis Fader Gran Compositor · the music comes from Luis Fader’s MIDIs (2002–2014), mixed in your browser'},
it:{back:'← Compositore',jamLink:'🎛 Jam',eyebrow:'Archivio MIDI · 2002 – 2014',jamWord:'Jam',
  tagline:'Le tue melodie, i tuoi bassi e le tue batterie: {n} MIDI da {a} dischi trasformati in {l} loop da combinare dal vivo, sempre nel tuo stile.',
  tempo:'Tempo',key:'Tonalità',bank:'Suono',bankXG:'Stile XG (come i tuoi MIDI)',bankReal:'Registrato',bankSynth:'Sintetizzato',kit:'Batteria',
  albums:'Dischi',allAlbums:'Tutti i dischi',parts:'Parti e loop',harmony:'Armonia',harmAuto:'Quella della traccia che guida',
  section:'🎼 Sezione di Luis',complete:'🪄 Completa',surprise:'🎲 Sorpresa',copyPart:'⧉ Copia nella successiva',clear:'🧹 Svuota',
  rows:{drums:'Batteria',perc:'Epico · timpani e taiko',bass:'Basso',comp:'Chitarre e accordi',pad:'Archi, cori e pad',mel:'Melodie',arp:'Arpeggi'},
  more:'Altri loop',inst:'Strumento',instAuto:'Quello originale del MIDI',vol:'Volume',mute:'Muto',solo:'Solo',leads:'guida l’armonia',
  origin:'Suona: {x}',originNone:'Accendi un loop o tocca «Sezione di Luis».',originFrom:'armonia di «{s}»',
  song:'Canzone',songHint:'Tocca le lettere per aggiungere parti (ogni parte dura 4 battute). Tocca una parte della lista per toglierla.',
  playSong:'▶ Ascolta la canzone',stopSong:'■ Ferma',autoSong:'✨ Componi da sola',clearSong:'Svuota',save:'Salva',midi:'MIDI',
  toMelodico:'🎤 Finisci in Melódico',toVoz:'🎙 Registra la voce',download:'Scarica',share:'Invia a un’altra app',
  rendering:'Creo l’audio…',encoding:'Codifico l’MP3…',nothing:'Accendi prima un loop.',mp3Fail:'MP3 non riuscito: salvato in WAV.',
  shareNo:'Questo browser non può inviare file: è stato scaricato.',empty:'vuota',
  loading:'Carico i suoni…',ready:'Suoni pronti',synthOn:'Sintetizzatore',
  helpTitle:'💡 Come si usa',
  help:['Premi ▶ e poi «🎼 Sezione di Luis»: suona un pezzo di una tua canzone con tutte le sue tracce.',
    'Ogni riga ha loop dei tuoi MIDI (con il nome della canzone). Toccane uno per accenderlo o spegnerlo; entra alla battuta successiva.',
    'La traccia con 👑 guida l’armonia: le altre seguono i suoi accordi, così una melodia di «Horizonte» sta sopra la base di «El dios azul».',
    'In «Armonia» puoi scegliere gli accordi di qualsiasi tua canzone. «🎲 Altri loop» cambia la riga; «Dischi» sceglie da dove arrivano.',
    'Crea fino a 8 parti (A–H), mettile in fila in «Canzone» e salvala in MP3, WAV o MIDI (il MIDI conserva gli strumenti General MIDI originali).'],
  footer:'Luis Fader Gran Compositor · la musica viene dai MIDI di Luis Fader (2002–2014) e si combina nel tuo browser'},
tr:{back:'← Besteci',jamLink:'🎛 Jam',eyebrow:'MIDI arşivi · 2002 – 2014',jamWord:'Jam',
  tagline:'Senin melodilerin, baslerin ve davulların: {a} albümden {n} MIDI, canlı karıştırmak için {l} döngüye dönüştü — hep senin tarzında.',
  tempo:'Tempo',key:'Ton',bank:'Ses',bankXG:'XG tarzı (MIDI’lerin gibi)',bankReal:'Kayıtlı',bankSynth:'Sentezleyici',kit:'Davul',
  albums:'Albümler',allAlbums:'Tüm albümler',parts:'Bölümler ve döngüler',harmony:'Armoni',harmAuto:'Önde giden partisyonunki',
  section:'🎼 Luis bölümü',complete:'🪄 Tamamla',surprise:'🎲 Sürpriz',copyPart:'⧉ Sonrakine kopyala',clear:'🧹 Temizle',
  rows:{drums:'Davul',perc:'Epik · timpani ve taiko',bass:'Bas',comp:'Gitarlar ve akorlar',pad:'Yaylılar, korolar ve pad',mel:'Melodiler',arp:'Arpejler'},
  more:'Başka döngüler',inst:'Enstrüman',instAuto:'MIDI’deki orijinali',vol:'Ses düzeyi',mute:'Sustur',solo:'Solo',leads:'armoniyi yönetiyor',
  origin:'Çalıyor: {x}',originNone:'Bir döngü aç ya da «Luis bölümü»ne dokun.',originFrom:'armoni: «{s}»',
  song:'Şarkı',songHint:'Bölüm eklemek için harflere dokun (her bölüm 4 ölçü). Çıkarmak için listedeki bölüme dokun.',
  playSong:'▶ Şarkıyı dinle',stopSong:'■ Durdur',autoSong:'✨ Kendisi kursun',clearSong:'Temizle',save:'Kaydet',midi:'MIDI',
  toMelodico:'🎤 Melódico’da bitir',toVoz:'🎙 Ses kaydet',download:'İndir',share:'Başka uygulamaya gönder',
  rendering:'Ses oluşturuluyor…',encoding:'MP3 kodlanıyor…',nothing:'Önce bir döngü aç.',mp3Fail:'MP3 olmadı: WAV olarak kaydedildi.',
  shareNo:'Bu tarayıcı dosya gönderemiyor: dosya indirildi.',empty:'boş',
  loading:'Sesler yükleniyor…',ready:'Sesler hazır',synthOn:'Sentezleyici',
  helpTitle:'💡 Nasıl kullanılır',
  help:['▶’ye, sonra «🎼 Luis bölümü»ne bas: şarkılarından birinin bir parçası tüm partisyonlarıyla çalar.',
    'Her satırda MIDI’lerinden döngüler var (şarkı adıyla). Açıp kapatmak için dokun; bir sonraki ölçüde girer.',
    '👑 işaretli partisyon armoniyi yönetir: diğerleri onun akorlarına uyar, böylece «Horizonte» melodisi «El dios azul» altyapısına oturur.',
    '«Armoni»de herhangi bir şarkının akorlarını seçebilirsin. «🎲 Başka döngüler» satırı yeniler; «Albümler» döngülerin nereden geleceğini seçer.',
    '8 bölüme kadar kur (A–H), «Şarkı»da sırala ve MP3, WAV ya da MIDI olarak kaydet (MIDI orijinal General MIDI enstrümanlarını korur).'],
  footer:'Luis Fader Gran Compositor · müzik Luis Fader’in MIDI’lerinden (2002–2014) gelir ve tarayıcında karıştırılır'}
};
const T=k=>(TX[L.lang]||TX.es)[k]??TX.es[k]??k;
const fmt=(s,o)=>s.replace(/\{(\w)\}/g,(m,k)=>o[k]);
const INST_EN={piano:'Piano',epiano:'Electric piano',organ:'Organ',strings:'Strings',pad:'Pad',darkPad:'Dark pad',synthLead:'Synth lead',squareLead:'Square lead',
  nylon:'Nylon guitar',steel:'Acoustic guitar',cleanGuitar:'Clean guitar',distGuitar:'Distorted guitar',clav:'Clavinet',brass:'Brass',flute:'Flute',sax:'Sax',
  violin:'Violin',cello:'Cello',harp:'Harp',choir:'Choir',bell:'Bells',musicBox:'Music box',marimba:'Marimba',vibraphone:'Vibraphone',dulcimer:'Dulcimer',
  harpsichord:'Harpsichord',fingerBass:'Bass guitar',pickBass:'Picked bass',synthBass:'Synth bass',upright:'Upright bass',slapBass:'Slap bass',fretless:'Fretless bass',
  trumpet:'Trumpet',trombone:'Trombone',tuba:'Tuba',oboe:'Oboe',clarinet:'Clarinet',panFlute:'Pan flute',accordion:'Accordion',bagpipe:'Bagpipe',fiddle:'Fiddle',
  harmonica:'Harmonica',whistle:'Whistle',recorder:'Recorder',organ2:'Organ'};
const instName=k=>L.lang==='ru'?(INST_NAMES[k]||[k,k])[1]:(L.lang==='en'||L.lang==='tr')?(INST_EN[k]||k):(INST_NAMES[k]||[k])[0];
const NN=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const chordName=c=>NN[(c[0]+L.tr+120)%12]+(c[1]==='m'?'m':'');

/* ---------------- GM → banco de sonidos ---------------- */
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
const INST_LIST=['piano','epiano','organ','harpsichord','clav','strings','violin','cello','choir','pad','darkPad','distGuitar','cleanGuitar','nylon','steel','harp',
  'musicBox','bell','marimba','vibraphone','dulcimer','synthLead','squareLead','flute','panFlute','oboe','clarinet','trumpet','brass','sax','accordion',
  'pickBass','fingerBass','synthBass','upright','fretless','slapBass'];
const BASS_LIST=['pickBass','fingerBass','synthBass','upright','fretless','slapBass','cello','tuba'];

/* ---------------- armonía: adaptar un loop a otros acordes ---------------- */
const WHITE=[0,2,4,5,7,9,11];                 // La menor = teclas blancas
const isW=pc=>WHITE.includes(pc);
const mod=(a,n)=>((a%n)+n)%n;
function dIdx(p){let c=0,b=p;if(!isW(mod(p,12))){b=p-1;c=1;}return[Math.floor(b/12)*7+WHITE.indexOf(mod(b,12)),c];}
const dPitch=n=>Math.floor(n/7)*12+WHITE[mod(n,7)];
const rootDeg=pc=>WHITE.indexOf(isW(pc)?pc:mod(pc-1,12));
const tones=c=>[c[0],mod(c[0]+(c[1]==='M'?4:3),12),mod(c[0]+7,12)];
function mapNote(p,src,dst){
  if(src[0]===dst[0]&&src[1]===dst[1])return p;
  let k=mod(rootDeg(dst[0])-rootDeg(src[0]),7);if(k>3)k-=7;
  const[n,c]=dIdx(p);let q=dPitch(n+k)+c;
  const ix=tones(src).indexOf(mod(p,12));
  if(ix>=0){const want=tones(dst)[ix];for(const d of[0,-1,1,-2,2])if(mod(q+d,12)===want){q+=d;break;}}
  return q;
}
const HDEF=[[9,'m'],[5,'M'],[0,'M'],[7,'M']];
function effHarm(part){
  if(part.harm)return{h:part.harm.h,src:-1,song:part.harm.s};
  for(const r of LEAD){const id=part.on[r];if(id>=0)return{h:LOOPS[id].h,src:id,song:LOOPS[id].s};}
  return{h:HDEF,src:-1,song:-1};
}
const CACHE=new Map();
function loopEvents(id,H,role){
  const key=id+'|'+JSON.stringify(H);let ev=CACHE.get(key);if(ev)return ev;
  const l=LOOPS[id],d=l.d;ev=[];
  if(RW[role].drum){for(let i=0;i<d.length;i+=3)ev.push({s:d[i],k:d[i+1],v:d[i+2]/127});}
  else for(let i=0;i<d.length;i+=4){
    const s=d[i],b=Math.min(3,s>>4);let p=mapNote(d[i+2],l.h[b],H[b]);
    if(role==='bass'){while(p>55)p-=12;while(p<28)p+=12;}
    ev.push({s,d:d[i+1],p,v:d[i+3]/127});
  }
  if(CACHE.size>3000)CACHE.clear();CACHE.set(key,ev);return ev;
}

/* ---------------- estado ---------------- */
const SKEY='lfgc_luis';
function emptyPart(){const on={};for(const r of ROWS)on[r.id]=-1;return{on,harm:null};}
function newState(){
  let lang='es';try{const s=JSON.parse(localStorage.getItem('lfgc_state'));if(s&&s.lang&&TX[s.lang])lang=s.lang;}catch(e){}
  const L={v:1,lang,bpm:100,tr:0,bank:'xg',kit:'XG-Standard',album:-1,cur:0,song:[],inst:{},vol:{},mute:{},solo:{},pads:{},parts:[]};
  for(const r of ROWS){L.inst[r.id]='auto';L.vol[r.id]=r.vol;L.mute[r.id]=false;L.solo[r.id]=false;}
  for(let i=0;i<8;i++)L.parts.push(emptyPart());
  return L;
}
function loadState(){
  try{const s=JSON.parse(localStorage.getItem(SKEY));if(s&&s.v===1&&s.parts&&s.parts.length===8)return Object.assign(newState(),s);}catch(e){}
  return null;
}
let L=loadState();const FIRST=!L;if(!L)L=newState();
function save(){try{localStorage.setItem(SKEY,JSON.stringify(L));}catch(e){}}
const cur=()=>L.parts[L.cur];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const inAlbum=id=>L.album<0||SONGS[LOOPS[id].s].a===L.album;
function pool(role){const p=BY_ROLE[role].filter(inAlbum);return p.length?p:BY_ROLE[role];}
function drawPads(role,keep){
  const fixed=new Set();for(const p of L.parts)if(p.on[role]>=0)fixed.add(p.on[role]);
  const out=[...(keep||[])].filter(x=>x>=0);
  for(const id of (L.pads[role]||[]))if(fixed.has(id)&&!out.includes(id))out.push(id);
  for(const id of shuffle(pool(role))){if(out.length>=NPADS)break;if(!out.includes(id))out.push(id);}
  L.pads[role]=out.slice(0,Math.max(NPADS,out.length));
}
function ensurePad(role,id){if(id<0)return;const P=L.pads[role]||(L.pads[role]=[]);if(!P.includes(id)){P.unshift(id);if(P.length>NPADS){const fixed=new Set(L.parts.map(p=>p.on[role]));for(let i=P.length-1;i>0&&P.length>NPADS;i--)if(!fixed.has(P[i]))P.splice(i,1);}}}
for(const r of ROWS)if(!L.pads[r.id]||!L.pads[r.id].length)drawPads(r.id);

/* ---------------- magia ---------------- */
function secPool(){const s=SECTIONS.filter(x=>L.album<0||SONGS[x.s].a===L.album);return s.length?s:SECTIONS;}
function applySection(sec,part){
  part=part||cur();part.harm=null;for(const r of ROWS)part.on[r.id]=-1;
  for(const r in sec.ids){part.on[r]=sec.ids[r];ensurePad(r,sec.ids[r]);}
  if(part.on.drums<0){const d=sameSong(sec.s,'drums');if(d>=0){part.on.drums=d;ensurePad('drums',d);}}
}
function sameSong(s,role){const c=BY_ROLE[role].filter(i=>LOOPS[i].s===s);return c.length?rnd(c):-1;}
function complete(part){
  part=part||cur();const H=effHarm(part);const base=H.song;
  for(const r of ROWS){if(part.on[r.id]>=0)continue;
    if(r.id==='perc'&&Math.random()<.5)continue;
    if(r.id==='arp'&&part.on.mel>=0&&Math.random()<.5)continue;
    let id=base>=0&&Math.random()<.5?sameSong(base,r.id):-1;
    if(id<0)id=rnd(pool(r.id));part.on[r.id]=id;ensurePad(r.id,id);}
}
function surprise(part){
  part=part||cur();applySection(rnd(secPool()),part);
  // se queda con la base y cambia la melodía y el arpegio por los de otras canciones
  for(const r of ['mel','arp','pad']){if(r!=='mel'&&Math.random()<.5)continue;const id=rnd(pool(r));part.on[r]=id;ensurePad(r,id);}
}

/* ---------------- audio ---------------- */
const LSENDS={drums:.07,perc:.18,bass:.03,comp:.2,pad:.35,mel:.28,arp:.3};
function buildLGraph(ctx){
  const master=ctx.createGain();master.gain.value=.62;
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=2.5;comp.knee.value=8;comp.attack.value=.01;comp.release.value=.25;
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
  const an=ctx.createAnalyser?ctx.createAnalyser():null;
  master.connect(comp);comp.connect(lim);lim.connect(ctx.destination);if(an&&!(ctx instanceof (window.OfflineAudioContext||Object))){an.fftSize=256;lim.connect(an);}
  const rev=ctx.createConvolver();rev.buffer=makeImpulse(ctx,2.8,2.4);const rg=ctx.createGain();rg.gain.value=.75;rev.connect(rg);rg.connect(master);
  const tracks={};
  for(const r of ROWS){const g=ctx.createGain();g.connect(master);const s=ctx.createGain();s.gain.value=LSENDS[r.id];g.connect(s);s.connect(rev);tracks[r.id]=g;}
  return{tracks,an};
}
function applyMixTo(g){const solo=ROWS.some(r=>L.solo[r.id]);for(const r of ROWS)g.tracks[r.id].gain.value=(L.mute[r.id]||(solo&&!L.solo[r.id]))?0:L.vol[r.id];}
const instFor=(role,id)=>L.inst[role]!=='auto'?L.inst[role]:gmKey(LOOPS[id].g,role);
function fire(ctx,g,role,e,when,sp,id){
  const out=g.tracks[role];
  if(RW[role].drum){const k=role==='perc'?e.k:e.k;if(!playDrumSample(ctx,out,k,when,e.v,L.kit))playDrum(ctx,out,k,when,e.v,'acoustic');}
  else playNote(ctx,out,instFor(role,id),e.p+L.tr,when,Math.max(.05,e.d*sp*.96),Math.min(1,.15+e.v*.85));
}
/* eventos de un compás (0..3) de una parte */
function barEvents(part,b){
  const H=effHarm(part).h,out=[];
  for(const r of ROWS){const id=part.on[r.id];if(id<0)continue;
    for(const e of loopEvents(id,H,r.id))if(e.s>=b*16&&e.s<b*16+16)out.push({role:r.id,id,e,st:e.s-b*16});}
  return out;
}
function neededSounds(parts){
  const ks=new Set();
  for(const p of parts)for(const r of ROWS){const id=p.on[r.id];if(id>=0&&!r.drum)ks.add(instFor(r.id,id));}
  return[...ks];
}
let loadSerial=0;
function setStatus(k){const el=$('status');el.textContent=T(k);el.dataset.k=k;}
function loadLSounds(parts){
  SOUND.bank=L.bank;
  if(L.bank==='synth'){setStatus('synthOn');return Promise.resolve();}
  const my=++loadSerial;const ks=neededSounds(parts||[cur()]);
  const pend=ks.filter(k=>{const B=curBank();return B.data&&B.data.inst[k]&&!SAMPLES[B.id+':'+k];});
  if(pend.length||!DRUMSAMP[L.kit])setStatus('loading');
  return Promise.all([...ks.map(loadInstrument),loadKit(L.kit)]).then(()=>{if(my===loadSerial)setStatus('ready');});
}

const PL={playPart:0,slot:-1,ctx:null,g:null,playing:false,mode:'jam',bar:0,nextT:0,timer:null,pend:null,marks:[],songIdx:0};
function ensureCtx(){
  if(!PL.ctx){const AC=window.AudioContext||window.webkitAudioContext;try{PL.ctx=new AC({latencyHint:'interactive'});}catch(e){PL.ctx=new AC();}PL.g=buildLGraph(PL.ctx);}
  if(PL.ctx.state==='suspended')PL.ctx.resume();applyMixTo(PL.g);
}
function start(mode){
  ensureCtx();stopTimers();PL.mode=mode;PL.bar=0;PL.playPart=L.cur;PL.songIdx=0;PL.pend=null;PL.marks=[];PL.nextT=PL.ctx.currentTime+.12;PL.playing=true;
  loadLSounds(mode==='song'?L.song.map(i=>L.parts[i]):[cur()]);
  PL.timer=setInterval(tick,25);tick();renderTransport();
}
function stopTimers(){clearInterval(PL.timer);PL.timer=null;}
function stop(){
  stopTimers();PL.playing=false;PL.marks=[];
  if(PL.ctx&&PL.g){const old=PL.g,t=PL.ctx.currentTime;for(const r in old.tracks)old.tracks[r].gain.setTargetAtTime(0,t,.04);
    setTimeout(()=>{try{for(const r in old.tracks)old.tracks[r].disconnect();}catch(e){}},500);PL.g=buildLGraph(PL.ctx);}
  renderTransport();
}
function tick(){const ahead=PL.ctx.currentTime+(document.hidden?1.5:.22);while(PL.playing&&PL.nextT<ahead)scheduleBar();}
function scheduleBar(){
  let pi,b;
  if(PL.mode==='song'){
    const slot=Math.floor(PL.bar/4);if(slot>=L.song.length){const end=PL.nextT;setTimeout(()=>{if(PL.mode==='song')stop();},Math.max(0,(end-PL.ctx.currentTime)*1000+1800));PL.playing=false;stopTimers();return;}
    pi=L.song[slot];b=PL.bar%4;
  }else{if(PL.pend!=null&&PL.bar%4===0){PL.playPart=PL.pend;PL.pend=null;}pi=PL.playPart;b=PL.bar%4;}
  const part=L.parts[pi],sp=60/L.bpm/4,t0=PL.nextT;
  for(const x of barEvents(part,b)){const when=t0+x.st*sp;fire(PL.ctx,PL.g,x.role,x.e,when,sp,x.id);PL.marks.push({t:when,role:x.role,p:x.e.p,v:x.e.v});}
  PL.marks.push({t:t0,bar:b,part:pi,slot:Math.floor(PL.bar/4),beat:true});
  PL.bar++;PL.nextT+=sp*16;
}
function togglePlay(){if(PL.playing&&PL.mode==='jam')stop();else start('jam');}

/* ---------------- dibujo: cielo de notas ---------------- */
const sky=$('sky'),sx=sky.getContext('2d');let SW=0,SH=0,DPR=1;const STARS=[],SPARKS=[];
function sizeSky(){DPR=Math.min(2,window.devicePixelRatio||1);SW=innerWidth;SH=innerHeight;sky.width=SW*DPR;sky.height=SH*DPR;sx.setTransform(DPR,0,0,DPR,0,0);
  STARS.length=0;for(let i=0;i<Math.min(220,SW*SH/6000);i++)STARS.push({x:Math.random()*SW,y:Math.random()*SH,r:Math.random()*1.3+.2,tw:Math.random()*6});}
addEventListener('resize',sizeSky);sizeSky();
let curBar=-1,curPart=-1,lastBeat=0;
function frame(ts){
  const now=PL.ctx?PL.ctx.currentTime:0;
  while(PL.marks.length&&PL.marks[0].t<=now){const m=PL.marks.shift();
    if(m.beat){curBar=m.bar;curPart=m.part;PL.slot=m.slot;lastBeat=now;if(m.bar===0)renderParts();renderLive();continue;}
    const r=RW[m.role];const x=r.drum?SW*(.08+.84*Math.random()):SW*Math.min(.96,Math.max(.04,(m.p-28)/68));
    SPARKS.push({x,y:SH*(.25+.55*Math.random()),vy:-(.25+Math.random()*.5),r:(r.drum?2.2:3)+m.v*5,c:r.c,life:1});
    if(SPARKS.length>260)SPARKS.splice(0,SPARKS.length-260);}
  sx.clearRect(0,0,SW,SH);
  const t=ts/1000;
  for(const s of STARS){sx.globalAlpha=.25+.35*(.5+.5*Math.sin(t*.9+s.tw));sx.fillStyle='#cfd8ff';sx.beginPath();sx.arc(s.x,s.y,s.r,0,6.283);sx.fill();}
  sx.globalCompositeOperation='lighter';
  for(let i=SPARKS.length-1;i>=0;i--){const p=SPARKS[i];p.y+=p.vy;p.life-=.0065;if(p.life<=0){SPARKS.splice(i,1);continue;}
    const gr=sx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);gr.addColorStop(0,p.c);gr.addColorStop(1,'transparent');
    sx.globalAlpha=p.life*.55;sx.fillStyle=gr;sx.beginPath();sx.arc(p.x,p.y,p.r*4,0,6.283);sx.fill();}
  sx.globalCompositeOperation='source-over';sx.globalAlpha=1;
  // medidor
  if(PL.playing&&PL.g&&PL.g.an){const a=PL.g.an,buf=new Uint8Array(a.frequencyBinCount);a.getByteFrequencyData(buf);
    const bars=$('meter').children;for(let i=0;i<bars.length;i++){const v=buf[2+i*3]/255;bars[i].style.transform=`scaleY(${.06+v*.94})`;}}
  else for(const b of $('meter').children)b.style.transform='scaleY(.06)';
  requestAnimationFrame(frame);
}
{const m=$('meter');for(let i=0;i<24;i++)m.appendChild(document.createElement('i'));}
requestAnimationFrame(frame);

/* ---------------- interfaz ---------------- */
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function applyLang(){
  document.documentElement.lang=L.lang;document.title=(L.lang==='ru'?'Джем Луиса Фадера':'Luis Fader Jam');
  document.querySelectorAll('[data-i]').forEach(el=>{const v=T(el.dataset.i);if(typeof v==='string')el.textContent=v;});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===L.lang));
  $('tagline').textContent=fmt(T('tagline'),{n:SONGS.length,a:ALBUMS.length,l:LOOPS.length});
  $('helpSteps').innerHTML=T('help').map(s=>`<li>${esc(s)}</li>`).join('');
  if($('status').dataset.k)setStatus($('status').dataset.k);
  renderSetup();renderAll();
}
function renderSetup(){
  $('key').innerHTML=Array.from({length:12},(_,i)=>i-5).map(t=>`<option value="${t}">${NN[mod(9+t,12)]}m · ${NN[mod(t,12)]}</option>`).join('');
  $('key').value=L.tr;$('bank').value=L.bank;
  $('kit').innerHTML=['XG-Standard','XG-Room','acoustic-kit','Kit3','LINN','R8','Techno','Stark','synth'].map(k=>`<option value="${k}">${esc((DRUM_KITS[k]||[k,k])[L.lang==='ru'?1:0])}</option>`).join('');
  $('kit').value=L.kit;$('bpm').value=L.bpm;$('bpmVal').textContent=L.bpm;
}
function renderAll(){renderAlbums();renderPart();renderSong();renderTransport();}
function renderAlbums(){
  const cnt=ALBUMS.map((_,i)=>SONGS.filter(s=>s.a===i).length);
  $('albums').innerHTML=`<button type="button" class="alb ${L.album<0?'on':''}" data-a="-1">${esc(T('allAlbums'))}<small>${SONGS.length}</small></button>`+
    ALBUMS.map((a,i)=>`<button type="button" class="alb ${L.album===i?'on':''}" data-a="${i}"><span class="ix">${String(i+1).padStart(2,'0')}</span>${esc(a)}<small>${cnt[i]}</small></button>`).join('');
}
function renderPart(){renderParts();renderHarm();renderRows();}
function partFilled(p){return ROWS.some(r=>p.on[r.id]>=0);}
function renderParts(){
  $('parts').innerHTML=L.parts.map((p,i)=>{const n=ROWS.filter(r=>p.on[r.id]>=0).length;
    return `<button type="button" class="part ${i===L.cur?'sel':''} ${PL.playing&&PL.pend===i?'queued':''} ${PL.playing&&curPart===i?'playing':''} ${n?'':'void'}" data-p="${i}">${LETTERS[i]}<small>${n?'●'.repeat(n):T('empty')}</small></button>`;}).join('');
}
function renderHarm(){
  const p=cur(),H=effHarm(p);
  $('chords').innerHTML=H.h.map((c,i)=>`<span class="ch ${PL.playing&&curPart===L.cur&&curBar===i?'now':''}" data-b="${i}">${chordName(c)}</span>`).join('');
  // progresiones de sus canciones (del disco elegido)
  const seen=new Set(),opts=[];
  for(const s of secPool()){const k=s.h.map(c=>c.join('')).join(' ');if(seen.has(k))continue;seen.add(k);opts.push(s);if(opts.length>=60)break;}
  if(p.harm&&!opts.some(s=>s.s===p.harm.s&&JSON.stringify(s.h)===JSON.stringify(p.harm.h)))opts.unshift({s:p.harm.s,h:p.harm.h});
  $('harm').innerHTML=`<option value="auto">${esc(T('harmAuto'))}</option>`+opts.map((s,i)=>`<option value="${i}">${s.h.map(chordName).join(' – ')} · ${esc(SONGS[s.s].t)}</option>`).join('');
  $('harm').value=p.harm?String(opts.findIndex(s=>s.s===p.harm.s&&JSON.stringify(s.h)===JSON.stringify(p.harm.h))):'auto';
  $('harm')._opts=opts;
  const on=ROWS.filter(r=>p.on[r.id]>=0).map(r=>SONGS[LOOPS[p.on[r.id]].s].t);
  const uniq=[...new Set(on)];
  $('origin').textContent=uniq.length?fmt(T('origin'),{x:uniq.join(' · ')})+(H.song>=0?' — '+fmt(T('originFrom'),{s:SONGS[H.song].t}):''):T('originNone');
}
function previewSvg(id,role){
  const l=LOOPS[id],d=l.d,c=RW[role].c;let s='';
  if(RW[role].drum){const Y={Cr:3,Y:5,O:6,H:8,M:12,T:15,S:15,K:21};
    for(let i=0;i<d.length;i+=3)s+=`<circle cx="${d[i]+.5}" cy="${Y[d[i+1]]||12}" r="${d[i+1]==='K'||d[i+1]==='S'?1.3:.8}"/>`;}
  else{let lo=127,hi=0;for(let i=2;i<d.length;i+=4){lo=Math.min(lo,d[i]);hi=Math.max(hi,d[i]);}const rg=Math.max(12,hi-lo);
    for(let i=0;i<d.length;i+=4)s+=`<rect x="${d[i]}" y="${(21-(d[i+2]-lo)/rg*18).toFixed(1)}" width="${Math.max(.8,d[i+1]-.2)}" height="1.6" rx=".6"/>`;}
  return `<svg viewBox="0 0 64 24" preserveAspectRatio="none" fill="${c}" aria-hidden="true">${s}</svg>`;
}
function renderRows(){
  const p=cur(),H=effHarm(p),solo=ROWS.some(r=>L.solo[r.id]);
  $('rows').innerHTML=ROWS.map(r=>{
    const pads=(L.pads[r.id]||[]).map(id=>{const l=LOOPS[id],sg=SONGS[l.s];const on=p.on[r.id]===id;
      return `<button type="button" class="pad ${on?'on':''} ${on&&H.src===id?'lead':''}" data-r="${r.id}" data-id="${id}" title="${esc(sg.t+' — '+ALBUMS[sg.a]+' · '+l.h.map(chordName).join(' '))}">
        ${previewSvg(id,r.id)}<b>${esc(sg.t)}</b><small>${esc(ALBUMS[sg.a])}</small>${on&&H.src===id?'<i class="crown" title="'+esc(T('leads'))+'">👑</i>':''}</button>`;}).join('');
    const open=openSet.has(r.id);
    const instOpts=r.drum?'':`<label><span>${esc(T('inst'))}</span><select data-inst="${r.id}"><option value="auto">${esc(T('instAuto'))}${p.on[r.id]>=0?' ('+esc(instName(gmKey(LOOPS[p.on[r.id]].g,r.id)))+')':''}</option>${(r.id==='bass'?BASS_LIST:INST_LIST).map(k=>`<option value="${k}" ${L.inst[r.id]===k?'selected':''}>${esc(instName(k))}</option>`).join('')}</select></label>`;
    return `<div class="row ${L.mute[r.id]||(solo&&!L.solo[r.id])?'muted':''}" style="--c:${r.c}">
      <div class="rh"><span class="ico">${r.ico}</span><b>${esc(T('rows')[r.id])}</b>
        <button type="button" class="rb m ${L.mute[r.id]?'on':''}" data-mute="${r.id}" title="${esc(T('mute'))}">M</button>
        <button type="button" class="rb s ${L.solo[r.id]?'on':''}" data-solo="${r.id}" title="${esc(T('solo'))}">S</button>
        <button type="button" class="rb" data-more="${r.id}" title="${esc(T('more'))}">🎲</button>
        <button type="button" class="rb ${open?'on':''}" data-gear="${r.id}" aria-expanded="${open}">⚙</button></div>
      <div class="gear" ${open?'':'hidden'}>${instOpts}<label><span>${esc(T('vol'))}</span><input type="range" min="0" max="1.4" step=".02" value="${L.vol[r.id]}" data-vol="${r.id}"></label></div>
      <div class="pads">${pads}</div></div>`;}).join('');
}
const openSet=new Set();
function renderLive(){
  document.querySelectorAll('.part').forEach(b=>b.classList.toggle('playing',PL.playing&&+b.dataset.p===curPart));
  document.querySelectorAll('.ch').forEach(c=>c.classList.toggle('now',PL.playing&&curPart===L.cur&&+c.dataset.b===curBar));
  document.querySelectorAll('.songList .sp').forEach((b,i)=>b.classList.toggle('now',PL.playing&&PL.mode==='song'&&i===PL.slot));
  document.querySelector('.deck').style.setProperty('--pulse',PL.playing?1:0);
  const d=document.querySelector('.deck');d.classList.remove('beat');void d.offsetWidth;if(PL.playing)d.classList.add('beat');
}
function renderTransport(){
  $('play').classList.toggle('on',PL.playing&&PL.mode==='jam');
  $('playSong').textContent=PL.playing&&PL.mode==='song'?T('stopSong'):T('playSong');
  if(!PL.playing){curBar=-1;curPart=-1;}renderParts();
}
function renderSong(){
  $('songAdd').innerHTML=L.parts.map((p,i)=>`<button type="button" class="add ${partFilled(p)?'':'void'}" data-add="${i}">+${LETTERS[i]}</button>`).join('');
  $('songList').innerHTML=L.song.length?L.song.map((pi,i)=>`<button type="button" class="sp" data-rm="${i}">${LETTERS[pi]}</button>`).join(''):`<span class="hint">—</span>`;
}
function changed(full){save();if(full)renderPart();if(PL.playing)loadLSounds(PL.mode==='song'?L.song.map(i=>L.parts[i]):[cur()]);}

/* ---------------- eventos ---------------- */
$('play').addEventListener('click',togglePlay);
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)){e.preventDefault();togglePlay();}});
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{L.lang=b.dataset.lang;save();applyLang();}));
let bpmT=null;
function setBpm(v){L.bpm=Math.max(50,Math.min(200,Math.round(v)));$('bpm').value=L.bpm;$('bpmVal').textContent=L.bpm;clearTimeout(bpmT);bpmT=setTimeout(save,200);}
$('bpm').addEventListener('input',e=>setBpm(+e.target.value));
$('bpmDown').addEventListener('click',()=>setBpm(L.bpm-2));$('bpmUp').addEventListener('click',()=>setBpm(L.bpm+2));
$('key').addEventListener('change',e=>{L.tr=+e.target.value;save();renderHarm();renderRows();});
$('bank').addEventListener('change',e=>{L.bank=e.target.value;SOUND.bank=L.bank;save();loadLSounds();});
$('kit').addEventListener('change',e=>{L.kit=e.target.value;save();loadLSounds();});
$('albums').addEventListener('click',e=>{const b=e.target.closest('.alb');if(!b)return;L.album=+b.dataset.a;for(const r of ROWS)drawPads(r.id);save();renderAlbums();renderPart();});
$('parts').addEventListener('click',e=>{const b=e.target.closest('.part');if(!b)return;const i=+b.dataset.p;
  // se edita enseguida; en vivo empieza a sonar al terminar la vuelta de 4 compases
  L.cur=i;if(PL.playing&&PL.mode==='jam'){PL.pend=i===PL.playPart?null:i;loadLSounds([L.parts[i]]);}else PL.playPart=i;
  save();renderPart();});
$('mSection').addEventListener('click',()=>{applySection(rnd(secPool()));changed(true);if(!PL.playing)start('jam');});
$('mComplete').addEventListener('click',()=>{complete();changed(true);});
$('mSurprise').addEventListener('click',()=>{surprise();changed(true);if(!PL.playing)start('jam');});
$('mClear').addEventListener('click',()=>{L.parts[L.cur]=emptyPart();changed(true);});
$('mCopy').addEventListener('click',()=>{const n=(L.cur+1)%8;L.parts[n]=JSON.parse(JSON.stringify(cur()));L.cur=n;changed(true);});
$('harm').addEventListener('change',e=>{const v=e.target.value;cur().harm=v==='auto'?null:{h:e.target._opts[+v].h,s:e.target._opts[+v].s};changed(true);});
$('rows').addEventListener('click',e=>{
  const pad=e.target.closest('.pad');
  if(pad){const r=pad.dataset.r,id=+pad.dataset.id,p=cur();p.on[r]=p.on[r]===id?-1:id;changed(true);if(!PL.playing&&p.on[r]>=0)start('jam');return;}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mute){const r=b.dataset.mute;L.mute[r]=!L.mute[r];if(PL.g)applyMixTo(PL.g);save();renderRows();}
  else if(b.dataset.solo){const r=b.dataset.solo;L.solo[r]=!L.solo[r];if(PL.g)applyMixTo(PL.g);save();renderRows();}
  else if(b.dataset.more){const r=b.dataset.more;L.pads[r]=[];drawPads(r,[cur().on[r]]);save();renderRows();}
  else if(b.dataset.gear){const r=b.dataset.gear;openSet.has(r)?openSet.delete(r):openSet.add(r);renderRows();}
});
$('rows').addEventListener('change',e=>{const s=e.target;if(s.dataset.inst){L.inst[s.dataset.inst]=s.value;changed(false);}});
$('rows').addEventListener('input',e=>{const s=e.target;if(s.dataset.vol){L.vol[s.dataset.vol]=+s.value;if(PL.g)applyMixTo(PL.g);save();}});
$('songAdd').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;L.song.push(+b.dataset.add);save();renderSong();});
$('songList').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;L.song.splice(+b.dataset.rm,1);save();renderSong();});
$('clearSong').addEventListener('click',()=>{L.song=[];save();renderSong();});
$('playSong').addEventListener('click',()=>{if(PL.playing&&PL.mode==='song'){stop();return;}if(!L.song.length)autoSong();if(!L.song.length){alert(T('nothing'));return;}start('song');});
$('autoSong').addEventListener('click',()=>{autoSong(true);});
/* arma una canción: intro, estrofa, estribillo… con las partes que hay (y si faltan, las crea) */
function autoSong(force){
  let filled=L.parts.map((p,i)=>partFilled(p)?i:-1).filter(i=>i>=0);
  if(force&&filled.length<3){
    const base=partFilled(cur())?cur():null;if(!base)applySection(rnd(secPool()));
    const A=L.cur,B=(A+1)%8,C=(A+2)%8,D=(A+3)%8;
    const a=cur();
    L.parts[B]=JSON.parse(JSON.stringify(a));L.parts[B].on.mel=-1;L.parts[B].on.arp=-1;L.parts[B].on.perc=-1;   // estrofa más liviana
    L.parts[C]=JSON.parse(JSON.stringify(a));complete(L.parts[C]);                                              // estribillo lleno
    L.parts[D]=emptyPart();L.parts[D].on.pad=a.on.pad>=0?a.on.pad:rnd(pool('pad'));L.parts[D].on.arp=a.on.arp>=0?a.on.arp:rnd(pool('arp'));L.parts[D].harm=effHarm(a).src>=0?null:a.harm;
    if(L.parts[D].harm==null&&effHarm(a).src>=0)L.parts[D].harm={h:effHarm(a).h,s:effHarm(a).song};
    ensurePad('pad',L.parts[D].on.pad);ensurePad('arp',L.parts[D].on.arp);
    L.song=[D,B,A,C,B,C,C,D];renderPart();
  }else if(force||!L.song.length){
    if(!filled.length)return;const f=filled;
    L.song=f.length===1?[f[0],f[0],f[0],f[0]]:f.length===2?[f[0],f[1],f[0],f[1],f[1]]:[f[0],f[1],f[2],f[1],f[2],f[2],...f.slice(3),f[0]];
  }
  save();renderSong();
}

/* ---------------- exportar ---------------- */
function exportList(){
  const parts=L.song.length?L.song:[L.cur,L.cur];const list=[];
  for(const pi of parts)for(let b=0;b<4;b++)list.push({pi,b});
  return list;
}
const hasNotes=list=>list.some(x=>partFilled(L.parts[x.pi]));
function listEvents(list){const out=[];list.forEach((x,i)=>{for(const ev of barEvents(L.parts[x.pi],x.b))out.push(Object.assign(ev,{abs:i*16+ev.st}));});return out;}
function fileBase(){const p=cur(),H=effHarm(p);return('LuisFader-Jam'+(H.song>=0?'-'+SONGS[H.song].t:'')).replace(/[^\p{L}\p{N}]+/gu,'-').replace(/-+$/,'');}
async function renderAudio(list){
  await loadLSounds(list.map(x=>L.parts[x.pi]));
  const sp=60/L.bpm/4,evs=listEvents(list),total=list.length*16*sp+3.5,sr=44100;
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;const ctx=new O(2,Math.ceil(total*sr),sr);
  const g=buildLGraph(ctx);applyMixTo(g);
  for(const x of evs)fire(ctx,g,x.role,x.e,x.abs*sp+.05,sp,x.id);
  const buf=await ctx.startRendering();
  let peak=0;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>peak)peak=a;}}
  if(peak>0){const k=.95/peak;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=k;}}
  return buf;
}
const GMD={K:36,S:38,H:42,O:46,Cr:49,Y:51,T:45,M:48};
function buildLMidi(list){
  const TPS=120,TPQ=480,tempo=Math.round(60000000/L.bpm);
  const meta=[{tick:0,ord:0,data:[0xFF,0x51,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255]},{tick:0,ord:0,data:[0xFF,0x58,4,4,2,24,8]}];
  const tracks=[midiTrack(meta,'Luis Fader Jam')];const chans={mel:0,arp:1,comp:2,pad:3,bass:4,drums:9,perc:9};
  const evs=listEvents(list),solo=ROWS.some(r=>L.solo[r.id]);
  for(const r of ROWS){
    const ch=chans[r.id],out=[];let lastG=-1;
    if(r.id!=='perc')out.push({tick:0,ord:0,data:[0xB0|ch,7,Math.round(Math.min(1,L.vol[r.id])*110)]});
    if(!(L.mute[r.id]||(solo&&!L.solo[r.id])))for(const x of evs){if(x.role!==r.id)continue;const n=x.e,on=Math.round(x.abs*TPS);
      if(!r.drum){const g=L.inst[r.id]!=='auto'?gmProgram(L.inst[r.id]):LOOPS[x.id].g;if(g!==lastG){out.push({tick:on,ord:0,data:[0xC0|ch,g]});lastG=g;}}
      const note=r.drum?GMD[n.k]:n.p+L.tr;if(note==null)continue;const dur=r.drum?60:Math.max(10,Math.round(n.d*TPS));const vel=Math.max(1,Math.min(127,Math.round(n.v*127)));
      out.push({tick:on,ord:2,data:[0x90|ch,note,vel]});out.push({tick:on+dur,ord:1,data:[0x80|ch,note,0]});}
    tracks.push(midiTrack(out,T('rows')[r.id]));
  }
  const head=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,0,tracks.length,(TPQ>>8)&255,TPQ&255];
  return new Blob([new Uint8Array([...head,...tracks.flat()])],{type:'audio/midi'});
}
let lastFile=null,lastUrl=null;const MIME={mp3:'audio/mpeg',wav:'audio/wav',mid:'audio/midi'};
function progress(show,f,t){$('progress').hidden=!show;if(!show)return;$('progBar').style.width=Math.round(f*100)+'%';$('progText').textContent=t||'';}
function showResult(blob,ext){
  const name=`${fileBase()}.${ext}`;lastFile=new File([blob],name,{type:MIME[ext]});
  if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(lastFile);
  $('resName').textContent=name;const au=$('resAudio');au.hidden=ext==='mid';if(ext!=='mid')au.src=lastUrl;else au.removeAttribute('src');
  $('resHint').hidden=true;$('result').hidden=false;$('result').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);}
async function doExport(kind){
  const list=exportList();if(!hasNotes(list)){alert(T('nothing'));return;}
  if(kind==='mid'){showResult(buildLMidi(list),'mid');return;}
  const btns=['expMp3','expWav','expMid'].map($);btns.forEach(b=>b.disabled=true);
  try{progress(true,.1,T('rendering'));const buf=await renderAudio(list);
    if(kind==='mp3'){progress(true,.5,T('encoding'));const blob=await encodeMp3(buf,f=>progress(true,.5+f*.5,T('encoding')));
      if(blob)showResult(blob,'mp3');else{showResult(encodeWav(buf),'wav');$('resHint').textContent=T('mp3Fail');$('resHint').hidden=false;}}
    else showResult(encodeWav(buf),'wav');
  }catch(e){console.error(e);alert(e.message||e);}finally{progress(false);btns.forEach(b=>b.disabled=false);}
}
$('expMp3').addEventListener('click',()=>doExport('mp3'));$('expWav').addEventListener('click',()=>doExport('wav'));$('expMid').addEventListener('click',()=>doExport('mid'));
$('resDownload').addEventListener('click',()=>{if(lastFile)download(lastFile,lastFile.name);});
$('resShare').addEventListener('click',async()=>{if(!lastFile)return;
  try{if(navigator.canShare&&navigator.share&&navigator.canShare({files:[lastFile]})){await navigator.share({files:[lastFile],title:lastFile.name});return;}}catch(e){if(e.name==='AbortError')return;}
  download(lastFile,lastFile.name);$('resHint').textContent=T('shareNo');$('resHint').hidden=false;});
function pkg(){
  const list=exportList();if(!hasNotes(list)){alert(T('nothing'));return null;}
  const sp=60/L.bpm/4,solo=ROWS.some(r=>L.solo[r.id]),out=[];
  for(const x of listEvents(list)){const r=RW[x.role];if(L.mute[x.role]||(solo&&!L.solo[x.role]))continue;const t=x.abs*sp;
    out.push(r.drum?meloDrum(t,x.e.k,x.e.v,L.vol[x.role],'acoustic',L.kit):meloNote(t,instFor(x.role,x.id),x.e.p+L.tr,x.e.d*sp,x.e.v,L.vol[x.role],x.role==='mel'));}
  out.sort((a,b)=>a.t-b.t);
  const chords=list.map((x,i)=>({t:_r4(i*16*sp),n:chordName(effHarm(L.parts[x.pi]).h[x.b])}));
  return{v:1,from:'jam',lang:L.lang==='it'?'es':L.lang,title:'Luis Fader Jam',bpm:L.bpm,key:mod(9+L.tr,12),mode:'minor',len:meloLen(out),chords,ev:out};
}
$('toMelodico').addEventListener('click',()=>{const p=pkg();if(p)sendToMelodico(p);});
$('toVoz').addEventListener('click',()=>{const p=pkg();if(p)sendToVoz(p);});

/* ---------------- inicio ---------------- */
SOUND.bank=L.bank;
if(FIRST){
  const hz=SECTIONS.find(s=>/horizonte tema central/i.test(SONGS[s.s].t))||SECTIONS[0];
  applySection(hz,L.parts[0]);
  surprise(L.parts[1]);complete(L.parts[1]);
  applySection(rnd(SECTIONS),L.parts[2]);
  save();
}
applyLang();
loadLSounds();
