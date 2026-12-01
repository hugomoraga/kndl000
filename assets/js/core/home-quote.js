/*
 * Cita de inicio.
 * El HTML trae una cita por defecto. Si el pool tiene más de una, elegimos
 * una muestra de tres rastros por visita y mostramos tres puntos para
 * recorrerla. Recordamos la última cita para no repetirla en la misma pestaña.
 */
(function () {
  'use strict';

  var data = document.getElementById('home-quote-pool');
  var textEl = document.querySelector('.umbral-entry__quote');
  var dotsEl = document.getElementById('home-quote-dots');
  if (!data || !textEl) return;

  var pool;
  try {
    pool = JSON.parse(data.textContent);
  } catch (ignore) {
    return;
  }
  if (!Array.isArray(pool)) return;

  var valid = pool.filter(function (item) {
    return item && typeof item.text === 'string' && item.text !== '';
  });
  if (valid.length === 0) return;

  var last = '';
  try {
    last = window.sessionStorage.getItem('kndl-home-quote') || '';
  } catch (ignore) {}

  function shuffled(items) {
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  var candidates = valid.filter(function (item) {
    return item.text !== last;
  });
  if (candidates.length === 0) candidates = valid;

  var initial = candidates[Math.floor(Math.random() * candidates.length)];
  var others = shuffled(
    valid.filter(function (item) {
      return item.text !== initial.text;
    })
  );
  var sample = [initial].concat(others.slice(0, 2));
  if (valid.length <= 3) sample = valid.slice();

  function select(index) {
    var pick = sample[index];
    if (!pick) return;

    textEl.textContent = pick.text;

    if (dotsEl) {
      Array.prototype.forEach.call(dotsEl.children, function (dot, dotIndex) {
        var active = dotIndex === index;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    try {
      window.sessionStorage.setItem('kndl-home-quote', pick.text);
    } catch (ignore) {}
  }

  function renderDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';

    if (sample.length < 2) {
      dotsEl.hidden = true;
      return;
    }

    sample.forEach(function (item, index) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'umbral-entry__dot';
      dot.setAttribute('aria-label', 'Rastro ' + (index + 1) + ' de ' + sample.length);
      dot.addEventListener('click', function () {
        select(index);
      });
      dotsEl.appendChild(dot);
    });
  }

  renderDots();
  select(0);
})();
