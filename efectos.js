// Movimiento de la página principal. Todo se calcula con la posición del scroll, sin librerías.
// Si el teléfono pide menos movimiento, la clase "mueve" no se pone y la página queda fija y completa.
(function () {
  var raiz = document.documentElement, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var lim = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var suave = function (t) { return t * t * (3 - 2 * t); };
  if (!quieto) raiz.classList.add('mueve');

  /* ---------- La app: pantallas ---------- */
  var app = $('#la-app'), tabs = [].slice.call(document.querySelectorAll('.app-tabs button')),
    pant = document.querySelectorAll('.tel-p'), lupas = document.querySelectorAll('.lupa'), actual = 0;
  function pantalla(i) {
    if (i === actual) return;
    actual = i;
    tabs.forEach(function (b, k) {
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
      pant[k].classList.toggle('activa', k === i); pant[k].classList.toggle('pasada', k < i);
      lupas[k].classList.toggle('activa', k === i);
    });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () {
      if (quieto) return pantalla(i);
      var r = app.getBoundingClientRect(), largo = r.height - innerHeight;
      window.scrollTo({ top: scrollY + r.top + largo * (i + .5) / tabs.length, behavior: 'smooth' });
    });
  });

  /* ---------- Tira de fotos: se arrastra con el mouse ---------- */
  var tira = $('#tira'), x0 = null, s0 = 0;
  tira.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { x0 = e.clientX; s0 = tira.scrollLeft; tira.classList.add('arrastra'); } });
  addEventListener('pointermove', function (e) { if (x0 !== null) tira.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener('pointerup', function () { x0 = null; tira.classList.remove('arrastra'); });

  /* ---------- Barra superior: clara u oscura según lo que tiene debajo ---------- */
  var top = $('.top'), oscuros = document.querySelectorAll('main > .oscuro');
  function tono() {
    var y = top.getBoundingClientRect().top + 34, o = false;
    oscuros.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) o = true; });
    top.classList.toggle('oscura', o);
  }
  if (quieto) { addEventListener('scroll', tono, { passive: true }); tono(); return; }

  /* ---------- "Entreno lo que te pido": la foto se ve a través de las letras y se entra por la I ---------- */
  var LETRAS = {"E":[462,"M40 0V688H435V530H223V428H399V270H223V158H440V0Z"],"N":[518,"M40 0V688H216L277 481Q280 470 284 459Q287 448 290 436Q294 423 297 409H302Q302 427 302 445Q302 463 302 481V688H478V0H301L241 208Q235 228 230 249Q225 270 220 290H215Q215 270 215 249Q215 228 215 208V0Z"],"T":[475,"M147 0V530H15V688H460V530H330V0Z"],"R":[509,"M40 0V688H289Q366 688 409 660Q452 632 470 584Q487 536 487 477Q487 423 476 376Q465 328 431 293L507 0H318L271 231H223V0ZM223 376H265Q289 376 296 402Q304 427 304 459Q304 481 300 498Q297 516 289 527Q281 538 265 538H223Z"],"O":[554,"M277 -12Q193 -12 138 24Q84 60 57 138Q30 217 30 344Q30 471 57 550Q84 628 138 664Q193 700 277 700Q361 700 416 664Q471 628 498 550Q524 471 524 344Q524 217 498 138Q471 60 416 24Q361 -12 277 -12ZM277 145Q298 145 310 154Q322 163 328 180Q334 196 336 220Q338 243 338 272V416Q338 445 336 468Q334 491 328 508Q322 525 310 534Q298 543 277 543Q256 543 244 534Q232 525 226 508Q220 491 218 468Q216 445 216 416V272Q216 243 218 220Q220 196 226 180Q232 163 244 154Q256 145 277 145Z"],"L":[432,"M40 0V688H223V158H422V0Z"],"Q":[554,"M349 -131 281 -12Q280 -12 279 -12Q278 -12 277 -12Q193 -12 138 24Q84 60 57 138Q30 217 30 344Q30 471 57 550Q84 628 138 664Q193 700 277 700Q361 700 416 664Q471 628 498 550Q524 471 524 344Q524 227 502 152Q479 77 433 37L531 -131ZM277 145Q298 145 310 154Q322 163 328 180Q334 196 336 220Q338 243 338 272V416Q338 445 336 468Q334 491 328 508Q322 525 310 534Q298 543 277 543Q256 543 244 534Q232 525 226 508Q220 491 218 468Q216 445 216 416V272Q216 243 218 220Q220 196 226 180Q232 163 244 154Q256 145 277 145Z"],"U":[503,"M252 -12Q185 -12 136 10Q87 33 61 86Q35 139 35 230V688H218V220Q218 185 223 164Q228 144 250 144Q273 144 279 164Q285 185 285 220V688H468V230Q468 139 442 86Q416 33 368 10Q320 -12 252 -12Z"],"P":[485,"M40 0V688H301Q366 688 406 660Q445 631 462 579Q480 527 480 457Q480 385 461 330Q442 276 402 245Q362 214 298 214H223V0ZM223 363H260Q282 363 289 388Q296 414 296 451Q296 476 294 496Q291 515 283 526Q275 537 260 537H223Z"],"I":[263,"M40 0V688H223V0Z"],"D":[509,"M40 0V688H266Q350 688 396 652Q442 615 460 540Q479 465 479 347Q479 230 460 153Q440 76 393 38Q346 0 262 0ZM223 158H251Q266 158 275 164Q284 171 288 186Q291 200 292 222Q293 245 293 276V397Q293 429 292 454Q291 478 288 495Q284 512 275 521Q266 530 251 530H223Z"],".":[222,"M40 0V179H182V0Z"]," ":[110,""]};
  var rec = $('#recorrido'), riel = $('#riel'), pasos = document.querySelectorAll('.paso'), entrada = $('.riel-entrada img');
  var cv = $('#letras'), ctx = cv.getContext('2d'), W = 0, H = 0, vh = 0, recorre = 0, zoomPx = 0, lineas, F = 0, meta, glifos = {}, ultimo = -1;
  Object.keys(LETRAS).forEach(function (k) { glifos[k] = new Path2D(LETRAS[k][1]); });
  function ancho(t) { return t.split('').reduce(function (a, c) { return a + LETRAS[c][0]; }, 0); }
  function medir() {
    var w = raiz.clientWidth, h = cv.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    vh = innerHeight;
    if (w === W && h === H) return;
    W = w; H = h; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var textos = W <= 700 ? ['ENTRENO', 'LO QUE', 'TE PIDO.'] : W / H < 1.25 ? ['ENTRENO', 'LO QUE TE PIDO.'] : ['ENTRENO LO QUE TE PIDO.'];
    var margen = W <= 700 ? 20 : W <= 1000 ? 32 : Math.max(40, (W - 1320) / 2 * .6);
    F = (W - margen * 2) / Math.max.apply(null, textos.map(ancho)); // px por unidad de la letra
    var alto = 686 * F, paso = alto * 1.2, y = (H - (alto + paso * (textos.length - 1))) / 2 + alto;
    lineas = textos.map(function (t, i) { return { t: t, x: margen, y: y + paso * i }; });
    var u = lineas[lineas.length - 1], pre = u.t.slice(0, u.t.indexOf('PIDO') + 1);
    meta = { x: u.x + (ancho(pre) + 131) * F, y: u.y - 344 * F, s: Math.max(W / (183 * F), H / (686 * F)) * 1.35 };
    zoomPx = H * 1.15;
    recorre = Math.max(0, riel.scrollWidth - W);
    rec.style.height = H + zoomPx + recorre + 'px';
    ultimo = -1;
  }
  function letras(t) {
    if (t === ultimo) return;
    ultimo = t;
    cv.style.visibility = t >= 1 ? 'hidden' : 'visible';
    if (t >= 1) return;
    var e = Math.pow(t, 1.35), s = Math.exp(Math.log(meta.s) * e), m = suave(lim(t * 1.5));
    var px = meta.x + (W / 2 - meta.x) * m, py = meta.y + (H / 2 - meta.y) * m;
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#16181A'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000';
    ctx.save(); ctx.translate(px, py); ctx.scale(s, s); ctx.translate(-meta.x, -meta.y);
    lineas.forEach(function (l) {
      var x = l.x;
      l.t.split('').forEach(function (c) { ctx.save(); ctx.translate(x, l.y); ctx.scale(F, -F); ctx.fill(glifos[c]); ctx.restore(); x += LETRAS[c][0] * F; });
    });
    ctx.restore();
  }
  function recorrido(r) {
    var t = lim(-r.top / zoomPx), d = lim((-r.top - zoomPx) / (r.height - H - zoomPx || 1));
    letras(t);
    entrada.style.setProperty('--z', 1.4 - .4 * suave(t));
    entrada.style.setProperty('--o', .6 + .4 * suave(t)); // más claro al inicio para que las letras se lean
    var x = -d * recorre;
    riel.style.transform = 'translate3d(' + x + 'px,0,0)';
    pone(rec, '--e', d);
    if (t < 1) return;
    pasos.forEach(function (p) { p.style.setProperty('--d', Math.max(-1, Math.min(1, (p.offsetLeft + p.offsetWidth / 2 + x - W / 2) / W)).toFixed(3)); });
  }

  /* ---------- Un solo ciclo: solo trabaja lo que está cerca de la pantalla ---------- */
  var hero = $('.hero'), sobre = $('.sobre-in'), foto = $('.sobre-img'), banda = $('.banda'), planes = $('.planes'), cierre = $('.cierre'), dias = $('#sem-dias');
  var cerca = function (r) { return r.bottom > -200 && r.top < vh + 200; };
  var fijo = function (r) { return lim(-r.top / (r.height - vh || 1)); };       // avance de una escena fija
  var entra = function (r, k) { return lim((vh - r.top) / (vh * k)); };          // avance al entrar por abajo
  var pone = function (el, k, v) { el.style.setProperty(k, v.toFixed(4)); };
  function cuadro() {
    pide = false;
    var r = hero.getBoundingClientRect();
    if (cerca(r)) pone(hero, '--h', lim(-r.top / r.height));
    r = rec.getBoundingClientRect(); if (cerca(r)) recorrido(r);
    r = app.getBoundingClientRect();
    if (cerca(r)) { var a = fijo(r) * tabs.length; pantalla(Math.min(tabs.length - 1, Math.floor(a))); tabs.forEach(function (b, i) { pone(b, '--a', lim(a - i)); }); }
    r = sobre.getBoundingClientRect(); if (cerca(r)) pone(foto, '--p', fijo(r));
    r = tira.getBoundingClientRect(); if (cerca(r)) pone(tira, '--q', lim((vh - r.top) / (vh + r.height)));
    r = banda.getBoundingClientRect();
    if (cerca(r)) { var b = fijo(r); pone(banda, '--m', 1 - suave(lim(b / .5))); pone(banda, '--b1', 1 - suave(lim((b - .3) / .25))); pone(banda, '--b2', 1 - suave(lim((b - .5) / .25))); }
    r = planes.getBoundingClientRect(); if (cerca(r)) pone(planes, '--q', suave(entra(r, .75)));
    r = cierre.getBoundingClientRect(); if (cerca(r)) pone(cierre, '--q', suave(entra(r, .95)));
    if (!dias.classList.contains('vista') && dias.getBoundingClientRect().top < vh * .8) dias.classList.add('vista');
    tono();
  }
  var pide = false;
  function pedir() { if (!pide) { pide = true; requestAnimationFrame(cuadro); } }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', function () { medir(); pedir(); });
  medir(); cuadro();
  // Si la liga trae una sección (#planes), se vuelve a ubicar porque las escenas cambiaron el largo de la página
  if (location.hash.length > 1) { var d = document.getElementById(location.hash.slice(1)); if (d) d.scrollIntoView({ behavior: 'instant' }); }
})();
