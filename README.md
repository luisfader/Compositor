# 🎼 Luis Fader Gran Compositor · Луис Фадер Великий Композитор

**ES** — Generador de música en el navegador: **melodía, acompañamiento (acordes), bajo y batería**.
41 estilos, acordes combinables, ritmos que se adaptan al tempo, compás 4/4 (tonada y celta con ritmo ternario 12/8). Exporta en **MP3**, **MIDI** y **WAV**: se puede escuchar, descargar o enviar directo a otra app.
Español y ruso.

**RU** — Генератор музыки в браузере: **мелодия, аккомпанемент (аккорды), бас и ударные**.
41 стиль, аккорды можно сочетать, ритмы подстраиваются под темп, размер 4/4 (тонада и кельтская — в трёхдольном ритме 12/8). Экспорт в **MP3**, **MIDI** и **WAV**: файл можно прослушать, скачать или сразу отправить в другое приложение.
Испанский и русский языки.

## Menú lateral (☰)
En todas las páginas, el botón **☰** de arriba a la izquierda abre una barra lateral con todas las aplicaciones en orden:
1. Gran Compositor · 2. Compositor argentino · 3. Jam (con los Jams temáticos) · 4. Melódico · 5. Estudio de voz · 6. Bit-box · 7. Caja musical · 8. Aprendé piano.
Se cierra con ×, tocando afuera, deslizando a la izquierda o con Esc. Sigue el idioma de la página. Está en `menu.js`.

## App para el celular (PWA)
El sitio se puede **instalar como app** en Android, iPhone/iPad y computadora: ☰ → **📲 Instalar la app**.
En Android/Chrome aparece la ventana de instalación; en iPhone se explica cómo hacerlo (Compartir → «Agregar a pantalla de inicio»).
La app se abre a pantalla completa con su ícono y funciona **sin internet**: las páginas quedan guardadas y los sonidos se guardan la primera vez que suenan.
Archivos: `manifest.webmanifest`, `sw.js` (subí `VERSION` al cambiar archivos) y los íconos en `assets/app/`.

