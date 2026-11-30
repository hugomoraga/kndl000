(function () {
  "use strict";

  var elScript = document.getElementById("lab-items");
  var elRoot = document.getElementById("lab-feed-root");
  var elBtn = document.getElementById("lab-shuffle");
  var elStatus = document.getElementById("lab-status");
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shuffling = false;
  if (!elScript || !elRoot) return;

  var items;
  try {
    items = JSON.parse(elScript.textContent);
  } catch (e) {
    return;
  }
  if (!Array.isArray(items) || items.length === 0) return;

  // Un pool por tipo: el sorteo pesa igual a cada sección, no a su cantidad
  // de piezas. Así Código no tapa a Poemas ni a Melange.
  var pools = {};
  items.forEach(function (item) {
    var kind = item.kind != null ? String(item.kind) : "ARCHIVO";
    if (!pools[kind]) pools[kind] = [];
    pools[kind].push(item);
  });
  var kinds = Object.keys(pools);
  var lastRef = null;

  function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function escapeHtml(s) {
    var d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function pickItem() {
    var kind = random(kinds);
    var pool = pools[kind];
    if (pool.length > 1) {
      var withoutLast = pool.filter(function (item) {
        return item.ref !== lastRef;
      });
      if (withoutLast.length) pool = withoutLast;
    }
    var item = random(pool);
    lastRef = item.ref;
    return item;
  }

  function render(item) {
    var text = item.text != null ? String(item.text) : "";
    var href = item.href != null ? String(item.href) : "#";
    var kind = item.kind != null ? String(item.kind) : "ARCHIVO";

    elRoot.innerHTML =
      '<article class="lab-pick">' +
      '<a class="lab-pick__link" href="' +
      escapeHtml(href) +
      '">' +
      '<span class="lab-pick__kind" data-kind="' +
      escapeHtml(kind) +
      '">' +
      escapeHtml(kind) +
      "</span>" +
      '<span class="lab-pick__text">' +
      escapeHtml(text) +
      "</span>" +
      "</a>" +
      "</article>";
  }

  function swap() {
    var item = pickItem();
    render(item);
    if (elStatus) {
      elStatus.textContent =
        "Otra muestra: " +
        String(item.kind || "archivo").toLowerCase() +
        ", " +
        String(item.text || "") +
        ".";
    }
  }

  function shuffleWithMotion() {
    if (shuffling) return;
    if (reducedMotion) {
      swap();
      return;
    }

    shuffling = true;
    elRoot.classList.add("is-condensing");

    window.setTimeout(function () {
      swap();
      window.requestAnimationFrame(function () {
        elRoot.classList.remove("is-condensing");
        window.setTimeout(function () {
          shuffling = false;
        }, 220);
      });
    }, 160);
  }

  render(pickItem());
  if (elBtn) {
    elBtn.addEventListener("click", shuffleWithMotion);
  }
})();
