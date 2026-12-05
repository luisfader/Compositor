'use strict';
/* =========================================================
   Luis Fader ESTUDIO DE VOZ
   Una pista con toda la música de la canción (del Compositor,
   de «Armar la canción», del Jam, de Melódico o un archivo de
   audio) y una pista de voz que se graba con el micrófono.
   Cada grabación es una «toma»; se guarda la mezcla en MP3/WAV.
   Las tomas se guardan en el navegador (IndexedDB): la voz no
   se sube a ningún lado.
   ========================================================= */
const $=id=>document.getElementById(id);
const VKEY='lfgc_voz',VLANG='lfgc_voz_lang',LANGS=['es','ru','en','it','tr'];

/* ---------------------- textos (5 idiomas) ---------------------- */
const TX={
  es:{appName:'Estudio de voz',subtitle:'Poné la pista de tu canción y grabá tu voz encima con el micrófono',back:'← Compositor',meloLink:'Melódico',
    helpTitle:'Cómo se usa',
    help:['Traé la música: en el Compositor, en «Armar la canción», en el Jam o en Melódico tocá «🎙 Grabar la voz». También podés abrir un MP3 o WAV de tu música.',
      'Ponete auriculares, tocá «Activar el micrófono» y dale permiso al navegador.',
      'Elegí desde dónde grabar tocando la línea de tiempo y tocá ⏺ Grabar. Con la cuenta previa suenan 4 golpes antes de empezar.',
      'Cada grabación queda como una toma: escuchala, prendé o apagá tomas (para coros, dejá varias prendidas) y ajustá el volumen, el eco y la sincronía.',
      'Guardá la canción con tu voz en MP3 o WAV, o solo la voz.'],
    musicTitle:'La pista de música',emptyText:'Todavía no hay música. Terminá una canción en el Compositor, en «Armar la canción», en el Jam o en Melódico y tocá «🎙 Grabar la voz»: la canción llega acá entera, como una sola pista. También podés abrir un archivo de audio o grabar sin música.',
    goCompositor:'Ir al Compositor',goJam:'Ir al Jam',openFile:'Abrir un archivo de audio',fromMelo:'Traer la canción de Melódico',noMusic:'Grabar sin música',
    fileHint:'Sirve cualquier MP3, WAV, OGG o M4A: por ejemplo, una canción que bajaste del Compositor o del Jam.',
    from_compositor:'del Compositor',from_cancion:'de «Armar la canción»',from_jam:'del Jam',from_melodico:'de Melódico',from_file:'archivo',a_cappella:'Sin música: solo tu voz',
    tempo:'Tempo',key:'Tonalidad',length:'Duración',major:'mayor',minor:'menor',
    preparing:'Preparando la pista de música…',ready:'Pista lista',loadErr:'No se pudo abrir ese archivo de audio.',
    recTitle:'Grabar tu voz',micOn:'Activar el micrófono',micReady:'Micrófono listo',micDevice:'Micrófono',level:'Nivel',
    phonesHint:'🎧 Usá auriculares: así el micrófono graba solo tu voz y no la música de los parlantes.',
    echo:'Sin auriculares: quitar el eco de los parlantes',countIn:'Cuenta previa (4 golpes)',monitor:'Escucharme mientras grabo (solo con auriculares)',playTakes:'Escuchar las otras tomas mientras grabo',
    laneMusic:'Música',laneVoice:'Voz',tapHint:'Tocá la línea de tiempo para elegir desde dónde suena y desde dónde se graba.',
    rec:'Grabar',stopRec:'Terminar',play:'Reproducir',pause:'Pausa',stop:'Stop',recording:'Grabando',
    takesTitle:'Tomas de voz',noTakes:'Todavía no grabaste ninguna toma.',take:'Toma',use:'Usar',listen:'Escuchar',del:'Borrar',delQ:'¿Borrar esta toma?',
    musicVol:'Volumen de la música',voiceVol:'Volumen de la voz',reverb:'Eco (reverberación)',sync:'Sincronía de la voz',
    syncHint:'Si la voz suena un poco antes o después que la música, mové «Sincronía»: hacia la izquierda la adelanta y hacia la derecha la atrasa.',
    saveTitle:'Guardar la canción con tu voz',mixMp3:'Canción + voz en MP3',mixWav:'Canción + voz en WAV',voiceOnly:'Solo la voz (WAV)',
    download:'Descargar',share:'Enviar a otra app',rendering:'Mezclando…',encoding:'Codificando MP3…',
    nothing:'No hay nada para guardar todavía.',noVoiceYet:'Primero grabá (o prendé) alguna toma de voz.',
    micDenied:'El navegador no dio permiso para usar el micrófono. Revisá el permiso del sitio (el candado al lado de la dirección) y probá otra vez.',
    micNone:'Este navegador no permite grabar con el micrófono.',
    newSongQ:'Llegó una canción nueva. ¿Borrar las tomas de voz que grabaste sobre la canción anterior?',
    footer:'Hecho para Luis Fader · todo se graba y se mezcla en tu navegador; tu voz no se sube a ningún lado'},
  ru:{appName:'Студия голоса',subtitle:'Поставьте дорожку своей песни и запишите поверх неё голос с микрофона',back:'← Композитор',meloLink:'Мелодика',
    helpTitle:'Как пользоваться',
    help:['Принесите музыку: в Композиторе, в «Собрать песню», в Джеме или в «Мелодике» нажмите «🎙 Записать голос». Можно также открыть MP3 или WAV со своей музыкой.',
      'Наденьте наушники, нажмите «Включить микрофон» и разрешите браузеру доступ.',
      'Нажмите на линию времени, чтобы выбрать, откуда записывать, и нажмите ⏺ Запись. С отсчётом перед началом прозвучат 4 удара.',
      'Каждая запись становится дублем: прослушайте его, включайте и выключайте дубли (для бэк-вокала оставьте несколько) и настройте громкость, эхо и синхронность.',
      'Сохраните песню с голосом в MP3 или WAV — или только голос.'],
    musicTitle:'Музыкальная дорожка',emptyText:'Музыки пока нет. Закончите песню в Композиторе, в «Собрать песню», в Джеме или в «Мелодике» и нажмите «🎙 Записать голос»: песня придёт сюда целиком, одной дорожкой. Можно также открыть аудиофайл или записывать без музыки.',
    goCompositor:'В Композитор',goJam:'В Джем',openFile:'Открыть аудиофайл',fromMelo:'Взять песню из «Мелодики»',noMusic:'Записать без музыки',
    fileHint:'Подойдёт любой MP3, WAV, OGG или M4A — например, песня, скачанная из Композитора или Джема.',
    from_compositor:'из Композитора',from_cancion:'из «Собрать песню»',from_jam:'из Джема',from_melodico:'из «Мелодики»',from_file:'файл',a_cappella:'Без музыки: только ваш голос',
    tempo:'Темп',key:'Тональность',length:'Длительность',major:'мажор',minor:'минор',
    preparing:'Готовлю музыкальную дорожку…',ready:'Дорожка готова',loadErr:'Не удалось открыть этот аудиофайл.',
    recTitle:'Запись голоса',micOn:'Включить микрофон',micReady:'Микрофон готов',micDevice:'Микрофон',level:'Уровень',
    phonesHint:'🎧 Используйте наушники: тогда микрофон запишет только ваш голос, а не музыку из колонок.',
    echo:'Без наушников: убирать эхо от колонок',countIn:'Отсчёт перед записью (4 удара)',monitor:'Слышать себя во время записи (только в наушниках)',playTakes:'Слышать другие дубли во время записи',
    laneMusic:'Музыка',laneVoice:'Голос',tapHint:'Нажмите на линию времени, чтобы выбрать, откуда играть и откуда записывать.',
    rec:'Запись',stopRec:'Закончить',play:'Играть',pause:'Пауза',stop:'Стоп',recording:'Идёт запись',
    takesTitle:'Дубли голоса',noTakes:'Вы ещё не записали ни одного дубля.',take:'Дубль',use:'Включён',listen:'Слушать',del:'Удалить',delQ:'Удалить этот дубль?',
    musicVol:'Громкость музыки',voiceVol:'Громкость голоса',reverb:'Эхо (реверберация)',sync:'Синхронность голоса',
    syncHint:'Если голос звучит чуть раньше или позже музыки, сдвиньте «Синхронность»: влево — раньше, вправо — позже.',
    saveTitle:'Сохранить песню с голосом',mixMp3:'Песня + голос в MP3',mixWav:'Песня + голос в WAV',voiceOnly:'Только голос (WAV)',
    download:'Скачать',share:'Отправить в другое приложение',rendering:'Свожу…',encoding:'Кодирую MP3…',
    nothing:'Пока нечего сохранять.',noVoiceYet:'Сначала запишите (или включите) хотя бы один дубль.',
    micDenied:'Браузер не дал доступ к микрофону. Проверьте разрешение сайта (значок замка рядом с адресом) и попробуйте ещё раз.',
    micNone:'Этот браузер не умеет записывать с микрофона.',
    newSongQ:'Пришла новая песня. Удалить дубли голоса, записанные на предыдущую?',
    footer:'Сделано для Луиса Фадера · запись и сведение идут прямо в браузере; ваш голос никуда не загружается'},
  en:{appName:'Voice studio',subtitle:'Put on your song’s track and record your voice over it with the microphone',back:'← Composer',meloLink:'Melódico',
    helpTitle:'How to use it',
    help:['Bring the music: in the Composer, in «Build the song», in the Jam or in Melódico tap «🎙 Record voice». You can also open an MP3 or WAV of your music.',
      'Put on headphones, tap «Turn on the microphone» and let the browser use it.',
      'Tap the timeline to choose where to start recording and tap ⏺ Record. With the count-in you hear 4 clicks before it starts.',
      'Every recording becomes a take: listen to it, switch takes on or off (for backing vocals keep several on) and adjust volume, echo and sync.',
      'Save the song with your voice as MP3 or WAV, or just the voice.'],
    musicTitle:'The music track',emptyText:'There is no music yet. Finish a song in the Composer, in «Build the song», in the Jam or in Melódico and tap «🎙 Record voice»: the whole song arrives here as a single track. You can also open an audio file or record without music.',
    goCompositor:'Go to the Composer',goJam:'Go to the Jam',openFile:'Open an audio file',fromMelo:'Bring the song from Melódico',noMusic:'Record without music',
    fileHint:'Any MP3, WAV, OGG or M4A works: for example, a song you downloaded from the Composer or the Jam.',
    from_compositor:'from the Composer',from_cancion:'from «Build the song»',from_jam:'from the Jam',from_melodico:'from Melódico',from_file:'file',a_cappella:'No music: just your voice',
    tempo:'Tempo',key:'Key',length:'Length',major:'major',minor:'minor',
    preparing:'Preparing the music track…',ready:'Track ready',loadErr:'That audio file could not be opened.',
    recTitle:'Record your voice',micOn:'Turn on the microphone',micReady:'Microphone ready',micDevice:'Microphone',level:'Level',
    phonesHint:'🎧 Use headphones: that way the microphone records only your voice, not the music from the speakers.',
    echo:'No headphones: remove the echo from the speakers',countIn:'Count-in (4 clicks)',monitor:'Hear myself while recording (headphones only)',playTakes:'Hear the other takes while recording',
    laneMusic:'Music',laneVoice:'Voice',tapHint:'Tap the timeline to choose where playback and recording start.',
    rec:'Record',stopRec:'Finish',play:'Play',pause:'Pause',stop:'Stop',recording:'Recording',
    takesTitle:'Voice takes',noTakes:'You haven’t recorded any take yet.',take:'Take',use:'Use',listen:'Listen',del:'Delete',delQ:'Delete this take?',
    musicVol:'Music volume',voiceVol:'Voice volume',reverb:'Echo (reverb)',sync:'Voice sync',
    syncHint:'If the voice sounds slightly ahead of or behind the music, move «Voice sync»: left makes it earlier, right makes it later.',
    saveTitle:'Save the song with your voice',mixMp3:'Song + voice as MP3',mixWav:'Song + voice as WAV',voiceOnly:'Voice only (WAV)',
    download:'Download',share:'Send to another app',rendering:'Mixing…',encoding:'Encoding MP3…',
    nothing:'There is nothing to save yet.',noVoiceYet:'First record (or switch on) a voice take.',
    micDenied:'The browser did not allow the microphone. Check the site permission (the padlock next to the address) and try again.',
    micNone:'This browser cannot record from the microphone.',
    newSongQ:'A new song has arrived. Delete the voice takes you recorded over the previous song?',
    footer:'Made for Luis Fader · everything is recorded and mixed in your browser; your voice is never uploaded'},
  it:{appName:'Studio voce',subtitle:'Metti la base della tua canzone e registra la tua voce sopra con il microfono',back:'← Compositore',meloLink:'Melódico',
    helpTitle:'Come si usa',
    help:['Porta la musica: nel Compositore, in «Monta la canzone», nel Jam o in Melódico tocca «🎙 Registra la voce». Puoi anche aprire un MP3 o un WAV della tua musica.',
      'Metti le cuffie, tocca «Attiva il microfono» e dai il permesso al browser.',
      'Tocca la linea del tempo per scegliere da dove registrare e tocca ⏺ Registra. Con il conteggio iniziale senti 4 colpi prima di partire.',
      'Ogni registrazione diventa una ripresa: ascoltala, accendi o spegni le riprese (per i cori lasciane accese diverse) e regola volume, eco e sincronia.',
      'Salva la canzone con la tua voce in MP3 o WAV, oppure solo la voce.'],
    musicTitle:'La base musicale',emptyText:'Non c’è ancora musica. Finisci una canzone nel Compositore, in «Monta la canzone», nel Jam o in Melódico e tocca «🎙 Registra la voce»: la canzone arriva qui intera, come un’unica traccia. Puoi anche aprire un file audio o registrare senza musica.',
    goCompositor:'Vai al Compositore',goJam:'Vai al Jam',openFile:'Apri un file audio',fromMelo:'Prendi la canzone da Melódico',noMusic:'Registra senza musica',
    fileHint:'Va bene qualsiasi MP3, WAV, OGG o M4A: per esempio una canzone scaricata dal Compositore o dal Jam.',
    from_compositor:'dal Compositore',from_cancion:'da «Monta la canzone»',from_jam:'dal Jam',from_melodico:'da Melódico',from_file:'file',a_cappella:'Senza musica: solo la tua voce',
    tempo:'Tempo',key:'Tonalità',length:'Durata',major:'maggiore',minor:'minore',
    preparing:'Preparo la base musicale…',ready:'Base pronta',loadErr:'Impossibile aprire questo file audio.',
    recTitle:'Registra la tua voce',micOn:'Attiva il microfono',micReady:'Microfono pronto',micDevice:'Microfono',level:'Livello',
    phonesHint:'🎧 Usa le cuffie: così il microfono registra solo la tua voce e non la musica delle casse.',
    echo:'Senza cuffie: togli l’eco delle casse',countIn:'Conteggio iniziale (4 colpi)',monitor:'Sentirmi mentre registro (solo con le cuffie)',playTakes:'Sentire le altre riprese mentre registro',
    laneMusic:'Musica',laneVoice:'Voce',tapHint:'Tocca la linea del tempo per scegliere da dove suona e da dove si registra.',
    rec:'Registra',stopRec:'Termina',play:'Riproduci',pause:'Pausa',stop:'Stop',recording:'Registrazione',
    takesTitle:'Riprese della voce',noTakes:'Non hai ancora registrato nessuna ripresa.',take:'Ripresa',use:'Usa',listen:'Ascolta',del:'Elimina',delQ:'Eliminare questa ripresa?',
    musicVol:'Volume della musica',voiceVol:'Volume della voce',reverb:'Eco (riverbero)',sync:'Sincronia della voce',
    syncHint:'Se la voce suona un po’ prima o dopo la musica, sposta «Sincronia»: a sinistra la anticipa, a destra la ritarda.',
    saveTitle:'Salva la canzone con la tua voce',mixMp3:'Canzone + voce in MP3',mixWav:'Canzone + voce in WAV',voiceOnly:'Solo la voce (WAV)',
    download:'Scarica',share:'Invia a un’altra app',rendering:'Mixaggio…',encoding:'Codifica MP3…',
    nothing:'Non c’è ancora niente da salvare.',noVoiceYet:'Prima registra (o accendi) una ripresa della voce.',
    micDenied:'Il browser non ha dato il permesso per il microfono. Controlla il permesso del sito (il lucchetto accanto all’indirizzo) e riprova.',
    micNone:'Questo browser non può registrare dal microfono.',
    newSongQ:'È arrivata una nuova canzone. Eliminare le riprese della voce registrate sulla canzone precedente?',
    footer:'Fatto per Luis Fader · tutto si registra e si mixa nel tuo browser; la tua voce non viene caricata da nessuna parte'},
  tr:{appName:'Ses stüdyosu',subtitle:'Şarkının müziğini koy ve üzerine mikrofonla sesini kaydet',back:'← Besteci',meloLink:'Melódico',
    helpTitle:'Nasıl kullanılır',
    help:['Müziği getir: Bestecide, «Şarkıyı kur» bölümünde, Jam’de ya da Melódico’da «🎙 Sesini kaydet» düğmesine dokun. Müziğinin MP3 ya da WAV dosyasını da açabilirsin.',
      'Kulaklık tak, «Mikrofonu aç» düğmesine dokun ve tarayıcıya izin ver.',
      'Kayda nereden başlayacağını seçmek için zaman çizelgesine dokun, sonra ⏺ Kaydet’e bas. Ön sayımla başlamadan önce 4 vuruş duyarsın.',
      'Her kayıt bir çekim olur: dinle, çekimleri aç ya da kapat (koro için birkaçını açık bırak) ve ses düzeyini, yankıyı ve senkronu ayarla.',
      'Şarkıyı sesinle birlikte MP3 ya da WAV olarak kaydet, ya da yalnızca sesi.'],
    musicTitle:'Müzik kanalı',emptyText:'Henüz müzik yok. Bestecide, «Şarkıyı kur» bölümünde, Jam’de ya da Melódico’da bir şarkıyı bitir ve «🎙 Sesini kaydet» düğmesine dokun: şarkının tamamı tek bir kanal olarak buraya gelir. Bir ses dosyası da açabilir ya da müziksiz kayıt yapabilirsin.',
    goCompositor:'Besteciye git',goJam:'Jam’e git',openFile:'Ses dosyası aç',fromMelo:'Şarkıyı Melódico’dan getir',noMusic:'Müziksiz kaydet',
    fileHint:'Her MP3, WAV, OGG ya da M4A olur: örneğin Besteciden ya da Jam’den indirdiğin bir şarkı.',
    from_compositor:'Besteciden',from_cancion:'«Şarkıyı kur» bölümünden',from_jam:'Jam’den',from_melodico:'Melódico’dan',from_file:'dosya',a_cappella:'Müzik yok: yalnızca sesin',
    tempo:'Tempo',key:'Ton',length:'Süre',major:'majör',minor:'minör',
    preparing:'Müzik kanalı hazırlanıyor…',ready:'Kanal hazır',loadErr:'Bu ses dosyası açılamadı.',
    recTitle:'Sesini kaydet',micOn:'Mikrofonu aç',micReady:'Mikrofon hazır',micDevice:'Mikrofon',level:'Seviye',
    phonesHint:'🎧 Kulaklık kullan: böylece mikrofon hoparlörden gelen müziği değil, yalnızca senin sesini kaydeder.',
    echo:'Kulaklık yok: hoparlör yankısını kaldır',countIn:'Ön sayım (4 vuruş)',monitor:'Kayıt sırasında kendimi duyayım (yalnızca kulaklıkla)',playTakes:'Kayıt sırasında diğer çekimleri duyayım',
    laneMusic:'Müzik',laneVoice:'Ses',tapHint:'Çalmanın ve kaydın nereden başlayacağını seçmek için zaman çizelgesine dokun.',
    rec:'Kaydet',stopRec:'Bitir',play:'Çal',pause:'Duraklat',stop:'Durdur',recording:'Kaydediliyor',
    takesTitle:'Ses çekimleri',noTakes:'Henüz hiç çekim kaydetmedin.',take:'Çekim',use:'Kullan',listen:'Dinle',del:'Sil',delQ:'Bu çekim silinsin mi?',
    musicVol:'Müziğin ses düzeyi',voiceVol:'Sesin düzeyi',reverb:'Yankı (reverb)',sync:'Ses senkronu',
    syncHint:'Ses müzikten biraz önce ya da sonra geliyorsa «Ses senkronu»nu kaydır: sola öne alır, sağa geciktirir.',
    saveTitle:'Şarkıyı sesinle kaydet',mixMp3:'Şarkı + ses MP3',mixWav:'Şarkı + ses WAV',voiceOnly:'Yalnızca ses (WAV)',
    download:'İndir',share:'Başka uygulamaya gönder',rendering:'Miksleniyor…',encoding:'MP3 kodlanıyor…',
    nothing:'Henüz kaydedilecek bir şey yok.',noVoiceYet:'Önce bir ses çekimi kaydet (ya da aç).',
    micDenied:'Tarayıcı mikrofon izni vermedi. Sitenin iznini kontrol et (adresin yanındaki kilit) ve tekrar dene.',
    micNone:'Bu tarayıcı mikrofondan kayıt yapamıyor.',
    newSongQ:'Yeni bir şarkı geldi. Önceki şarkının üzerine kaydettiğin ses çekimleri silinsin mi?',
    footer:'Luis Fader için yapıldı · her şey tarayıcında kaydedilip mikslenir; sesin hiçbir yere yüklenmez'}
};
const T=k=>(TX[LANG]||TX.es)[k]??(TX.es[k]??k);
const NOTE_EN=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const keyNames=()=>LANG==='en'?NOTE_EN:LANG==='ru'?KEY_NAMES.ru:KEY_NAMES.es;
const fmt=s=>{s=Math.max(0,s);const m=Math.floor(s/60),x=Math.floor(s%60);return m+':'+String(x).padStart(2,'0');};

