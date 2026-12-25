// ---- BOOT SEQUENCE ----
(function() {
  var overlay = document.getElementById('bootOverlay');
  if (!overlay) return;
  var lines = overlay.querySelectorAll('.boot-line');
  var progressBar = document.getElementById('bootProgressBar');
  var totalLines = lines.length;
  var revealed = 0;
  lines.forEach(function(line) {
    var delay = parseInt(line.dataset.delay, 10) || 0;
    setTimeout(function() {
      line.classList.add('visible');
      revealed++;
      if (progressBar) progressBar.style.width = Math.round((revealed / totalLines) * 100) + '%';
    }, delay);
  });
  var maxDelay = Math.max.apply(null, Array.from(lines).map(function(l) { return parseInt(l.dataset.delay, 10) || 0; }));
  setTimeout(function() {
    window.scrollTo(0, 0);
    overlay.classList.add('boot-done');
    setTimeout(function() { overlay.style.display = 'none'; window.scrollTo(0, 0); }, 500);
  }, maxDelay + 1000);
})();

// ---- THEME TOGGLE ----
(function() {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var saved = localStorage.getItem('theme');
  if (saved === 'light') { document.documentElement.classList.add('light'); btn.textContent = '☾'; }
  btn.addEventListener('click', function() {
    var isLight = document.documentElement.classList.toggle('light');
    btn.textContent = isLight ? '☾' : '☀';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
})();

// ---- TYPING ANIMATION ON CODE BLOCK ----
(function() {
  var block = document.getElementById('codeBlock');
  if (!block) return;
  var lines = block.querySelectorAll('.code-line');
  lines.forEach(function(l) { l.style.opacity = '0'; });
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        lines.forEach(function(line, i) {
          setTimeout(function() {
            line.style.opacity = '1';
            line.style.transition = 'opacity 0.15s';
          }, i * 120);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.2 });
  setTimeout(function() { observer.observe(block); }, 3200);
})();

// ---- MOBILE NAV ----
(function() {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('mobileNav');
  var close = document.getElementById('menuClose');
  if (!btn || !nav) return;
  btn.addEventListener('click', function() { nav.classList.add('open'); });
  close.addEventListener('click', function() { nav.classList.remove('open'); });
  nav.querySelectorAll('.mobile-nav-item').forEach(function(link) {
    link.addEventListener('click', function() { nav.classList.remove('open'); });
  });
})();

// ---- SCROLL TO TOP ----
(function() {
  var btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 600) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }, { passive: true });
  btn.addEventListener('click', function() { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();

// ---- SCROLL PROGRESS BAR ----
(function() {
  var bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', function() {
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

// ---- PING ANIMATION (scroll-triggered) ----
(function() {
  var section = document.getElementById('ping-section');
  var output = document.getElementById('pingOutput');
  var status = document.getElementById('pingStatus');
  if (!section || !output || !status) return;
  var triggered = false;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        var lines = output.querySelectorAll('.ping-line');
        lines.forEach(function(line, i) {
          setTimeout(function() { line.classList.add('visible'); }, i * 300);
        });
        setTimeout(function() { status.classList.add('visible'); }, lines.length * 300 + 400);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(section);
})();

// ---- EXPANDABLE PROJECT CARDS ----
(function() {
  document.querySelectorAll('.tree-line.expandable').forEach(function(line) {
    line.addEventListener('click', function(e) {
      if (e.target.tagName === 'A' && e.target.getAttribute('href') !== '#') return;
      e.preventDefault();
      var id = line.dataset.project;
      var detail = document.getElementById(id);
      var toggle = line.querySelector('.tree-toggle');
      if (!detail) return;
      detail.classList.toggle('open');
      if (toggle) toggle.textContent = detail.classList.contains('open') ? '▾' : '▸';
    });
  });
})();

// ---- MATRIX RAIN BACKGROUND ----
(function() {
  var canvas = document.getElementById('matrixRain');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var w, h, columns, drops;
  var chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01';

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    var fontSize = 14;
    columns = Math.floor(w / fontSize);
    drops = new Array(columns).fill(1);
  }

  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(10, 10, 10, 0.06)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(90, 247, 142, 0.15)';
    ctx.font = '14px monospace';

    for (var i = 0; i < drops.length; i++) {
      if (Math.random() > 0.3) { drops[i]++; continue; }
      var char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * 14, drops[i] * 14);
      if (drops[i] * 14 > h && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ---- SECTION REVEAL ON SCROLL ----
(function() {
  var sections = document.querySelectorAll('.terminal section');
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(function(s) { observer.observe(s); });
})();
