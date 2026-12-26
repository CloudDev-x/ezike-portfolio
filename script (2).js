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

// ---- GLITCH TEXT EFFECT ON HERO NAME ----
(function() {
  var heroName = document.querySelector('.hero-name');
  if (!heroName) return;
  var origHTML = heroName.innerHTML;
  var origText = heroName.textContent;
  heroName.setAttribute('data-text', origText);

  var glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`01';

  heroName.addEventListener('mouseenter', function() {
    if (heroName.classList.contains('glitching')) return;
    heroName.classList.add('glitching');

    var spans = heroName.querySelectorAll('br, .name-accent');
    // Scramble text content
    var textNodes = [];
    function walk(node) {
      if (node.nodeType === 3 && node.textContent.trim()) textNodes.push(node);
      else if (node.nodeType === 1) {
        for (var i = 0; i < node.childNodes.length; i++) walk(node.childNodes[i]);
      }
    }
    walk(heroName);

    var originals = textNodes.map(function(n) { return n.textContent; });
    var iterations = 0;
    var maxIterations = 8;

    var interval = setInterval(function() {
      iterations++;
      textNodes.forEach(function(node, idx) {
        var orig = originals[idx];
        var scrambled = '';
        for (var c = 0; c < orig.length; c++) {
          if (orig[c] === ' ' || orig[c] === '\n') scrambled += orig[c];
          else if (iterations > maxIterations * (c / orig.length)) scrambled += orig[c];
          else scrambled += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }
        node.textContent = scrambled;
      });

      if (iterations >= maxIterations) {
        clearInterval(interval);
        textNodes.forEach(function(node, idx) { node.textContent = originals[idx]; });
        setTimeout(function() { heroName.classList.remove('glitching'); }, 100);
      }
    }, 50);
  });
})();

// ---- 3D PARALLAX TILT ON PHOTO ----
(function() {
  var wrap = document.querySelector('.hero-photo-wrap');
  if (!wrap || window.innerWidth < 700) return;

  // Add shine overlay
  var shine = document.createElement('div');
  shine.className = 'tilt-shine';
  wrap.appendChild(shine);

  wrap.addEventListener('mousemove', function(e) {
    var rect = wrap.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width;
    var y = (e.clientY - rect.top) / rect.height;
    var rotateY = (x - 0.5) * 20;
    var rotateX = (0.5 - y) * 20;
    wrap.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.02, 1.02, 1.02)';
    shine.style.background = 'radial-gradient(circle at ' + (x * 100) + '% ' + (y * 100) + '%, rgba(255,255,255,0.15) 0%, transparent 60%)';
  });

  wrap.addEventListener('mouseleave', function() {
    wrap.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    wrap.style.transition = 'transform 0.5s ease-out';
    setTimeout(function() { wrap.style.transition = 'transform 0.1s ease-out'; }, 500);
  });

  wrap.addEventListener('mouseenter', function() {
    wrap.style.transition = 'transform 0.1s ease-out';
  });
})();

// ---- CUSTOM CURSOR GLOW ----
(function() {
  var glow = document.getElementById('cursorGlow');
  if (!glow || 'ontouchstart' in window) return;

  document.addEventListener('mousemove', function(e) {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    if (!glow.classList.contains('visible')) glow.classList.add('visible');
  });

  document.addEventListener('mousedown', function() { glow.classList.add('clicking'); });
  document.addEventListener('mouseup', function() { glow.classList.remove('clicking'); });
  document.addEventListener('mouseleave', function() { glow.classList.remove('visible'); });
})();

// ---- KONAMI CODE EASTER EGG ----
(function() {
  var konamiSequence = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  var pos = 0;
  var overlay = document.getElementById('konamiOverlay');
  if (!overlay) return;

  document.addEventListener('keydown', function(e) {
    var expected = konamiSequence[pos];
    if (e.key === expected || e.key.toLowerCase() === expected) {
      pos++;
      if (pos === konamiSequence.length) {
        pos = 0;
        overlay.classList.add('active');
        setTimeout(function() {
          overlay.addEventListener('click', function dismiss() {
            overlay.classList.remove('active');
            overlay.removeEventListener('click', dismiss);
          });
        }, 100);
        setTimeout(function() { overlay.classList.remove('active'); }, 5000);
      }
    } else {
      pos = 0;
    }
  });
})();

// ---- TEXT SCRAMBLE ON SCROLL FOR COMMAND HEADINGS ----
(function() {
  var cmds = document.querySelectorAll('.cmd');
  var glitchChars = '!<>-_\\/[]{}—=+*^?#@$%&01';

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      if (el.dataset.scrambled) return;
      el.dataset.scrambled = '1';

      var original = el.textContent;
      if (!original.trim() || el.querySelector('.cursor')) return;

      var iterations = 0;
      var maxIter = 10;
      var interval = setInterval(function() {
        iterations++;
        var output = '';
        for (var i = 0; i < original.length; i++) {
          if (original[i] === ' ') { output += ' '; continue; }
          if (iterations > maxIter * (i / original.length)) output += original[i];
          else output += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }
        el.textContent = output;
        if (iterations >= maxIter) {
          clearInterval(interval);
          el.textContent = original;
        }
      }, 40);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  cmds.forEach(function(cmd) { observer.observe(cmd); });
})();

// ---- INTERACTIVE TERMINAL ----
(function() {
  var input = document.getElementById('termInput');
  var output = document.getElementById('termOutput');
  if (!input || !output) return;

  var history = [];
  var historyIdx = -1;

  var commands = {
    help: function() {
      return [
        { text: 'Available commands:', cls: 'cyan' },
        { text: '  help          — show this menu', cls: '' },
        { text: '  whoami        — who is ezike', cls: '' },
        { text: '  skills        — list technical skills', cls: '' },
        { text: '  projects      — list projects', cls: '' },
        { text: '  certs         — show certifications', cls: '' },
        { text: '  contact       — get in touch', cls: '' },
        { text: '  neofetch      — system info', cls: '' },
        { text: '  uptime        — how long in cloud', cls: '' },
        { text: '  sudo hire ezike — 🤔', cls: '' },
        { text: '  fortune       — random quote', cls: '' },
        { text: '  clear         — clear terminal', cls: '' },
        { text: '  secret        — ???', cls: 'dim' }
      ];
    },
    whoami: function() {
      return [
        { text: 'Ezike Chukwuletam', cls: 'cyan' },
        { text: 'Cloud Engineer & DevOps Practitioner', cls: '' },
        { text: 'Based in Lagos, Nigeria', cls: '' },
        { text: 'Building infrastructure that scales.', cls: 'green' }
      ];
    },
    skills: function() {
      return [
        { text: '☁ Cloud      — AWS, Azure', cls: '' },
        { text: '🏗 IaC        — Terraform, CloudFormation', cls: '' },
        { text: '🐳 Containers — Docker, Kubernetes, EKS', cls: '' },
        { text: '🔄 CI/CD      — GitHub Actions, Jenkins, Argo CD', cls: '' },
        { text: '🐍 Languages  — Python, Bash, TypeScript', cls: '' },
        { text: '📊 Monitoring — CloudWatch, Prometheus, Grafana', cls: '' }
      ];
    },
    projects: function() {
      return [
        { text: '📁 ~/projects/', cls: 'yellow' },
        { text: '├── cloud-sentinel/', cls: '' },
        { text: '├── event-driven-order-processing/', cls: '' },
        { text: '├── serverless-document-pipeline/', cls: '' },
        { text: '├── tender-analysis-agent/', cls: '' },
        { text: '├── incident-triage-bot/', cls: '' },
        { text: '└── eks-microservices-platform/', cls: '' },
        { text: '', cls: '' },
        { text: '6 directories — scroll up to explore ↑', cls: 'dim' }
      ];
    },
    certs: function() {
      return [
        { text: '✦ AWS Solutions Architect — Associate', cls: 'yellow' },
        { text: '✦ AWS Cloud Practitioner', cls: 'yellow' }
      ];
    },
    contact: function() {
      return [
        { text: 'EMAIL    = chukwuletamezike@gmail.com', cls: '' },
        { text: 'GITHUB   = github.com/clouddev-x', cls: '' },
        { text: 'LINKEDIN = linkedin.com/in/ezike-chukwuletam', cls: '' }
      ];
    },
    neofetch: function() {
      return [
        { text: '    ☁ ezike@cloud', cls: 'ascii-art-line' },
        { text: '    ─────────────────', cls: 'dim' },
        { text: '    OS:       AWS / Azure / Linux', cls: '' },
        { text: '    Host:     Lagos, Nigeria', cls: '' },
        { text: '    Uptime:   2+ years in cloud', cls: '' },
        { text: '    Packages: Terraform, Docker, K8s', cls: '' },
        { text: '    Shell:    bash + fish', cls: '' },
        { text: '    Terminal: JetBrains Mono', cls: '' },
        { text: '    CPU:      8 cores (always learning)', cls: '' },
        { text: '    Memory:   920+ community members', cls: 'green' }
      ];
    },
    uptime: function() {
      var start = new Date(2024, 8, 1);
      var now = new Date();
      var days = Math.floor((now - start) / 86400000);
      return [{ text: 'up ' + days + ' days, certified, zero downtime', cls: 'green' }];
    },
    fortune: function() {
      var quotes = [
        '"If it can be deployed twice and break differently each time, it needs Terraform." — ezike',
        '"The best infrastructure is invisible: it just works." — ezike',
        '"Automate what should not be manual." — ezike',
        '"YAML that ships > YAML that sits." — ezike',
        '"kubectl get pods -A | grep -v Running  — my morning cardio" — ezike',
        '"There are only two hard problems: cache invalidation, naming things, and off-by-one errors." — unknown'
      ];
      return [{ text: quotes[Math.floor(Math.random() * quotes.length)], cls: 'yellow' }];
    },
    clear: function() {
      output.innerHTML = '';
      return [];
    },
    secret: function() {
      return [
        { text: '🔐 Konami Code detected as a valid input...', cls: 'magenta' },
        { text: '   Try: ↑ ↑ ↓ ↓ ← → ← → B A', cls: 'dim' },
        { text: '   (use your keyboard anywhere on the page)', cls: 'dim' }
      ];
    }
  };

  commands['sudo'] = function(args) {
    if (args === 'hire ezike' || args === 'hire ezike --force') {
      return [
        { text: '[sudo] password for recruiter: ********', cls: 'dim' },
        { text: '✓ HIRING APPROVED', cls: 'green' },
        { text: '', cls: '' },
        { text: '  Deploying Ezike Chukwuletam to your team...', cls: 'cyan' },
        { text: '  ████████████████████████████ 100%', cls: 'green' },
        { text: '', cls: '' },
        { text: '  📧 Reach out: chukwuletamezike@gmail.com', cls: 'yellow' },
        { text: '  🔗 LinkedIn: linkedin.com/in/ezike-chukwuletam', cls: 'yellow' }
      ];
    }
    return [{ text: 'sudo: unknown command. Try: sudo hire ezike', cls: 'red' }];
  };

  function processCommand(cmd) {
    var trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    // Add the command line to output
    addLine('ezike@cloud:~$ ' + cmd, 'cyan');

    // Parse
    var parts = trimmed.split(/\s+/);
    var base = parts[0];
    var args = parts.slice(1).join(' ');

    if (commands[base]) {
      var result = typeof commands[base] === 'function' ? commands[base](args) : commands[base];
      result.forEach(function(line) { addLine(line.text, line.cls); });
    } else {
      addLine('command not found: ' + base + '. Type help for available commands.', 'red');
    }
    addLine('', '');
  }

  function addLine(text, cls) {
    var div = document.createElement('div');
    div.className = 'term-line' + (cls ? ' ' + cls : '');
    div.textContent = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  }

  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      var val = input.value;
      if (val.trim()) { history.unshift(val); historyIdx = -1; }
      processCommand(val);
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        historyIdx++;
        input.value = history[historyIdx];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = history[historyIdx];
      } else {
        historyIdx = -1;
        input.value = '';
      }
    }
  });
})();