/* ---------------------- estado ---------------------- */
const V={musicVol:.85,voiceVol:1.2,reverb:.22,sync:0,count:true,monitor:false,playTakes:true,echo:false,cursor:0,zoom:1,dev:'',takes:[],takeN:0};
try{Object.assign(V,JSON.parse(localStorage.getItem(VKEY))||{});}catch(e){}
try{const s=JSON.parse(localStorage.getItem('lfgc_state'));if(s&&s.bank)SOUND.bank=s.bank;}catch(e){}
function save(){try{localStorage.setItem(VKEY,JSON.stringify(V));}catch(e){}}

let INCOMING=null;
try{INCOMING=JSON.parse(localStorage.getItem(VOZ_IN));localStorage.removeItem(VOZ_IN);}catch(e){}
if(INCOMING&&!(INCOMING.ev&&INCOMING.ev.length))INCOMING=null;

let LANG=(()=>{
  try{const q=new URLSearchParams(location.search);const l=q.get('lang')||q.get('dil');if(l&&LANGS.includes(l))return l;}catch(e){}
  if(INCOMING&&LANGS.includes(INCOMING.lang))return INCOMING.lang;
  try{const l=localStorage.getItem(VLANG);if(LANGS.includes(l))return l;}catch(e){}
  try{const s=JSON.parse(localStorage.getItem('lfgc_state'));if(s&&LANGS.includes(s.lang))return s.lang;}catch(e){}
  const n=(navigator.language||'').slice(0,2).toLowerCase();return LANGS.includes(n)?n:'es';
})();
if(INCOMING)try{localStorage.setItem(VLANG,LANG);}catch(e){}