## Estilos / Стили
Bossa Nova · Reggaetón · Reggaetón italiano romántico · Tango · Electro tango ·
Cumbia tropical argentina · Cumbia villera · Cuarteto argentino · Lo-fi · Rock nacional argentino · Rock ruso · Etno-rock ruso · Rock ruso misterioso (Северный ветер) · Nu metal · Chillstep · Melodic dubstep · Волны любви (Onde d'amore) · Волны любви 2, 3 y 4 · Предчувствие · Rap misterioso · Rap misterioso 2 (Волны любви) ·
Tonada mendocina · Flamenco · Celta · Música tradicional rusa · Serbia · Fado portugués · Música medieval florentina · Mistero veneziano (Amore lunare) · Nu misterio turco · Pop turco · Arabesk turco · Rock finlandés · Rock noruego · Música andina · Ska español · Chacarera argentina · Popsa (pop ruso) · Pop oscuro francés

## Compositor argentino (`argentino.html`)
**ES** — Página aparte, igual al Gran Compositor pero solo con **ritmos argentinos** (19):
Tango · Milonga · Vals criollo · Electro tango · Chacarera · Zamba · Malambo · Gato cuyano · Cueca cuyana · Tonada mendocina ·
Carnavalito · Bailecito · Música andina del norte · Chamamé · Rasguido doble · Cumbia tropical · Cumbia villera · Cuarteto · Rock nacional.
- Nuevos: **zamba, gato cuyano, cueca cuyana, malambo, bailecito, carnavalito, chamamé, rasguido doble, milonga y vals criollo**, cada uno con 4 variantes (artistas inventados).
- Los ritmos en 6/8 se tocan en tresillos (la cueca y el chamamé con la sesquiáltera 6/8–3/4); el vals criollo, en 3/4. El recuadro «Compás» muestra el compás de cada ritmo.
- 🪄 Magia mezcla solo ritmos argentinos. Guarda su propio estado (`lfar_state`, `lfar_song`), así no pisa lo que tenés en el Gran Compositor.
- Archivos: `argentino.html`, `argentino.js` (estilos, variantes y textos), `argentino.css`. Usa `app.js`, `engine.js` y el resto igual que `index.html`.
- Idiomas: español y ruso.

**RU** — Отдельная страница только с **аргентинскими ритмами** (19): танго, милонга, креольский вальс, чакарера, самба, маламбо, гато, куэка, тонада, карнавалито, байлесито, чамаме, расгидо добле, кумбия, куартето и аргентинский рок.

## Variantes de cada estilo
Cada estilo tiene **al menos 4 variantes**, cada una con el carácter de una corriente del estilo
(clima, tempo, instrumentos y tipo de ritmo). Los nombres de las variantes son **artistas inventados** (por ejemplo,
en Rock nacional argentino: Sodá Mono, Asalto 78, Los Cuadrados, Multiplicados y Charlie Garcés), y **la música siempre
se genera de cero; no se copia ninguna canción**. Los estilos de Luis Fader usan como variantes sus propias canciones.
Se eligen debajo de la lista de estilos; en el menú «Estilo de esta pista» aparecen todas, agrupadas por estilo,
y la Magia también elige variantes. Están en `variants.js`.


### Jams temáticos
Además del Jam **Clásico** (todos los estilos) hay Jams que solo traen la música de un tema, cada uno en su propia página
y con su propia sesión guardada: **Rock ruso misterioso** (`jam.html?tema=misterioso`), **Anatolia: rock, nu metal y rap turco**
(`?tema=anatolia`), **Música turca: Anatolia, pop y arabesk** (`?tema=turca`), **Popsa** (`?tema=popsa`) **Rock argentino** (`?tema=rockarg`) y **Pop oscuro francés** (`?tema=francesa`). Se abren desde el menú 🎛 Jam.
Los temas se definen en `jamthemes.js`.
El Jam de Anatolia también está **en turco** (botón TR) con una guía rápida: `jam.html?tema=anatolia&dil=tr`.
El Jam de **Música turca** junta el rock, nu metal y rap de Anatolia con el **pop turco** (Tarkın, Bengi, Sezer Aksoy, Mustafa Sandık, Hadiye…) y el **arabesk** (Orhan Gencebey, Müslim Gürsoy…); meNgo tiene variantes de sus primeros tiempos (nu metal con rap y bağlama, türkü metal), de Eurovisión, la balada de 2012 y el acústico y el rock de 2014, con el mismo dibujo de la chica con el bağlama, en **español, inglés**, ruso y turco: `jam.html?tema=turca` (español), `jam.html?tema=turca&dil=en` (inglés).

## Melodías
Cada estilo tiene **12 tipos de melodía**: cantable, ascendente, descendente, en olas, arpegiada, gancho pegadizo, pregunta y respuesta,
sincopada, lírica, rápida, grave y aguda. Con 🎲 se crea otra versión del mismo tipo (sin límite).

## Cómo usar
1. Elegí un estilo. 2. Elegí tonalidad y tempo. 3. Cambiá los acordes. 4. ▶ Escuchá y usá 🎲 para cambiar una pista. 5. Tocá «Crear MP3» y después «Descargar» o «Enviar a otra app».

## Diseños
Con el menú 🎨 de arriba se elige el diseño: Noche (original), Profesional, Romántico, Ondas de amor (Волны любви) y Tchaikovsky.
La elección queda guardada en el navegador.

## Creá tu propia melodía
Al final de la página: elegí cuántos compases dura, dibujá las notas con el lápiz (la goma o un toque sobre la nota las borra),
escuchala y guardala como **MP3** o **MIDI**. Con **«Adaptar»** el programa detecta la tonalidad, elige un acorde para cada compás
y le agrega acompañamiento, bajo y batería del estilo elegido; tu melodía se mantiene aunque cambies de estilo o de tonalidad.
Cada parte (intro, estrofa, estribillo, puente, outro) tiene su propio dibujo; con **«Unir mis partes en una canción»**
se ponen todas en la misma tonalidad, se les agregan acordes, bajo y batería y se ordenan en «Armar la canción» para bajarla.

## Bit-box / Бит-бокс (`box.html`)
**ES** — Cuatro bancos de 3×3 cuadrados (batería, bajo, melodía y pads: aéreo, etéreo, grave, agudo, cálido, oscuro, barrido, cristal y cosmos): tocás un cuadrado y su loop entra en el compás siguiente.
Temas: **Nu metal** (guitarras distorsionadas, slap, doble bombo y scratch de DJ), **Anatolian nu metal** (saz, clarinete, darbuka y melodías en Hicaz), **Dark pop francés** (sintes de los 80, cuerdas y piano), **Chillstep** (suave y melódico), **Electro tango** (con batería de rock y guitarra distorsionada, al estilo de «Предчувствие»), **Rap misterioso · Волны любви** y **Dubstep** (la primera versión).
Las partes melódicas siguen los acordes de cada tema, así que todo suena junto. Usa los instrumentos grabados de `samples/`.
La pestaña **Волны любви** trae las 17 canciones de Ondas de amor (Волны любви 1–4 y Rap misterioso 2): al elegir una,
los cuadrados usan **los mismos instrumentos, kit de batería, ritmo, tempo y acordes** que esa canción (vals en 3 para «Танцуй со мной под луной»),
más los otros sonidos de la familia; «Аккорды» cambia entre las progresiones del estilo.
Se graba lo que tocás y se baja en **MP3**. Está en ruso.

**RU** — Четыре блока по 3×3 квадрата (ударные, бас, мелодия и пэды): нажимаешь квадрат — луп вступает со следующего такта.
Темы: **Ню-метал**, **Анатолийский ню-метал**, **Французский мрачный поп**, **Чиллстеп**, **Электротанго**, **Таинственный рэп · Волны любви** и **Дабстеп**. Мелодии идут по аккордам темы,
поэтому всё звучит вместе. Во вкладке «Волны любви» — 17 песен: те же инструменты, ударные, ритм и аккорды, что в каждой песне. Запись сохраняется в **MP3**. Кнопка «🎚 Бит-бокс» на главной странице.

## Modo Jam / Режим джема (`jam.html`)
Como Music Maker Jam, con los mismos estilos y sonidos. Botón **🎛 Jam** arriba a la derecha.
- 7 pistas (batería, percusión, bajo, acordes, colchón, melodía, arpegios), cada una con 5 a 8 **loops** del estilo.
- Tocás un loop para prenderlo o apagarlo; entra en el **compás siguiente** sin cortar la música.
- **Partes** A–H: cada una guarda qué loops suenan, sus acordes y cuántos compases dura. Se cambia de parte en vivo.
- 🪄 **Completar** llena las pistas vacías · 🎲 **Sorpresa** arma la parte al azar · 🎲 en una pista crea versiones nuevas de sus loops.
- ⚙ en cada pista: instrumento, volumen y **ritmo de otro estilo** (para combinar estilos).
- **Canción**: ordenás las partes, o 🔴 **grabás** lo que tocás en vivo, y lo bajás en MP3, WAV o MIDI.

**RU** — как Music Maker Jam: 7 дорожек с лупами, части A–H со своими аккордами, «Дополнить», «Сюрприз», сочетание стилей, живая запись и экспорт в MP3/WAV/MIDI.

## Melódico (terminar la canción)
Cuando una canción está lista, el botón **«🎤 Terminar en Melódico»** (en el Compositor, en «Armar la canción» y en el Jam)
la pasa entera a `melodico.html` como una sola pista de notas, liviana como un MIDI. Ahí se ven los acordes de cada compás
y lo que toca la canción, se dibuja la melodía encima con el lápiz (se puede quitar o copiar la melodía que traía),
se escucha todo junto y se guarda en **MP3**, WAV o MIDI. Está en español, ruso, inglés y turco
(si la canción viene del Jam en turco, Melódico se abre en turco).

## Estudio de voz / Студия голоса (`voz.html`)
Para grabar la voz encima de la música con el micrófono. El botón **«🎙 Grabar la voz»** (en el Compositor, en «Armar la canción», en el Jam y en Melódico)
pasa la canción entera como **una sola pista de música**; también se puede abrir cualquier archivo de audio (MP3, WAV, OGG, M4A) o grabar sin música.
- **Pista de voz**: ⏺ Grabar desde el punto elegido en la línea de tiempo, con cuenta previa de 4 golpes. Cada grabación es una **toma**: se escucha, se prende o apaga
  (varias prendidas = coros) y se borra. Al grabar encima, las tomas anteriores que quedan debajo se apagan solas.
- Volumen de música y voz, eco (reverberación) y **sincronía** (±300 ms) para corregir el retraso del micrófono. Elección de micrófono y medidor de nivel.
- Se recomienda usar auriculares; sin auriculares, la casilla «quitar el eco de los parlantes» activa la cancelación de eco del navegador.
- Se guarda la **canción + voz en MP3 o WAV**, o **solo la voz** (WAV).
- Las tomas quedan guardadas en el navegador (IndexedDB); la voz no se sube a ningún lado.
- Idiomas: **español, ruso, inglés, italiano y turco** (botones ES · RU · EN · IT · TR, o `voz.html?lang=it`).

**RU** — запись голоса поверх песни: песня приходит одной дорожкой (или открывается аудиофайл), голос записывается дублями с микрофона,
есть громкость, эхо и синхронность; результат сохраняется в MP3/WAV (песня + голос или только голос). Языки: ES, RU, EN, IT, TR.

## Editor MIDI
El botón **«Abrir en el editor MIDI»** pasa la canción entera (melodía, acordes, bajo y batería, con tempo, tonalidad e instrumentos)
a [Luis Fader Música Compositor](https://luisfader.github.io/midi/) para cambiar notas, agregar pistas o verla en partitura.
Funciona en las páginas publicadas (las dos están en `luisfader.github.io`); fuera de ahí se descarga el `.mid` para abrirlo a mano.

## Banco de sonidos
La app usa **instrumentos grabados** (piano, guitarras, violín, trompeta, tuba, gaita, acordeón, coro…) y **kits de batería grabados**.
Se cargan solos según el estilo; si no se pueden cargar, suena el sintetizador. En «Pistas» se puede elegir *Grabado*, *Estilo XG* o *Sintetizado* y el kit de batería.
El banco **Estilo XG** usa sonidos de [GeneralUser GS](https://www.schristiancollins.com) (gratuito, de uso libre) para un sonido parecido a los módulos Yamaha XG/General MIDI de los 90; trae además dos kits de batería «Estilo XG».
Abriendo `index.html` directo desde la computadora (sin servidor) los navegadores bloquean la carga de sonidos: usá la página publicada en GitHub Pages.

## Archivos
- `index.html` — página
- `styles.css` — diseño
- `data.js` — estilos, acordes, instrumentos y textos ES/RU
- `engine.js` — generador, sintetizador (Web Audio), exportación MP3/MIDI/WAV
- `app.js` — interfaz
- `draw.js` — «Creá tu propia melodía» (dibujar, adaptar, exportar)
- `jam.html`, `jam.js`, `jam.css` — Modo Jam (loops en vivo)
- `voz.html`, `voz.js`, `voz.css` — Estudio de voz (pista de música + grabación con micrófono)
- `caja.html`, `caja.js`, `caja.css` — **Caja musical**: cuadrados con loops en 5 estilos (Nu metal, Nu rock anatolio, Chillstep, Rap apocalíptico y **Luis Fader**, con loops de 4 compases sacados de sus propios MIDIs de `luisdata.js` y sonidos Estilo XG). Graba en MP3. Idiomas: ES, RU, EN, IT.
- `piano.html`, `piano.js`, `piano.css` — **Aprendé piano**: las piezas de Luis Fader (álbum Horizonte, Llantos desde el norte y toda su música de `luisdata.js`) arregladas para piano en 4 niveles (1 · solo mano derecha en negras, 2 · dos manos con bajo, 3 · acordes, 4 · como en el disco). Notas que caen sobre el teclado; modos Escuchar, Practicar (la música espera la nota correcta) y A tiempo con estrellas. Se toca con mouse/pantalla, teclado de la compu o teclado MIDI. Idiomas: ES, RU.
- `samples/` — sonidos grabados (`bank.js` lista las notas y volúmenes; créditos en `samples/CREDITS.md`)
- `samples/xg/` — banco «Estilo XG» (GeneralUser GS)

El MP3 se codifica con [lamejs](https://github.com/zhuker/lamejs) (copia incluida en `vendor/`, licencia LGPL-3.0; funciona sin internet).
El botón «Enviar» usa la función de compartir del sistema (celulares y la mayoría de navegadores modernos); si el navegador no la tiene, el archivo se descarga para adjuntarlo a mano.
Para publicarlo: *Settings → Pages → Deploy from branch → main / root*.
