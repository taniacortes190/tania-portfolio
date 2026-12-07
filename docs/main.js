// ---------- Datos de proyectos ----------
const PROJECTS = {
  chupachups: {
    title: 'Chupa Chups',
    sub: 'forever fun',
    tags: ['Dirección de arte', 'Contenido digital', 'Motion'],
    text: 'Dirección de arte y contenido para Chupa Chups México bajo la plataforma Forever Fun: campañas de temporada, piezas para redes, colaboraciones con talento y series en vídeo.',
    // Descripción provisional
    story: {
      lead: 'Una marca icónica que se vuelve <em>contenido</em> todos los días.',
      text: 'Construimos un lenguaje visual lleno de color, humor y cultura pop mexicana para mantener a Chupa Chups presente todo el año: desde un post de producto hasta una serie con presentador propio.',
      words: ['color', 'humor', 'cultura pop', 'vídeo'],
    },
    gallery: [
      ['story', 'g-5'],
      ['cc-portada.jpg', 'g-7'],
      ['module', {
        n: '01', title: 'Forever Fun',
        text: 'La plataforma de marca: color saturado, tipografía inflada y retratos que juegan con el producto.',
        cols: 3,
        items: [
          ['cc-fun-bigote.jpg', 'm-v'],
          ['cc-fun-beso.jpg', 'm-v'],
          ['cc-fun-chica.jpg', 'm-v'],
          ['cc-fun-flores.jpg', 'm-v'],
          ['cc-fun-mexico.jpg', 'm-v'],
          ['cc-giveaway.jpg', 'm-v'],
        ],
      }],
      ['module', {
        n: '02', title: 'Campañas en vídeo', cols: 4, wide: true,
        text: 'A Year of Fun: piezas cortas para redes con historias cotidianas donde el producto es el giro final.',
        items: [
          ['video', 'cc-outfit.mp4', 'm-t', 'cc-outfit-poster.jpg'],
          ['video', 'cc-aula.mp4', 'm-t', 'cc-aula-poster.jpg'],
          ['video', 'cc-cafeteria.mp4', 'm-t', 'cc-cafeteria-poster.jpg'],
          ['video', 'cc-pixel.mp4', 'm-t', 'cc-pixel-poster.jpg'],
        ],
      }],
      ['module', {
        n: '03', title: 'Producto en redes',
        text: 'Cada lanzamiento con su propio mundo: del verano al fútbol, del Año Nuevo a un globo aerostático.',
        cols: 3,
        items: [
          ['cc-mini.jpg', 'm-v'],
          ['cc-friki.jpg', 'm-v'],
          ['cc-crazy-dips.jpg', 'm-v'],
          ['cc-mentos.jpg', 'm-v'],
          ['cc-ano-nuevo.jpg', 'm-v'],
          ['cc-globo.jpg', 'm-v'],
        ],
      }],
      ['module', {
        n: '04', title: 'Temporadas', cols: 4, wide: true,
        text: 'Halloween y Navidad contadas como mini historias, con set, vestuario y animación propios.',
        items: [
          ['video', 'cc-halloween.mp4', 'm-t', 'cc-halloween-poster.jpg'],
          ['video', 'cc-navidad-1.mp4', 'm-t', 'cc-navidad-1-poster.jpg'],
          ['video', 'cc-navidad-2.mp4', 'm-t', 'cc-navidad-2-poster.jpg'],
          ['video', 'cc-navidad-3.mp4', 'm-t', 'cc-navidad-3-poster.jpg'],
        ],
      }],
      ['module', {
        n: '05', title: 'Talento y colaboraciones', cols: 4, wide: true,
        text: 'Retratos en movimiento, alianzas deportivas y un presentador para la serie de la marca.',
        items: [
          ['cc-salto-ella.jpg', 'm-v'],
          ['cc-salto-el.jpg', 'm-v'],
          ['cc-diablos.jpg', 'm-v'],
          ['cc-presentador.jpg', 'm-v'],
        ],
      }],
      ['module', {
        n: '06', title: 'Series y formatos largos',
        text: '“A ver qué Chups”, una serie con presentador propio, y contenido con creadores. Con sonido: dale play.',
        items: [
          ['film', 'cc-aver.mp4', 'm-t', 'cc-aver-poster.jpg'],
          ['film', 'cc-andres.mp4', 'm-t', 'cc-andres-poster.jpg'],
        ],
      }],
    ],
  },
  schneider: {
    title: 'Schneider Electric',
    sub: 'energía que impulsa',
    tags: ['Dirección de arte', 'Contenido digital', 'B2B'],
    text: 'Contenido para redes y piezas de producto para Schneider Electric: campañas para la industria, lanzamientos, eventos y materiales de venta, siempre dentro del sistema visual de la marca.',
    // Descripción provisional
    story: {
      lead: 'Hacer que la ingeniería se sienta <em>cercana</em>.',
      text: 'Traducimos productos técnicos —tableros, controladores, robótica— en historias visuales para redes y ventas: personas reales, mensajes cortos y el verde de la marca como hilo conductor.',
      words: ['industria', 'producto', 'eventos', 'motion'],
    },
    gallery: [
      ['se-kv.jpg', 'g-12'],
      ['story', 'g-4'],
      ['se-100-anos.jpg', 'g-4'],
      ['se-ahr-post.jpg', 'g-4'],
      // Todas las piezas en una sola composición de 3 columnas, sin dividir por campaña.
      // 'w-sq' cuadrado · 'w-v' vertical 4:5 · 'w-tall' ocupa dos filas · 'w-full' todo el ancho
      ['wall', {
        title: 'Un mismo lenguaje',
        text: 'Distintas campañas —industria, eventos, lanzamientos— con un sistema constante: el verde de marca, fotografía real y mensajes cortos con intención.',
        items: [
          // carrusel industria de bebidas + story AHR Expo
          ['se-bebidas-1.jpg', 'w-sq'],
          ['se-bebidas-2.jpg', 'w-sq'],
          ['video', 'se-ahr-story.mp4', 'w-tall', 'se-ahr-story-poster.jpg'],
          ['se-bebidas-3.jpg', 'w-sq'],
          ['se-bebidas-4.jpg', 'w-sq'],
          // reel Expo Pack + carrusel La energía que impulsa el juego
          ['video', 'se-expo-reel.mp4', 'w-tall', 'se-expo-reel-poster.jpg'],
          ['se-juego-1.jpg', 'w-sq'],
          ['se-juego-2.jpg', 'w-sq'],
          ['se-juego-3.jpg', 'w-sq'],
          ['se-juego-4.jpg', 'w-sq'],
          // control inteligente + QED-2
          ['video', 'se-trc.mp4', 'w-v', 'se-trc-poster.jpg'],
          ['se-qed-anotacion.jpg', 'w-v'],
          ['se-qed-onepager.jpg', 'w-v'],
          // HVAC, QED-2 y Expo Pack
          ['se-hvac-1.jpg', 'w-sq'],
          ['se-hvac-2.jpg', 'w-sq'],
          ['se-expo-story.jpg', 'w-tall'],
          ['se-qed-auto.jpg', 'w-sq'],
          ['se-expo-post.jpg', 'w-sq'],
          ['se-trc-linkedin.jpg', 'w-full'],
        ],
      }],
    ],
  },
  gud: {
    title: 'GÜD',
    sub: 'bebida vegetal',
    tags: ['Dirección de arte', 'Ilustración', 'Motion'],
    text: 'GÜD es una marca mexicana de productos y bebidas de origen vegetal. Su propuesta se centra en ofrecer alternativas accesibles y deliciosas para el día a día, promoviendo una alimentación más consciente sin renunciar al sabor ni a la practicidad.',
    // Descripción del caso (texto provisional): una frase grande, un párrafo corto
    // y una palabra que va cambiando entre las disciplinas del proyecto.
    story: {
      lead: 'Darle a lo <span style="white-space:nowrap">plant-based</span> una <em>personalidad</em> que se antoja.',
      text: 'Desde la dirección creativa construimos el universo visual de GÜD: un estilo de ilustración propio, un personaje —Almendro— y piezas animadas que acompañan a la marca en redes, empaque y punto de venta.',
      words: ['ilustración', 'personaje', 'animación', 'fotografía'],
    },
    // Galería: [imagen, columnas] · ['video', archivo, columnas, póster opcional]
    //          ['quote', texto] · ['story', columnas] coloca la descripción junto a una imagen
    //          ['module', {...}] agrupa piezas bajo un título; dentro, el tamaño es
    //          'm-w' (ancho completo), 'm-s' (cuadrado), 'm-v' (vertical 4:5) o 'm-t' (9:16);
    //          cols: 2, 3 o 4 · wide: true pone el título arriba y las piezas a todo lo ancho
    gallery: [
      ['gud-hero.jpg', 'g-12'],
      ['story', 'g-5'],
      ['gud-drink.jpg', 'g-7'],
      ['module', {
        n: '01', title: 'Ilustración de producto',
        text: 'Un estilo plano y cálido que convierte cada sabor en una escena cotidiana: desayunos, tardes en casa y lanzamientos.',
        items: [
          ['gud-hotcakes.jpg', 'm-w'],
          ['gud-coco.jpg', 'm-v'],
          ['gud-soya.jpg', 'm-v'],
          ['gud-loteria.jpg', 'm-w'],
        ],
      }],
      ['module', {
        n: '02', title: 'Personaje',
        text: 'Almendro nació en papel y terminó animado: un personaje para darle voz y humor a la marca.',
        items: [
          ['video', 'gud-proceso.mp4', 'm-v', 'gud-proceso-poster.jpg'],
          ['video', 'gud-almendro.mp4', 'm-v', 'gud-almendro-poster.jpg'],
        ],
      }],
      ['module', {
        n: '03', title: 'Campañas en vídeo', cols: 4, wide: true,
        text: 'Piezas para redes: del teaser de café a la mesa navideña, la activación de flores y el lanzamiento en Amazon.',
        items: [
          ['video', 'gud-teaser.mp4', 'm-t', 'gud-teaser-poster.jpg'],
          ['video', 'gud-navidad.mp4', 'm-t', 'gud-navidad-poster.jpg'],
          ['video', 'gud-flores.mp4', 'm-t', 'gud-flores-poster.jpg'],
          ['video', 'gud-amazon.mp4', 'm-t', 'gud-amazon-poster.jpg'],
        ],
      }],
      ['module', {
        n: '04', title: 'Redes sociales', cols: 3,
        text: 'Un feed con humor y referencias propias: arte clásico, periódico, verano en la playa y producto a escala gigante.',
        items: [
          ['gud-post-miguel.jpg', 'm-s'],
          ['gud-post-espresso.jpg', 'm-s'],
          ['gud-post-news.jpg', 'm-s'],
          ['gud-post-ciudad.jpg', 'm-s'],
          ['video', 'gud-post-almendra.mp4', 'm-s', 'gud-post-almendra-poster.jpg'],
          ['gud-post-verano.jpg', 'm-s'],
        ],
      }],
      ['module', {
        n: '05', title: 'Lifestyle y punto de venta', cols: 4, wide: true,
        text: 'La misma personalidad en fotografía, animación sobre imagen real y carteles en cafeterías.',
        items: [
          ['video', 'gud-times.mp4', 'm-v', 'gud-times-poster.jpg'],
          ['gud-post-amor.jpg', 'm-v'],
          ['gud-poster.jpg', 'm-v'],
          ['gud-naranja.jpg', 'm-v'],
        ],
      }],
      ['quote', 'Como dirección creativa fue muy importante resaltar el espíritu de marca y sus atributos, experimentando desde ilustración, creación de personaje y animación.'],
    ],
  },
  smirnoff: {
    title: 'Smirnoff',
    sub: 'El Diablito',
    tags: ['Ilustración', 'Packaging', 'Campaña'],
    text: 'Ilustración para la edición Spicy Tamarind de Smirnoff. Un diablito inspirado en la gráfica popular mexicana y la lotería, que se convierte en personaje, empaque y serie de cartas.',
    gallery: [
      ['smirnoff-main.jpg', 'g-12'],
      ['smirnoff-cartas.jpg', 'g-4'],
      ['smirnoff-botella.jpg', 'g-8'],
    ],
  },
  nodo: {
    title: 'Nodo',
    sub: 'punto de conexión',
    tags: ['Identidad', 'Póster', 'Ilustración'],
    text: 'Identidad y piezas gráficas para Nodo Vol. 1, un encuentro de family meal + DJ set en Juárez, CDMX. Ilustración con textura de grabado, tipografía contrastada y un azul eléctrico como protagonista.',
    gallery: [
      ['nodo-logo.jpg', 'g-6'],
      ['nodo-perro.jpg', 'g-6'],
      ['nodo-poster.jpg', 'g-6'],
      ['nodo-frutero.jpg', 'g-6'],
    ],
  },
  loteria: {
    title: 'Lotería GÜD',
    sub: 'sabores de México',
    tags: ['Ilustración', 'Merchandising', 'Branding'],
    text: 'Una lotería ilustrada para GÜD que reinterpreta los personajes clásicos con los sabores e ingredientes de la marca: El Coco, La Barista, La Chancla, La Soya… una pieza de merch que celebra lo mexicano.',
    gallery: [
      ['gud-loteria.jpg', 'g-12'],
      ['gud-poster.jpg', 'g-6'],
      ['gud-hotcakes.jpg', 'g-6'],
    ],
  },
};
const ORDER = Object.keys(PROJECTS);