let SRC=null;            // {kind:'pkg'|'file'|'none', pkg?, blob?, name?}
let MUSIC=null;          // AudioBuffer con toda la música
let MPEAKS=null;         // picos de la música para dibujarla
const TAKEBUF=new Map(); // id -> AudioBuffer (mono) de cada toma
const TPEAKS=new Map();  // id -> picos de la toma
const RES=100;           // picos por segundo

/* ---------------------- IndexedDB (la voz queda en el navegador) ---------------------- */
let _db=null;
function idb(){if(_db)return _db;_db=new Promise((res,rej)=>{if(!window.indexedDB)return rej(new Error('no idb'));const r=indexedDB.open('lfgc_voz',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});return _db;}
async function idbOp(mode,fn){const db=await idb();return new Promise((res,rej)=>{const tx=db.transaction('kv',mode);const st=tx.objectStore('kv');const r=fn(st);
  tx.oncomplete=()=>res(r&&r.result);tx.onerror=()=>rej(tx.error);});}
const idbSet=(k,v)=>idbOp('readwrite',s=>s.put(v,k)).catch(e=>console.warn(e));
const idbGet=k=>idbOp('readonly',s=>s.get(k)).catch(()=>null);
const idbDel=k=>idbOp('readwrite',s=>s.delete(k)).catch(()=>null);

/* ---------------------- audio ---------------------- */
let ctx=null,G=null;
function ensureCtx(){
  if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;try{ctx=new AC({latencyHint:'interactive'});}catch(e){ctx=new AC();}}
  if(ctx.state==='suspended')ctx.resume();
  if(!G)G=buildChain(ctx);
  return ctx;
}
/* música → master; voz → filtro de graves, compresor, presencia, eco → master → limitador */
function buildChain(c){
  const master=c.createGain();
  const lim=c.createDynamicsCompressor();lim.threshold.value=-2;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
  master.connect(lim);lim.connect(c.destination);
  const music=c.createGain();music.connect(master);
  const voice=c.createGain();
  const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=85;hp.Q.value=.7;
  const comp=c.createDynamicsCompressor();comp.threshold.value=-22;comp.ratio.value=3;comp.knee.value=10;comp.attack.value=.005;comp.release.value=.2;
  const pres=c.createBiquadFilter();pres.type='peaking';pres.frequency.value=3200;pres.Q.value=.9;pres.gain.value=2.5;
  const makeup=c.createGain();makeup.gain.value=1.6;
  voice.connect(hp);hp.connect(comp);comp.connect(pres);pres.connect(makeup);makeup.connect(master);
  const rev=c.createConvolver();rev.buffer=makeImpulse(c,2.4,2.8);const send=c.createGain();makeup.connect(send);send.connect(rev);rev.connect(master);
  const g={master,music,voice,send};setMix(g);return g;
}
function setMix(g){if(!g)return;g.music.gain.value=V.musicVol;g.voice.gain.value=V.voiceVol;g.send.gain.value=V.reverb*.8;}

