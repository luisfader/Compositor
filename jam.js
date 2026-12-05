'use strict';
/* =========================================================
   Luis Fader Gran Compositor — Modo Jam
   Como Music Maker Jam: cada pista tiene varios loops que se
   prenden y apagan en vivo (entran en el compás siguiente);
   las partes (A, B, C…) guardan qué suena y con qué acordes;
   la canción se arma con partes o se graba en vivo.
   Usa los mismos estilos, generadores y sonidos del compositor.
   ========================================================= */
const $=id=>document.getElementById(id);

/* ------------------------- pistas ------------------------- */
const CHANNELS=[
  {id:'drums', icon:'🥁',c:'#9be59b',drum:true,send:.08,vol:.85},
  {id:'perc',  icon:'🪇',c:'#c7e86b',drum:true,send:.14,vol:.6},
  {id:'bass',  icon:'🎸',c:'#ff7a90',send:.03,vol:.85},
  {id:'comp',  icon:'🎹',c:'#7cc6fe',send:.22,vol:.62},
  {id:'pad',   icon:'☁️',c:'#b79cff',send:.38,vol:.42},
  {id:'melody',icon:'🎵',c:'#f2c14e',send:.28,vol:.8},
  {id:'arp',   icon:'✨',c:'#ffb37c',send:.32,vol:.5}
];
const CH=Object.fromEntries(CHANNELS.map(c=>[c.id,c]));
const CH_NAMES={drums:['Batería','Ударные'],perc:['Percusión','Перкуссия'],bass:['Bajo','Бас'],comp:['Acordes','Аккорды'],
  pad:['Colchón','Пэд'],melody:['Melodía','Мелодия'],arp:['Arpegios','Арпеджио']};

/* ---------------------- generadores de loops ---------------------- */
const is12=st=>Object.values(st.drums).some(l=>l.length===12);
const BEAT16='x...x...x...x...';
function lanesKeep(st,keys){const o={};for(const k in st.drums)if(keys.includes(k))o[k]=st.drums[k];return Object.keys(o).length?o:{K:is12(st)?'x.....x.....':BEAT16};}
function thin(l){const step=l.length===12?3:4;return l.split('').map((c,i)=>i%step===0?c:'.').join('');}
function drumGen(lanes,extra){
  return(song,st,seed)=>genDrums(song,Object.assign({},st,{drums:typeof lanes==='function'?lanes(st):lanes,fill:false,crash:false,rolls:false,jazzComp:false},extra||{}),seed);
}
const softer=(f,k)=>(song,st,seed)=>f(song,st,seed).map(e=>Object.assign(e,{v:e.v*k}));
function bassGen(pat){return(song,st,seed)=>genBass(song,Object.assign({},st,{bass:Object.assign({},st.bass,{pat:pat||st.bass.pat})}),seed);}
/* acordes: c = forma de tocar (null = la del estilo); shift = transporte; power = respetar acordes de quinta del estilo */
function compGen(c,o={}){
  return(song,st,seed)=>{
    const base=st.comp;const cc=c?Object.assign({inst:base.inst},c):base;
    if(c&&cc.type==='block'&&base.type==='power'&&o.power)cc.type='power';
    const ev=genComp(song,Object.assign({},st,{comp:cc}),seed);
    if(o.shift)for(const e of ev)e.p+=o.shift;
    if(o.vel)for(const e of ev)e.v*=o.vel;
    return ev;
  };
}
function melGen(type,shift){
  return(song,st,seed)=>{song.tracks.melody.type=type;const ev=genMelody(song,st,seed);if(shift)for(const e of ev)e.p+=shift;return ev;};
}
const shaker=st=>is12(st)?'xggxggxggxgg':'xgxgxgxgxgxgxgxg';

const LOOPS={
  drums:[
    {es:'Ritmo del estilo',ru:'Ритм стиля',gen:(song,st,seed)=>genDrums(song,st,seed)},
    {es:'Básico',ru:'Базовый',gen:drumGen(st=>lanesKeep(st,['K','S','C','H','R']))},
    {es:'Suave',ru:'Мягкий',gen:softer(drumGen(st=>{const o={};for(const k of ['K','H','R','P'])if(st.drums[k])o[k]=k==='K'?st.drums[k]:thin(st.drums[k]);return Object.keys(o).length?o:{K:BEAT16};}),.75)},
    {es:'Medio tiempo',ru:'Полутемп',gen:drumGen(st=>is12(st)?{K:'x...........',S:'......x.....',H:'x..x..x..x..'}:{K:'x.........x.....',S:'........X.......',H:'x.x.x.x.x.x.x.x.'})},
    {es:'Intenso',ru:'Мощный',gen:drumGen(st=>{const o=Object.assign({},st.drums);if(is12(st))o.H='xgxxgxxgxxgx';else{o.H='xgxgxgxgxgxgxgxg';if(!o.K)o.K=BEAT16;}delete o.O;return o;},{fill:true,crash:true})},
    {es:'Con redobles',ru:'С брейками',gen:(song,st,seed)=>genDrums(song,Object.assign({},st,{fill:true,crash:true,rolls:!is12(st)}),seed)},
    {es:'Sólo bombo',ru:'Только бочка',gen:drumGen(st=>lanesKeep(st,['K']))}
  ],
  perc:[
    {es:'Del estilo',ru:'Из стиля',gen:drumGen(st=>{const o={};for(const k in st.drums)if(!['K','S','H'].includes(k))o[k]=st.drums[k];return Object.keys(o).length?o:{P:shaker(st)};})},
    {es:'Shaker',ru:'Шейкер',gen:drumGen(st=>({P:shaker(st)}))},
    {es:'Palmas',ru:'Хлопки',gen:drumGen(st=>({C:is12(st)?'...x.....x..':'....x.......x...'}))},
    {es:'Güiro',ru:'Гуиро',gen:drumGen(st=>({G:is12(st)?'x.xx.xx.xx.x':'x.xxx.xxx.xxx.xx'}))},
    {es:'Clave (aro)',ru:'Клаве (римшот)',gen:drumGen(st=>({R:is12(st)?'x..x..x.x.x.':'x..x..x...x.x...'}))},
    {es:'Toms',ru:'Томы',gen:drumGen(st=>is12(st)?{T:'x.....x.....',M:'...x.....x.x'}:{T:'x.......x.....x.',M:'...x..x.....x...'})},
    {es:'Platillo ride',ru:'Райд',gen:drumGen(st=>({Y:is12(st)?'x..x..x..x..':'x.x.x.x.x.x.x.x.'}))}
  ],
  bass:[
    {es:'Del estilo',ru:'Из стиля',gen:bassGen(null)},
    {es:'Notas largas',ru:'Долгие ноты',gen:bassGen([[0,16,'R']])},
    {es:'Raíz y quinta',ru:'Тоника и квинта',gen:bassGen([[0,4,'R'],[4,4,'5'],[8,4,'R'],[12,4,'5']])},
    {es:'Corcheas',ru:'Восьмые',gen:bassGen([[0,2,'R'],[2,2,'R'],[4,2,'R'],[6,2,'R'],[8,2,'R'],[10,2,'R'],[12,2,'R'],[14,2,'8']])},
    {es:'Octavas',ru:'Октавы',gen:bassGen([[0,2,'R'],[2,2,'8'],[4,2,'R'],[6,2,'8'],[8,2,'R'],[10,2,'8'],[12,2,'R'],[14,2,'8']])},
    {es:'Sincopado',ru:'Синкопы',gen:bassGen([[0,3,'R'],[3,3,'R'],[6,2,'5'],[8,3,'R'],[11,3,'8'],[14,2,'A']])},
    {es:'Caminando',ru:'Шагающий',gen:bassGen([[0,4,'W'],[4,4,'W'],[8,4,'W'],[12,4,'W']])}
  ],
  comp:[
    {es:'Del estilo',ru:'Из стиля',gen:compGen(null)},
    {es:'Acordes largos',ru:'Долгие аккорды',gen:compGen({type:'block',hits:[[0,16,.75]],legato:1},{power:true})},
    {es:'Negras',ru:'Четверти',gen:compGen({type:'block',hits:[[0,2,.85],[4,2,.7],[8,2,.8],[12,2,.7]],legato:.8},{power:true})},
    {es:'Contratiempo',ru:'Офбит',gen:compGen({type:'block',hits:[[2,1,.85],[6,1,.85],[10,1,.85],[14,1,.85]],legato:.6},{power:true})},
    {es:'Rasgueo',ru:'Бой',gen:compGen({type:'strum',hits:[[0,2,.95],[3,1,.6],[4,2,.8],[6,2,.7],[8,2,.9],[11,1,.6],[12,2,.8],[14,2,.7]],legato:.85})},
    {es:'Síncopa',ru:'Синкопы',gen:compGen({type:'block',hits:[[0,3,.9],[3,3,.75],[6,2,.8],[8,3,.9],[11,3,.75],[14,2,.8]],legato:.8},{power:true})},
    {es:'Arpegio',ru:'Арпеджио',gen:compGen({type:'arp',grid:2,seq:[0,1,2,3,2,1]})}
  ],
  pad:[
    {es:'Colchón',ru:'Подложка',gen:compGen({type:'block',hits:[[0,16,.6]],legato:1.02})},
    {es:'Dos por compás',ru:'Два на такт',gen:compGen({type:'block',hits:[[0,8,.6],[8,8,.5]],legato:1})},
    {es:'Agudo',ru:'Высокий',gen:compGen({type:'block',hits:[[0,16,.55]],legato:1.02},{shift:12})},
    {es:'Grave',ru:'Низкий',gen:compGen({type:'block',hits:[[0,16,.6]],legato:1.02},{shift:-12})},
    {es:'Arpegio lento',ru:'Медленное арпеджио',gen:compGen({type:'arp',grid:4,seq:[0,1,2,3]})}
  ],
  melody:[0,5,3,6,7,8,9,11].map(i=>({es:MEL_TYPES[i].es,ru:MEL_TYPES[i].ru,gen:melGen(i)})),
  arp:[
    {es:'Sube',ru:'Вверх',gen:compGen({type:'arp',grid:2,seq:[0,1,2,3]},{shift:12})},
    {es:'Baja',ru:'Вниз',gen:compGen({type:'arp',grid:2,seq:[3,2,1,0]},{shift:12})},
    {es:'Rápido',ru:'Быстрое',gen:compGen({type:'arp',grid:1,seq:[0,1,2,3,2,1]},{shift:12,vel:.85})},
    {es:'Saltos',ru:'Скачки',gen:compGen({type:'arp',grid:2,seq:[0,2,1,3,0,3,1,2]},{shift:12})},
    {es:'Campanitas',ru:'Колокольчики',gen:compGen({type:'block',hits:[[0,4,.6],[6,2,.45],[10,4,.55]],legato:.9},{shift:12})},
    {es:'Contramelodía',ru:'Подголосок',gen:melGen(10)}
  ]
};