// ---------- Nav al hacer scroll ----------
const nav = document.querySelector('.nav');
const hero = document.querySelector('.hero');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > hero.offsetHeight - 80);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Menú móvil ----------
const burger = document.querySelector('.nav__burger');
burger.addEventListener('click', () => document.body.classList.toggle('menu-open'));
document.querySelectorAll('.menu a').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('menu-open'))
);

// ---------- Formas del hero con el mouse ----------
const shapes = [...document.querySelectorAll('.shape')];
hero.addEventListener('pointermove', e => {
  const x = (e.clientX / window.innerWidth - 0.5);
  const y = (e.clientY / window.innerHeight - 0.5);
  shapes.forEach((s, i) => {
    const d = (i % 3 + 1) * 14;
    s.style.translate = `${x * d}px ${y * d}px`;
  });
});

// ---------- Aparición de tarjetas ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.card').forEach(c => io.observe(c));

// ---------- Servicios: se iluminan al hacer scroll ----------
const services = [...document.querySelectorAll('.services__list li')];
const activateService = () => {
  const mid = window.innerHeight / 2;
  let best = null, bestD = Infinity;
  services.forEach(li => {
    const r = li.getBoundingClientRect();
    const d = Math.abs(r.top + r.height / 2 - mid);
    if (d < bestD) { bestD = d; best = li; }
  });
  services.forEach(li => li.classList.toggle('is-active', li === best));
};
window.addEventListener('scroll', activateService, { passive: true });
activateService();