/* ---- la canción (lista de notas) se convierte en una sola pista de audio ---- */
function neededSounds(pkg){const inst=new Set(),kits=new Set();
  for(const e of pkg.ev){if(e.k!=null){if(e.kit&&e.kit!=='synth')kits.add(e.kit);}else if(e.i)inst.add(e.i);}
  return{inst:[...inst],kits:[...kits]};}
async function renderPkg(pkg){
  if(isSampled()){const n=neededSounds(pkg);
    await Promise.race([Promise.all([...n.inst.map(k=>loadInstrument(k)),...n.kits.map(k=>loadKit(k))]),new Promise(r=>setTimeout(r,15000))]);}
  const sr=44100,total=pkg.len+2.5,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const c=new OAC(2,Math.ceil(total*sr),sr);
  const master=c.createGain();master.gain.value=.7;
  const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=2.5;comp.knee.value=8;comp.attack.value=.01;comp.release.value=.25;
  master.connect(comp);comp.connect(c.destination);
  const rev=c.createConvolver();rev.buffer=makeImpulse(c,2.2,2.6);const rg=c.createGain();rg.gain.value=.6;rev.connect(rg);rg.connect(master);
  const bus=c.createGain();bus.connect(master);const snd=c.createGain();snd.gain.value=.14;bus.connect(snd);snd.connect(rev);
  const vols={};const outFor=v=>{if(!vols[v]){const n=c.createGain();n.gain.value=v;n.connect(bus);vols[v]=n;}return vols[v];};
  for(const e of pkg.ev){const out=outFor(e.g==null?.8:e.g),when=e.t+.05;
    if(e.k!=null){if(!playDrumSample(c,out,e.k,when,e.v,e.kit))playDrum(c,out,e.k,when,e.v,e.sk||'acoustic');}
    else playNote(c,out,e.i,e.p,when,e.d,e.v);}
  const buf=await c.startRendering();normalize(buf,.9);return buf;
}
function normalize(buf,to){let peak=0;for(let ch=0;ch<buf.numberOfChannels;ch++){const d=buf.getChannelData(ch);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>peak)peak=a;}}
  if(peak>0){const k=to/peak;for(let ch=0;ch<buf.numberOfChannels;ch++){const d=buf.getChannelData(ch);for(let i=0;i<d.length;i++)d[i]*=k;}}}
