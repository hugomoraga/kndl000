(function () {
  "use strict";

  var elScript = document.getElementById("archivo-items");
  var elRoot = document.getElementById("archivo-pick");
  var elMeta = document.getElementById("archivo-meta");
  var elBtn = document.getElementById("archivo-shuffle");
  var elStatus = document.getElementById("archivo-status");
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
  // de piezas. Así Código no tapa a Poemas, Melange, Imaginario ni Dispositivos.
  var pools = {};
  items.forEach(function (item) {
    var kind = item.kind != null ? String(item.kind) : "Archivo";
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

  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }

  function cleanText(s) {
    return String(s == null ? "" : s)
      .replace(/\\+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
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
    var kind = item.kind != null ? String(item.kind) : "Archivo";
    var title = cleanText(item.text);
    var lead = cleanText(item.lead);
    var year = item.year != null ? cleanText(item.year) : "";
    var href = item.href != null ? String(item.href) : "#";
    var image = item.image != null ? String(item.image) : "";
    var imageAlt = item.imageAlt != null ? cleanText(item.imageAlt) : title;

    if (elMeta) {
      elMeta.innerHTML =
        '<span class="archivo__kind" data-kind="' +
        escapeAttr(kind) +
        '">' +
        escapeHtml(kind) +
        "</span>" +
        (year
          ? '<span class="archivo__year">' + escapeHtml(year) + "</span>"
          : "");
    }

    elRoot.innerHTML =
      '<article class="archivo__item">' +
      '<a class="archivo__link' +
      (image ? " archivo__link--image" : "") +
      '" href="' +
      escapeAttr(href) +
      '" aria-label="' +
      escapeAttr(kind + ": " + title) +
      '">' +
      '<h3 class="archivo__piece">' +
      escapeHtml(title) +
      "</h3>" +
      (lead
        ? '<p class="archivo__lead">' + escapeHtml(lead) + "</p>"
        : "") +
      (image
        ? '<figure class="archivo__plate"><img src="' +
          escapeAttr(image) +
          '" alt="' +
          escapeAttr(imageAlt) +
          '" loading="lazy" decoding="async"></figure>'
        : "") +
      "</a>" +
      "</article>";
  }

  function swap() {
    var item = pickItem();
    render(item);
    if (elStatus) {
      elStatus.textContent =
        "Otra pieza: " +
        String(item.kind || "archivo").toLowerCase() +
        ", " +
        cleanText(item.text) +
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
    }, 180);
  }

  render(pickItem());
  if (elBtn) {
    elBtn.addEventListener("click", shuffleWithMotion);
  }
})();
