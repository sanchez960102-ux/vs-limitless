// Página /aplicar: muestra la solicitud por etapas y llena lo que ya eligieron en la página principal.
// Liga con datos: /aplicar/?plan=Base&meta=correr&evento=1  (sirve también para anuncios)
(function () {
  var form = document.getElementById('form');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var METAS = { cero: 'Empezar a entrenar desde cero', fisico: 'Objetivo estético: músculo o grasa', correr: 'Running o resistencia', fecha: 'Preparación física para un deporte o prueba' };
  if (METAS[q.get('meta')]) form.elements.objetivo.value = METAS[q.get('meta')];
  if (q.get('evento')) form.elements.meta.placeholder = 'Ej. Mi primer 21K en junio: escribe tu evento y su fecha';
  [].forEach.call(form.querySelectorAll('input[name="plan"]'), function (r) { if (r.value === q.get('plan')) r.checked = true; });

  var etapas = [].slice.call(form.querySelectorAll('.etapa')), i = 0, ultima = etapas.length - 1;
  var titulo = function (n) { return etapas[n].querySelector('legend').textContent; };

  function ver(n, foco) {
    var atras = n < i;
    i = n;
    etapas.forEach(function (e, k) { e.hidden = k !== n; e.classList.toggle('de-atras', atras); });
    $('avance-t').innerHTML = '<b>' + titulo(n) + '</b> Paso ' + (n + 1) + ' de ' + etapas.length;
    $('avance').style.setProperty('--a', (n + 1) / etapas.length);
    $('atras').hidden = n === 0;
    $('seguir').hidden = n === ultima;
    $('etapa-nav').hidden = false;
    $('sol-cab').classList.toggle('chico', n > 0);
    $('msg').textContent = '';
    if (foco) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      var c = etapas[n].querySelector('input,select,textarea');
      if (c) c.focus({ preventScroll: true });
    }
  }
  function valida(n) {
    var primero = null;
    [].forEach.call(etapas[n].querySelectorAll('[required]'), function (el) {
      if (el.type === 'radio') return;
      var ok = el.checkValidity();
      el.classList.toggle('err', !ok);
      if (!ok && !primero) primero = el;
    });
    if (!primero) return true;
    primero.focus();
    $('msg').textContent = primero.tagName === 'TEXTAREA' ? 'Cada respuesta necesita al menos 20 caracteres, más o menos una oración.' : 'Revisa los campos marcados.';
    return false;
  }
  function seguir() { if (valida(i)) ver(i + 1, true); }
  $('seguir').addEventListener('click', seguir);
  $('atras').addEventListener('click', function () { ver(i - 1, true); });
  // Enter en una etapa intermedia avanza; el envío real solo ocurre en la última
  form.addEventListener('submit', function (e) { if (i < ultima) { e.preventDefault(); e.stopImmediatePropagation(); seguir(); } });
  form.addEventListener('input', function (e) { if (e.target.classList.contains('err') && e.target.checkValidity()) e.target.classList.remove('err'); });

  $('avance').hidden = false;
  ver(0);
})();