/* ------------------------- textos ------------------------- */
const JI18N={
  es:{
    subtitle:'Prendé, completá y combiná loops en vivo',back:'← Compositor',helpTitle:'Cómo se usa',
    help:[
      'Elegí un <b>estilo</b> y su <b>variante</b>: cada pista trae varios <b>loops</b> hechos con ese estilo.',
      'Tocá un loop para prenderlo y otra vez para apagarlo. Entra al empezar el <b>compás siguiente</b>, sin cortar la música.',
      'Las <b>partes</b> (A, B, C…) guardan qué loops suenan y sus <b>acordes</b>. Tocá una parte para pasar a ella mientras suena.',
      '🪄 <b>Completar</b> llena las pistas vacías de la parte; 🎲 <b>Sorpresa</b> la arma al azar; 🎲 en una pista crea versiones nuevas de sus loops.',
      'Con ⚙ cambiás el instrumento o tomás el ritmo de <b>otro estilo</b> para combinarlos.',
      'Ordená las partes en la <b>canción</b> o 🔴 <b>grabá</b> lo que tocás en vivo, y bajalo en MP3, WAV o MIDI.'
    ],
    sSetup:'Estilo, tonalidad y tempo',style:'Estilo',key:'Tonalidad',mode:'Modo',major:'Mayor',minor:'Menor',tempo:'Tempo',styleTempo:'Tempo del estilo',
    bank:'Sonidos',bankReal:'Grabados (realistas)',bankXG:'Estilo XG (años 90)',bankSynth:'Sintetizados',
    loading:'Cargando sonidos…',ready:'Sonidos grabados listos ✓',synthMode:'Sonido sintetizado',failed:'Algunos sonidos no cargaron: suena el sintetizador.',
    sJam:'Loops en vivo',part:'Parte',bars:'Compases',harmony:'Acordes de la parte',otherHarm:'Otros',dup:'Duplicar',del:'Borrar',clear:'Vaciar',addPart:'Nueva',
    instrument:'Instrumento',kit:'Batería',combine:'Ritmo de otro estilo (combinar)',sameStyle:'— el mismo estilo —',volume:'Volumen',newVer:'Versiones nuevas',
    mute:'Silenciar',solo:'Solo',settings:'Ajustes',
    play:'Tocar',stop:'Parar',complete:'Completar',surprise:'Sorpresa',rec:'Grabar',recOn:'Grabando',
    sSong:'Canción',songHint:'Tocá «+ A», «+ B»… para poner las partes en orden; tocá una de la lista para sacarla. Si la lista queda vacía se usan todas las partes en orden.',
    allParts:'(vacía: todas las partes en orden)',playSong:'Escuchar canción',clearSong:'Vaciar lista',
    recTake:'Grabación en vivo',nBars:'compases',playRec:'Escuchar',delRec:'Borrar',
    expFrom:'Qué exportar',fromSong:'La canción (lista de partes)',fromRec:'La grabación en vivo',ending:'Terminar con un acorde final',
    mp3:'Crear MP3',wav:'Crear WAV',midi:'Crear MIDI',download:'Descargar',share:'Enviar a otra app',
    shareNo:'Este navegador no puede enviar archivos: se descargó para que lo adjuntes a mano.',
    rendering:'Creando el audio…',encoding:'Codificando MP3…',mp3Fail:'No se pudo cargar el codificador MP3: se creó un WAV.',
    nothing:'No hay nada para exportar: prendé algunos loops.',toMelodico:'Terminar en Melódico (agregarle la melodía)',toVoz:'Grabar la voz (micrófono)',vozLink:'Voz',confirmStyle:'Cambiar de estilo borra la grabación en vivo. ¿Seguir?',
    footer:'Luis Fader Gran Compositor · Modo Jam'
  },
  ru:{
    subtitle:'Включай, дополняй и сочетай лупы вживую',back:'← Композитор',helpTitle:'Как пользоваться',
    help:[
      'Выбери <b>стиль</b> и его <b>вариант</b>: у каждой дорожки есть несколько <b>лупов</b> в этом стиле.',
      'Нажми на луп, чтобы включить его, и ещё раз — чтобы выключить. Он вступает со <b>следующего такта</b>, музыка не прерывается.',
      '<b>Части</b> (A, B, C…) запоминают, какие лупы звучат и какие <b>аккорды</b>. Нажми на часть, чтобы перейти к ней во время игры.',
      '🪄 <b>Дополнить</b> заполняет пустые дорожки части; 🎲 <b>Сюрприз</b> собирает её случайно; 🎲 на дорожке создаёт новые версии её лупов.',
      'Кнопкой ⚙ меняется инструмент или берётся ритм <b>другого стиля</b>, чтобы их сочетать.',
      'Расставь части в <b>песне</b> или 🔴 <b>запиши</b> игру вживую и скачай в MP3, WAV или MIDI.'
    ],
    sSetup:'Стиль, тональность и темп',style:'Стиль',key:'Тональность',mode:'Лад',major:'Мажор',minor:'Минор',tempo:'Темп',styleTempo:'Темп стиля',
    bank:'Звуки',bankReal:'Записанные (реалистичные)',bankXG:'Стиль XG (90-е)',bankSynth:'Синтезированные',
    loading:'Загрузка звуков…',ready:'Записанные звуки готовы ✓',synthMode:'Синтезированный звук',failed:'Часть звуков не загрузилась: звучит синтезатор.',
    sJam:'Лупы вживую',part:'Часть',bars:'Тактов',harmony:'Аккорды части',otherHarm:'Другие',dup:'Копия',del:'Удалить',clear:'Очистить',addPart:'Новая',
    instrument:'Инструмент',kit:'Ударные',combine:'Ритм другого стиля (сочетать)',sameStyle:'— тот же стиль —',volume:'Громкость',newVer:'Новые версии',
    mute:'Заглушить',solo:'Соло',settings:'Настройки',
    play:'Играть',stop:'Стоп',complete:'Дополнить',surprise:'Сюрприз',rec:'Запись',recOn:'Идёт запись',
    sSong:'Песня',songHint:'Нажимай «+ A», «+ B»…, чтобы расставить части по порядку; нажми на часть в списке, чтобы убрать её. Если список пуст, звучат все части по порядку.',
    allParts:'(пусто: все части по порядку)',playSong:'Слушать песню',clearSong:'Очистить список',
    recTake:'Живая запись',nBars:'тактов',playRec:'Слушать',delRec:'Удалить',
    expFrom:'Что экспортировать',fromSong:'Песню (список частей)',fromRec:'Живую запись',ending:'Закончить финальным аккордом',
    mp3:'Создать MP3',wav:'Создать WAV',midi:'Создать MIDI',download:'Скачать',share:'Отправить в приложение',
    shareNo:'Этот браузер не умеет отправлять файлы: файл скачан, прикрепи его вручную.',
    rendering:'Создаём аудио…',encoding:'Кодируем MP3…',mp3Fail:'Не удалось загрузить MP3-кодировщик: создан WAV.',
    nothing:'Нечего экспортировать: включи несколько лупов.',toMelodico:'Закончить в «Мелодике» (добавить мелодию)',toVoz:'Записать голос (микрофон)',vozLink:'Голос',confirmStyle:'Смена стиля удалит живую запись. Продолжить?',
    footer:'Luis Fader Gran Compositor · Режим джема'
  },
  en:{
    subtitle:'Switch on, complete and combine loops live',back:'← Composer',helpTitle:'How to use it',
    help:[
      'Choose a <b>style</b> and its <b>variant</b>: each track brings several <b>loops</b> made in that style.',
      'Tap a loop to switch it on and tap again to switch it off. It comes in at the start of the <b>next bar</b>, without stopping the music.',
      '<b>Parts</b> (A, B, C…) remember which loops are playing and their <b>chords</b>. Tap a part to jump to it while the music plays.',
      '🪄 <b>Complete</b> fills the empty tracks of the part; 🎲 <b>Surprise</b> builds it at random; 🎲 on a track creates new versions of its loops.',
      'With ⚙ you change the instrument or borrow the rhythm of <b>another style</b> to combine them.',
      'Put the parts in order in the <b>song</b> or 🔴 <b>record</b> what you play live, and download it as MP3, WAV or MIDI.'
    ],
    quickTitle:'Quick start',
    quick:[
      'Pick a <b>variant</b> at the top (for example {ej}).',
      'Press the <b>▶ Play</b> button at the bottom.',
      'Tap the boxes on the tracks (the <b>loops</b>) to switch sounds on and off: drums, bass, chords, melody…',
      'To try everything at once, press <b>🪄 Complete</b> or <b>🎲 Surprise</b>.',
      'When you like it, press <b>Create MP3</b> at the bottom to download your song. That’s all — have fun! 🎶'
    ],
    sSetup:'Style, key and tempo',style:'Style',key:'Key',mode:'Mode',major:'Major',minor:'Minor',tempo:'Tempo',styleTempo:'Style tempo',
    bank:'Sounds',bankReal:'Recorded (realistic)',bankXG:'XG style (90s)',bankSynth:'Synthesized',
    loading:'Loading sounds…',ready:'Recorded sounds ready ✓',synthMode:'Synthesized sound',failed:'Some sounds did not load: the synthesizer is playing.',
    sJam:'Live loops',part:'Part',bars:'Bars',harmony:'Chords of the part',otherHarm:'Others',dup:'Duplicate',del:'Delete',clear:'Clear',addPart:'New',
    instrument:'Instrument',kit:'Drums',combine:'Rhythm of another style (combine)',sameStyle:'— same style —',volume:'Volume',newVer:'New versions',
    mute:'Mute',solo:'Solo',settings:'Settings',
    play:'Play',stop:'Stop',complete:'Complete',surprise:'Surprise',rec:'Record',recOn:'Recording',
    sSong:'Song',songHint:'Tap «+ A», «+ B»… to put the parts in order; tap one in the list to remove it. If the list is empty, all parts play in order.',
    allParts:'(empty: all parts in order)',playSong:'Play song',clearSong:'Clear list',
    recTake:'Live recording',nBars:'bars',playRec:'Play',delRec:'Delete',
    expFrom:'What to export',fromSong:'The song (list of parts)',fromRec:'The live recording',ending:'End with a final chord',
    mp3:'Create MP3',wav:'Create WAV',midi:'Create MIDI',download:'Download',share:'Send to another app',
    shareNo:'This browser cannot send files: it was downloaded so you can attach it by hand.',
    rendering:'Creating the audio…',encoding:'Encoding MP3…',mp3Fail:'The MP3 encoder could not load: a WAV was created.',
    nothing:'Nothing to export: switch on some loops.',toMelodico:'Finish in Melódico (add the melody)',toVoz:'Record your voice (microphone)',vozLink:'Voice',confirmStyle:'Changing the style deletes the live recording. Continue?',
    footer:'Luis Fader Gran Compositor · Jam mode'
  },
  tr:{
    subtitle:'Döngüleri canlı aç, tamamla ve birleştir',back:'← Besteci',helpTitle:'Nasıl kullanılır',
    help:[
      'Bir <b>stil</b> ve onun <b>varyantını</b> seç: her kanalda o stille yapılmış birkaç <b>döngü (loop)</b> var.',
      'Bir döngüyü açmak için ona dokun, kapatmak için tekrar dokun. Müzik durmadan <b>bir sonraki ölçünün</b> başında girer.',
      '<b>Bölümler</b> (A, B, C…) hangi döngülerin çaldığını ve <b>akorlarını</b> hatırlar. Çalarken bir bölüme dokunarak ona geçebilirsin.',
      '🪄 <b>Tamamla</b> bölümün boş kanallarını doldurur; 🎲 <b>Sürpriz</b> bölümü rastgele kurar; bir kanaldaki 🎲 o kanalın döngülerinin yeni sürümlerini yaratır.',
      '⚙ ile enstrümanı değiştirebilir ya da <b>başka bir stilin</b> ritmini alıp birleştirebilirsin.',
      'Bölümleri <b>şarkı</b> listesinde sırala ya da 🔴 ile canlı çaldığını <b>kaydet</b>; sonra MP3, WAV veya MIDI olarak indir.'
    ],
    quickTitle:'Hızlı başlangıç',
    quick:[
      'Yukarıdan bir <b>varyant</b> seç (örneğin {ej}).',
      'Alttaki <b>▶ Çal</b> düğmesine bas.',
      'Kanallardaki kutucuklara (<b>döngülere</b>) dokunarak sesleri aç ve kapat: davul, bas, akorlar, melodi…',
      'Hepsini birden denemek için <b>🪄 Tamamla</b> ya da <b>🎲 Sürpriz</b> düğmesine bas.',
      'Beğendiğinde en alttaki <b>MP3 oluştur</b> ile şarkını indir. Hepsi bu kadar, iyi eğlenceler! 🎶'
    ],
    sSetup:'Stil, ton ve tempo',style:'Stil',key:'Ton',mode:'Mod',major:'Majör',minor:'Minör',tempo:'Tempo',styleTempo:'Stilin temposu',
    bank:'Sesler',bankReal:'Kayıtlı (gerçekçi)',bankXG:'XG tarzı (90’lar)',bankSynth:'Sentezlenmiş',
    loading:'Sesler yükleniyor…',ready:'Kayıtlı sesler hazır ✓',synthMode:'Sentezlenmiş ses',failed:'Bazı sesler yüklenemedi: sentezleyici çalıyor.',
    sJam:'Canlı döngüler',part:'Bölüm',bars:'Ölçü',harmony:'Bölümün akorları',otherHarm:'Diğerleri',dup:'Çoğalt',del:'Sil',clear:'Boşalt',addPart:'Yeni',
    instrument:'Enstrüman',kit:'Davul',combine:'Başka stilin ritmi (birleştir)',sameStyle:'— aynı stil —',volume:'Ses düzeyi',newVer:'Yeni sürümler',
    mute:'Sessiz',solo:'Solo',settings:'Ayarlar',
    play:'Çal',stop:'Durdur',complete:'Tamamla',surprise:'Sürpriz',rec:'Kaydet',recOn:'Kaydediliyor',
    sSong:'Şarkı',songHint:'Bölümleri sıraya koymak için «+ A», «+ B»… düğmelerine dokun; listeden çıkarmak için bir bölüme dokun. Liste boşsa tüm bölümler sırayla çalar.',
    allParts:'(boş: tüm bölümler sırayla)',playSong:'Şarkıyı dinle',clearSong:'Listeyi boşalt',
    recTake:'Canlı kayıt',nBars:'ölçü',playRec:'Dinle',delRec:'Sil',
    expFrom:'Ne dışa aktarılsın',fromSong:'Şarkı (bölüm listesi)',fromRec:'Canlı kayıt',ending:'Son bir akorla bitir',
    mp3:'MP3 oluştur',wav:'WAV oluştur',midi:'MIDI oluştur',download:'İndir',share:'Başka uygulamaya gönder',
    shareNo:'Bu tarayıcı dosya gönderemiyor: dosya indirildi, elle ekleyebilirsin.',
    rendering:'Ses oluşturuluyor…',encoding:'MP3 kodlanıyor…',mp3Fail:'MP3 kodlayıcı yüklenemedi: WAV oluşturuldu.',
    nothing:'Dışa aktarılacak bir şey yok: birkaç döngü aç.',toMelodico:'Melódico’da bitir (melodi ekle)',toVoz:'Sesini kaydet (mikrofon)',vozLink:'Ses',confirmStyle:'Stili değiştirmek canlı kaydı siler. Devam edilsin mi?',
    footer:'Luis Fader Gran Compositor · Jam modu'
  }
};