// ---------- Panel de proyecto ----------
const panel = document.querySelector('.panel');
const panelInner = panel.querySelector('.panel__inner');
const panelContent = panel.querySelector('.panel__content');

const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderStory(p, cols = 'g-12') {
  const st = p.story;
  if (!st) return '';
  const words = st.words || [];
  return `
    <section class="case__story ${cols}" aria-label="Sobre el proyecto">
      <p class="eyebrow case__story-eyebrow">Sobre el proyecto</p>
      <p class="case__story-lead">${st.lead}</p>
      <div class="case__story-body">
        <p>${st.text}</p>
        ${words.length ? `<p class="case__story-words">Hecho con
          <span class="case__rotator" aria-label="${words.join(', ')}">${words.map((w, i) =>
            `<span style="--i:${i}" aria-hidden="true">${w}</span>`).join('')}</span></p>` : ''}
      </div>
    </section>`;
}

function renderModule(p, m) {
  return `
    <section class="case__module${m.wide ? ' case__module--wide' : ''}" aria-label="${m.title}">
      <header class="case__module-head">
        <span class="case__module-n">${m.n}</span>
        <h3>${m.title}</h3>
        <p>${m.text}</p>
      </header>
      <div class="case__module-grid${m.cols > 2 ? ` case__module-grid--${m.cols}` : ''}">
        ${m.items.map(item => renderItem(p, item)).join('')}
      </div>
    </section>`;
}

