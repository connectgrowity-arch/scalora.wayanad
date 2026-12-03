(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = '#5C6CFF';
  const GA = 2.39996;

  // Interactive Dot-Sphere Canvas Engine
  function sphere(cv, o = {}) {
    if (!cv) return;
    const x = cv.getContext('2d');
    if (!x) return;
    let W = 0, H = 0, dpr = 1;
    const mouse = { x: -1e4, y: -1e4 };

    function rs() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.max(1, W * dpr);
      cv.height = Math.max(1, H * dpr);
    }
    rs();
    addEventListener('resize', rs);

    if (o.mouse) {
      addEventListener('pointermove', (e) => {
        const r = cv.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      }, { passive: true });
    }

    let vis = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        vis = entries[0].isIntersecting;
      }).observe(cv);
    }

    const t0 = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      if (!vis || !W || !H) return;
      const t = (now - t0) / 1000;
      const s = o.get ? o.get() : {};
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);

      const N = o.n || 240;
      const R = Math.min(W, H) * 0.46 * (s.scale || 1);
      const cx = W / 2;
      const cy = H / 2;
      const lit = s.lit;
      const rot = rm ? 0 : t * 0.05 * (s.spin || 1);

      for (let i = 0; i < N; i++) {
        const k = Math.sqrt((i + 0.5) / N);
        const r = R * k * (s.spread || 1);
        const a = i * GA + rot;
        let px = cx + r * Math.cos(a);
        let py = cy + r * Math.sin(a);
        const sh = 1 + 0.42 * (((px - cx) + (py - cy)) / (2 * R));
        const g = Math.min(1, Math.max(0, rm ? 9 : (t - i * 0.004) * 2.4));
        let rad = (R / Math.sqrt(N)) * (0.16 + 0.62 * k) * sh * (s.dot || 1) * g * (o.big || 1);

        if (o.mouse) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const d = Math.hypot(dx, dy);
          const m = R * 0.5;
          if (d > 0 && d < m) {
            const p = Math.pow(1 - d / m, 2) * R * 0.2;
            px += (dx / d) * p;
            py += (dy / d) * p;
            rad *= 1 + (1 - d / m) * 0.5;
          }
        }
        x.fillStyle = lit == null || i < lit ? B : '#26252f';
        x.beginPath();
        x.arc(px, py, Math.max(0.4, rad), 0, Math.PI * 2);
        x.fill();
      }
    }
    requestAnimationFrame(frame);
  }

  // Hero sphere
  sphere($('#c1'), { mouse: 1, big: 1 });

  // Scroll Story sphere
  const st = $('#story');
  if (st) {
    const hs = $$('h2', st);
    const sp = $('#sp');
    const pt = window.SCALORA_STORY_TEXTS || [
      'Your website, search and profiles work together so people can find you.',
      'Consistent content and short video turn visitors into a community.',
      'Reviews, results and a clear offer make you the obvious choice.'
    ];
    let prog = 0;
    sphere($('#c2'), {
      n: 320,
      get: () => ({
        scale: 0.5 + prog * 1.15,
        spread: 1 + prog * 0.25,
        dot: 1 + prog * 0.4,
        spin: 1 + prog * 3
      })
    });
    const sc = () => {
      const r = st.getBoundingClientRect();
      const denom = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / denom));
      prog = p;
      const i = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
      hs.forEach((h, j) => h.classList.toggle('on', j === i));
      if (sp && pt[i]) sp.textContent = pt[i];
    };
    addEventListener('scroll', sc, { passive: true });
    sc();
  }

  // Card hover radial dot reveal
  $$('.cd').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--x', (e.clientX - r.left) + 'px');
      c.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });

  // Presence Score Sphere
  const c3 = $('#c3');
  if (c3) {
    let lit = 0;
    sphere(c3, { n: 200, get: () => ({ lit, scale: 1.02, spin: 0.5 }) });
    const tx = [
      'Tap an option to start.',
      'Barely online. A website and profiles will change this fast.',
      'Early days. The foundations are missing.',
      'Getting there. Consistency is the gap.',
      'Strong base. Video and ads can scale it.',
      'Well covered. Let’s optimise and grow.'
    ];
    const bs = $$('#o button');
    const total = Math.max(1, bs.length);
    bs.forEach((b) => {
      b.addEventListener('click', () => {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true' ? 'true' : 'false');
        const k = bs.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
        lit = Math.round((k / total) * 200);
        const pct = Math.round((k / total) * 100);
        if ($('#pn')) $('#pn').textContent = pct + '%';
        const msgIdx = k === 0 ? 0 : k < 2 ? 1 : k < 4 ? 2 : k < 5 ? 3 : k < total ? 4 : 5;
        if ($('#pm')) $('#pm').textContent = tx[msgIdx];
      });
    });
  }

  // Accessible Mobile Navigation Drawer
  const drawer = $('#mobile-drawer');
  const openBtn = $('#menu-open');
  const closeBtn = $('#menu-close');
  if (drawer && openBtn && closeBtn) {
    const toggleDrawer = (open) => {
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) closeBtn.focus();
      else openBtn.focus();
    };
    openBtn.addEventListener('click', () => toggleDrawer(true));
    closeBtn.addEventListener('click', () => toggleDrawer(false));
    $$('a', drawer).forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) toggleDrawer(false);
    });
  }

  // Audit Form Submission (WordPress AJAX / Node API / mailto fallback)
  const form = $('#f');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('#f-status');
      const btn = $('button[type="submit"]', form);
      const fd = new FormData(form);
      const endpoint = form.getAttribute('data-endpoint');

      if (!endpoint) {
        const mailto = form.getAttribute('data-mailto') || 'agencyscalora@gmail.com';
        location.href = 'mailto:' + encodeURIComponent(mailto) + '?subject=' +
          encodeURIComponent('Audit request from ' + (fd.get('name') || '')) +
          '&body=' + encodeURIComponent('Email: ' + (fd.get('email') || '') + '\nBusiness: ' + (fd.get('business') || '') + '\n\n' + (fd.get('message') || ''));
        return;
      }

      if (btn) btn.disabled = true;
      if (status) {
        status.className = 'form-status';
        status.textContent = 'Sending your audit request...';
      }

      try {
        let res;
        if (form.getAttribute('data-mode') === 'wp-ajax') {
          res = await fetch(endpoint, { method: 'POST', body: fd });
        } else {
          const payload = Object.fromEntries(fd.entries());
          res = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        }
        const data = await res.json();
        if (res.ok && data.success !== false) {
          if (status) {
            status.className = 'form-status ok';
            status.textContent = data.message || (data.data && data.data.message) || 'Thanks! Your audit request has been received.';
          }
          form.reset();
        } else {
          throw new Error((data.data && data.data.message) || data.error || 'Could not send request.');
        }
      } catch (err) {
        if (status) {
          status.className = 'form-status err';
          status.textContent = err.message || 'Something went wrong. Please email agencyscalora@gmail.com.';
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }
})();