/* ------------------------- estado ------------------------- */
const LETTERS='ABCDEFGH';
/* Jam temático (jam.html?tema=…): limita los estilos y guarda su propia sesión */
const THEME_ID=(()=>{try{const t=new URLSearchParams(location.search).get('tema');return t&&JAM_THEMES[t]?t:'classic';}catch(e){return 'classic';}})();
const THEME=JAM_THEMES[THEME_ID];
const THEME_IDS=themeStyleIds(THEME);
const inTheme=id=>!THEME_IDS||THEME_IDS.includes(id);
const JAM_KEY='lfgc_jam'+(THEME_ID==='classic'?'':'_'+THEME_ID);
let J=loadJam()||newJam(THEME_IDS?THEME_IDS[0]:'ondedamore');
try{const dil=new URLSearchParams(location.search).get('dil');if(dil&&['es','ru','tr','en'].includes(dil))J.lang=dil;}catch(e){}
const T=k=>(JI18N[J.lang]||JI18N.es)[k]??(JI18N.es[k]??k);
/* turco: nombres de pistas, loops, instrumentos y baterías (se buscan por el nombre en español) */
const TRN={'Batería':'Davul','Percusión':'Perküsyon','Bajo':'Bas','Acordes':'Akorlar','Colchón':'Pad','Melodía':'Melodi','Arpegios':'Arpejler',
  'Ritmo del estilo':'Stilin ritmi','Básico':'Temel','Suave':'Yumuşak','Medio tiempo':'Yarım tempo','Intenso':'Yoğun','Con redobles':'Geçişli','Sólo bombo':'Sadece bas davul',
  'Del estilo':'Stilden','Shaker':'Shaker','Palmas':'El çırpma','Güiro':'Güiro','Clave (aro)':'Clave (rim)','Toms':'Tomlar','Platillo ride':'Ride zil',
  'Notas largas':'Uzun notalar','Raíz y quinta':'Kök ve beşli','Corcheas':'Sekizlikler','Octavas':'Oktavlar','Sincopado':'Senkoplu','Caminando':'Yürüyen',
  'Acordes largos':'Uzun akorlar','Negras':'Dörtlükler','Contratiempo':'Ters vuruş','Rasgueo':'Tarama','Síncopa':'Senkop','Arpegio':'Arpej',
  'Dos por compás':'Ölçüde iki','Agudo':'Tiz','Grave':'Pes','Arpegio lento':'Yavaş arpej',
  'Cantable':'Şarkı gibi','Gancho pegadizo':'Akılda kalan motif','En olas':'Dalga dalga','Pregunta y respuesta':'Soru-cevap','Sincopada':'Senkoplu',
  'Lírica (notas largas)':'Lirik (uzun notalar)','Rápida (corridas)':'Hızlı (pasajlar)','Aguda y brillante':'Tiz ve parlak','Grave y oscura':'Pes ve karanlık',
  'Sube':'Yukarı','Baja':'Aşağı','Rápido':'Hızlı','Saltos':'Sıçramalar','Campanitas':'Çıngıraklar','Contramelodía':'Karşı melodi',
  'Piano':'Piyano','Piano eléctrico':'Elektrikli piyano','Órgano':'Org','Cuerdas':'Yaylılar','Colchón (pad)':'Pad','Pad oscuro':'Karanlık pad','Sinte lead':'Synth lead',
  'Lead cuadrado':'Kare dalga lead','Guitarra criolla':'Klasik gitar','Guitarra acústica':'Akustik gitar','Guitarra limpia':'Temiz elektro gitar',
  'Guitarra distorsionada':'Distorsiyonlu gitar','Metales':'Nefesliler','Bandoneón':'Bandoneon','Flauta':'Flüt','Saxo':'Saksafon','Violín':'Keman',
  'Flauta dulce':'Blok flüt','Salterio':'Kanun (psalteryum)','Clavecín':'Klavsen','Guitarra portuguesa':'Portekiz gitarı','Campanas':'Çanlar','Caja de música':'Müzik kutusu',
  'Bajo eléctrico':'Elektro bas','Bajo con púa':'Penayla bas','Bajo sintetizado':'Synth bas','Bajo 808':'808 bas','Contrabajo':'Kontrbas','Trompeta':'Trompet',
  'Trombón':'Trombon','Acordeón / bayán':'Akordeon','Violonchelo':'Viyolonsel','Arpa':'Arp','Arpa celta':'Kelt arpı','Gusli':'Gusli','Coro':'Koro','Flauta de pan / zampoña':'Pan flütü','Silbato irlandés':'İrlanda düdüğü',
  'Gaita':'Gayda','Violín folk':'Halk kemanı','Armónica':'Mızıka','Vibráfono':'Vibrafon','Clarinete':'Klarnet','Obue':'Obua','Oboe':'Obua','Tuba':'Tuba','Bajo slap':'Slap bas','Bajo fretless':'Perdesiz bas',
  'Sintetizada':'Sentezlenmiş','Acústica':'Akustik','Acústica suave':'Yumuşak akustik','LinnDrum (años 80)':'LinnDrum (80’ler)','Electrónica':'Elektronik',
  'Electrónica dura':'Sert elektronik','KPR-77 (analógica)':'KPR-77 (analog)','FM (sintética)':'FM (sentetik)','Estilo XG estándar':'XG standart','Estilo XG sala':'XG oda',
  'Nu misterio turco':'Türk nu gizemi','Pop turco':'Türk popu','Arabesk turco':'Arabesk'};
