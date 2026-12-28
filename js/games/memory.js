/* =============================================================
   games/memory.js — Juego: Parejas
   Ocho ilustraciones SVG locales. Dos niveles (4 o 6 tarjetas)
   y dos modos: "Fácil" (boca arriba) y "Memoria" (boca abajo).
   Todo es positivo: los errores no restan ni suenan feo.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var INK = "#22406B";
  var CLOSED_LABEL = "Tarjeta boca abajo. Toca para girar.";
  var KEY_CARDS = "ej.memory.cards";
  var KEY_MODE = "ej.memory.mode";

  /* ------------------------------------------------------ Ilustraciones SVG */

  function svgArt(inner) {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }

  function starArt() {
    return svgArt(
      '<path d="M60 14 71.2 44.6 103.7 45.8 78.1 65.9 87 97.2 60 79 33 97.2 41.9 65.9 ' +
      '16.3 45.8 48.8 44.6Z" fill="#FFD84D" stroke="' + INK + '" stroke-width="4.5" ' +
      'stroke-linejoin="round"/>' +
      '<path d="M52 60h.1M68 60h.1" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M52 72c3 4 13 4 16 0" fill="none" stroke="' + INK + '" stroke-width="3.6" ' +
      'stroke-linecap="round"/>'
    );
  }

  function balloonArt() {
    return svgArt(
      '<path d="M60 100c4 4 2 10-4 12" fill="none" stroke="' + INK + '" stroke-width="3.4" ' +
      'stroke-linecap="round"/>' +
      '<path d="M53 88h14l-7 11z" fill="#F06292" stroke="' + INK + '" stroke-width="4" ' +
      'stroke-linejoin="round"/>' +
      '<ellipse cx="60" cy="52" rx="31" ry="37" fill="#F06292" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="48" cy="41" rx="8" ry="11" fill="#FFFFFF" opacity="0.55" ' +
      'transform="rotate(-22 48 41)"/>' +
      '<ellipse cx="58" cy="54" rx="3" ry="4" fill="' + INK + '" opacity="0.55"/>' +
      '<ellipse cx="72" cy="54" rx="3" ry="4" fill="' + INK + '" opacity="0.55"/>'
    );
  }

  function appleArt() {
    return svgArt(
      '<path d="M60 44V32" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M60 32c9-1 16-7 16-14-9-1-16 5-16 14z" fill="#66BB6A" stroke="' + INK + '" ' +
      'stroke-width="3.6" stroke-linejoin="round"/>' +
      '<path d="M60 44C50 32 28 34 23 50 17 68 32 92 48 96c5 1 9-1 12-4 3 3 7 5 12 4 16-4 31-28 ' +
      '25-46-5-16-27-18-37-6z" fill="#EF5350" stroke="' + INK + '" stroke-width="4.5" ' +
      'stroke-linejoin="round"/>' +
      '<ellipse cx="41" cy="56" rx="7" ry="10" fill="#FFFFFF" opacity="0.35" ' +
      'transform="rotate(-24 41 56)"/>'
    );
  }

  function flowerArt() {
    var petals = "";
    var i;
    for (i = 0; i < 5; i += 1) {
      petals +=
        '<ellipse cx="60" cy="34" rx="14" ry="17" fill="#FFB3CF" stroke="' + INK +
        '" stroke-width="4" transform="rotate(' + i * 72 + ' 60 54)"/>';
    }
    return svgArt(
      '<path d="M60 68v38" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M60 68v38" stroke="#5BB85B" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="74" cy="88" rx="13" ry="7" fill="#66BB6A" stroke="' + INK +
      '" stroke-width="3.6" transform="rotate(-25 74 88)"/>' +
      petals +
      '<circle cx="60" cy="54" r="15" fill="#FFD84D" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M55 52h.1M65 52h.1" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'
    );
  }

  function sunArt() {
    var rays = "";
    var i;
    for (i = 0; i < 8; i += 1) {
      var angle = (i * 45) * Math.PI / 180;
      var x1 = 60 + Math.cos(angle) * 38;
      var y1 = 60 + Math.sin(angle) * 38;
      var x2 = 60 + Math.cos(angle) * 50;
      var y2 = 60 + Math.sin(angle) * 50;
      rays +=
        '<path d="M' + Math.round(x1) + " " + Math.round(y1) + "L" + Math.round(x2) + " " +
        Math.round(y2) + '" stroke="#FFB300" stroke-width="7" stroke-linecap="round"/>';
    }
    return svgArt(
      rays +
      '<circle cx="60" cy="60" r="32" fill="#FFD84D" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<path d="M51 56h.1M69 56h.1" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M50 68c5 6 15 6 20 0" fill="none" stroke="' + INK + '" stroke-width="4" ' +
      'stroke-linecap="round"/>'
    );
  }

  function fishArt() {
    return svgArt(
      '<path d="M84 60l24-18v36z" fill="#4FC3F7" stroke="' + INK + '" stroke-width="4" ' +
      'stroke-linejoin="round"/>' +
      '<ellipse cx="58" cy="60" rx="34" ry="24" fill="#4FC3F7" stroke="' + INK +
      '" stroke-width="4.5"/>' +
      '<path d="M56 38c6-8 14-10 20-8-4 8-6 12-12 16z" fill="#81D4FA" stroke="' + INK +
      '" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<circle cx="44" cy="54" r="4.6" fill="' + INK + '"/>' +
      '<circle cx="45.6" cy="52.4" r="1.8" fill="#FFFFFF"/>' +
      '<path d="M30 68c4 4 10 4 14 0" fill="none" stroke="' + INK + '" stroke-width="3.4" ' +
      'stroke-linecap="round"/>' +
      '<circle cx="22" cy="34" r="5" fill="#B3E5FC" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="34" cy="22" r="3.6" fill="#B3E5FC" stroke="' + INK + '" stroke-width="2.2"/>'
    );
  }

  function heartArt() {
    return svgArt(
      '<path d="M60 100C34 82 16 68 16 50c0-14 11-24 24-24 10 0 17 5 20 12 3-7 10-12 20-12 ' +
      '13 0 24 10 24 24 0 18-18 32-44 50z" fill="#F06292" stroke="' + INK +
      '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<ellipse cx="40" cy="42" rx="7" ry="10" fill="#FFFFFF" opacity="0.42" ' +
      'transform="rotate(-28 40 42)"/>'
    );
  }

  var ITEMS = [
    { id: "elefante", name: "Elefante", bg: "#DCEEFF", art: function () { return EJ.Mascot.faceSVG(); } },
    { id: "estrella", name: "Estrella", bg: "#FFF6C9", art: starArt },
    { id: "globo", name: "Globo", bg: "#FFE3EE", art: balloonArt },
    { id: "manzana", name: "Manzana", bg: "#E8F8DF", art: appleArt },
    { id: "flor", name: "Flor", bg: "#FFEFE0", art: flowerArt },
    { id: "sol", name: "Sol", bg: "#FFF0C7", art: sunArt },
    { id: "pez", name: "Pez", bg: "#DDF4FF", art: fishArt },
    { id: "corazon", name: "Corazón", bg: "#FFE1E8", art: heartArt }
  ];

  function backArt() {
    return (
      '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" style="color:#FFFFFF">' +
      '<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="4" opacity="0.6"/>' +
      '<path d="M32 15l4.9 10.4 11.4 1.5-8.3 8 2 11.4L32 41.3l-10 4.5 2-11.4-8.3-8 11.4-1.5z" ' +
      'fill="currentColor"/>' +
      "</svg>"
    );
  }

  /* --------------------------------------------------------------- Estado */

  var storedCards = Number(EJ.Storage.get(KEY_CARDS, 4));
  var levelCards = storedCards === 6 ? 6 : 4;
  var storedMode = EJ.Storage.get(KEY_MODE, "facil");
  var mode = storedMode === "memoria" ? "memoria" : "facil";

  var rootEl = null;
  var gridEl = null;
  var tipEl = null;
  var restartBar = null;
  var levelChip = null;
  var modeChip = null;

  var cards = [];
  var firstIndex = -1;
  var busy = false;
  var solved = 0;
  var complete = false;
  var timers = [];

  function pairCount() {
    return levelCards === 6 ? 3 : 2;
  }

  function later(fn, delay) {
    var id = window.setTimeout(function () {
      timers = timers.filter(function (timer) {
        return timer !== id;
      });
      fn();
    }, delay);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    timers.forEach(function (id) {
      window.clearTimeout(id);
    });
    timers = [];
  }

  /* ---------------------------------------------------------- Tarjetas DOM */

  function buildCard(card) {
    var el = document.createElement("button");
    el.type = "button";
    el.className = "ej-memory-card";

    var inner = document.createElement("span");
    inner.className = "ej-memory-card__inner";

    var back = document.createElement("span");
    back.className = "ej-memory-card__face ej-memory-card__face--back";
    back.setAttribute("aria-hidden", "true");
    back.innerHTML = backArt();

    var front = document.createElement("span");
    front.className = "ej-memory-card__face ej-memory-card__face--front";
    front.setAttribute("aria-hidden", "true");
    front.style.background = card.item.bg;
    front.innerHTML = card.item.art();

    inner.appendChild(back);
    inner.appendChild(front);
    el.appendChild(inner);

    card.el = el;
    card.front = front;

    if (card.open) {
      el.classList.add("is-open");
      el.setAttribute("aria-label", card.item.name);
    } else {
      el.setAttribute("aria-label", CLOSED_LABEL);
    }

    el.addEventListener("click", function () {
      onPick(card);
    });

    return el;
  }

  function onPick(card) {
    if (complete || busy || !card || card.matched) return;
    var index = cards.indexOf(card);
    if (index === -1 || index === firstIndex) return;

    if (!card.open) {
      card.open = true;
      card.el.classList.add("is-open");
      card.el.setAttribute("aria-label", card.item.name);
    }

    if (!Util.reducedMotion()) {
      card.el.classList.remove("anim-press");
      void card.el.offsetWidth;
      card.el.classList.add("anim-press");
    }
    EJ.Audio.click();
    EJ.Rewards.sparkleAt(card.el, 4);

    if (firstIndex === -1) {
      firstIndex = index;
      return;
    }

    var first = cards[firstIndex];
    firstIndex = -1;

    if (first.item.id === card.item.id) {
      markPair(first, card);
    } else if (mode === "memoria") {
      busy = true;
      later(function () {
        [first, card].forEach(function (node) {
          if (node.matched) return;
          node.open = false;
          node.el.classList.remove("is-open");
          node.el.setAttribute("aria-label", CLOSED_LABEL);
        });
        busy = false;
      }, 900);
    }
  }

  function markPair(a, b) {
    [a, b].forEach(function (card) {
      card.matched = true;
      card.open = true;
      card.el.classList.add("is-open", "is-matched");
      card.el.setAttribute("aria-label", card.item.name + ". Pareja encontrada.");
      card.front.style.background = "";
    });

    EJ.Audio.correct();
    EJ.Rewards.sparkleAt(a.el, 8);
    EJ.Rewards.sparkleAt(b.el, 8);
    EJ.Mascot.say("¡Son iguales!", { mood: "happy", hold: 1800 });

    solved += 1;
    if (solved >= pairCount()) finish();
  }

  function finish() {
    if (complete) return;
    complete = true;

    if (tipEl) tipEl.textContent = "¡Encontraste todas las parejas!";
    if (restartBar) restartBar.classList.remove("ej-is-hidden");

    EJ.Rewards.confetti(60);
    EJ.Audio.celebrate();
    EJ.Rewards.addStar("memory", { element: gridEl });
    EJ.State.recordCorrect("memory", "memory", "board");
    EJ.Mascot.say("¡Encontraste todas las parejas!", { mood: "happy", hold: 4200 });
  }

  /* ------------------------------------------------------------ Tablero */

  function newBoard() {
    if (!gridEl) return;

    clearTimers();
    busy = false;
    complete = false;
    firstIndex = -1;
    solved = 0;
    cards = [];
    Util.clear(gridEl);

    gridEl.style.setProperty("--mcols", levelCards === 4 ? "2" : "3");
    gridEl.setAttribute(
      "role",
      "group"
    );
    gridEl.setAttribute(
      "aria-label",
      "Tarjetas para encontrar parejas: " + levelCards + " tarjetas"
    );

    if (restartBar) restartBar.classList.add("ej-is-hidden");

    var chosen = Util.sample(ITEMS, pairCount());
    var deck = Util.shuffle(chosen.concat(chosen));

    deck.forEach(function (item) {
      var card = {
        item: item,
        matched: false,
        open: mode === "facil"
      };
      cards.push(card);
      gridEl.appendChild(buildCard(card));
    });

    if (tipEl) {
      tipEl.textContent =
        mode === "facil" ? "Toca dos dibujos iguales" : "Toca dos tarjetas y encuentra la pareja";
    }

    EJ.Mascot.say(
      mode === "facil" ? "Busca dos dibujos iguales." : "Encuentra las parejas. Toca dos tarjetas."
    );
  }

  /* -------------------------------------------------------------- Controles */

  function refreshChips() {
    if (levelChip) {
      levelChip.textContent = levelCards + " tarjetas";
      levelChip.setAttribute(
        "aria-label",
        "Cambiar a " + (levelCards === 4 ? 6 : 4) + " tarjetas"
      );
    }
    if (modeChip) {
      modeChip.textContent = mode === "facil" ? "Fácil" : "Memoria";
      modeChip.setAttribute(
        "aria-label",
        mode === "facil"
          ? "Cambiar al modo memoria, con las tarjetas boca abajo"
          : "Cambiar al modo fácil, con las tarjetas boca arriba"
      );
      modeChip.setAttribute("aria-pressed", mode === "memoria" ? "true" : "false");
    }
  }

  function buildToolbar() {
    var bar = document.createElement("div");
    bar.className = "ej-play-toolbar ej-colors-toolbar";

    levelChip = document.createElement("button");
    levelChip.type = "button";
    levelChip.className = "ej-chip";
    levelChip.addEventListener("click", function () {
      levelCards = levelCards === 4 ? 6 : 4;
      EJ.Storage.set(KEY_CARDS, levelCards);
      EJ.Audio.swoosh();
      refreshChips();
      newBoard();
    });

    modeChip = document.createElement("button");
    modeChip.type = "button";
    modeChip.className = "ej-chip";
    modeChip.addEventListener("click", function () {
      mode = mode === "facil" ? "memoria" : "facil";
      EJ.Storage.set(KEY_MODE, mode);
      EJ.Audio.swoosh();
      refreshChips();
      newBoard();
    });

    var againChip = document.createElement("button");
    againChip.type = "button";
    againChip.className = "ej-chip";
    againChip.textContent = "Otra vez";
    againChip.setAttribute("aria-label", "Mezclar las tarjetas y empezar de nuevo");
    againChip.addEventListener("click", function () {
      EJ.Audio.swoosh();
      newBoard();
    });

    bar.appendChild(levelChip);
    bar.appendChild(modeChip);
    bar.appendChild(againChip);

    refreshChips();
    return bar;
  }

  /* --------------------------------------------------------------- Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<g transform="rotate(-8 34 52)">' +
      '<rect x="8" y="16" width="52" height="72" rx="14" fill="#FFC7DE" stroke="#22406B" ' +
      'stroke-width="5"/>' +
      '<use href="#i-star" x="18" y="36" width="32" height="32" style="color:#FFFFFF"/>' +
      "</g>" +
      '<g transform="rotate(8 96 52)">' +
      '<rect x="70" y="16" width="52" height="72" rx="14" fill="#9AD6FF" stroke="#22406B" ' +
      'stroke-width="5"/>' +
      '<path d="M96 72c-13-8-19-15-19-22 0-7 5-11 10-11 4 0 7 2 9 5 2-3 5-5 9-5 5 0 10 4 10 11 ' +
      '0 7-6 14-19 22z" fill="#FF6B81" stroke="#22406B" stroke-width="4" ' +
      'stroke-linejoin="round"/>' +
      "</g>" +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------- Interfaz */

  EJ.registerGame({
    id: "memory",
    name: "Parejas",
    desc: "Encuentra la pareja",
    cardColor: "#FFE4EF",
    tag: "Parejas",
    order: 70,
    icon: icon,
    start: function (stage) {
      Util.clear(stage);

      var wrap = document.createElement("div");
      wrap.className = "ej-colors-game";
      rootEl = wrap;

      wrap.appendChild(buildToolbar());

      var head = document.createElement("div");
      head.className = "ej-quiz__head";
      tipEl = document.createElement("p");
      tipEl.className = "ej-quiz__sub";
      tipEl.setAttribute("aria-live", "polite");
      head.appendChild(tipEl);
      wrap.appendChild(head);

      gridEl = document.createElement("div");
      gridEl.className = "ej-memory-grid";
      wrap.appendChild(gridEl);

      restartBar = document.createElement("div");
      restartBar.className = "ej-play-toolbar ej-is-hidden";
      var againBtn = document.createElement("button");
      againBtn.type = "button";
      againBtn.className = "ej-btn ej-btn--start";
      againBtn.textContent = "Jugar otra vez";
      againBtn.setAttribute("aria-label", "Jugar otra vez con un tablero nuevo");
      againBtn.addEventListener("click", function () {
        EJ.Audio.select();
        newBoard();
      });
      restartBar.appendChild(againBtn);
      wrap.appendChild(restartBar);

      stage.appendChild(wrap);
      newBoard();

      return {
        repeat: function () {
          if (!gridEl) return;
          if (tipEl && tipEl.textContent) EJ.Mascot.say(tipEl.textContent);
          else EJ.Mascot.say("Encuentra la pareja.");
        },
        destroy: function () {
          clearTimers();
          EJ.Speech.stop();
          EJ.Mascot.stopDance();
          firstIndex = -1;
          busy = false;
          solved = 0;
          complete = false;
          cards = [];
          if (rootEl && rootEl.parentNode) rootEl.parentNode.removeChild(rootEl);
          rootEl = null;
          gridEl = null;
          tipEl = null;
          restartBar = null;
          levelChip = null;
          modeChip = null;
        }
      };
    }
  });

  EJ.MEMORY = ITEMS;
})();