function peaksOf(buf){const sr=buf.sampleRate,n=Math.ceil(buf.duration*RES),step=sr/RES,out=new Float32Array(n);
  const chs=[];for(let c=0;c<Math.min(2,buf.numberOfChannels);c++)chs.push(buf.getChannelData(c));
  for(let i=0;i<n;i++){let m=0;const a=Math.floor(i*step),b=Math.min(chs[0].length,Math.floor((i+1)*step));
    for(const d of chs)for(let j=a;j<b;j+=2){const v=Math.abs(d[j]);if(v>m)m=v;}out[i]=m;}
  return out;}

/* ---------------------- la pista de música ---------------------- */
function status(txt,cls){$('vStatus').textContent=txt||'';$('vStatus').className='soundStatus'+(cls?' '+cls:'');}
let musicBusy=false;
async function setSource(src,store){
  stopAll();SRC=src;MUSIC=null;MPEAKS=null;
  if(store)await idbSet('src',src.kind==='file'?{kind:'file',blob:src.blob,name:src.name}:src);
  renderInfo();draw();
  if(src.kind==='none'){status('');renderInfo();return;}
  musicBusy=true;updateButtons();status('⏳ '+T('preparing'),'busy');
  try{
    if(src.kind==='pkg')MUSIC=await renderPkg(src.pkg);
    else MUSIC=await decodeBuf(await src.blob.arrayBuffer());
    MPEAKS=peaksOf(MUSIC);status('✓ '+T('ready'),'ok');
  }catch(e){console.error(e);status('⚠ '+T('loadErr'));}
  musicBusy=false;renderInfo();updateButtons();draw();
}
function renderInfo(){
  const has=!!SRC;$('vEmpty').hidden=has;$('vInfo').hidden=!has;if(!has)return;
  if(SRC.kind==='none'){$('vInfo').innerHTML=`<span>🎙 <b>${T('a_cappella')}</b></span>`;return;}
  const parts=[];
  if(SRC.kind==='pkg'){const P=SRC.pkg;
    parts.push(`<span>🎵 <b>${esc(P.title||'')}</b> · ${T('from_'+P.from)||''}</span>`,`<span>${T('tempo')}: <b>${P.bpm} BPM</b></span>`,
      `<span>${T('key')}: <b>${keyNames()[P.key]||''} ${T(P.mode==='minor'?'minor':'major')}</b></span>`);}
  else parts.push(`<span>🎵 <b>${esc(SRC.name||'')}</b> · ${T('from_file')}</span>`);
  if(MUSIC)parts.push(`<span>${T('length')}: <b>${fmt(MUSIC.duration)}</b></span>`);
  $('vInfo').innerHTML=parts.join('');
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function meloSaved(){try{return meloStateToPkg(JSON.parse(localStorage.getItem('lfgc_melodico')));}catch(e){return null;}}

/* ---------------------- tomas ---------------------- */
function takeBuffer(pcm,sr){const c=ensureCtxSilent();const b=c.createBuffer(1,pcm.length,sr);b.getChannelData(0).set(pcm);return b;}
function ensureCtxSilent(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;try{ctx=new AC({latencyHint:'interactive'});}catch(e){ctx=new AC();}}return ctx;}
async function loadTakes(){
  for(const tk of V.takes){const d=await idbGet('take:'+tk.id);if(!d||!d.pcm)continue;
    const i16=new Int16Array(d.pcm),f=new Float32Array(i16.length);for(let i=0;i<i16.length;i++)f[i]=i16[i]/32768;
    const b=takeBuffer(f,d.sr);TAKEBUF.set(tk.id,b);TPEAKS.set(tk.id,peaksOf(b));}
  V.takes=V.takes.filter(t=>TAKEBUF.has(t.id));save();
}
function storeTake(id,f,sr){const i16=new Int16Array(f.length);for(let i=0;i<f.length;i++){const s=Math.max(-1,Math.min(1,f[i]));i16[i]=s<0?s*32768:s*32767;}
  return idbSet('take:'+id,{sr,pcm:i16.buffer});}
async function clearTakes(){for(const t of V.takes)await idbDel('take:'+t.id);V.takes=[];V.takeN=0;TAKEBUF.clear();TPEAKS.clear();save();}
const takeStart=tk=>tk.start+V.sync/1000;
const takeEnd=tk=>{const b=TAKEBUF.get(tk.id);return takeStart(tk)+(b?b.duration:0);};
function renderTakes(){
  const box=$('vTakes');
  if(!V.takes.length){box.innerHTML=`<p class="empty">${T('noTakes')}</p>`;return;}
  box.innerHTML=V.takes.map(tk=>`<div class="vTake${tk.on?'':' off'}" data-id="${tk.id}">
    <label class="check"><input type="checkbox" data-a="on" ${tk.on?'checked':''}> ${T('use')}</label>
    <span class="tName">🎙 ${T('take')} ${tk.n}</span><span class="tTime">${fmt(takeStart(tk))} – ${fmt(takeEnd(tk))}</span>
    <span class="tBtns"><button type="button" data-a="listen">▶ ${T('listen')}</button><button type="button" data-a="del" aria-label="${T('del')}">🗑</button></span></div>`).join('');
}
function songEnd(){let e=MUSIC?MUSIC.duration:0;for(const t of V.takes)if(TAKEBUF.has(t.id))e=Math.max(e,takeEnd(t));return e;}

/* ---------------------- reproducir ---------------------- */
const P={playing:false,t0:0,nodes:[],raf:0,rec:null,clicks:[]};
function startSources(c,g,t0,from,opt={}){
  const nodes=[];
  if(MUSIC&&!opt.noMusic&&from<MUSIC.duration){const s=c.createBufferSource();s.buffer=MUSIC;s.connect(g.music);s.start(Math.max(t0+from,0),from);nodes.push(s);}
  if(!opt.noTakes)for(const tk of V.takes){if(!tk.on)continue;const b=TAKEBUF.get(tk.id);if(!b)continue;
    const st=takeStart(tk);if(st+b.duration<=from)continue;
    const s=c.createBufferSource();s.buffer=b;s.connect(g.voice);
    if(st>=from)s.start(t0+st);else s.start(Math.max(t0+from,0),from-st);nodes.push(s);}
  return nodes;
}
function play(from){
  if(P.playing||musicBusy)return;const c=ensureCtx();
  P.t0=c.currentTime+.08-from;P.nodes=startSources(c,G,P.t0,from);P.playing=true;
  P.raf=requestAnimationFrame(anim);updateButtons();
}
function pos(){return P.playing?ctx.currentTime-P.t0:V.cursor;}
function anim(){
  if(!P.playing)return;const p=pos();showTime(p);draw(p);followHead(p);
  if(!P.rec&&p>songEnd()+.3){stopAll();V.cursor=0;save();draw();showTime(0);return;}
  P.raf=requestAnimationFrame(anim);
}
function followHead(p){const sc=$('vScroll'),x=p*pps();if(x>sc.scrollLeft+sc.clientWidth-30||x<sc.scrollLeft)sc.scrollLeft=x-30;}
function stopAll(){
  if(P.rec)finishRec();
  for(const n of [...P.nodes,...P.clicks])try{n.stop();}catch(e){}
  P.nodes=[];P.clicks=[];if(P.playing){P.playing=false;cancelAnimationFrame(P.raf);}updateButtons();
}
function pause(){if(!P.playing)return;const p=pos();stopAll();V.cursor=Math.max(0,p);save();draw();showTime(V.cursor);}
function showTime(s){$('vTime').textContent=fmt(s);}