/* inglés: igual que TRN (se busca por el nombre en español) */
const ENN={'Batería':'Drums','Percusión':'Percussion','Bajo':'Bass','Acordes':'Chords','Colchón':'Pad','Melodía':'Melody','Arpegios':'Arpeggios',
  'Ritmo del estilo':'Style rhythm','Básico':'Basic','Suave':'Soft','Medio tiempo':'Half time','Intenso':'Intense','Con redobles':'With fills','Sólo bombo':'Kick only',
  'Del estilo':'From the style','Shaker':'Shaker','Palmas':'Claps','Güiro':'Güiro','Clave (aro)':'Clave (rim)','Toms':'Toms','Platillo ride':'Ride cymbal',
  'Notas largas':'Long notes','Raíz y quinta':'Root and fifth','Corcheas':'Eighths','Octavas':'Octaves','Sincopado':'Syncopated','Caminando':'Walking',
  'Acordes largos':'Long chords','Negras':'Quarters','Contratiempo':'Offbeat','Rasgueo':'Strumming','Síncopa':'Syncopation','Arpegio':'Arpeggio',
  'Dos por compás':'Two per bar','Agudo':'High','Grave':'Low','Arpegio lento':'Slow arpeggio',
  'Cantable':'Singable','Gancho pegadizo':'Catchy hook','En olas':'In waves','Pregunta y respuesta':'Call and response','Sincopada':'Syncopated',
  'Lírica (notas largas)':'Lyrical (long notes)','Rápida (corridas)':'Fast (runs)','Aguda y brillante':'High and bright','Grave y oscura':'Low and dark',
  'Sube':'Rising','Baja':'Falling','Rápido':'Fast','Saltos':'Leaps','Campanitas':'Little bells','Contramelodía':'Countermelody',
  'Piano':'Piano','Piano eléctrico':'Electric piano','Órgano':'Organ','Cuerdas':'Strings','Colchón (pad)':'Pad','Pad oscuro':'Dark pad','Sinte lead':'Synth lead',
  'Lead cuadrado':'Square lead','Guitarra criolla':'Nylon guitar','Guitarra acústica':'Acoustic guitar','Guitarra limpia':'Clean electric guitar',
  'Guitarra distorsionada':'Distorted guitar','Metales':'Brass','Bandoneón':'Bandoneon','Flauta':'Flute','Saxo':'Sax','Violín':'Violin',
  'Flauta dulce':'Recorder','Salterio':'Dulcimer','Clavecín':'Harpsichord','Guitarra portuguesa':'Portuguese guitar','Campanas':'Bells','Caja de música':'Music box',
  'Bajo eléctrico':'Electric bass','Bajo con púa':'Picked bass','Bajo sintetizado':'Synth bass','Bajo 808':'808 bass','Contrabajo':'Double bass','Trompeta':'Trumpet',
  'Trombón':'Trombone','Acordeón / bayán':'Accordion','Violonchelo':'Cello','Arpa':'Harp','Arpa celta':'Celtic harp','Gusli':'Gusli','Coro':'Choir','Flauta de pan / zampoña':'Pan flute','Silbato irlandés':'Tin whistle',
  'Gaita':'Bagpipe','Violín folk':'Fiddle','Armónica':'Harmonica','Vibráfono':'Vibraphone','Clarinete':'Clarinet','Oboe':'Oboe','Tuba':'Tuba','Bajo slap':'Slap bass','Bajo fretless':'Fretless bass',
  'Sintetizada':'Synthesized','Acústica':'Acoustic','Acústica suave':'Soft acoustic','LinnDrum (años 80)':'LinnDrum (80s)','Electrónica':'Electronic',
  'Electrónica dura':'Hard electronic','KPR-77 (analógica)':'KPR-77 (analog)','FM (sintética)':'FM (synthetic)','Estilo XG estándar':'XG standard','Estilo XG sala':'XG room','CR-78 (vintage)':'CR-78 (vintage)',
  'Nu misterio turco':'Turkish nu mystery','Pop turco':'Turkish pop','Arabesk turco':'Turkish arabesk'};
const L2=a=>J.lang==='tr'?(TRN[a[0]]||a[0]):J.lang==='en'?(ENN[a[0]]||a[0]):a[J.lang==='ru'?1:0];
const nm=o=>J.lang==='tr'?(o.tr||TRN[o.es]||o.es):J.lang==='en'?(o.en||ENN[o.es]||o.es):J.lang==='ru'?o.ru:o.es;
/* lista de estilos con sus variantes (inspiradas en artistas y canciones) */
function styleOptions(cur,skip){
  return STYLES.filter(s=>!THEME_IDS||THEME_IDS.some(id=>baseId(id)===s.id)).map(s=>{
    const vs=variantsOf(s.id);
    if(!vs.length)return s.id===skip?'':`<option value="${s.id}"${s.id===cur?' selected':''}>${s.icon} ${nm(s)}</option>`;
    return`<optgroup label="${s.icon} ${nm(s)}">${vs.map((v,k)=>{const id=k?s.id+'~'+k:s.id;
      return id===skip||!inTheme(id)?'':`<option value="${id}"${id===cur?' selected':''}>${nm(s)} · ${vName(v)}</option>`;}).join('')}</optgroup>`;
  }).join('');
}
const vName=v=>J.lang==='tr'&&v.nt?v.nt:J.lang==='en'&&v.ne?v.ne:v.n;
function variantLabel(id){const v=variantsOf(id)[varIdx(id)];return v?vName(v):'';}
const instName=k=>L2(INST_NAMES[k]||[k,k]);