// Muro: todas las piezas en columnas, cada una con su proporción original
function renderWall(p, w) {
  return `
    <section class="case__module case__module--wide case__wall" aria-label="${w.title}">
      <header class="case__module-head">
        <h3>${w.title}</h3>
        <p>${w.text}</p>
      </header>
      <div class="case__wall-grid">
        ${w.items.map(item => renderItem(p, item)).join('').replaceAll(' loading="lazy"', '')}
      </div>
    </section>`;
}

function renderItem(p, [kind, a, b, c]) {
  if (kind === 'module') return renderModule(p, a);
  if (kind === 'wall') return renderWall(p, a);
  if (kind === 'quote') return `<p class="case__quote">“${a}”</p>`;
  if (kind === 'story') return renderStory(p, a);
  if (kind === 'video') {
    // en silencio y en bucle; se reproduce solo mientras está en pantalla (ver watchVideos).
    // Con "reducir movimiento" no arranca solo y muestra controles
    const play = REDUCED_MOTION ? 'controls' : 'data-autoplay loop';
    return `<video${b ? ` class="${b}"` : ''} src="img/${a}"${c ? ` poster="img/${c}"` : ''} ${play} muted playsinline preload="none" aria-label="${p.title}"></video>`;
  }
  if (kind === 'film') {
    // vídeo largo con sonido: no arranca solo, se ve con controles
    return `<video class="${b}" src="img/${a}"${c ? ` poster="img/${c}"` : ''} controls playsinline preload="none" aria-label="${p.title}"></video>`;
  }
  return `<img${a ? ` class="${a}"` : ''} src="img/${kind}" alt="${p.title}" loading="lazy">`;
}