/* ---------------------- micrófono ---------------------- */
const MIC={stream:null,src:null,node:null,an:null,mon:null,raf:0,target:null,onDone:null,useWorklet:false};
const REC_WORKLET=`class R extends AudioWorkletProcessor{constructor(){super();this.on=false;this.b=new Float32Array(8192);this.n=0;this.t=0;
 this.port.onmessage=e=>{if(e.data==='on'){this.on=true;this.n=0;}else if(e.data==='off'){this.f();this.on=false;this.port.postMessage({done:1});}};}
 f(){if(this.n){this.port.postMessage({t:this.t,d:this.b.slice(0,this.n)});this.n=0;}}
 process(i){if(!this.on)return true;const c=i[0]&&i[0][0];const L=c?c.length:128;
  if(this.n+L>this.b.length)this.f();if(this.n===0)this.t=currentTime;
  if(c)this.b.set(c,this.n);this.n+=L;return true;}}
registerProcessor('lfgc-rec',R);`;
async function micOn(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert(T('micNone'));return false;}
  const c=ensureCtx();
  micOff();
  try{
    MIC.stream=await navigator.mediaDevices.getUserMedia({audio:{deviceId:V.dev?{exact:V.dev}:undefined,echoCancellation:V.echo,noiseSuppression:V.echo,autoGainControl:false,channelCount:1}});
  }catch(e){
    if(V.dev&&e.name==='OverconstrainedError'){V.dev='';save();return micOn();}
    console.error(e);alert(T('micDenied'));return false;
  }
  MIC.src=c.createMediaStreamSource(MIC.stream);
  MIC.an=c.createAnalyser();MIC.an.fftSize=1024;MIC.src.connect(MIC.an);
  MIC.mon=c.createGain();MIC.mon.gain.value=V.monitor?1:0;MIC.src.connect(MIC.mon);MIC.mon.connect(c.destination);
  const sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);
  try{
    if(!c.audioWorklet)throw new Error('no worklet');
    if(!MIC.wlLoaded){await c.audioWorklet.addModule(URL.createObjectURL(new Blob([REC_WORKLET],{type:'application/javascript'})));MIC.wlLoaded=true;}
    MIC.node=new AudioWorkletNode(c,'lfgc-rec',{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:'explicit'});
    MIC.node.port.onmessage=e=>{const m=e.data;if(m.done){if(MIC.onDone){const f=MIC.onDone;MIC.onDone=null;f();}return;}if(MIC.target)pushChunk(MIC.target,m.t,m.d);};
    MIC.useWorklet=true;
  }catch(e){
    MIC.node=c.createScriptProcessor(4096,1,1);MIC.useWorklet=false;
    MIC.node.onaudioprocess=ev=>{if(!MIC.target)return;const d=ev.inputBuffer.getChannelData(0);pushChunk(MIC.target,c.currentTime-d.length/c.sampleRate,new Float32Array(d));};
  }
  MIC.src.connect(MIC.node);MIC.node.connect(sink);
  $('vMicOn').textContent='✓ '+T('micReady');$('vMicOn').className='ghost';
  $('vMeterWrap').hidden=false;meter();fillDevices();updateButtons();
  return true;
}
function micOff(){if(MIC.stream){for(const t of MIC.stream.getTracks())t.stop();}try{MIC.src&&MIC.src.disconnect();MIC.node&&MIC.node.disconnect();MIC.mon&&MIC.mon.disconnect();}catch(e){}
  MIC.stream=null;cancelAnimationFrame(MIC.raf);}
async function fillDevices(){
  try{const list=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput');if(!list.length)return;
    const cur=MIC.stream&&MIC.stream.getAudioTracks()[0];const curId=cur&&cur.getSettings?cur.getSettings().deviceId:'';
    $('vDev').innerHTML=list.map((d,i)=>`<option value="${esc(d.deviceId)}"${d.deviceId===(V.dev||curId)?' selected':''}>${esc(d.label||(T('micDevice')+' '+(i+1)))}</option>`).join('');
    $('vDevWrap').hidden=list.length<2;}catch(e){}
}
function meter(){
  const buf=new Float32Array(MIC.an.fftSize);
  const loop=()=>{if(!MIC.stream)return;MIC.an.getFloatTimeDomainData(buf);let p=0;for(const v of buf){const a=Math.abs(v);if(a>p)p=a;}
    $('vMeter').style.width=Math.min(100,Math.round(Math.sqrt(p)*100))+'%';MIC.raf=requestAnimationFrame(loop);};loop();
}
function micLatency(){
  let lat=(ctx.outputLatency||0)+(ctx.baseLatency||0);
  try{const s=MIC.stream.getAudioTracks()[0].getSettings();lat+=typeof s.latency==='number'?s.latency:.01;}catch(e){lat+=.01;}
  return lat;
}

/* ---------------------- grabar ---------------------- */
function pushChunk(r,t,d){r.chunks.push({t,d});
  // picos en vivo para dibujar mientras se graba
  const sr=ctx.sampleRate,step=sr/RES;
  for(let i=0;i<d.length;i+=step){let m=0;const e=Math.min(d.length,i+step);for(let j=Math.floor(i);j<e;j+=2){const a=Math.abs(d[j]);if(a>m)m=a;}
    const songPos=t+i/sr-r.t0-r.lat;if(songPos>=r.keepFrom)r.live.push([songPos,m]);}
}
function clickAt(c,when,accent){const o=c.createOscillator(),g=c.createGain();o.frequency.value=accent?1500:1000;
  g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(.35,when+.002);g.gain.exponentialRampToValueAtTime(.001,when+.08);
  o.connect(g);g.connect(c.destination);o.start(when);o.stop(when+.1);P.clicks.push(o);}
