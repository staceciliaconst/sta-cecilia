/* ================================================================
   LANDING CONSTRUCCIÓN — JavaScript (Vanilla)
   Estructura modular. Cada bloque es independiente y comentado.
   ================================================================ */

/* ----------------------------------------------------------------
   ⚙️ CONFIGURACIÓN — ✏️ EDITAR SOLO ACÁ
   Un único lugar para los datos de contacto. Se aplican a todos
   los botones de WhatsApp y llamada del sitio automáticamente.
   ---------------------------------------------------------------- */
const CONFIG = {
  // Número en formato internacional SIN '+', espacios ni guiones.
  // Ejemplo Argentina: '5492611234567'  ·  Chile: '56912345678'
  telefono: '5492615544974',

  // Texto que aparece a la vista (con formato lindo)
  telefonoVisible: '+54 9 261 554 4974',

  // Mensaje que se autocompleta al abrir WhatsApp
  mensajeWhatsapp: 'Hola! Quería consultar por un presupuesto.',
};

/* ----------------------------------------------------------------
   Utilidad: espera a que el DOM esté listo
   ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==============================================================
     1. DATOS DE CONTACTO — completa los enlaces desde CONFIG
     ============================================================== */
  (function contacto() {
    const waUrl = `https://wa.me/${CONFIG.telefono}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp)}`;
    const telUrl = `tel:+${CONFIG.telefono}`;

    document.querySelectorAll('.js-whatsapp').forEach(el => {
      el.setAttribute('href', waUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    });
    document.querySelectorAll('.js-call').forEach(el => el.setAttribute('href', telUrl));
    document.querySelectorAll('.js-phone-text').forEach(el => { el.textContent = CONFIG.telefonoVisible; });

    // Año dinámico en el footer
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  })();

  /* ==============================================================
     2. PRELOADER — se oculta al cargar la página
     ============================================================== */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('is-hidden'), 400);
  });
  // Fallback por si 'load' ya pasó
  if (document.readyState === 'complete') loader && loader.classList.add('is-hidden');

  /* ==============================================================
     3. NAVBAR — estado al hacer scroll + menú móvil
     ============================================================== */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const onScrollNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  // Cierra el menú al tocar un enlace (en móvil)
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  /* ==============================================================
     4. SCROLL SUAVE con compensación de la navbar fija
     ============================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  /* ==============================================================
     5. REVELADO AL SCROLL (Intersection Observer)
        Aplica .is-visible a los elementos con [data-reveal]
     ============================================================== */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.revealDelay || 0;
        setTimeout(() => entry.target.classList.add('is-visible'), delay);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => revealObs.observe(el));
  }

  /* ==============================================================
     6. HERO — parallax del fondo + partículas sutiles
     ============================================================== */
  const heroBg = document.getElementById('heroBg');
  if (heroBg && !prefersReducedMotion) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) heroBg.style.transform = `translateY(${y * 0.35}px) scale(1.05)`;
    }, { passive: true });
  }

  // Partículas (canvas) — puntos flotando muy suaves, tipo polvo de obra
  const canvas = document.getElementById('particles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const COUNT = window.innerWidth < 700 ? 26 : 52;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    const build = () => {
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        sx: (Math.random() - 0.5) * 0.25,
        sy: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.4 + 0.1,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.sx; p.y += p.sy;
        if (p.x < 0 || p.x > canvas.width) p.sx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.sy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,193,7,${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    resize(); build(); draw();
    window.addEventListener('resize', () => { resize(); build(); });
  }

  /* ==============================================================
     7. CONTADORES ANIMADOS (estadísticas)
     ============================================================== */
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.floor(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(tick);
  };
  const counterObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { runCounter(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  /* ==============================================================
     8. TIMELINE — dibuja la línea al entrar en pantalla
     ============================================================== */
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const tObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => { if (e.isIntersecting) { timeline.classList.add('is-drawn'); obs.disconnect(); } });
    }, { threshold: 0.3 });
    tObs.observe(timeline);
  }

  /* ==============================================================
     9. TESTIMONIOS — slider automático + puntos
     ============================================================== */
  (function testimonials() {
    const track = document.getElementById('testiTrack');
    const dotsWrap = document.getElementById('testiDots');
    if (!track) return;
    const slides = track.children.length;
    let index = 0, timer;

    // Crea los puntos
    for (let i = 0; i < slides; i++) {
      const dot = document.createElement('button');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => go(i, true));
      dotsWrap.appendChild(dot);
    }
    const dots = dotsWrap.children;

    const go = (i, manual) => {
      index = (i + slides) % slides;
      track.style.transform = `translateX(-${index * 100}%)`;
      [...dots].forEach((d, n) => d.classList.toggle('is-active', n === index));
      if (manual) restart();
    };
    const next = () => go(index + 1);
    const start = () => { if (!prefersReducedMotion) timer = setInterval(next, 5000); };
    const restart = () => { clearInterval(timer); start(); };

    // Pausa al pasar el mouse
    const slider = document.getElementById('testimonials');
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', start);
    start();
  })();

  /* ==============================================================
     10. GALERÍA + LIGHTBOX
     ============================================================== */
  (function gallery() {
    const items = [...document.querySelectorAll('.gallery__item')];
    if (!items.length) return;

    // Si una tarjeta tiene data-img con foto real, la aplica como fondo
    items.forEach(it => {
      const img = it.dataset.img;
      if (img) {
        it.style.backgroundImage = `url('${img}')`;
        it.style.backgroundSize = 'cover';
        it.style.backgroundPosition = 'center';
      }
    });

    // Construye el lightbox una sola vez
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = `
      <button class="lightbox__close" aria-label="Cerrar">×</button>
      <button class="lightbox__nav lightbox__nav--prev" aria-label="Anterior">‹</button>
      <div>
        <div class="lightbox__stage"><span class="lightbox__ph"></span></div>
        <p class="lightbox__cap"></p>
      </div>
      <button class="lightbox__nav lightbox__nav--next" aria-label="Siguiente">›</button>`;
    document.body.appendChild(lb);

    const stage = lb.querySelector('.lightbox__stage');
    const ph = lb.querySelector('.lightbox__ph');
    const cap = lb.querySelector('.lightbox__cap');
    let current = 0;

    const render = i => {
      current = (i + items.length) % items.length;
      const it = items[current];
      const img = it.dataset.img;
      cap.textContent = it.dataset.caption || '';
      if (img) { stage.style.backgroundImage = `url('${img}')`; ph.style.display = 'none'; }
      else { stage.style.backgroundImage = 'none'; ph.style.display = 'block'; ph.textContent = it.querySelector('.gallery__ph')?.textContent || ''; }
    };
    const open = i => { render(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; };

    items.forEach((it, i) => it.addEventListener('click', () => open(i)));
    lb.querySelector('.lightbox__close').addEventListener('click', close);
    lb.querySelector('.lightbox__nav--prev').addEventListener('click', () => render(current - 1));
    lb.querySelector('.lightbox__nav--next').addEventListener('click', () => render(current + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') render(current - 1);
      if (e.key === 'ArrowRight') render(current + 1);
    });
  })();

  /* ==============================================================
     11. ANTES / DESPUÉS — comparador con arrastre + teclado
     ============================================================== */
  (function compare() {
    const wrap = document.getElementById('compare');
    const before = document.getElementById('compareBefore');
    const handle = document.getElementById('compareHandle');
    if (!wrap) return;
    let dragging = false;

    const setPos = pct => {
      pct = Math.max(0, Math.min(100, pct));
      before.style.width = pct + '%';
      handle.style.left = pct + '%';
      handle.setAttribute('aria-valuenow', Math.round(pct));
    };
    const fromEvent = clientX => {
      const rect = wrap.getBoundingClientRect();
      setPos(((clientX - rect.left) / rect.width) * 100);
    };

    const down = () => { dragging = true; };
    const up = () => { dragging = false; };
    const move = e => { if (dragging) fromEvent(e.touches ? e.touches[0].clientX : e.clientX); };

    handle.addEventListener('mousedown', down);
    wrap.addEventListener('mousedown', e => { down(); fromEvent(e.clientX); });
    window.addEventListener('mouseup', up);
    window.addEventListener('mousemove', move);
    handle.addEventListener('touchstart', down, { passive: true });
    window.addEventListener('touchend', up);
    wrap.addEventListener('touchmove', move, { passive: true });

    // Accesibilidad por teclado
    handle.addEventListener('keydown', e => {
      const now = parseFloat(handle.getAttribute('aria-valuenow'));
      if (e.key === 'ArrowLeft') setPos(now - 4);
      if (e.key === 'ArrowRight') setPos(now + 4);
    });
  })();

  /* ==============================================================
     12. FAQ — acordeón animado (una abierta a la vez)
     ============================================================== */
  document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__q');
    const panel = item.querySelector('.faq__a');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      // Cierra las demás
      document.querySelectorAll('.faq__item.is-open').forEach(other => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq__a').style.maxHeight = null;
        }
      });
      // Alterna la actual
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen);
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
    });
  });

  /* ==============================================================
     13. RIPPLE en botones (.ripple)
     ============================================================== */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement('span');
      wave.className = 'ripple__wave';
      wave.style.width = wave.style.height = size + 'px';
      wave.style.left = (e.clientX - rect.left - size / 2) + 'px';
      wave.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(wave);
      setTimeout(() => wave.remove(), 600);
    });
  });

  /* ==============================================================
     14. BOTÓN VOLVER ARRIBA
     ============================================================== */
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('is-visible', window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

});
