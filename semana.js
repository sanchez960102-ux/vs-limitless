// "Tu semana": la semana de ejemplo cambia con la meta. La altura de cada barra son los minutos de la sesión.
// Para cambiar una semana, edita SEMANAS: [nombre corto, tipo, minutos, detalle]. Tipos: f = fuerza, r = resistencia, d = descanso.
(function () {
  var dias = document.getElementById('sem-dias');
  if (!dias) return;
  var NOMBRES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  var DESC = ['Descanso', 'd', 0, 'Sin sesión. Tu cuerpo asimila lo que entrenaste.'];
  var SEMANAS = {
    cero: { objetivo: 'Empezar a entrenar desde cero',
      porque: 'Empiezas con técnica y cargas que puedes manejar. Nada de copiar rutinas de redes.',
      dias: [
        ['Fuerza', 'f', 45, 'Cuerpo completo. Aprendes los movimientos básicos con video y carga ligera.'],
        DESC,
        ['Caminata', 'r', 30, 'Paso rápido, sin quedarte sin aire.'],
        ['Fuerza', 'f', 45, 'Cuerpo completo. Los mismos movimientos del lunes, con más control.'],
        DESC,
        ['Trote', 'r', 35, 'Alternas caminar y trotar suave.'],
        DESC] },
    fisico: { objetivo: 'Objetivo estético: músculo o grasa',
      porque: 'Ganar músculo, bajar grasa o las dos. Lo medimos con InBody y con tus cargas, no con el espejo.',
      dias: [
        ['Pierna', 'f', 60, 'Tren inferior. Sentadilla como ejercicio principal.'],
        ['Torso', 'f', 60, 'Tren superior. Empujes y jalones.'],
        ['Zona 2', 'r', 35, 'Carrera, bici o elíptica a ritmo cómodo.'],
        ['Pierna', 'f', 60, 'Tren inferior. Peso muerto rumano y glúteo.'],
        ['Torso', 'f', 60, 'Tren superior. Más volumen y menos carga que el martes.'],
        ['Zona 2', 'r', 45, 'Suave. Puedes hablar en frases completas.'],
        DESC] },
    correr: { objetivo: 'Running o resistencia',
      porque: 'Del primer 5K a un maratón, con fuerza para que las rodillas aguanten el volumen.',
      dias: [
        ['Fuerza', 'f', 50, 'Pierna y core. Lo que sostiene tu zancada cuando llega el cansancio.'],
        ['Rodaje', 'r', 45, 'Zona 2. Puedes hablar en frases completas.'],
        ['Fuerza', 'f', 45, 'Tren superior y core.'],
        ['Series', 'r', 55, 'Repeticiones en zona 4, con recuperación al trote.'],
        DESC,
        ['Rodaje', 'r', 30, 'Zona 1 a 2, para llegar fresco al domingo.'],
        ['Fondo', 'r', 90, 'Zona 2 de principio a fin. La sesión más larga de la semana.']] },
    fecha: { objetivo: 'Preparación física para un deporte o prueba',
      porque: 'Duatlón, carrera, prueba física o temporada. Armamos el plan hacia atrás desde ese día.',
      dias: [
        ['Fuerza', 'f', 50, 'Cuerpo completo, con cargas altas y pocas repeticiones.'],
        ['Umbral', 'r', 50, 'Carrera en zona 4 por bloques.'],
        ['Bici', 'r', 75, 'Zona 2 continua.'],
        ['Fuerza', 'f', 40, 'Más corta, para llegar con piernas al fin de semana.'],
        DESC,
        ['Bici y carrera', 'r', 90, 'Bajas de la bici y corres, como en la prueba.'],
        ['Fondo', 'r', 70, 'Carrera en zona 2.']] }
  };
  var tipos = { f: 'fuerza', r: 'resistencia', d: 'descanso' };
  var meta = 'correr', dia = 6;
  var $ = function (id) { return document.getElementById(id); };
  var horas = function (m) { var h = Math.floor(m / 60), r = m % 60; return (h ? h + ' h' : '') + (h && r ? ' ' : '') + (r ? r + ' min' : ''); };

  dias.innerHTML = NOMBRES.map(function (n, i) {
    return '<button type="button" class="dia" data-i="' + i + '"><span class="dia-col"><span class="dia-barra"><span class="dia-t"></span></span></span><span class="dia-n"><abbr title="' + n + '">' + n.slice(0, 3) + '</abbr></span></button>';
  }).join('');
  var botones = [].slice.call(dias.children);

  function pintarDia() {
    var d = SEMANAS[meta].dias[dia];
    botones.forEach(function (b, i) { b.setAttribute('aria-pressed', i === dia ? 'true' : 'false'); });
    $('sem-dia').innerHTML = '<p class="sem-dia-t">' + NOMBRES[dia] + ', ' + d[0].toLowerCase() + '</p><p>' + (d[2] ? horas(d[2]) + '. ' : '') + d[3] + '</p>';
  }
  function pintar() {
    var s = SEMANAS[meta], min = 0, f = 0, r = 0;
    s.dias.forEach(function (d, i) {
      min += d[2]; if (d[1] === 'f') f++; if (d[1] === 'r') r++;
      var b = botones[i];
      b.className = 'dia dia-' + tipos[d[1]];
      b.style.setProperty('--m', d[2] / 90);
      b.querySelector('.dia-t').innerHTML = '<b>' + d[0] + '</b>' + (d[2] ? '<small>' + d[2] + ' min</small>' : '');
      b.setAttribute('aria-label', NOMBRES[i] + ': ' + d[0] + (d[2] ? ', ' + d[2] + ' minutos' : ''));
    });
    $('sem-total').innerHTML = '<b>' + horas(min) + '</b> a la semana: <span class="k-f">' + f + ' de fuerza</span> y <span class="k-r">' + r + ' de resistencia</span>.';
    $('sem-porque').textContent = s.porque;
    pintarDia();
  }
  dias.addEventListener('click', function (e) { var b = e.target.closest('.dia'); if (b) { dia = +b.dataset.i; pintarDia(); } });
  dias.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse') return; var b = e.target.closest('.dia'); if (b && +b.dataset.i !== dia) { dia = +b.dataset.i; pintarDia(); } });
  document.querySelectorAll('.sem-meta').forEach(function (b) {
    b.addEventListener('click', function () {
      meta = b.dataset.meta;
      document.querySelectorAll('.sem-meta').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      pintar();
    });
  });
  // El objetivo elegido llega marcado al formulario
  $('sem-cta').addEventListener('click', function () {
    var sel = document.querySelector('#form select[name="objetivo"]');
    if (sel) sel.value = SEMANAS[meta].objetivo;
  });
  pintar();
})();
