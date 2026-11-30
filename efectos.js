// Efectos de la landing: luz que sigue al cursor en la portada, recorrido guiado por el scroll
// y fondo de los planes que cambia con la disciplina de cada uno.
(function () {
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tactil = window.matchMedia('(hover: none)').matches;

  /* 1. Portada: la luz revela el color donde pasa el cursor o el dedo */
  var hero = document.querySelector('.hero'), luz = document.querySelector('.hero-luz');
  if (hero && luz) {
    hero.classList.add('con-luz');
    var x = 0.42, y = 0.42, tx = x, ty = y, ultimo = 0, t0 = performance.now();
    var mover = function (cx, cy) {
      var r = hero.getBoundingClientRect();
      tx = (cx - r.left) / r.width; ty = (cy - r.top) / r.height; ultimo = performance.now();
    };
    hero.addEventListener('pointermove', function (e) { mover(e.clientX, e.clientY); });
    hero.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) mover(t.clientX, t.clientY); }, { passive: true });
    var visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(hero);
    (function cuadro(ahora) {
      if (visible) {
        // Sin interacción por 2.5 s, la luz recorre sola al atleta
        if (ahora - ultimo > 2500 && !reducido) {
          var k = (ahora - t0) / 1000;
          tx = 0.36 + Math.sin(k * 0.55) * (tactil ? 0.16 : 0.12);
          ty = 0.40 + Math.sin(k * 0.9) * 0.14;
        }
        x += (tx - x) * 0.09; y += (ty - y) * 0.09;
        luz.style.setProperty('--lx', (x * 100).toFixed(2) + '%');
        luz.style.setProperty('--ly', (y * 100).toFixed(2) + '%');
      }
      if (!reducido) requestAnimationFrame(cuadro);
    })(performance.now());
  }

  /* 2. Recorrido: el scroll avanza de la salida a la meta */
  var rec = document.querySelector('.recorrido');
  if (rec) {
    var cuadros = rec.querySelectorAll('.rec-cuadro'), pasos = rec.querySelectorAll('.rec-pasos li'), barras = rec.querySelectorAll('.rec-barra i');
    var n = cuadros.length, actual = -1, pendiente = false;
    var pintar = function () {
      pendiente = false;
      var r = rec.getBoundingClientRect(), largo = rec.offsetHeight - window.innerHeight;
      var p = Math.min(Math.max(-r.top / (largo || 1), 0), 0.9999);
      var i = Math.floor(p * n), local = p * n - i;
      if (i !== actual) {
        actual = i;
        cuadros.forEach(function (c, k) { c.classList.toggle('activo', k === i); });
        pasos.forEach(function (c, k) { c.classList.toggle('activo', k === i); c.classList.toggle('hecho', k < i); });
      }
      barras.forEach(function (b, k) { b.style.setProperty('--p', k < i ? 1 : k === i ? local : 0); });
      if (!reducido) cuadros[i].querySelector('img').style.transform = 'scale(' + (1.12 - local * 0.12).toFixed(4) + ') translateX(' + ((0.5 - local) * 2).toFixed(2) + '%)';
    };
    var pedir = function () { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    pintar();
  }

  /* 3. Planes: la foto de fondo cambia con la disciplina del plan */
  var fondo = document.querySelector('.planes-fondo');
  if (fondo) {
    var fotos = fondo.querySelectorAll('img');
    var poner = function (plan) { fotos.forEach(function (f) { f.classList.toggle('activa', f.dataset.plan === plan); }); };
    poner('Limitless');
    document.querySelectorAll('.plan').forEach(function (art) {
      var b = art.querySelector('[data-plan]'); if (!b) return;
      var plan = b.dataset.plan;
      art.addEventListener('pointerenter', function () { poner(plan); });
      art.addEventListener('focusin', function () { poner(plan); });
    });
    // En celular no hay cursor: cambia con la tarjeta que está al centro de la pantalla
    if (tactil && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { var b = e.target.querySelector('[data-plan]'); if (b) poner(b.dataset.plan); } });
      }, { rootMargin: '-45% 0px -45% 0px' });
      document.querySelectorAll('.plan').forEach(function (art) { io.observe(art); });
    }
  }
})();