function styleDefaults(st){
  const elec=['e808','electro','lofi','boombap'].includes(st.kit);
  const pad=st.comp.inst==='strings'||st.comp.inst==='pad'?'choir':elec?'pad':'strings';
  const arp=st.kit==='lofi'?'vibraphone':elec?'musicBox':'harp';
  return{bass:st.bass.inst,comp:st.comp.inst,pad,melody:st.mel.inst,arp};
}
function newSeeds(){const s={};for(const c of CHANNELS)s[c.id]=LOOPS[c.id].map(()=>newSeed());return s;}
function mkPart(id,prog,loops){
  const p={id,prog:prog.slice(),bars:prog.length>4?Math.min(16,prog.length):4,loops:{}};
  for(const c of CHANNELS)p.loops[c.id]=loops[c.id]!=null?loops[c.id]:-1;return p;
}
function newJam(styleId,keep){
  const st=styleById(styleId);
  let lang='es';try{const s=JSON.parse(localStorage.getItem('lfgc_state'));if(s&&s.lang)lang=s.lang;}catch(e){}
  const j={v:1,lang:keep?keep.lang:lang,style:st.id,key:keep?keep.key:0,mode:st.mode,bpm:st.bpm,bank:keep?keep.bank:'real',
    kit:st.sampleKit||KIT_DEFAULT[st.kit]||'synth',inst:styleDefaults(st),vol:{},mute:{},solo:{},chStyle:{},seeds:newSeeds(),
    cur:0,song:[],rec:null,ending:keep?keep.ending:true};
  for(const c of CHANNELS){j.vol[c.id]=c.vol;j.mute[c.id]=false;j.solo[c.id]=false;j.chStyle[c.id]='';}
  if(st.trackVol){if(st.trackVol.melody!=null)j.vol.melody=st.trackVol.melody;if(st.trackVol.comp!=null)j.vol.comp=st.trackVol.comp;}
  const P=st.progs;
  j.parts=[
    mkPart('A',P[0],{drums:0,bass:0,comp:0}),
    mkPart('B',P[1%P.length],{drums:0,perc:0,bass:0,comp:0,melody:0}),
    mkPart('C',P[2%P.length],{drums:4,perc:1,bass:3,comp:0,pad:0,melody:1,arp:0}),
    mkPart('D',P[0],{drums:6,pad:0,arp:4,melody:4})
  ];
  return j;
}
function saveJam(){try{localStorage.setItem(JAM_KEY,JSON.stringify(J));}catch(e){}}
function loadJam(){
  try{
    const j=JSON.parse(localStorage.getItem(JAM_KEY));
    if(!j||j.v!==1||!validStyle(j.style)||!inTheme(j.style)||!j.parts||!j.parts.length)return null;
    for(const c of CHANNELS){
      if(!j.seeds[c.id]||j.seeds[c.id].length!==LOOPS[c.id].length)j.seeds[c.id]=LOOPS[c.id].map(()=>newSeed());
      if(j.vol[c.id]==null)j.vol[c.id]=c.vol;
      for(const p of j.parts)if(p.loops[c.id]==null||p.loops[c.id]>=LOOPS[c.id].length)p.loops[c.id]=-1;
    }
    j.cur=Math.min(j.cur|0,j.parts.length-1);
    return j;
  }catch(e){return null;}
}
const curPart=()=>J.parts[J.cur];

/* estilo de una pista: con «combinar» toma el ritmo de otro estilo,
   pero la armonía y el swing siguen siendo los del estilo principal */
function chStyle(ch){
  const base=styleById(J.style);const id=J.chStyle[ch];
  if(!id||id===base.id)return base;
  return Object.assign({},styleById(id),{flavor:base.flavor,progs:base.progs,swing:base.swing,mode:base.mode,tri:base.tri});
}

/* eventos de un loop, repartidos por compás (con caché) */
const CACHE=new Map();
function loopBars(part,ch,li,seed){
  if(seed==null)seed=J.seeds[ch][li];
  const key=[ch,li,seed,J.chStyle[ch],J.style,J.key,J.mode,J.bpm,part.bars,part.prog.join(',')].join('|');
  let b=CACHE.get(key);if(b)return b;
  const song={style:J.style,key:J.key,mode:J.mode,bpm:J.bpm,bars:part.bars,prog:part.prog,tracks:{melody:{type:0,seed}}};
  let ev=[];try{ev=LOOPS[ch][li].gen(song,chStyle(ch),seed);}catch(e){console.warn('loop',ch,li,e);}
  b=Array.from({length:part.bars},()=>[]);
  for(const e of ev){const k=Math.floor(e.t/16+1e-9);if(k>=0&&k<part.bars)b[k].push(Object.assign({},e,{t:e.t-k*16}));}
  if(CACHE.size>800)CACHE.clear();
  CACHE.set(key,b);return b;
}

/* acorde final (para terminar la canción) */
function endingEvents(snap){
  const st=styleById(J.style);const song={key:J.key,mode:J.mode};
  const tonic=chordInfo(song,J.mode==='major'?'I':'i',st);const v=voicing(tonic,null,false);
  const out=[];const on=ch=>snap&&snap[ch]>=0;
  if(on('comp'))for(const p of v)out.push({ch:'comp',e:{t:0,d:14,p,v:.8}});
  if(on('pad'))for(const p of v)out.push({ch:'pad',e:{t:0,d:20,p,v:.6}});
  if(on('arp'))out.push({ch:'arp',e:{t:0,d:12,p:v[v.length-1]+12,v:.6}});
  if(on('bass'))out.push({ch:'bass',e:{t:0,d:14,p:bassRoot(tonic.rootPc),v:1}});
  if(on('melody'))out.push({ch:'melody',e:{t:0,d:12,p:nearestWithPc(st.mel.oct,J.key,st.mel.oct-7,st.mel.oct+7),v:.85}});
  if(on('drums')||on('perc'))out.push({ch:'drums',e:{t:0,k:'K',v:1}},{ch:'drums',e:{t:0,k:'Cr',v:1}});
  if(!out.length)for(const p of v)out.push({ch:'comp',e:{t:0,d:14,p,v:.8}});
  return out;
}

/* ------------------------- audio ------------------------- */
SOUND.bank=J.bank;
function buildJamGraph(ctx){
  const master=ctx.createGain();master.gain.value=.62;
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=2.5;comp.knee.value=8;comp.attack.value=.01;comp.release.value=.25;
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
  const out=ctx.createGain();out.gain.value=.9;
  master.connect(comp);comp.connect(lim);lim.connect(out);out.connect(ctx.destination);
  const rev=ctx.createConvolver();rev.buffer=makeImpulse(ctx,2.2,2.6);const rg=ctx.createGain();rg.gain.value=.7;rev.connect(rg);rg.connect(master);
  const ch={};
  for(const c of CHANNELS){const g=ctx.createGain();g.connect(master);const s=ctx.createGain();s.gain.value=c.send;g.connect(s);s.connect(rev);ch[c.id]=g;}
  return{ch};
}
function applyJamMix(graph){
  const solo=CHANNELS.some(c=>J.solo[c.id]);
  for(const c of CHANNELS){const off=J.mute[c.id]||(solo&&!J.solo[c.id]);graph.ch[c.id].gain.value=off?0:J.vol[c.id];}
}
function fire(ctx,graph,ch,e,when,sp){
  const out=graph.ch[ch];
  if(CH[ch].drum){if(!playDrumSample(ctx,out,e.k,when,e.v,J.kit))playDrum(ctx,out,e.k,when,e.v,chStyle(ch).kit);}
  else playNote(ctx,out,J.inst[ch],e.p,when,e.d*sp,e.v);
}

/* carga de sonidos grabados */
let loadSerial=0;
function loadAll(){
  if(!isSampled()){setStatus('synthMode','');return Promise.resolve(true);}
  const my=++loadSerial;const B=curBank();
  const keys=[...new Set(CHANNELS.filter(c=>!c.drum).map(c=>J.inst[c.id]))].filter(k=>B.data&&B.data.inst[SAMPLE_ALIAS[k]||k]);
  setStatus('loading','busy');
  return Promise.all([...keys.map(loadInstrument),loadKit(J.kit)]).then(r=>{
    if(my!==loadSerial)return;
    const ok=r.every(x=>x!==false);setStatus(ok?'ready':'failed',ok?'ok':'');return ok;
  });
}
function setStatus(k,cls){const el=$('soundStatus');el.textContent=T(k);el.className='soundStatus '+(cls||'');el.dataset.k=k;}

