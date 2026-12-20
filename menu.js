'use strict';
/* =========================================================
   MENÚ LATERAL (☰): todas las aplicaciones del sitio en orden,
   en una barra que sale desde la izquierda.
   Se carga en todas las páginas con <script src="menu.js" defer>.
   La página secreta luis.html NO aparece en la lista.
   El idioma sigue al de la página (<html lang>).
   ========================================================= */
(function(){
  const APPS=[
    {href:'index.html',   icon:'🎼', es:'Gran Compositor', ru:'Великий Композитор', en:'Great Composer', it:'Gran Compositore', tr:'Büyük Besteci'},
    {href:'argentino.html',icon:'🧉', es:'Compositor argentino', ru:'Аргентинский композитор', en:'Argentine composer', it:'Compositore argentino', tr:'Arjantin bestecisi'},
    {href:'jam.html',     icon:'🎛', es:'Jam',             ru:'Джем',               en:'Jam',            it:'Jam',              tr:'Jam', jam:true},
    {href:'melodico.html',icon:'🎤', es:'Melódico',        ru:'Мелодико',           en:'Melódico',       it:'Melodico',         tr:'Melódico'},
    {href:'voz.html',     icon:'🎙', es:'Estudio de voz',  ru:'Вокальная студия',   en:'Voice studio',   it:'Studio vocale',    tr:'Ses stüdyosu'},
    {href:'box.html',     icon:'🎚', es:'Bit-box',         ru:'Бит-бокс',           en:'Beat box',       it:'Beat box',         tr:'Beat box'},
    {href:'caja.html',    icon:'🥁', es:'Caja musical',    ru:'Музыкальная шкатулка',en:'Music box',     it:'Scatola musicale', tr:'Müzik kutusu'},
    {href:'piano.html',   icon:'🎹', es:'Aprendé piano',   ru:'Учись играть на фортепиано',en:'Learn piano',it:'Impara il piano',tr:'Piyano öğren'},
  ];
  /* Jams temáticos (si la página cargó jamthemes.js se usan esos datos) */
  const JAMS_FALLBACK={
    classic:{icon:'🎛',es:'Clásico',ru:'Классический',en:'Classic',it:'Classico',tr:'Klasik'},
    misterioso:{icon:'🌑',es:'Rock ruso misterioso',ru:'Таинственный русский рок',en:'Mysterious Russian rock',tr:'Gizemli Rus rock’ı'},
    anatolia:{icon:'🧿',es:'Anatolia: rock, nu metal y rap turco',ru:'Анатолия: турецкий рок, ню-метал и рэп',en:'Anatolia: Turkish rock, nu metal and rap',tr:'Anadolu: Türk rock, nu metal ve rap'},
    turca:{icon:'🌷',es:'Música turca: Anatolia, pop y arabesk',ru:'Турецкая музыка: Анатолия, поп и арабеск',en:'Turkish music: Anatolia, pop and arabesk',tr:'Türk müziği: Anadolu, pop ve arabesk'},
    popsa:{icon:'💃',es:'Popsa (pop ruso)',ru:'Попса',en:'Popsa (Russian pop)',tr:'Popsa (Rus popu)'},
    rockarg:{icon:'🧉',es:'Rock argentino',ru:'Аргентинский рок',en:'Argentine rock',tr:'Arjantin rock’ı'},
    francesa:{icon:'🥀',es:'Pop oscuro francés',ru:'Французский мрачный поп',en:'Dark French pop',tr:'Karanlık Fransız popu'},
  };
  const UI={
    es:{menu:'Menú',apps:'Aplicaciones',close:'Cerrar',jams:'Jams temáticos',install:'Instalar la app',installSub:'Bajala al celular: se abre como una app y funciona sin internet',ios:'En iPhone/iPad: tocá <b>Compartir</b> <span class="lfm-share">⬆︎</span> y después <b>«Agregar a pantalla de inicio»</b>.',other:'Abrí el menú del navegador (⋮) y elegí <b>«Instalar app»</b> o <b>«Agregar a pantalla de inicio»</b>.',installed:'App instalada ✓'},
    ru:{menu:'Меню',apps:'Приложения',close:'Закрыть',jams:'Тематические джемы',install:'Установить приложение',installSub:'Открывается как приложение и работает без интернета',ios:'На iPhone/iPad: нажмите <b>«Поделиться»</b> <span class="lfm-share">⬆︎</span>, затем <b>«На экран „Домой“»</b>.',other:'Откройте меню браузера (⋮) и выберите <b>«Установить приложение»</b> или <b>«Добавить на главный экран»</b>.',installed:'Приложение установлено ✓'},
    en:{menu:'Menu',apps:'Apps',close:'Close',jams:'Theme jams',install:'Install the app',installSub:'Opens like an app and works offline',ios:'On iPhone/iPad: tap <b>Share</b> <span class="lfm-share">⬆︎</span>, then <b>“Add to Home Screen”</b>.',other:'Open the browser menu (⋮) and choose <b>“Install app”</b> or <b>“Add to Home screen”</b>.',installed:'App installed ✓'},
    it:{menu:'Menu',apps:'Applicazioni',close:'Chiudi',jams:'Jam a tema',install:'Installa l’app',installSub:'Si apre come un’app e funziona senza internet',ios:'Su iPhone/iPad: tocca <b>Condividi</b> <span class="lfm-share">⬆︎</span> e poi <b>«Aggiungi alla schermata Home»</b>.',other:'Apri il menu del browser (⋮) e scegli <b>«Installa app»</b> o <b>«Aggiungi a schermata Home»</b>.',installed:'App installata ✓'},
    tr:{menu:'Menü',apps:'Uygulamalar',close:'Kapat',jams:'Temalı jam’ler',install:'Uygulamayı yükle',installSub:'Uygulama gibi açılır, internetsiz çalışır',ios:'iPhone/iPad’de: <b>Paylaş</b> <span class="lfm-share">⬆︎</span> düğmesine, sonra <b>«Ana Ekrana Ekle»</b>’ye dokun.',other:'Tarayıcı menüsünü (⋮) açıp <b>«Uygulamayı yükle»</b> veya <b>«Ana ekrana ekle»</b>’yi seç.',installed:'Uygulama yüklendi ✓'},
  };
  const lang=()=>{const l=(document.documentElement.lang||'es').slice(0,2);return UI[l]?l:'es';};
  const nm=(o,l)=>o[l]||o.en||o.es;
  const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const tema=new URLSearchParams(location.search).get('tema')||'classic';

  const css=`
.lfm-btn{position:fixed;top:max(10px,env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));z-index:9000;width:44px;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(14,12,32,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer;padding:0;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.lfm-btn span{display:block;width:20px;height:2px;border-radius:2px;background:#fff}
.lfm-btn:focus-visible{outline:2px solid #f5c76b;outline-offset:2px}
.lfm-veil{position:fixed;inset:0;z-index:9001;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .22s}
.lfm-side{position:fixed;top:0;left:0;bottom:0;z-index:9002;width:min(300px,84vw);background:#14112a;color:#f3eefe;border-right:1px solid rgba(255,255,255,.12);box-shadow:8px 0 30px rgba(0,0,0,.45);transform:translateX(-105%);transition:transform .25s ease;display:flex;flex-direction:column;font:15px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
.lfm-open .lfm-veil{opacity:1;pointer-events:auto}
.lfm-open .lfm-side{transform:none}
.lfm-head{display:flex;align-items:center;gap:10px;padding:14px 14px 10px;border-bottom:1px solid rgba(255,255,255,.1)}
.lfm-head img{width:34px;height:34px;border-radius:9px}
.lfm-head b{flex:1;font-size:15px;letter-spacing:.2px}
.lfm-x{width:36px;height:36px;border:0;border-radius:10px;background:rgba(255,255,255,.08);color:#fff;font-size:20px;line-height:1;cursor:pointer}
.lfm-list{list-style:none;margin:0;padding:8px;overflow-y:auto;flex:1;counter-reset:lfm}
.lfm-list>li{counter-increment:lfm}
.lfm-list a{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:11px;color:#f3eefe;text-decoration:none;font-weight:600}
.lfm-list>li>a::before{content:counter(lfm);min-width:18px;font-size:12px;font-weight:700;color:rgba(243,238,254,.45);text-align:right}
.lfm-list a:hover{background:rgba(255,255,255,.07)}
.lfm-list a.on{background:linear-gradient(135deg,rgba(245,199,107,.22),rgba(255,77,109,.18));color:#fff}
.lfm-ico{font-size:19px;width:24px;text-align:center}
.lfm-sub{list-style:none;margin:0 0 4px 40px;padding:0 0 0 8px;border-left:1px solid rgba(255,255,255,.12)}
.lfm-sub a{padding:7px 10px;font-weight:500;font-size:13.5px;color:rgba(243,238,254,.82)}
.lfm-subT{margin:2px 0 2px 50px;font-size:11px;text-transform:uppercase;letter-spacing:.8px;color:rgba(243,238,254,.45)}
html.lfm-lock,html.lfm-lock body{overflow:hidden}
.lfm-foot{padding:10px 12px 14px;border-top:1px solid rgba(255,255,255,.1)}
.lfm-inst{width:100%;display:flex;align-items:center;gap:10px;text-align:left;border:0;border-radius:13px;padding:12px 14px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#f5a623,#ff4d6d);font:inherit;font-weight:700;box-shadow:0 6px 18px rgba(255,77,109,.3)}
.lfm-inst small{display:block;font-weight:500;font-size:12px;opacity:.9;margin-top:2px}
.lfm-inst .lfm-ico{font-size:22px}
.lfm-help{margin:10px 2px 0;font-size:13.5px;line-height:1.45;color:rgba(243,238,254,.88);background:rgba(255,255,255,.06);border-radius:11px;padding:10px 12px}
.lfm-share{display:inline-block;padding:0 5px;border-radius:5px;background:rgba(255,255,255,.15)}
.lfm-ok{font-size:13.5px;color:rgba(243,238,254,.7);text-align:center}
@media print{.lfm-btn,.lfm-side,.lfm-veil{display:none}}`;

  function build(){
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    const btn=document.createElement('button');btn.type='button';btn.className='lfm-btn';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','lfmSide');
    btn.innerHTML='<span></span><span></span><span></span>';
    const veil=document.createElement('div');veil.className='lfm-veil';
    const side=document.createElement('nav');side.className='lfm-side';side.id='lfmSide';side.setAttribute('aria-hidden','true');
    document.body.prepend(btn);document.body.append(veil,side);
    /* deja lugar para el botón: corre el encabezado un poco a la derecha */
    const top=document.querySelector('header.top');if(top)top.style.paddingLeft='max(62px,'+getComputedStyle(top).paddingLeft+')';

    function render(){
      const l=lang(),u=UI[l];
      btn.setAttribute('aria-label',u.menu);side.setAttribute('aria-label',u.apps);
      const jams=(typeof JAM_THEMES!=='undefined')?JAM_THEMES:JAMS_FALLBACK;
      const jamItems=Object.keys(jams).map(k=>{
        const t=jams[k],href=k==='classic'?'jam.html':'jam.html?tema='+k;
        const on=page==='jam.html'&&tema===k?' class="on" aria-current="page"':'';
        return `<li><a href="${href}"${on}>${t.icon} ${nm(t,l)}</a></li>`;
      }).join('');
      side.innerHTML=`<div class="lfm-head"><img src="assets/logo-compositor.png" alt=""><b>${u.apps}</b><button type="button" class="lfm-x" aria-label="${u.close}">×</button></div>
<ol class="lfm-list">${APPS.map(a=>{
        const on=page===a.href&&!a.jam?' class="on" aria-current="page"':'';
        let h=`<li><a href="${a.href}"${on}><span class="lfm-ico">${a.icon}</span>${nm(a,l)}</a>`;
        if(a.jam)h+=`<div class="lfm-subT">${u.jams}</div><ul class="lfm-sub">${jamItems}</ul>`;
        return h+'</li>';
      }).join('')}</ol><div class="lfm-foot"></div>`;
      side.querySelector('.lfm-x').onclick=close;
      renderInstall();
    }
    function open(){document.body.classList.add('lfm-open');document.documentElement.classList.add('lfm-lock');btn.setAttribute('aria-expanded','true');side.setAttribute('aria-hidden','false');const f=side.querySelector('a.on')||side.querySelector('a');if(f)f.focus({preventScroll:true});}
    function close(){document.body.classList.remove('lfm-open');document.documentElement.classList.remove('lfm-lock');btn.setAttribute('aria-expanded','false');side.setAttribute('aria-hidden','true');}
    btn.addEventListener('click',()=>document.body.classList.contains('lfm-open')?close():open());
    veil.addEventListener('click',close);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
    /* deslizar hacia la izquierda para cerrar */
    let x0=null;side.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
    side.addEventListener('touchend',e=>{if(x0!==null&&e.changedTouches[0].clientX-x0<-50)close();x0=null;},{passive:true});
    /* ---------- instalar como app (PWA) ---------- */
    let deferred=null,showHelp=false;
    const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
    const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    function renderInstall(){
      const f=side.querySelector('.lfm-foot');if(!f)return;const u=UI[lang()];
      if(standalone()){f.innerHTML=`<div class="lfm-ok">${u.installed}</div>`;return;}
      f.innerHTML=`<button type="button" class="lfm-inst"><span class="lfm-ico">📲</span><span>${u.install}<small>${u.installSub}</small></span></button>`+
        (showHelp?`<p class="lfm-help">${isIOS?u.ios:u.other}</p>`:'');
      f.querySelector('.lfm-inst').onclick=async()=>{
        if(deferred){deferred.prompt();try{await deferred.userChoice;}catch(e){}deferred=null;renderInstall();}
        else{showHelp=!showHelp;renderInstall();}
      };
    }
    window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;showHelp=false;renderInstall();});
    window.addEventListener('appinstalled',()=>{deferred=null;renderInstall();});
    if('serviceWorker' in navigator&&location.protocol!=='file:'){
      window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
    }
    render();
    new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