async function startRec(){
  if(musicBusy||P.rec)return;
  if(!SRC)await setSource({kind:'none'},true);
  if(!MIC.stream&&!(await micOn()))return;
  stopAll();const c=ensureCtx();if(c.state!=='running')await c.resume();
  const from=V.cursor,bpm=SRC&&SRC.kind==='pkg'?SRC.pkg.bpm:100,beat=60/bpm;
  let lead=.15;
  if(V.count){for(let i=0;i<4;i++)clickAt(c,c.currentTime+.15+i*beat,i===0);lead=.15+4*beat;}
  P.t0=c.currentTime+lead-from;
  P.rec={chunks:[],live:[],from,t0:P.t0,lat:micLatency(),keepFrom:Math.max(0,from-.3)};
  MIC.target=P.rec;
  if(MIC.useWorklet)MIC.node.port.postMessage('on');
  P.nodes=startSources(c,G,P.t0,from,{noTakes:!V.playTakes});
  P.playing=true;P.raf=requestAnimationFrame(anim);updateButtons();
}
function finishRec(){
  const r=P.rec;if(!r)return;P.rec=null;
  const done=()=>{MIC.target=null;buildTake(r);};
  if(MIC.useWorklet){MIC.onDone=done;MIC.node.port.postMessage('off');setTimeout(()=>{if(MIC.onDone){MIC.onDone=null;done();}},800);}
  else done();
}
async function buildTake(r){
  if(!r.chunks.length){render();return;}
  const sr=ctx.sampleRate;
  const startPos=r.chunks[0].t-r.t0-r.lat;   // posición en la canción del primer sonido grabado
  let total=0;for(const ch of r.chunks)total+=ch.d.length;
  const all=new Float32Array(total);let o=0;for(const ch of r.chunks){all.set(ch.d,o);o+=ch.d.length;}
  const cut=Math.max(0,Math.round((r.keepFrom-startPos)*sr));
  const pcm=all.subarray(Math.min(cut,all.length));
  if(pcm.length<sr*.25){render();return;}            // menos de un cuarto de segundo: no es una toma
  const start=startPos+cut/sr-V.sync/1000;            // la sincronía se aplica al escuchar
  const id=Date.now(),n=++V.takeN;
  const tk={id,n,start,on:true};
  const b=takeBuffer(pcm,sr);TAKEBUF.set(id,b);TPEAKS.set(id,peaksOf(b));
  // las tomas anteriores que quedan debajo se apagan (se pueden volver a prender para coros)
  const s0=tk.start,e0=s0+b.duration;
  for(const t of V.takes){if(t.on&&t.start<e0-.5&&t.start+(TAKEBUF.get(t.id)||{duration:0}).duration>s0+.5)t.on=false;}
  V.takes.push(tk);save();render();
  await storeTake(id,pcm,sr);
}

/* ---------------------- línea de tiempo ---------------------- */
const H={RULER:22,LANE:60};
function viewDur(){let d=Math.max(songEnd(),20);if(P.rec)d=Math.max(d,pos()+10);return d+2;}
function pps(){const w=$('vScroll').clientWidth||600;return w/viewDur()*V.zoom;}
function sizeCanvas(c,w,h){const d=window.devicePixelRatio||1;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.width=w+'px';c.style.height=h+'px';}
  const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return x;}
function draw(head){
  const k=pps(),W=Math.max($('vScroll').clientWidth||600,Math.ceil(viewDur()*k)),Ht=H.RULER+H.LANE*2;
  const c=sizeCanvas($('vCanvas'),W,Ht);c.clearRect(0,0,W,Ht);
  // regla en segundos
  const every=[1,2,5,10,15,30,60].find(s=>s*k>=48)||60;
  c.font='bold 10.5px system-ui,sans-serif';c.textBaseline='middle';
  for(let s=0;s*k<W;s+=every){const x=s*k;c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x,H.RULER,1,H.LANE*2);c.fillStyle='rgba(255,255,255,.55)';c.fillText(fmt(s),x+3,H.RULER/2);}
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,H.RULER,W,1);c.fillRect(0,H.RULER+H.LANE,W,1);
  // música
  const mid1=H.RULER+H.LANE/2;
  if(MPEAKS){c.fillStyle='rgba(124,198,254,.55)';wave(c,MPEAKS,0,k,mid1,H.LANE/2-4);}
  // voz
  const mid2=H.RULER+H.LANE*1.5;
  for(const tk of V.takes){const pk=TPEAKS.get(tk.id),b=TAKEBUF.get(tk.id);if(!pk)continue;
    const x=takeStart(tk)*k,w=b.duration*k;
    c.fillStyle=tk.on?'rgba(255,77,109,.14)':'rgba(255,255,255,.04)';c.fillRect(x,H.RULER+H.LANE+3,w,H.LANE-6);
    c.fillStyle=tk.on?'rgba(255,120,150,.9)':'rgba(255,255,255,.25)';wave(c,pk,takeStart(tk),k,mid2,H.LANE/2-6);
    c.fillStyle=tk.on?'#ff9fb3':'rgba(255,255,255,.4)';c.fillText(String(tk.n),x+3,H.RULER+H.LANE+11);}
  if(P.rec&&P.rec.live.length){c.fillStyle='#ff4d6d';for(const [t,m] of P.rec.live){const h=Math.max(1,m*(H.LANE/2-6));c.fillRect(t*k,mid2-h,Math.max(1,k/RES),h*2);}}
  // cursor y cabezal
  c.fillStyle='#5be0a0';c.fillRect(V.cursor*k,0,2,Ht);
  if(head!=null){c.fillStyle=P.rec?'#ff4d6d':'#ff5d8f';c.fillRect(head*k,0,2,Ht);}
}
function wave(c,pk,t0,k,mid,amp){const px=Math.max(1,k/RES);
  if(px>=1){for(let i=0;i<pk.length;i++){const h=Math.max(.5,pk[i]*amp);c.fillRect((t0+i/RES)*k,mid-h,px,h*2);}return;}
  const per=1/px;for(let x=0;x<pk.length/per;x++){let m=0;const a=Math.floor(x*per),b=Math.min(pk.length,Math.floor((x+1)*per));for(let i=a;i<b;i++)if(pk[i]>m)m=pk[i];
    const h=Math.max(.5,m*amp);c.fillRect(t0*k+x,mid-h,1,h*2);}}

/* ---------------------- guardar ---------------------- */
function progress(show,f,txt){$('vProg').hidden=!show;if(!show)return;$('vProgBar').style.width=Math.round(f*100)+'%';$('vProgText').textContent=txt||'';}
function baseName(){const t=SRC&&SRC.kind==='pkg'?SRC.pkg.title:SRC&&SRC.name?SRC.name.replace(/\.[^.]+$/,''):'';
  return(`LuisFader_${LANG==='ru'?'Golos':'Voz'}_${t||'cancion'}`).replace(/[^\p{L}\p{N}_-]+/gu,'_').replace(/_+/g,'_').replace(/_$/,'').slice(0,90);}
let lastFile=null,lastUrl=null,busy=false;
async function exportMix(kind){
  if(busy)return;
  const takes=V.takes.filter(t=>t.on&&TAKEBUF.has(t.id));
  if(kind==='voice'&&!takes.length){alert(T('noVoiceYet'));return;}
  if(!MUSIC&&!takes.length){alert(T('nothing'));return;}
  busy=true;updateButtons();stopAll();
  try{
    progress(true,.05,T('rendering'));
    const sr=44100,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
    let end=kind==='voice'?0:(MUSIC?MUSIC.duration:0);for(const t of takes)end=Math.max(end,takeEnd(t));
    const oc=new OAC(2,Math.ceil((end+1.5)*sr),sr);const g=buildChain(oc);
    startSources(oc,g,0,0,{noMusic:kind==='voice'});
    const buf=await oc.startRendering();normalize(buf,.95);
    let blob=null,ext='wav';
    if(kind==='mp3'){progress(true,.2,T('encoding'));blob=await encodeMp3(buf,f=>progress(true,.2+f*.8,T('encoding')+' '+Math.round(f*100)+'%'));if(blob)ext='mp3';}
    if(!blob)blob=encodeWav(buf);
    const name=`${baseName()}${kind==='voice'?'_solo':''}.${ext}`;
    lastFile=new File([blob],name,{type:ext==='mp3'?'audio/mpeg':'audio/wav'});
    if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(lastFile);
    $('vResName').textContent=name;$('vResAudio').src=lastUrl;$('vResult').hidden=false;progress(false);
    $('vResult').scrollIntoView({behavior:'smooth',block:'nearest'});
  }catch(err){console.error(err);progress(true,0,'⚠ '+err.message);}
  finally{busy=false;updateButtons();}
}
function download(f){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);}
async function share(){if(!lastFile)return;
  try{if(navigator.canShare&&navigator.canShare({files:[lastFile]})){await navigator.share({files:[lastFile],title:lastFile.name});return;}}catch(e){if(e.name==='AbortError')return;}
  download(lastFile);}