/* ------------------------- reproductor ------------------------- */
const JP={ctx:null,graph:null,playing:false,mode:'jam',timer:null,nextT:0,bar:0,partId:null,list:null,pos:0,marks:[],stopAt:0,shown:null};
function ensureCtx(){
  if(!JP.ctx){const AC=window.AudioContext||window.webkitAudioContext;
    try{JP.ctx=new AC({latencyHint:'interactive'});}catch(e){JP.ctx=new AC();}
    JP.graph=buildJamGraph(JP.ctx);}
  if(JP.ctx.state==='suspended')JP.ctx.resume();
}
/* mode: 'jam' (parte actual en bucle) · 'list' (canción o grabación) */
function startPlay(mode,list){
  ensureCtx();stopTimers();
  JP.mode=mode;JP.list=list||null;JP.pos=0;JP.bar=0;JP.partId=curPart().id;JP.marks=[];JP.stopAt=0;JP.shown=null;
  JP.nextT=JP.ctx.currentTime+.12;JP.playing=true;applyJamMix(JP.graph);
  JP.timer=setInterval(tick,25);tick();requestAnimationFrame(uiLoop);
  renderTransport();
}
function stopTimers(){clearInterval(JP.timer);JP.timer=null;}
function stopPlay(){
  stopTimers();const was=JP.playing;JP.playing=false;
  if(J.recording){J.recording=false;saveJam();renderRec();}
  if(JP.ctx&&JP.graph&&was){
    const old=JP.graph,t=JP.ctx.currentTime;
    for(const k in old.ch)old.ch[k].gain.setTargetAtTime(0,t,.03);
    setTimeout(()=>{try{for(const k in old.ch)old.ch[k].disconnect();}catch(e){}},400);
    JP.graph=buildJamGraph(JP.ctx);
  }
  JP.shown=null;renderTransport();renderLive(null);
}
function tick(){
  const ctx=JP.ctx;const ahead=ctx.currentTime+(document.hidden?1.5:.3);
  if(JP.stopAt){if(ctx.currentTime>JP.stopAt)stopPlay();return;}
  let guard=0;
  while(JP.playing&&!JP.stopAt&&JP.nextT<ahead&&guard++<64)scheduleBar();
}
function playBar(part,bar,snap,seeds,when){
  const sp=60/J.bpm/4;
  for(const c of CHANNELS){
    const li=snap[c.id];if(li==null||li<0)continue;
    const bucket=loopBars(part,c.id,li,seeds&&seeds[c.id])[bar];
    for(const e of bucket)fire(JP.ctx,JP.graph,c.id,e,when+e.t*sp,sp);
  }
}
function scheduleBar(){
  const sp=60/J.bpm/4;const when=JP.nextT;
  if(JP.mode==='jam'){
    const part=curPart();
    if(part.id!==JP.partId){JP.partId=part.id;JP.bar=0;}   // cambio de parte: entra en este compás
    const bar=JP.bar%part.bars;const snap=Object.assign({},part.loops);
    playBar(part,bar,snap,null,when);
    JP.marks.push({t:when,partId:part.id,bar,bars:part.bars,snap});
    if(J.recording&&J.rec&&J.rec.length<512){
      const seeds={};for(const c of CHANNELS)if(snap[c.id]>=0)seeds[c.id]=J.seeds[c.id][snap[c.id]];
      J.rec.push({part:{id:part.id,bars:part.bars,prog:part.prog.slice()},bar,snap,seeds});
    }
    JP.bar=(bar+1)%part.bars;
  }else{
    const list=JP.list;
    if(JP.pos>=list.length){
      const last=list[list.length-1];
      if(J.ending&&last)for(const x of endingEvents(last.snap))fire(JP.ctx,JP.graph,x.ch,x.e,when,sp);
      JP.stopAt=when+(J.ending?32*sp:0)+.4;return;
    }
    const it=list[JP.pos];
    playBar(it.part,it.bar,it.snap,it.seeds,when);
    JP.marks.push({t:when,partId:it.part.id,bar:it.bar,bars:it.part.bars,snap:it.snap,pos:JP.pos});
    JP.pos++;
  }
  JP.nextT+=16*sp;
}
function uiLoop(){
  if(!JP.playing)return;
  const now=JP.ctx.currentTime;
  while(JP.marks.length>1&&JP.marks[1].t<=now)JP.marks.shift();
  const m=JP.marks[0];
  if(m&&m.t<=now&&m!==JP.shown){JP.shown=m;renderLive(m);}
  requestAnimationFrame(uiLoop);
}

/* lista de compases de la canción o de la grabación */
function songList(){
  const ids=J.song.length?J.song:J.parts.map(p=>p.id);const out=[];
  for(const id of ids){const p=J.parts.find(x=>x.id===id);if(!p)continue;for(let b=0;b<p.bars;b++)out.push({part:p,bar:b,snap:p.loops});}
  return out;
}
function exportList(){return($('expSrc').value==='rec'&&J.rec&&J.rec.length)?J.rec:songList();}

/* ------------------------- interfaz ------------------------- */
function applyLang(){
  document.documentElement.lang=J.lang;document.title='Luis Fader Jam · '+nm(THEME);$('themeName').textContent=THEME.icon+' '+nm(THEME);
  $('jamThemes').innerHTML=Object.keys(JAM_THEMES).map(k=>`<option value="${k}"${k===THEME_ID?' selected':''}>${JAM_THEMES[k].icon} ${nm(JAM_THEMES[k])}</option>`).join('');
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=T(el.dataset.i);});
  $('helpSteps').innerHTML=T('help').map(h=>`<li>${h}</li>`).join('');
  const q=(J.lang==='tr'||J.lang==='en')&&JI18N[J.lang].quick;$('quick').hidden=!q;
  if(q){$('quickTitle').textContent='👋 '+JI18N[J.lang].quickTitle;const or=J.lang==='en'?'or':'ya da';const ej=THEME_ID==='turca'?`<b>Tarkın</b>, <b>Bengi</b>, <b>meNgo</b> ${or} <b>Orhan Gencebey</b>`:`<b>meNgo</b>, <b>Barış Mango</b> ${or} <b>Cezalı</b>`;$('quickSteps').innerHTML=q.map(h=>`<li>${h.replace('{ej}',ej)}</li>`).join('');}
  const langs=THEME.langs||['es','ru'];
  document.querySelectorAll('.lang button').forEach(b=>{b.hidden=!langs.includes(b.dataset.lang);b.classList.toggle('on',b.dataset.lang===J.lang);});
  if($('soundStatus').dataset.k)setStatus($('soundStatus').dataset.k,$('soundStatus').className.replace('soundStatus','').trim());
  renderSetup();renderAll();
}
function renderAll(){renderParts();renderPartEdit();renderBeats();renderRows();renderSong();renderRec();renderTransport();}

function renderSetup(){
  $('style').innerHTML=styleOptions(J.style,null);
  $('style').value=J.style;
  $('varRef').textContent=(()=>{const v=variantsOf(J.style)[varIdx(J.style)];return v?'✨ '+vName(v)+' — '+(J.lang==='tr'&&v.tr?v.tr:J.lang==='en'&&v.en?v.en:v.ref):'';})();
  $('key').innerHTML=(KEY_NAMES[J.lang]||KEY_NAMES.es).map((n,i)=>`<option value="${i}">${J.lang==='en'?NOTE_NAMES[i]:n+' ('+NOTE_NAMES[i]+')'}</option>`).join('');
  $('key').value=J.key;$('mode').value=J.mode;$('bpm').value=J.bpm;$('bpmVal').textContent=J.bpm;$('bank').value=J.bank;$('ending').checked=J.ending;
}

function chordNames(prog){const st=styleById(J.style);return prog.map(id=>chordInfo({key:J.key,mode:J.mode},id,st).name);}
function renderParts(){
  const playing=JP.playing&&JP.shown?JP.shown.partId:null;
  $('parts').innerHTML=J.parts.map((p,i)=>{
    const n=CHANNELS.filter(c=>p.loops[c.id]>=0).length;
    return `<button type="button" class="part${i===J.cur?' sel':''}${p.id===playing?' playing':''}" data-i="${i}">${p.id}<small>${n} · ${p.bars}</small></button>`;
  }).join('')+(J.parts.length<LETTERS.length?`<button type="button" class="part add" id="addPart">＋<small>${T('addPart')}</small></button>`:'');
}
function progOptions(){
  const st=styleById(J.style);
  const conv=p=>st.mode===J.mode?p.slice():p.map(id=>(J.mode==='minor'?MODE_MAP.toMinor:MODE_MAP.toMajor)[id]||(J.mode==='minor'?'i':'I'));
  return st.progs.map(conv);
}
function renderPartEdit(){
  const p=curPart();const opts=progOptions();const cur=p.prog.join(',');
  let html=`<div class="peHead"><b>${T('part')} ${p.id}</b>
    <label class="inline">${T('bars')} <select id="peBars">${[2,4,8,12,16].map(b=>`<option${b===p.bars?' selected':''}>${b}</option>`).join('')}</select></label>
    <button type="button" class="ghost sm" id="peDup">📋 ${T('dup')}</button>
    <button type="button" class="ghost sm" id="peClear">🧹 ${T('clear')}</button>
    ${J.parts.length>1?`<button type="button" class="ghost sm" id="peDel">🗑 ${T('del')}</button>`:''}</div>
    <div class="peLbl">${T('harmony')}</div><div class="harm">`;
  html+=opts.map((o,i)=>`<button type="button" class="${o.join(',')===cur?'on':''}" data-prog="${i}">${chordNames(o).join(' · ')}</button>`).join('');
  const custom=!opts.some(o=>o.join(',')===cur);
  if(custom)html+=`<button type="button" class="on" disabled>${chordNames(p.prog).join(' · ')}</button>`;
  html+=`<button type="button" data-prog="rand">🎲 ${T('otherHarm')}</button></div>`;
  $('partEdit').innerHTML=html;
}
function renderBeats(){
  const m=JP.playing?JP.shown:null;const bars=m?m.bars:curPart().bars;
  $('beats').innerHTML=Array.from({length:bars},(_,i)=>`<i class="${m&&i===m.bar?'on':''}${m&&i<m.bar?' past':''}"></i>`).join('');
}
function renderRows(){
  const p=curPart();
  $('rows').innerHTML=CHANNELS.map(c=>{
    const open=openSet.has(c.id);
    const pads=LOOPS[c.id].map((L,i)=>`<button type="button" class="pad${p.loops[c.id]===i?' on':''}" data-ch="${c.id}" data-li="${i}"><span class="n">${i+1}</span>${nm(L)}</button>`).join('');
    let set='';
    if(open){
      const sel=c.drum
        ?(c.id==='drums'?`<label>${T('kit')}<select data-set="kit">${Object.keys(DRUM_KITS).map(k=>`<option value="${k}"${k===J.kit?' selected':''}>${L2(DRUM_KITS[k])}</option>`).join('')}</select></label>`:'')
        :`<label>${T('instrument')}<select data-set="inst">${(c.id==='bass'?BASSES:MELODIC).map(k=>`<option value="${k}"${k===J.inst[c.id]?' selected':''}>${instName(k)}</option>`).join('')}</select></label>`;
      set=`<div class="rset">${sel}
        <label>${T('combine')}<select data-set="style"><option value="">${T('sameStyle')}</option>${styleOptions(J.chStyle[c.id],J.style)}</select></label>
        <label>${T('volume')}<input type="range" min="0" max="1.2" step="0.01" value="${J.vol[c.id]}" data-set="vol"></label></div>`;
    }
    return `<div class="row${open?' open':''}" style="--c:${c.c}" data-ch="${c.id}">
      <div class="rh"><span class="ico">${c.icon}</span><b>${L2(CH_NAMES[c.id])}${J.chStyle[c.id]?` <small>· ${styleById(J.chStyle[c.id]).icon} ${variantLabel(J.chStyle[c.id])}</small>`:''}</b>
        <button type="button" class="m${J.mute[c.id]?' on':''}" data-act="mute" title="${T('mute')}">M</button>
        <button type="button" class="s${J.solo[c.id]?' on':''}" data-act="solo" title="${T('solo')}">S</button>
        <button type="button" data-act="dice" title="${T('newVer')}">🎲</button>
        <button type="button" class="g${open?' on':''}" data-act="gear" title="${T('settings')}">⚙</button></div>
      <div class="pads">${pads}</div>${set}</div>`;
  }).join('');
  if(JP.playing&&JP.shown)renderLive(JP.shown);
}
const openSet=new Set();

