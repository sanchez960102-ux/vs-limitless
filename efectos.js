// Interacciones de la landing: pasos que se abren y pantallas de la app.
(function () {
  /* 1. Cómo trabajo: el paso elegido se ensancha (en celular se deslizan de lado) */
  var pasos = [].slice.call(document.querySelectorAll('.paso'));
  function abrir(p) {
    pasos.forEach(function (x) {
      x.classList.toggle('activo', x === p);
      x.querySelector('button').setAttribute('aria-expanded', x === p ? 'true' : 'false');
    });
  }
  pasos.forEach(function (p) {
    p.addEventListener('click', function () { abrir(p); });
    p.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') abrir(p); });
    p.querySelector('button').addEventListener('focus', function () { abrir(p); });
  });

  /* 2. La app: cada botón cambia la pantalla del teléfono */
  var tabs = [].slice.call(document.querySelectorAll('.app-tabs button')), pant = document.querySelectorAll('.tel img');
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i ? 'true' : 'false'); pant[k].classList.toggle('activa', k === i); });
    });
  });
})();