function renderProject(key) {
  const p = PROJECTS[key];
  const next = ORDER[(ORDER.indexOf(key) + 1) % ORDER.length];
  const gallery = p.gallery.map(item => renderItem(p, item)).join('');
  panelContent.innerHTML = `
    <div class="case__head">
      <div>
        <p class="eyebrow" style="color:var(--blue)">Proyecto</p>
        <h2 class="case__title">${p.title}<em>${p.sub}</em></h2>
      </div>
      <div>
        <p class="case__text">${p.text}</p>
        <div class="case__tags">${p.tags.map((t, i) =>
          `<span class="pill ${['pill--lime', 'pill--pink', 'pill--white'][i % 3]}">${t}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="case__gallery">${gallery}</div>
    <div class="case__next" data-next="${next}">
      <span>Siguiente proyecto</span>
      <strong>${PROJECTS[next].title} <em>${PROJECTS[next].sub}</em> →</strong>
    </div>`;
  panelContent.querySelector('.case__next').addEventListener('click', () => openProject(next));
  watchVideos();
  panelInner.scrollTop = 0;
}

// Los vídeos en bucle solo se cargan y reproducen cuando están a la vista
const videoWatcher = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {});
    else target.pause();
  });
}, { rootMargin: '200px 0px' });

function watchVideos() {
  videoWatcher.disconnect();
  panelContent.querySelectorAll('video[data-autoplay]').forEach(v => videoWatcher.observe(v));
}

function openProject(key) {
  renderProject(key);
  panel.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  history.replaceState(null, '', `#${key}`);
}
function closeProject() {
  videoWatcher.disconnect();
  panelContent.querySelectorAll('video').forEach(v => v.pause());
  panel.classList.remove('is-open');
  panel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  history.replaceState(null, '', '#proyectos');
}

document.querySelectorAll('.card').forEach(c =>
  c.addEventListener('click', () => openProject(c.dataset.project))
);
panel.querySelector('.panel__close').addEventListener('click', closeProject);
panel.addEventListener('click', e => { if (e.target === panel) closeProject(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProject(); });

const initial = location.hash.slice(1);
if (PROJECTS[initial]) openProject(initial);

// ---------- Partículas llevadas por el viento (inicio) ----------
(() => {
  const canvas = document.querySelector('.hero__wind');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  const colors = ['255,255,255', '252,255,130', '255,248,238', '175,197,255'];
  let w, h, dpr, parts = [], running = false, raf = 0, t = 0;

  const make = (anywhere) => ({
    x: anywhere ? Math.random() * w : -10 - Math.random() * 60,
    y: h * (0.25 + Math.random() * 0.75),
    r: 0.6 + Math.random() * 1.8,
    vx: 0.35 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    amp: 0.2 + Math.random() * 0.5,
    a: 0.25 + Math.random() * 0.5,
    c: colors[(Math.random() * colors.length) | 0],
    seed: Math.random() < 0.25,          // algunas son "semillitas" alargadas
  });

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(70, Math.round(w / 22));
    parts = Array.from({ length: n }, () => make(true));
  }

  function frame() {
    t += 0.016;
    const gust = 0.8 + Math.sin(t * 0.35) * 0.45 + Math.sin(t * 1.3) * 0.15; // ráfagas suaves
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.x += p.vx * gust;
      p.y += Math.sin(t * 1.2 + p.phase) * p.amp - 0.05 * gust;
      if (p.x > w + 20 || p.y < -20) Object.assign(p, make(false));
      ctx.fillStyle = `rgba(${p.c},${p.a})`;
      ctx.beginPath();
      if (p.seed) {
        ctx.ellipse(p.x, p.y, p.r * 2.6, p.r * 0.8, Math.sin(t + p.phase) * 0.6, 0, Math.PI * 2);
      } else {
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  addEventListener('resize', resize);
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
})();