/* lo que suena ahora: parte, compás y loops que ya entraron */
function renderLive(m){
  document.querySelectorAll('.part[data-i]').forEach(b=>b.classList.toggle('playing',!!m&&J.parts[+b.dataset.i]&&J.parts[+b.dataset.i].id===m.partId));
  renderBeats();
  const same=m&&m.partId===curPart().id;
  document.querySelectorAll('.pad').forEach(b=>{
    const ch=b.dataset.ch,li=+b.dataset.li;
    const live=!!(same&&m.snap[ch]===li);
    b.classList.toggle('live',live);
    b.classList.toggle('wait',!!(JP.playing&&b.classList.contains('on')&&!live&&JP.mode==='jam'));
  });
  document.querySelectorAll('#songList .sp').forEach(b=>b.classList.remove('playing'));
  if(m&&m.pos!=null&&JP.list!==J.rec){
    // ubica en qué parte de la lista va
    let acc=0;const ids=J.song;for(let i=0;i<ids.length;i++){const p=J.parts.find(x=>x.id===ids[i]);if(!p)continue;if(m.pos<acc+p.bars){const el=document.querySelector(`#songList .sp[data-i="${i}"]`);if(el)el.classList.add('playing');break;}acc+=p.bars;}
  }
}
function renderTransport(){
  $('play').classList.toggle('on',JP.playing);$('playIco').textContent=JP.playing?'■':'▶';$('playTxt').textContent=T(JP.playing?'stop':'play');
  $('rec').classList.toggle('on',!!J.recording);$('recTxt').textContent=T(J.recording?'recOn':'rec');
}
function renderSong(){
  $('songAdd').innerHTML=J.parts.map(p=>`<button type="button" class="ghost sm" data-add="${p.id}">+ ${p.id}</button>`).join('');
  $('songList').innerHTML=J.song.length?J.song.map((id,i)=>`<button type="button" class="sp" data-i="${i}">${id}</button>`).join(''):`<span class="hint">${T('allParts')}</span>`;
}
function renderRec(){
  const has=J.rec&&J.rec.length;
  $('recBox').hidden=!has&&!J.recording;
  $('recLen').textContent=`${J.rec?J.rec.length:0} ${T('nBars')}`;
  $('srcWrap').hidden=!has;if(!has)$('expSrc').value='song';
}

/* ------------------------- acciones ------------------------- */
function changed(full){CACHE.size>800&&CACHE.clear();saveJam();if(full)renderAll();}

$('parts').addEventListener('click',e=>{
  const b=e.target.closest('.part');if(!b)return;
  if(b.id==='addPart'){
    const used=new Set(J.parts.map(p=>p.id));const id=[...LETTERS].find(l=>!used.has(l));if(!id)return;
    const src=curPart();const p=mkPart(id,src.prog,{});p.bars=src.bars;
    J.parts.push(p);J.cur=J.parts.length-1;
  }else J.cur=+b.dataset.i;
  if(JP.playing&&JP.mode!=='jam'){JP.mode='jam';JP.list=null;JP.stopAt=0;JP.bar=0;JP.partId=null;}
  changed(true);
});
$('partEdit').addEventListener('click',e=>{
  const p=curPart();const t=e.target.closest('button');if(!t)return;
  if(t.dataset.prog!=null){
    if(t.dataset.prog==='rand'){
      const m=J.mode,tonic=m==='major'?'I':'i';const out=[tonic];
      while(out.length<4){const o=MARKOV[m][out[out.length-1]]||[tonic];out.push(o[Math.floor(Math.random()*o.length)]);}
      p.prog=out;
    }else p.prog=progOptions()[+t.dataset.prog];
    if(p.bars<p.prog.length&&p.prog.length<=16)p.bars=p.prog.length;
    changed(true);return;
  }
  if(t.id==='peDup'&&J.parts.length<LETTERS.length){
    const used=new Set(J.parts.map(x=>x.id));const id=[...LETTERS].find(l=>!used.has(l));
    const c=JSON.parse(JSON.stringify(p));c.id=id;J.parts.splice(J.cur+1,0,c);J.cur++;changed(true);
  }else if(t.id==='peClear'){for(const c of CHANNELS)p.loops[c.id]=-1;changed(true);}
  else if(t.id==='peDel'&&J.parts.length>1){
    J.song=J.song.filter(id=>id!==p.id);J.parts.splice(J.cur,1);J.cur=Math.max(0,J.cur-1);changed(true);
  }
});
$('partEdit').addEventListener('change',e=>{if(e.target.id==='peBars'){curPart().bars=+e.target.value;changed(true);}});

$('rows').addEventListener('click',e=>{
  const pad=e.target.closest('.pad');
  if(pad){
    const p=curPart(),ch=pad.dataset.ch,li=+pad.dataset.li;
    p.loops[ch]=p.loops[ch]===li?-1:li;
    document.querySelectorAll(`.pad[data-ch="${ch}"]`).forEach(b=>b.classList.toggle('on',p.loops[ch]===+b.dataset.li));
    saveJam();renderParts();
    if(!JP.playing)startPlay('jam');else if(JP.shown)renderLive(JP.shown);
    return;
  }
  const btn=e.target.closest('[data-act]');if(!btn)return;
  const ch=btn.closest('.row').dataset.ch;const act=btn.dataset.act;
  if(act==='mute')J.mute[ch]=!J.mute[ch];
  else if(act==='solo')J.solo[ch]=!J.solo[ch];
  else if(act==='dice')J.seeds[ch]=LOOPS[ch].map(()=>newSeed());
  else if(act==='gear'){openSet.has(ch)?openSet.delete(ch):openSet.add(ch);}
  if(JP.graph)applyJamMix(JP.graph);
  saveJam();renderRows();
});
$('rows').addEventListener('input',e=>{
  if(e.target.dataset.set!=='vol')return;const ch=e.target.closest('.row').dataset.ch;
  J.vol[ch]=+e.target.value;if(JP.graph)applyJamMix(JP.graph);saveJam();
});
$('rows').addEventListener('change',e=>{
  const s=e.target.dataset.set;if(!s||s==='vol')return;const ch=e.target.closest('.row').dataset.ch;
  if(s==='inst'){J.inst[ch]=e.target.value;loadAll();}
  else if(s==='kit'){J.kit=e.target.value;loadAll();}
  else if(s==='style'){J.chStyle[ch]=e.target.value;}
  saveJam();renderRows();
});

/* completar: llena las pistas vacías (las básicas siempre, el resto a veces) */
function completePart(p){
  const base=['drums','bass','comp'];const r=Math.random;
  for(const c of CHANNELS){
    if(p.loops[c.id]>=0)continue;
    if(base.includes(c.id)||r()<.55)p.loops[c.id]=c.id==='drums'&&r()<.5?0:Math.floor(r()*LOOPS[c.id].length);
  }
  if(p.loops.melody<0&&p.loops.arp<0)p.loops.melody=Math.floor(r()*LOOPS.melody.length);
}
$('complete').addEventListener('click',()=>{completePart(curPart());changed(true);if(!JP.playing)startPlay('jam');});
$('surprise').addEventListener('click',()=>{
  const p=curPart();for(const c of CHANNELS)p.loops[c.id]=-1;completePart(p);changed(true);if(!JP.playing)startPlay('jam');
});
$('play').addEventListener('click',()=>{if(JP.playing)stopPlay();else{loadAll();startPlay('jam');}});
$('rec').addEventListener('click',()=>{
  if(J.recording){J.recording=false;saveJam();renderTransport();renderRec();return;}
  J.rec=[];J.recording=true;
  if(!JP.playing||JP.mode!=='jam'){loadAll();startPlay('jam');}
  renderTransport();renderRec();
});

/* canción */
$('songAdd').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;J.song.push(b.dataset.add);saveJam();renderSong();});
$('songList').addEventListener('click',e=>{const b=e.target.closest('.sp');if(!b)return;J.song.splice(+b.dataset.i,1);saveJam();renderSong();});
$('clearSong').addEventListener('click',()=>{J.song=[];saveJam();renderSong();});
$('playSong').addEventListener('click',()=>{if(JP.playing)stopPlay();loadAll();const l=songList();if(l.length)startPlay('list',l);});
$('playRec').addEventListener('click',()=>{if(JP.playing)stopPlay();if(J.rec&&J.rec.length){loadAll();startPlay('list',J.rec);}});
$('delRec').addEventListener('click',()=>{J.rec=null;J.recording=false;saveJam();renderRec();renderTransport();});
$('ending').addEventListener('change',e=>{J.ending=e.target.checked;saveJam();});

/* cambiar de Jam temático (cada uno es su propia página) */
$('jamThemes').addEventListener('change',e=>{location.href=jamUrl(e.target.value);});