/* ---------------------- interfaz ---------------------- */
function updateButtons(){
  const rec=!!P.rec;
  $('vRec').classList.toggle('on',rec);$('vRec').innerHTML=rec?'■ '+esc(T('stopRec')):'⏺ '+esc(T('rec'));
  $('vRec').disabled=musicBusy||busy;
  $('vPlay').disabled=musicBusy||(!MUSIC&&!V.takes.length);$('vPlay').classList.toggle('on',P.playing&&!rec);
  $('vPause').disabled=!P.playing;$('vRecTag').hidden=!rec;
  for(const id of ['vMp3','vWav','vVoiceOnly'])$(id).disabled=busy||musicBusy||rec;
}
function render(){renderInfo();renderTakes();updateButtons();draw(P.playing?pos():null);showTime(P.playing?pos():V.cursor);}
function applyLang(){
  document.documentElement.lang=LANG;document.title='Luis Fader '+T('appName');
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=T(el.dataset.i);});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===LANG));
  $('helpSteps').innerHTML=T('help').map(s=>`<li>${esc(s)}</li>`).join('');
  if(MIC.stream){$('vMicOn').textContent='✓ '+T('micReady');}
  render();
}

function init(){
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{LANG=b.dataset.lang;try{localStorage.setItem(VLANG,LANG);}catch(e){}applyLang();}));
  $('vMusicVol').value=V.musicVol;$('vVoiceVol').value=V.voiceVol;$('vReverb').value=V.reverb;$('vSync').value=V.sync;$('vSyncVal').textContent=V.sync+' ms';
  $('vCount').checked=V.count;$('vMonitor').checked=V.monitor;$('vPlayTakes').checked=V.playTakes;$('vEcho').checked=V.echo;

  $('vOpenFile').addEventListener('click',()=>$('vFile').click());
  $('vFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;setSource({kind:'file',blob:f,name:f.name},true);});
  $('vFromMelo').addEventListener('click',()=>{const p=meloSaved();if(p)setSource({kind:'pkg',pkg:p},true);});
  $('vNoMusic').addEventListener('click',()=>setSource({kind:'none'},true));
  $('vMicOn').addEventListener('click',()=>micOn());
  $('vDev').addEventListener('change',e=>{V.dev=e.target.value;save();if(MIC.stream&&!P.rec)micOn();});
  $('vCount').addEventListener('change',e=>{V.count=e.target.checked;save();});
  $('vPlayTakes').addEventListener('change',e=>{V.playTakes=e.target.checked;save();});
  $('vMonitor').addEventListener('change',e=>{V.monitor=e.target.checked;save();if(MIC.mon)MIC.mon.gain.value=V.monitor?1:0;});
  $('vEcho').addEventListener('change',e=>{V.echo=e.target.checked;save();if(MIC.stream&&!P.rec)micOn();});

  $('vRec').addEventListener('click',()=>{if(P.rec){const p=pos();stopAll();V.cursor=Math.max(0,p);save();render();}else startRec();});
  $('vPlay').addEventListener('click',()=>{if(!P.playing)play(V.cursor);});
  $('vPause').addEventListener('click',()=>{if(P.rec){const p=pos();stopAll();V.cursor=Math.max(0,p);save();render();}else pause();});
  $('vStop').addEventListener('click',()=>{stopAll();V.cursor=0;save();$('vScroll').scrollLeft=0;render();});
  $('vCanvas').addEventListener('click',e=>{if(P.rec)return;const r=$('vCanvas').getBoundingClientRect();V.cursor=Math.max(0,(e.clientX-r.left)/pps());save();
    if(P.playing){stopAll();play(V.cursor);}else{draw();showTime(V.cursor);}});
  $('vZoomIn').addEventListener('click',()=>{V.zoom=Math.min(32,V.zoom*2);save();draw(P.playing?pos():null);followHead(P.playing?pos():V.cursor);});
  $('vZoomOut').addEventListener('click',()=>{V.zoom=Math.max(1,V.zoom/2);save();draw(P.playing?pos():null);});
  addEventListener('resize',()=>draw(P.playing?pos():null));

  $('vTakes').addEventListener('click',e=>{const row=e.target.closest('.vTake');if(!row)return;const id=+row.dataset.id;const tk=V.takes.find(t=>t.id===id);if(!tk)return;
    const a=e.target.closest('[data-a]');if(!a)return;
    if(a.dataset.a==='on'){tk.on=a.checked;save();render();}
    else if(a.dataset.a==='listen'){stopAll();V.cursor=Math.max(0,takeStart(tk));if(!tk.on){tk.on=true;save();}render();play(V.cursor);}
    else if(a.dataset.a==='del'){if(!confirm(T('delQ')))return;stopAll();V.takes=V.takes.filter(t=>t.id!==id);TAKEBUF.delete(id);TPEAKS.delete(id);idbDel('take:'+id);save();render();}});

  $('vMusicVol').addEventListener('input',e=>{V.musicVol=+e.target.value;setMix(G);save();});
  $('vVoiceVol').addEventListener('input',e=>{V.voiceVol=+e.target.value;setMix(G);save();});
  $('vReverb').addEventListener('input',e=>{V.reverb=+e.target.value;setMix(G);save();});
  $('vSync').addEventListener('input',e=>{V.sync=+e.target.value;$('vSyncVal').textContent=(V.sync>0?'+':'')+V.sync+' ms';save();renderTakes();draw(P.playing?pos():null);});
  $('vSync').addEventListener('change',()=>{if(P.playing&&!P.rec){const p=pos();stopAll();play(p);}});

  $('vMp3').addEventListener('click',()=>exportMix('mp3'));
  $('vWav').addEventListener('click',()=>exportMix('wav'));
  $('vVoiceOnly').addEventListener('click',()=>exportMix('voice'));
  $('vDownload').addEventListener('click',()=>{if(lastFile)download(lastFile);});
  $('vShare').addEventListener('click',share);

  addEventListener('keydown',e=>{
    if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement&&document.activeElement.tagName)&&e.key===' ')return;
    if(e.key===' '){e.preventDefault();if(P.rec)$('vRec').click();else P.playing?pause():play(V.cursor);}
    else if((e.key==='r'||e.key==='R')&&!e.ctrlKey&&!e.metaKey){$('vRec').click();}
  });

  $('vFromMelo').hidden=!meloSaved();
  applyLang();
  start();
}

async function start(){
  const stored=await idbGet('src');
  await loadTakes();
  if(INCOMING){
    if(V.takes.length&&confirm(T('newSongQ')))await clearTakes();
    V.cursor=0;save();
    await setSource({kind:'pkg',pkg:INCOMING},true);
  }else if(stored&&stored.kind){
    await setSource(stored,false);
  }
  render();
}
init();
