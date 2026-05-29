  // Year
  document.getElementById('yr').textContent = '© ' + new Date().getFullYear();

  // Typewriter
  const phrases = ['Python developer', 'Bot builder', 'Frontend learner', 'Open to work'];
  let pi = 0, ci = 0, del = false;
  const tw = document.getElementById('typewriter');
  function tick() {
    const word = phrases[pi];
    if (!del) {
      tw.textContent = word.slice(0, ++ci);
      if (ci === word.length) { del = true; setTimeout(tick, 1800); return; }
    } else {
      tw.textContent = word.slice(0, --ci);
      if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(tick, del ? 60 : 90);
  }
  tick();

  // Nav scroll
  const hdr = document.getElementById('hdr');
  const nls = document.querySelectorAll('.nl');
  const secs = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', scrollY > 40);
    document.getElementById('btt').classList.toggle('show', scrollY > 300);

    let cur = '';
    secs.forEach(s => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
    nls.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  });

  // Hamburger
  const ham = document.getElementById('ham');
  const navL = document.getElementById('navLinks');
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    navL.classList.toggle('open');
  });
  navL.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    ham.classList.remove('open'); navL.classList.remove('open');
  }));

  // Intersection observer — skills + cards
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const el = e.target;
        const delay = (el.dataset.delay || 0);
        setTimeout(() => {
          el.classList.add('reveal');
          const fill = el.querySelector('.skill-fill');
          if (fill) fill.style.width = (el.dataset.pct || 0) + '%';
        }, delay);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-item').forEach((el, i) => {
    el.dataset.delay = i * 60;
    obs.observe(el);
  });

  // Project filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.f;
      document.querySelectorAll('.proj-card').forEach(c => {
        c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f);
      });
    });
  });

  // Contact form
  const form = document.getElementById('cf');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('cf-name');
    const email = document.getElementById('cf-email');
    const msg   = document.getElementById('cf-msg');
    let ok = true;

    [['fg-name', name, v => v.trim().length > 0],
     ['fg-email', email, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
     ['fg-msg', msg, v => v.trim().length > 0]
    ].forEach(([id, field, test]) => {
      const ok2 = test(field.value);
      document.getElementById(id).classList.toggle('err', !ok2);
      if (!ok2) ok = false;
    });

    if (ok) {
      const formData = new FormData(form);
      fetch('https://formspree.io/f/xgoqdgro', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
      .then(response => {
        if (response.ok) {
          document.getElementById('formCard').style.display = 'none';
          document.getElementById('successBox').classList.add('show');
          form.reset();
          setTimeout(() => {
            document.getElementById('formCard').style.display = 'block';
            document.getElementById('successBox').classList.remove('show');
          }, 5000);
        }
      })
      .catch(() => {
        document.getElementById('formCard').style.display = 'none';
        document.getElementById('successBox').classList.add('show');
        form.reset();
        setTimeout(() => {
          document.getElementById('formCard').style.display = 'block';
          document.getElementById('successBox').classList.remove('show');
        }, 5000);
      });
    }
  });

  // Back to top
  document.getElementById('btt').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
