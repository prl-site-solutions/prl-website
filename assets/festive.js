/* Festive decorations for the homepage: snow in the hero, fairy lights under
 * the nav, baubles hanging in the hero corners.
 *
 * Switches itself on from 1 December to 6 January (Twelfth Night), UK time on
 * the visitor's clock, so nobody has to remember to take it down.
 * Preview any time with ?festive=1, force off with ?festive=0.
 *
 * Everything is pointer-events:none and sits behind the hero text, so no link
 * or button is ever covered. Honours prefers-reduced-motion.
 */
(function () {
  var q = new URLSearchParams(location.search).get('festive');
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var inSeason = m === 11 || (m === 0 && d <= 6);
  if (q === '0' || (!inSeason && q !== '1')) return;

  var hero = document.querySelector('.hero');
  var nav = document.getElementById('nav');
  if (!hero || !nav) return;

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLOURS = ['#e11d48', '#16a34a', '#f59e0b', '#38bdf8', '#f472b6'];

  var css = [
    '.fx-lights{position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;z-index:0;overflow:visible}',
    '.fx-lights svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}',
    '.fx-bulb{position:absolute;width:8px;height:13px;margin-left:-4px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;transform-origin:50% 0}',
    '.fx-bulb::before{content:"";position:absolute;left:1px;top:-4px;width:6px;height:5px;border-radius:1px;background:#4b5563}',
    '.fx-bulb.tw{animation:fxTwinkle var(--t,2.4s) ease-in-out infinite;animation-delay:var(--dl,0s)}',
    '@keyframes fxTwinkle{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.35;filter:brightness(.7)}}',
    '.fx-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}',
    '.fx-orns{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}',
    '.fx-orn{position:absolute;top:0;transform-origin:50% 0}',
    '.fx-orn.sw{animation:fxSway var(--t,5s) ease-in-out infinite alternate;animation-delay:var(--dl,0s)}',
    '.fx-orn i{display:block;width:1px;margin:0 auto;background:rgba(255,255,255,.45)}',
    '.fx-orn b{display:block;width:10px;height:7px;margin:0 auto -2px;border-radius:2px 2px 0 0;background:linear-gradient(#fde68a,#b45309)}',
    '.fx-orn span{display:block;border-radius:50%;box-shadow:0 8px 20px rgba(0,0,0,.35),inset -6px -8px 14px rgba(0,0,0,.25)}',
    '@keyframes fxSway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}',
    '@media (max-width:900px){.fx-orn.wide{display:none}}',
    '@media print{.fx-lights,.fx-snow,.fx-orns{display:none}}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ---- Fairy lights along the bottom edge of the fixed nav ----------------
  var lights = document.createElement('div');
  lights.className = 'fx-lights';
  lights.setAttribute('aria-hidden', 'true');
  nav.appendChild(lights);

  function drawLights() {
    var w = nav.clientWidth, gap = w < 640 ? 38 : 48, n = Math.ceil(w / gap), sag = 12;
    var path = 'M0,0', html = '';
    for (var i = 0; i < n; i++) {
      var x0 = i * gap, mid = x0 + gap / 2;
      path += ' Q' + mid + ',' + sag * 2 + ' ' + (x0 + gap) + ',0';
      var c = COLOURS[i % COLOURS.length];
      var rot = ((i % 2) ? 8 : -8);
      html += '<div class="fx-bulb' + (still ? '' : ' tw') + '" style="left:' + mid + 'px;top:' + (sag + 3) +
        'px;background:' + c + ';box-shadow:0 0 8px 2px ' + c + ',0 0 18px 4px ' + c + '66;transform:rotate(' + rot +
        'deg);--t:' + (1.8 + Math.random() * 1.8).toFixed(2) + 's;--dl:' + (-Math.random() * 3).toFixed(2) + 's"></div>';
    }
    lights.innerHTML = '<svg aria-hidden="true"><path d="' + path +
      '" fill="none" stroke="#1f2937" stroke-width="1.5" stroke-opacity=".75"/></svg>' + html;
  }
  drawLights();

  // ---- Baubles hanging into the hero, behind the text ---------------------
  var orns = document.createElement('div');
  orns.className = 'fx-orns';
  orns.setAttribute('aria-hidden', 'true');
  // x as % of hero width, string length, bauble size, colour, wide-screen-only
  var set = [
    [3, 150, 34, '#e11d48', 0], [8.5, 210, 26, '#f59e0b', 1], [14, 120, 22, '#16a34a', 1],
    [86, 130, 24, '#38bdf8', 1], [91.5, 200, 30, '#16a34a', 1], [97, 140, 34, '#e11d48', 0]
  ];
  set.forEach(function (o) {
    var el = document.createElement('div');
    el.className = 'fx-orn' + (still ? '' : ' sw') + (o[4] ? ' wide' : '');
    el.style.left = 'clamp(6px, calc(' + o[0] + '% - ' + o[2] / 2 + 'px), calc(100% - ' + (o[2] + 6) + 'px))';
    el.style.setProperty('--t', (4 + Math.random() * 2.5).toFixed(2) + 's');
    el.style.setProperty('--dl', (-Math.random() * 4).toFixed(2) + 's');
    el.innerHTML = '<i data-len="' + o[1] + '"></i><b></b><span style="width:' + o[2] + 'px;height:' + o[2] +
      'px;background:radial-gradient(circle at 32% 30%,#fff 0,' + o[3] + ' 22%,' + o[3] + ' 55%,rgba(0,0,0,.45) 100%)"></span>';
    orns.appendChild(el);
  });
  hero.insertBefore(orns, hero.firstChild);
  // Strings start under the fixed nav, so measure from its bottom edge.
  function layoutOrns() {
    var top = nav.offsetHeight, k = hero.clientWidth < 640 ? 0.4 : 0.75;
    orns.querySelectorAll('i').forEach(function (s) { s.style.height = Math.round(top + s.dataset.len * k) + 'px'; });
  }
  layoutOrns();

  // ---- Snow in the hero ---------------------------------------------------
  var canvas = document.createElement('canvas');
  canvas.className = 'fx-snow';
  canvas.setAttribute('aria-hidden', 'true');
  hero.insertBefore(canvas, hero.firstChild);
  var ctx = canvas.getContext('2d');
  var flakes = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

  function makeFlake(anywhere) {
    var r = Math.random() < 0.12 ? 4 + Math.random() * 3 : 1 + Math.random() * 2.2;
    return {
      x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: r,
      vy: 0.35 + r * 0.18 + Math.random() * 0.3, drift: Math.random() * Math.PI * 2,
      spin: Math.random() * Math.PI, vs: (Math.random() - 0.5) * 0.02, a: 0.45 + Math.random() * 0.5
    };
  }
  function sizeSnow() {
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.min(140, Math.round(W * H / 9000));
    if (still) target = Math.round(target / 2);
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }
  function crystal(f) {
    ctx.save();
    ctx.translate(f.x, f.y); ctx.rotate(f.spin);
    ctx.beginPath();
    for (var k = 0; k < 6; k++) {
      ctx.moveTo(0, 0); ctx.lineTo(0, -f.r * 1.6);
      ctx.moveTo(0, -f.r); ctx.lineTo(f.r * 0.45, -f.r * 1.35);
      ctx.moveTo(0, -f.r); ctx.lineTo(-f.r * 0.45, -f.r * 1.35);
      ctx.rotate(Math.PI / 3);
    }
    ctx.stroke();
    ctx.restore();
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.lineCap = 'round';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      ctx.globalAlpha = f.a;
      if (f.r > 3.5) crystal(f);
      else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }
  function step() {
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.drift += 0.01; f.spin += f.vs;
      f.y += f.vy; f.x += Math.sin(f.drift) * 0.4;
      if (f.y > H + 10) flakes[i] = makeFlake(false);
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
    }
  }

  var running = false, visible = true, raf = 0;
  function loop() {
    step(); draw();
    raf = requestAnimationFrame(loop);
  }
  function sync() {
    var want = !still && visible && !document.hidden;
    if (want && !running) { running = true; raf = requestAnimationFrame(loop); }
    else if (!want && running) { running = false; cancelAnimationFrame(raf); }
  }
  sizeSnow(); draw();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; sync(); }).observe(hero);
  }
  document.addEventListener('visibilitychange', sync);
  sync();

  var t = 0;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () { drawLights(); layoutOrns(); sizeSnow(); draw(); }, 150);
  });
})();
