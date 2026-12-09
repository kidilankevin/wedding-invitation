// Floating hearts and sparkles behind the invitation.
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var layer = document.createElement('div');
  layer.className = 'love-layer';
  layer.setAttribute('aria-hidden', 'true');

  var HEART = '<svg viewBox="0 0 32 30"><path d="M16 29C6 21 0 15 0 8.5 0 3.8 3.8 0 8.5 0 11.7 0 14.5 1.8 16 4.4 17.5 1.8 20.3 0 23.5 0 28.2 0 32 3.8 32 8.5 32 15 26 21 16 29Z" fill="currentColor"/></svg>';
  var OUTLINE = '<svg viewBox="0 0 34 32"><path d="M17 30C7 22 1 16 1 9.5 1 4.8 4.8 1 9.5 1 12.7 1 15.5 2.8 17 5.4 18.5 2.8 21.3 1 24.5 1 29.2 1 33 4.8 33 9.5 33 16 27 22 17 30Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var SPARK = '<svg viewBox="0 0 20 20"><path d="M10 0 12 8 20 10 12 12 10 20 8 12 0 10 8 8Z" fill="currentColor"/></svg>';
  var colors = ['#d9798a', '#e0566b', '#f3a0ad', '#7a1c24', '#c59b27'];

  var count = window.innerWidth < 600 ? 14 : 26;
  for (var i = 0; i < count; i++) {
    var el = document.createElement('span');
    el.className = 'float';
    var kind = Math.random();
    var size = 12 + Math.random() * 22;
    var isSpark = kind > 0.8;
    el.innerHTML = isSpark ? SPARK : (kind > 0.55 ? OUTLINE : HEART);
    el.style.color = isSpark ? '#c59b27' : colors[Math.floor(Math.random() * colors.length)];
    el.style.width = (isSpark ? size * 0.6 : size) + 'px';
    el.style.height = (isSpark ? size * 0.6 : size) + 'px';
    el.style.left = (Math.random() * 100) + '%';
    el.style.setProperty('--dur', (14 + Math.random() * 14) + 's');
    el.style.setProperty('--delay', (-Math.random() * 28) + 's');
    el.style.setProperty('--sway', (3 + Math.random() * 3) + 's');
    el.style.setProperty('--rot', (Math.random() * 40 - 20) + 'deg');
    el.style.setProperty('--alpha', (0.25 + Math.random() * 0.35).toFixed(2));
    layer.appendChild(el);
  }

  document.body.insertBefore(layer, document.body.firstChild);
})();
