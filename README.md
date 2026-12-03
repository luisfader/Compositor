# 🎼 Luis Fader Gran Compositor · Луис Фадер Великий Композитор

**ES** — Generador de música en el navegador: **melodía, acompañamiento (acordes), bajo y batería**.
20 estilos, acordes combinables, ritmos que se adaptan al tempo, compás 4/4. Exporta en **MP3**, **MIDI** y **WAV**.
Español y ruso.

**RU** — Генератор музыки в браузере: **мелодия, аккомпанемент (аккорды), бас и ударные**.
20 стилей, аккорды можно сочетать, ритмы подстраиваются под темп, размер 4/4. Экспорт в **MP3**, **MIDI** и **WAV**.
Испанский и русский языки.

## Estilos / Стили
Pop · Rock · Balada · Jazz (swing) · Bossa Nova · Reggaetón · Tango · Cumbia · Funk · Disco ·
House · Hip-Hop · Trap · Blues · Country · Reggae · Synthwave · Lo-fi · Metal · Rap misterioso

## Cómo usar
1. Elegí un estilo. 2. Elegí tonalidad y tempo. 3. Cambiá los acordes. 4. ▶ Escuchá y usá 🎲 para cambiar una pista. 5. Descargá en MP3 o MIDI.

## Archivos
- `index.html` — página
- `styles.css` — diseño
- `data.js` — estilos, acordes, instrumentos y textos ES/RU
- `engine.js` — generador, sintetizador (Web Audio), exportación MP3/MIDI/WAV
- `app.js` — interfaz

El MP3 se codifica con [lamejs](https://github.com/zhuker/lamejs) (se carga desde CDN al exportar; sin internet se descarga WAV).
Para publicarlo: *Settings → Pages → Deploy from branch → main / root*.
