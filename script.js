// cr-front/script.js
window.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeSwitch = document.getElementById('theme-switch');

  // Restore theme
  const saved = localStorage.getItem('theme');
  if (saved === 'light') body.classList.add('light-mode');
  if (themeSwitch) themeSwitch.checked = body.classList.contains('light-mode');

  // Theme switch handler
  if (themeSwitch) {
    themeSwitch.addEventListener('change', function () {
      if (this.checked) {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
      } else {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // Typewriter animation for hero title on page entry
  function typeTextWithCaret(element, text, delay = 40) {
    if (!element) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // prepare container with a span for content and a span for caret
    element.textContent = '';
    let contentSpan = element.querySelector('.typed-content');
    let caretSpan = element.querySelector('.caret');
    if (!contentSpan) {
      contentSpan = document.createElement('span');
      contentSpan.className = 'typed-content';
      element.appendChild(contentSpan);
    }
    if (!caretSpan) {
      caretSpan = document.createElement('span');
      caretSpan.className = 'caret';
      caretSpan.setAttribute('aria-hidden', 'true');
      element.appendChild(caretSpan);
    }

    if (prefersReduced) {
      contentSpan.textContent = text;
      caretSpan.style.display = 'none';
      element.classList.remove('typing');
      return;
    }

    element.classList.add('typing');
    contentSpan.textContent = '';
    caretSpan.style.display = '';

    let i = 0;
    const timer = setInterval(() => {
      contentSpan.textContent += text.charAt(i);
      i += 1;
      // Move caret by ensuring it's the last child (it already is) — browsers place caret after text
      if (i >= text.length) {
        clearInterval(timer);
        // Keep the caret visible and blinking after finishing.
        // Do not remove the 'typing' class or hide the caret so it continues to blink.
        caretSpan.style.display = '';
      }
    }, delay);
  }

  const heroTitleEl = document.querySelector('.hero-title');
  if (heroTitleEl) {
    const fullText = heroTitleEl.textContent.trim();
    // clear original text to avoid duplication
    heroTitleEl.textContent = '';
    setTimeout(() => typeTextWithCaret(heroTitleEl, fullText, 30), 220);
  }

  // Contact form handler
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const contactReset = document.getElementById('contact-reset');

  function validateGmail(email) {
    return /^[a-z0-9._%+-]+@gmail\.com$/i.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !message) {
        contactFeedback.textContent = 'Please fill in all fields.';
        return;
      }

      if (!validateGmail(email)) {
        contactFeedback.textContent = 'Please enter a valid Gmail address (example@gmail.com).';
        return;
      }

      // Build mailto link
      const subject = encodeURIComponent(`Message from ${name} via portfolio`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const mailto = `mailto:kareem16455@gmail.com?subject=${subject}&body=${body}`;

      // Open user's email client
      window.location.href = mailto;
      contactFeedback.textContent = 'Opening your email client...';
    });

    contactReset.addEventListener('click', () => {
      contactForm.reset();
      if (contactFeedback) contactFeedback.textContent = '';
    });
  }

  // Animated particles in background
  const bg = document.getElementById('bg-anim');
  if (!bg) return;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = 0;
  bg.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.max(1, window.devicePixelRatio || 1);

  function resizeCanvas() {
    w = window.innerWidth;
    h = window.innerHeight;
    // size canvas using devicePixelRatio for crisp circles
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    // normalize drawing coordinates to CSS pixels
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', () => { dpr = Math.max(1, window.devicePixelRatio || 1); resizeCanvas(); init(); });

  let particles = [];
  function init() {
    particles = [];
    // Increase particle density for a lively background while capping for performance
    const area = w * h;
    const count = Math.min(1400, Math.max(120, Math.round(area / 15000)));
    for (let i = 0; i < count; i++) {
      const px = Math.random() * w;
      const py = Math.random() * h;
      const baseR = 1.2 + Math.random() * 5.2; // varied radius
      particles.push({
        x: px,
        y: py,
        ox: px,
        oy: py,
        r: baseR,
        baseR: baseR,
        dx: -0.5 + Math.random() * 1.0,
        dy: -0.5 + Math.random() * 1.0,
        o: 0.18 + Math.random() * 0.32,
        sway: 6 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.6, // cycles per second multiplier
      });
    }
  }
  init();
  // Mouse interaction state for background particles
  let bgMouseActive = false;
  let bgMousePressed = false;
  let mouseLastMove = 0;
  const influenceBase = 220; // base influence radius, will scale with viewport

  // Update mouse activity (note: mouseX/mouseY are set earlier for custom cursor)
  window.addEventListener('pointermove', (e) => {
    mouseLastMove = Date.now();
    bgMouseActive = true;
  });
  window.addEventListener('pointerdown', () => { bgMousePressed = true; });
  window.addEventListener('pointerup', () => { bgMousePressed = false; });
  window.addEventListener('pointerleave', () => { bgMouseActive = false; });

  // time reference for oscillation
  let startTs = performance.now();
  function draw() {
    const now = performance.now();
    const t = (now - startTs) / 1000; // seconds elapsed

    // clear with slight transparency to create motion trails effect when desired
    ctx.clearRect(0, 0, w, h);
    const isLight = body.classList.contains('light-mode');

    // calculate influence radius based on viewport
    const influenceRadius = Math.max(120, Math.min(520, Math.hypot(w, h) / 6)) * (bgMousePressed ? 1.22 : 1);

    for (const p of particles) {
      // continuous organic motion: base velocity + oscillation
      const oscX = Math.cos(t * p.speed + p.phase) * (p.sway * 0.6);
      const oscY = Math.sin(t * p.speed + p.phase) * (p.sway * 0.45);

      // apply small per-particle gentle push and oscillation
      p.x += p.dx * 0.9 + oscX * 0.035;
      p.y += p.dy * 0.9 + oscY * 0.035;

      // interactive force toward/away from pointer
      if (bgMouseActive && mouseX != null && mouseY != null) {
        const dxm = mouseX - p.x;
        const dym = mouseY - p.y;
        const dist = Math.sqrt(dxm * dxm + dym * dym) || 0.0001;
        if (dist < influenceRadius) {
          const nx = dxm / dist;
          const ny = dym / dist;
          // Unpressed: repel from pointer (negative), Pressed: gentle attract
          const strength = (1 - dist / influenceRadius) * (bgMousePressed ? 0.12 : -0.22);
          p.dx += nx * strength;
          p.dy += ny * strength;
        }
      }

      // gentle damping + limit velocity
      p.dx *= 0.986;
      p.dy *= 0.986;
      const maxV = 3.2;
      if (p.dx > maxV) p.dx = maxV;
      if (p.dx < -maxV) p.dx = -maxV;
      if (p.dy > maxV) p.dy = maxV;
      if (p.dy < -maxV) p.dy = -maxV;

      // draw particle (larger glow for bigger particles)
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      // reduce overall brightness and soften glow
      const alpha = Math.max(0.04, Math.min(1, p.o * 0.72));
      ctx.fillStyle = isLight ? `rgba(255,215,0,${alpha + 0.03})` : `rgba(255,215,0,${alpha})`;
      ctx.shadowColor = 'rgba(255,215,0,0.38)';
      ctx.shadowBlur = 3 + p.r * 1.2;
      ctx.fill();

      // wrap around edges smoothly
      if (p.x < -40) p.x = w + 40;
      if (p.x > w + 40) p.x = -40;
      if (p.y < -40) p.y = h + 40;
      if (p.y > h + 40) p.y = -40;
    }

    // slowly clear mouseActive if no recent movement (keeps particles settling)
    if (Date.now() - mouseLastMove > 900) bgMouseActive = false;

    requestAnimationFrame(draw);
  }
  draw();

  // --- Custom pointer interactions ---
  // Create a lightweight custom cursor that follows the real pointer.
  const customCursor = document.createElement('div');
  customCursor.className = 'custom-cursor';
  document.body.appendChild(customCursor);

  let mouseX = -100,
    mouseY = -100,
    cursorX = -100,
    cursorY = -100;

  // Smooth follow using linear interpolation
  function lerp(a, b, n) {
    return (1 - n) * a + n * b;
  }

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // reveal cursor when pointer moves
    customCursor.classList.remove('hidden');
  });

  window.addEventListener('pointerdown', () => customCursor.classList.add('pressed'));
  window.addEventListener('pointerup', () => customCursor.classList.remove('pressed'));

  // Hide cursor when pointer leaves window
  window.addEventListener('pointerleave', () => customCursor.classList.add('hidden'));

  // Elements that should trigger an interactive hover state
  const interactiveSelectors = ['a', '.btn', '.nav-item a', '.github-project', 'input, button, textarea, select'];
  const interactiveElements = document.querySelectorAll(interactiveSelectors.join(','));

  interactiveElements.forEach((el) => {
    el.addEventListener('pointerenter', () => customCursor.classList.add('hover'));
    el.addEventListener('pointerleave', () => customCursor.classList.remove('hover'));
  });

  // Small parallax tilt for hero photo
  const heroPhotoWrap = document.querySelector('.hero-photo-wrap');
  if (heroPhotoWrap) {
    heroPhotoWrap.addEventListener('pointermove', (e) => {
      const rect = heroPhotoWrap.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = py * 6; // tilt x
      const ry = px * -6; // tilt y
      heroPhotoWrap.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    heroPhotoWrap.addEventListener('pointerleave', () => {
      heroPhotoWrap.style.transform = '';
    });
  }

  function updateCursor() {
    // ease cursor toward mouse
    cursorX = lerp(cursorX, mouseX, 0.18);
    cursorY = lerp(cursorY, mouseY, 0.18);
    customCursor.style.transform = `translate3d(${Math.round(cursorX)}px, ${Math.round(cursorY)}px, 0)`;
    requestAnimationFrame(updateCursor);
  }
  requestAnimationFrame(updateCursor);

  // Section transitions: add classes and observe visibility
  (function setupSectionTransitions() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selector = 'main > section, section';
    const sections = Array.from(document.querySelectorAll(selector)).filter(Boolean);
    if (!sections.length) return;

    // initialize with base class
    sections.forEach((s, i) => {
      s.classList.add('section-animate');
      // store index for optional stagger
      s.dataset.sectionIndex = String(i);
    });

    if (prefersReduced) {
      // Respect reduced motion: reveal all instantly
      sections.forEach((s) => s.classList.add('in-view'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        const idx = Number(el.dataset.sectionIndex) || 0;
        if (entry.isIntersecting) {
          // stagger based on index for nicer flow
          el.style.transitionDelay = `${Math.min(400, idx * 70)}ms`;
          el.classList.add('in-view');
          el.classList.remove('out-view');
        } else {
          // smaller delay when leaving
          el.style.transitionDelay = `0ms`;
          el.classList.remove('in-view');
          el.classList.add('out-view');
        }
      });
    }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: [0, 0.08, 0.28, 0.6] });

    sections.forEach((s) => io.observe(s));
  })();
});
