// Curtain intro, driven by scroll position.
(function () {
  var intro = document.getElementById('intro');
  if (!intro) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var stage = document.getElementById('introStage');
  var scene = document.getElementById('introScene');
  var left = document.getElementById('curtainLeft');
  var right = document.getElementById('curtainRight');
  var mono = document.getElementById('curtainMonogram');
  var title = document.getElementById('introTitle');
  var subtitle = document.getElementById('introSubtitle');
  var dateLine = document.getElementById('introDate');
  var hint = document.getElementById('introHint');
  var skip = document.getElementById('introSkip');
  var petals = document.getElementById('introPetals');

  // scatter some falling petals
  for (var i = 0; i < 18; i++) {
    var s = document.createElement('span');
    s.style.left = (Math.random() * 100) + '%';
    s.style.animationDuration = (6 + Math.random() * 6) + 's';
    s.style.animationDelay = (-Math.random() * 10) + 's';
    s.style.transform = 'scale(' + (0.6 + Math.random() * 0.7) + ')';
    petals.appendChild(s);
  }

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function range(p, a, b) { return clamp((p - a) / (b - a)); }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  var ticking = false;

  function update() {
    ticking = false;
    var total = intro.offsetHeight - window.innerHeight;
    var y = window.scrollY - intro.offsetTop;
    var p = total > 0 ? clamp(y / total) : 1;

    // 1) hint fades as soon as you start scrolling
    hint.style.opacity = 1 - range(p, 0, 0.04);

    // 2) monogram fades, curtains part
    var m = range(p, 0.02, 0.10);
    mono.style.opacity = 1 - m;
    mono.style.transform = 'translate(-50%, -50%) scale(' + (1 + m * 0.4) + ')';

    var o = ease(range(p, 0.04, 0.34));
    left.style.transform = 'translateX(' + (-o * 100) + '%) scaleX(' + (1 - o * 0.3) + ')';
    right.style.transform = 'translateX(' + (o * 100) + '%) scaleX(' + (1 - o * 0.3) + ')';

    // 3) names, tagline and dates appear on the stage
    var sc = range(p, 0.12, 0.28);
    scene.style.opacity = sc;
    petals.style.opacity = sc;

    var t = ease(range(p, 0.2, 0.36));
    title.style.opacity = t;
    title.style.transform = 'translateY(' + (20 - t * 20) + 'px)';
    subtitle.style.opacity = range(p, 0.32, 0.44);
    dateLine.style.opacity = range(p, 0.4, 0.52);

    // 4) the whole stage fades into the invitation
    var out = range(p, 0.72, 1);
    stage.style.opacity = 1 - out;
    intro.style.pointerEvents = out > 0.6 ? 'none' : '';
    scene.style.transform = 'scale(' + (1 + out * 0.15) + ')';

    skip.style.display = p > 0.7 ? 'none' : '';
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  skip.addEventListener('click', function () {
    window.scrollTo({ top: intro.offsetTop + intro.offsetHeight - window.innerHeight, behavior: 'smooth' });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