/* ajustes generales */
$('style').addEventListener('change',e=>{
  if(J.rec&&J.rec.length&&!confirm(T('confirmStyle'))){e.target.value=J.style;return;}
  const keep=J;J=newJam(e.target.value,keep);J.recording=false;CACHE.clear();
  saveJam();renderSetup();renderAll();loadAll();
});
$('key').addEventListener('change',e=>{J.key=+e.target.value;changed(true);});
$('mode').addEventListener('change',e=>{
  const nmode=e.target.value;if(nmode===J.mode)return;
  const map=nmode==='minor'?MODE_MAP.toMinor:MODE_MAP.toMajor;
  for(const p of J.parts)p.prog=p.prog.map(id=>map[id]||(nmode==='minor'?'i':'I'));
  J.mode=nmode;changed(true);
});
let bpmTimer=null;
function setBpm(v){J.bpm=Math.max(50,Math.min(200,Math.round(v)));$('bpm').value=J.bpm;$('bpmVal').textContent=J.bpm;clearTimeout(bpmTimer);bpmTimer=setTimeout(()=>changed(false),150);}
$('bpm').addEventListener('input',e=>setBpm(+e.target.value));
$('bpmDown').addEventListener('click',()=>setBpm(J.bpm-2));
$('bpmUp').addEventListener('click',()=>setBpm(J.bpm+2));
$('bpmReset').addEventListener('click',()=>setBpm(styleById(J.style).bpm));
$('bank').addEventListener('change',e=>{J.bank=e.target.value;SOUND.bank=J.bank;saveJam();loadAll();});
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{J.lang=b.dataset.lang;saveJam();applyLang();}));

/* ------------------------- exportación ------------------------- */
function progress(show,frac,text){$('progress').hidden=!show;if(!show)return;$('progBar').style.width=Math.round(frac*100)+'%';$('progText').textContent=text||'';}
function fileBase(){const st=styleById(J.style);return('LuisFader-Jam-'+st.es+'-'+variantLabel(J.style)).replace(/[^\p{L}\p{N}]+/gu,'-').replace(/-+$/,'');}
function listEvents(list){
  const out=[];
  list.forEach((it,i)=>{
    for(const c of CHANNELS){const li=it.snap[c.id];if(li==null||li<0)continue;
      for(const e of loopBars(it.part,c.id,li,it.seeds&&it.seeds[c.id])[it.bar])out.push({ch:c.id,e,abs:i*16+e.t});}
  });
  if(J.ending&&list.length)for(const x of endingEvents(list[list.length-1].snap))out.push({ch:x.ch,e:x.e,abs:list.length*16});
  return out;
}
function hasNotes(list){return list.some(it=>CHANNELS.some(c=>it.snap[c.id]>=0));}
async function renderAudio(list){
  await loadAll();
  const sp=60/J.bpm/4;const evs=listEvents(list);
  const total=(list.length+(J.ending?2:0))*16*sp+3;
  const sr=44100;const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const ctx=new OAC(2,Math.ceil(total*sr),sr);const g=buildJamGraph(ctx);applyJamMix(g);
  for(const x of evs)fire(ctx,g,x.ch,x.e,x.abs*sp+.05,sp);
  const buf=await ctx.startRendering();
  let peak=0;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>peak)peak=a;}}
  if(peak>0){const k=.95/peak;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=k;}}
  return buf;
}
function buildJamMidi(list){
  const TPS=120,TPQ=480;const tempo=Math.round(60000000/J.bpm);
  const meta=[{tick:0,ord:0,data:[0xFF,0x51,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255]},{tick:0,ord:0,data:[0xFF,0x58,4,4,2,24,8]}];
  const tracks=[midiTrack(meta,'Luis Fader Jam')];
  const chans={melody:0,arp:1,comp:2,pad:3,bass:4,drums:9,perc:9};
  const evs=listEvents(list);const solo=CHANNELS.some(c=>J.solo[c.id]);
  for(const c of CHANNELS){
    const ch=chans[c.id];const out=[];
    if(!c.drum)out.push({tick:0,ord:0,data:[0xC0|ch,gmProgram(J.inst[c.id])]});
    if(c.id!=='perc')out.push({tick:0,ord:0,data:[0xB0|ch,7,Math.round(Math.min(1,J.vol[c.id])*110)]});
    if(!(J.mute[c.id]||(solo&&!J.solo[c.id])))
      for(const x of evs){if(x.ch!==c.id)continue;const n=x.e;
        const on=Math.max(0,Math.round(x.abs*TPS));const note=c.drum?GM_DRUM[n.k]:n.p;if(note==null)continue;
        const dur=c.drum?60:Math.max(10,Math.round(n.d*TPS));const vel=Math.max(1,Math.min(127,Math.round(n.v*110)+10));
        out.push({tick:on,ord:2,data:[0x90|ch,note,vel]});out.push({tick:on+dur,ord:1,data:[0x80|ch,note,0]});}
    tracks.push(midiTrack(out,L2(CH_NAMES[c.id])));
  }
  const head=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,0,tracks.length,(TPQ>>8)&255,TPQ&255];
  return new Blob([new Uint8Array([...head,...tracks.flat()])],{type:'audio/midi'});
}
let lastFile=null,lastUrl=null;
const MIME={mp3:'audio/mpeg',wav:'audio/wav',mid:'audio/midi'};
function showResult(blob,ext){
  const name=`${fileBase()}.${ext}`;lastFile=new File([blob],name,{type:MIME[ext]});
  if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(lastFile);
  $('resName').textContent=name;const au=$('resAudio');au.hidden=ext==='mid';if(ext!=='mid')au.src=lastUrl;else au.removeAttribute('src');
  $('resHint').hidden=true;$('result').hidden=false;$('result').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);}
/* lo que suena en el Jam pasa entero a «Melódico» o al «Estudio de voz» */
function jamToMelodico(){const p=jamPackage();if(p)sendToMelodico(p);}
function jamToVoz(){const p=jamPackage();if(p)sendToVoz(p);}
function jamPackage(){
  const list=exportList();if(!hasNotes(list)){alert(T('nothing'));return null;}
  const sp=60/J.bpm/4;const solo=CHANNELS.some(c=>J.solo[c.id]);const out=[];
  for(const x of listEvents(list)){const c=CH[x.ch];if(J.mute[x.ch]||(solo&&!J.solo[x.ch]))continue;const e=x.e,t=x.abs*sp;
    out.push(c.drum?meloDrum(t,e.k,e.v,J.vol[x.ch],J.kit,chStyle(x.ch).kit):meloNote(t,J.inst[x.ch],e.p,e.d*sp,e.v,J.vol[x.ch],x.ch==='melody'));}
  const st=styleById(J.style);
  const chords=list.map((it,i)=>{const pr=it.part.prog;const id=pr[it.bar%pr.length];return{t:_r4(i*16*sp),n:chordInfo({key:J.key,mode:J.mode},id,st).name};});
  return{v:1,from:'jam',lang:J.lang,title:nm(st)+(variantLabel(J.style)?' · '+variantLabel(J.style):''),bpm:J.bpm,key:J.key,mode:J.mode,len:meloLen(out),chords,ev:out};
}
$('toMelodico').addEventListener('click',jamToMelodico);
$('toVoz').addEventListener('click',jamToVoz);
async function doExport(kind){
  const list=exportList();
  if(!hasNotes(list)){alert(T('nothing'));return;}
  if(kind==='mid'){showResult(buildJamMidi(list),'mid');return;}
  const btns=['expMp3','expWav','expMidi'].map($);btns.forEach(b=>b.disabled=true);
  try{
    progress(true,.1,T('rendering'));
    const buf=await renderAudio(list);
    if(kind==='mp3'){
      progress(true,.5,T('encoding'));
      const blob=await encodeMp3(buf,f=>progress(true,.5+f*.5,T('encoding')));
      if(blob)showResult(blob,'mp3');else{showResult(encodeWav(buf),'wav');$('resHint').textContent=T('mp3Fail');$('resHint').hidden=false;}
    }else showResult(encodeWav(buf),'wav');
  }catch(e){console.error(e);alert(e.message||e);}
  finally{progress(false);btns.forEach(b=>b.disabled=false);}
}
$('expMp3').addEventListener('click',()=>doExport('mp3'));
$('expWav').addEventListener('click',()=>doExport('wav'));
$('expMidi').addEventListener('click',()=>doExport('mid'));
$('resDownload').addEventListener('click',()=>{if(lastFile)download(lastFile,lastFile.name);});
$('resShare').addEventListener('click',async()=>{
  if(!lastFile)return;
  try{if(navigator.canShare&&navigator.share&&navigator.canShare({files:[lastFile]})){await navigator.share({files:[lastFile],title:lastFile.name});return;}}
  catch(e){if(e.name==='AbortError')return;console.warn(e);}
  download(lastFile,lastFile.name);$('resHint').textContent=T('shareNo');$('resHint').hidden=false;
});

/* ------------------------- inicio ------------------------- */
if(THEME.art){
  const art=$('jamArt');
  art.src=THEME.art;
  art.hidden=false;
  $('jamIntro').classList.add('withArt');
}
if(THEME.gallery){
  const gallery=$('jamGallery');
  gallery.innerHTML=THEME.gallery.map(src=>`<img class="intro-art" src="${src}" alt="" width="1050" height="700" loading="lazy">`).join('');
  gallery.hidden=false;
}
J.recording=false;
applyLang();
if(!localStorage.getItem('lfgc_jam_seen')){$('help').open=true;try{localStorage.setItem('lfgc_jam_seen','1');}catch(e){}}
loadAll();
