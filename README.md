# 🎼 Luis Fader Gran Compositor · Луис Фадер Великий Композитор

**ES** — Generador de música en el navegador: **melodía, acompañamiento (acordes), bajo y batería**.
23 estilos, acordes combinables, ritmos que se adaptan al tempo, compás 4/4. Exporta en **MP3**, **MIDI** y **WAV**: se puede escuchar, descargar o enviar directo a Telegram, WhatsApp u otras apps.
Español y ruso.

**RU** — Генератор музыки в браузере: **мелодия, аккомпанемент (аккорды), бас и ударные**.
23 стиля, аккорды можно сочетать, ритмы подстраиваются под темп, размер 4/4. Экспорт в **MP3**, **MIDI** и **WAV**: файл можно прослушать, скачать или сразу отправить в Telegram, WhatsApp и другие приложения.
Испанский и русский языки.

## Estilos / Стили
Pop · Rock · Balada · Jazz (swing) · Bossa Nova · Reggaetón · Tango · Electro tango · Cumbia · Cumbia 2 · Disco ·
House · Hip-Hop · Trap · Blues · Country · Reggae · Synthwave · Lo-fi · Metal · Nu metal · Rap misterioso · Rap misterioso 2

## Cómo usar
1. Elegí un estilo. 2. Elegí tonalidad y tempo. 3. Cambiá los acordes. 4. ▶ Escuchá y usá 🎲 para cambiar una pista. 5. Tocá «Crear MP3» y después «Descargar» o «Enviar a… (Telegram, WhatsApp)».

## Archivos
- `index.html` — página
- `styles.css` — diseño
- `data.js` — estilos, acordes, instrumentos y textos ES/RU
- `engine.js` — generador, sintetizador (Web Audio), exportación MP3/MIDI/WAV
- `app.js` — interfaz

El MP3 se codifica con [lamejs](https://github.com/zhuker/lamejs) (copia incluida en `vendor/`, licencia LGPL-3.0; funciona sin internet).
El botón «Enviar» usa la función de compartir del sistema (celulares y la mayoría de navegadores modernos); si el navegador no la tiene, el archivo se descarga para adjuntarlo a mano.
Para publicarlo: *Settings → Pages → Deploy from branch → main / root*.
