/* =============================================================
   games/numbers.js — Juego 3: Los números
   Tres modos: encontrar el número, contar objetos y contar tocando.
   Todo SVG local, sin recursos externos.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var INK = "#22406B";

  var WORDS = [
    "cero", "uno", "dos", "tres", "cuatro", "cinco",
    "seis", "siete", "ocho", "nueve", "diez", "once", "doce"
  ];

  var TINTS = [
    { bg: "#FFE7C2", ink: "#6B3D00" },
    { bg: "#D7ECFF", ink: "#123E66" },
    { bg: "#DFF7CF", ink: "#245018" },
    { bg: "#FFE1EE", ink: "#6B1638" },
    { bg: "#EADFFF", ink: "#3B1E6B" }
  ];

  var COUNT_KINDS = [
    { id: "manzana", one: "manzana", many: "manzanas", color: "#F2544B" },
    { id: "estrella", one: "estrella", many: "estrellas", color: "#FFC93C" }
  ];

  var TAP_KINDS = [
    { id: "manzana", one: "manzana", many: "manzanas" },
    { id: "estrella", one: "estrella", many: "estrellas" },
    { id: "pelota", one: "pelota", many: "pelotas" },
    { id: "globo", one: "globo", many: "globos" }
  ];

  var TAP_COLORS = [
    "#F2544B", "#FFC93C", "#4CC46A", "#3D8BFD", "#FF9F43",
    "#A46BE8", "#FF7EB6", "#2EC4C6", "#F2544B", "#3D8BFD"
  ];

  var TAP_TINTS = [
    "#FFF3D9", "#E8F3FF", "#EAFBE4", "#FFEAF3", "#F2EBFF",
    "#FFF0DE", "#E5FBFA", "#FFF6D6", "#FFEDEA", "#EDF4FF"
  ];

  var MODES = [
    { id: "find", label: "Encuentra el número", aria: "Modo: encuentra el número" },
    { id: "count", label: "Contemos juntos", aria: "Modo: contemos juntos" },
    { id: "tap", label: "Presiona y cuenta", aria: "Modo: presiona y cuenta" }
  ];

  /* -------------------------------------------------------------- Estado */
  var mode = "find";
  var quiz = null;
  var stageEl = null;
  var countTimers = [];
  var counterEl = null;
  var counted = 0;
  var tapKind = TAP_KINDS[0];
  var tapInstruction = "";

  /* ---------------------------------------------------------- Utilidades */

  function wordOf(number) {
    return WORDS[number] || String(number);
  }

  function capitalize(text) {
    var value = String(text || "");
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  /**
   * Todas las opciones van de 0 a 10, sin importar la dificultad.
   * La dificultad ahora decide CUÁNTAS opciones se muestran (2 a 4),
   * no qué números aparecen.
   */
  function numberRange() {
    return { min: 0, max: 10 };
  }

  function tintFor(value) {
    return TINTS[Math.abs(value) % TINTS.length];
  }

  /* ------------------------------------------------------------- Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<rect x="8" y="12" width="114" height="80" rx="18" fill="#F0E5FF" stroke="#22406B" stroke-width="5"/>' +
      '<rect x="22" y="32" width="26" height="42" rx="8" fill="#FF9F43" stroke="#22406B" stroke-width="4"/>' +
      '<rect x="52" y="24" width="26" height="50" rx="8" fill="#4CC46A" stroke="#22406B" stroke-width="4"/>' +
      '<rect x="82" y="32" width="26" height="42" rx="8" fill="#3D8BFD" stroke="#22406B" stroke-width="4"/>' +
      '<text x="35" y="63" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">1</text>' +
      '<text x="65" y="60" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">2</text>' +
      '<text x="95" y="63" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">3</text>' +
      '<circle cx="57" cy="84" r="3.6" fill="#F2544B"/>' +
      '<circle cx="65" cy="84" r="3.6" fill="#FFC93C"/>' +
      '<circle cx="73" cy="84" r="3.6" fill="#4CC46A"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------ Ilustraciones SVG */

  function starPath(cx, cy, outer, inner) {
    var points = [];
    for (var index = 0; index < 10; index += 1) {
      var radius = index % 2 === 0 ? outer : inner;
      var angle = ((-90 + index * 36) * Math.PI) / 180;
      var x = Math.round((cx + Math.cos(angle) * radius) * 10) / 10;
      var y = Math.round((cy + Math.sin(angle) * radius) * 10) / 10;
      points.push(x + " " + y);
    }
    return "M" + points.join(" L") + " Z";
  }

  function appleArt(color) {
    return (
      '<path d="M50 29c-13-10-32-3-32 18 0 21 15 37 32 37s32-16 32-37c0-21-19-28-32-18z" ' +
      'fill="' + color + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M50 31c0-11 3-17 11-20" fill="none" stroke="#8D5A2B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M53 23c9-10 19-9 24-4-3 10-13 13-24 4z" fill="#4CC46A" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="33" cy="48" rx="7" ry="11" fill="#FFFFFF" opacity="0.4" transform="rotate(22 33 48)"/>'
    );
  }

  function starArt(color) {
    return (
      '<path d="' + starPath(50, 52, 43, 17.8) + '" fill="' + color + '" stroke="' + INK + '" ' +
      'stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse cx="38" cy="40" rx="6" ry="9" fill="#FFFFFF" opacity="0.35" transform="rotate(24 38 40)"/>'
    );
  }

  function ballArt(color) {
    return (
      '<circle cx="50" cy="52" r="37" fill="' + color + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M18 40c21 13 45 11 64-6" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.8"/>' +
      '<path d="M18 64c21 13 45 11 64-6" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.55"/>' +
      '<ellipse cx="34" cy="32" rx="9" ry="6" fill="#FFFFFF" opacity="0.55" transform="rotate(-28 34 32)"/>'
    );
  }

  function balloonArt(color) {
    return (
      '<ellipse cx="50" cy="42" rx="29" ry="34" fill="' + color + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M50 75l-7 9h14z" fill="' + color + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M50 84c7 5-7 9 0 12" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="38" cy="28" rx="7" ry="11" fill="#FFFFFF" opacity="0.45" transform="rotate(-22 38 28)"/>'
    );
  }

  function objectArt(kindId, color) {
    if (kindId === "estrella") return starArt(color);
    if (kindId === "pelota") return ballArt(color);
    if (kindId === "globo") return balloonArt(color);
    return appleArt(color);
  }

  function objectSVG(kindId, color, forCounting) {
    var style = forCounting
      ? ' style="width:clamp(54px, 10vh, 106px);height:clamp(54px, 10vh, 106px);overflow:visible"'
      : "";
    return (
      '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"' + style + ">" +
      objectArt(kindId, color) +
      "</svg>"
    );
  }

  /**
   * Candidatos para las opciones: los números MÁS CERCANOS al objetivo.
   * Discriminar el 6 del 8 ejercita más que el 6 del 0, y evita pares
   * visualmente confusos como "0" y "10" para un nene que recién empieza.
   * Cuantas más opciones pide la dificultad, más se abre la ventana,
   * pero nunca más de ±3.
   */
  function nearbyPool(range, target, wanted) {
    var need = Math.max(0, wanted - 1);
    var pool = [];
    for (var value = range.min; value <= range.max; value += 1) {
      if (value !== target) pool.push(value);
    }
    pool.sort(function (a, b) {
      var da = Math.abs(a - target);
      var db = Math.abs(b - target);
      if (da !== db) return da - db;
      return a - b; // desempate estable: primero el menor
    });

    var limit = Math.max(2, Math.ceil(wanted / 2) + 1);
    var near = pool.filter(function (value) {
      return Math.abs(value - target) <= limit;
    });

    // Cerca de los extremos (0 o 10) hay pocos vecinos: completamos
    // con los más próximos que haya, sin salirnos del rango.
    if (near.length < need) near = pool.slice(0, Math.max(need, near.length));
    return near;
  }

  /* ------------------------------------------------------------- Rondas */

  function buildFindRound() {
    var range = numberRange();
    var wanted = Math.min(Math.max(2, EJ.State.optionsFor(2, 4)), range.max - range.min + 1);
    var target = Util.randInt(range.min, range.max);
    var targetWord = wordOf(target);

    var nearby = nearbyPool(range, target, wanted);
    var chosen = [target].concat(Util.sample(nearby, wanted - 1));
    var prompt = Util.pick([
      "Busca el número " + targetWord,
      "¿Dónde está el número " + targetWord + "?",
      "Presiona el número " + targetWord,
      "Encuentra el número " + targetWord
    ]);

    return {
      key: "num-" + target,
      prompt: prompt,
      speak: prompt,
      sub: "Toca el número que te pido",
      options: Util.shuffle(chosen).map(function (optionValue) {
        var isTarget = optionValue === target;
        var tint = tintFor(optionValue);
        return {
          id: optionValue,
          label: String(optionValue),
          ariaLabel: "Número " + wordOf(optionValue),
          correct: isTarget,
          bg: tint.bg,
          ink: tint.ink,
          success: isTarget ? "¡Muy bien! Es el número " + targetWord + "." : "",
          hint: isTarget ? "Mira, este es el número " + targetWord + "." : ""
        };
      })
    };
  }

  function buildCountRound() {
    var range = numberRange();
    var wanted = Math.min(Math.max(2, EJ.State.optionsFor(2, 4)), range.max - range.min + 1);
    var count = Util.randInt(1, range.max); // nunca 0 objetos que contar
    var kind = Util.pick(COUNT_KINDS);
    var thing = count === 1 ? kind.one : kind.many;

    var nearby = nearbyPool(range, count, wanted);
    var chosen = [count].concat(Util.sample(nearby, wanted - 1));

    var visual = "";
    for (var item = 0; item < count; item += 1) {
      visual += objectSVG(kind.id, kind.color, true);
    }

    var prompt = Util.pick([
      "Cuenta y toca el número",
      "Cuenta conmigo y toca el número",
      "¿Cuántas hay? Toca el número"
    ]);

    return {
      key: "count-" + count + "-" + kind.id,
      mode: "counting",
      count: count,
      prompt: prompt,
      speak: prompt,
      sub: "Mira " + (count === 1 ? "esta " + kind.one : "estas " + kind.many),
      visual: visual,
      options: Util.shuffle(chosen).map(function (optionValue) {
        var isTarget = optionValue === count;
        var tint = tintFor(optionValue);
        return {
          id: optionValue,
          label: String(optionValue),
          ariaLabel: "Número " + wordOf(optionValue),
          correct: isTarget,
          bg: tint.bg,
          ink: tint.ink,
          success: isTarget ? "¡Muy bien! Hay " + count + " " + thing + "." : "",
          hint: isTarget ? "Mira, contamos " + count + ". Toca el " + count + "." : ""
        };
      })
    };
  }

  function buildRound() {
    return mode === "count" ? buildCountRound() : buildFindRound();
  }

  function optionHTML(opt) {
    return (
      '<span class="ej-option__badge" aria-hidden="true">' +
      '<svg viewBox="0 0 32 32" style="width:34px;height:34px;fill:#fff;stroke:#22406B;stroke-width:1.5px"><use href="#i-check"></use></svg>' +
      "</span>" +
      '<span class="ej-option__label" style="font-size:clamp(3rem, 12vh, 7.5rem)">' +
      Util.escapeHtml(opt.label) +
      "</span>"
    );
  }

  /* ------------------------------------------------- Conteo de la ronda */

  function clearCountTimers() {
    countTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    countTimers = [];
  }

  function clearCountedMarks() {
    if (!stageEl) return;
    var marked = stageEl.querySelectorAll(".ej-quiz__visual .is-counted");
    Array.prototype.forEach.call(marked, function (node) {
      node.classList.remove("is-counted");
    });
  }

  function scheduleCount(round) {
    clearCountTimers();
    if (!round || round.mode !== "counting" || !stageEl) return;
    var visual = stageEl.querySelector(".ej-quiz__visual");
    if (!visual) return;

    var items = Array.prototype.slice.call(visual.querySelectorAll("svg"));
    if (!items.length) return;

    var slow = Util.reducedMotion() ? 0.55 : 1;
    var startAt = Math.round(2300 * slow);
    var step = Math.round(1000 * slow);

    items.forEach(function (item, index) {
      countTimers.push(
        window.setTimeout(function () {
          items.forEach(function (node) {
            node.classList.remove("is-counted");
          });
          item.classList.add("is-counted");
          EJ.Audio.note(392 + index * 26, 0.2);
          EJ.Speech.say(wordOf(index + 1), { interrupt: false, rate: 0.72 });
        }, startAt + index * step)
      );
    });

    countTimers.push(
      window.setTimeout(function () {
        items.forEach(function (node) {
          node.classList.remove("is-counted");
        });
      }, startAt + items.length * step + 900)
    );
  }

  /* ---------------------------------------------------- Modo contar tocando */

  function tapInstructionText() {
    return "Toca las " + tapKind.many + " y contemos juntos.";
  }

  function updateCounter() {
    if (!counterEl) return;
    var word = wordOf(counted);
    counterEl.textContent = counted + (counted === 1 ? " objeto" : " objetos");
    counterEl.setAttribute("aria-label", "Vas contando " + word);
  }

  function bounceObject(node) {
    if (!node || !node.animate || Util.reducedMotion()) return;
    try {
      node.animate(
        [
          { transform: "scale(1) rotate(0deg)" },
          { transform: "scale(1.22) rotate(-7deg)" },
          { transform: "scale(1) rotate(0deg)" }
        ],
        { duration: 430, easing: "cubic-bezier(.34,1.4,.64,1)" }
      );
    } catch (error) {
      /* sin acción */
    }
  }

  function handleTap(tile) {
    if (!tile) return;
    counted += 1;
    updateCounter();
    if (tapKind.id === "globo") EJ.Audio.balloon();
    else EJ.Audio.pop();
    EJ.Rewards.sparkleAt(tile, 4);
    bounceObject(tile.querySelector("svg"));
    tile.classList.remove("anim-press");
    void tile.offsetWidth;
    tile.classList.add("anim-press");
    EJ.Mascot.say("¡" + capitalize(wordOf(counted)) + "!", { hold: 1400, mood: "happy" });
  }

  function renderTap() {
    Util.clear(stageEl);
    counted = 0;
    clearCountTimers();

    var root = document.createElement("div");
    root.className = "ej-stage-center";

    var prompt = document.createElement("p");
    prompt.className = "ej-quiz__prompt";
    prompt.textContent = "Toca y cuenta conmigo";
    root.appendChild(prompt);

    var sub = document.createElement("p");
    sub.className = "ej-quiz__sub";
    sub.textContent = "Cada toque suma uno";
    root.appendChild(sub);

    counterEl = document.createElement("div");
    counterEl.className = "ej-chip ej-chip--count";
    counterEl.setAttribute("aria-live", "polite");
    counterEl.setAttribute("aria-label", "Vas contando cero");
    counterEl.textContent = "0 objetos";
    root.appendChild(counterEl);

    var grid = document.createElement("div");
    grid.className = "ej-free-grid";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Objetos para contar");

    var total = 10;
    for (var index = 0; index < total; index += 1) {
      var color = TAP_COLORS[index % TAP_COLORS.length];
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "ej-free-tile";
      tile.style.setProperty("--tile-bg", TAP_TINTS[index % TAP_TINTS.length]);
      tile.setAttribute(
        "aria-label",
        capitalize(tapKind.one) + " " + (index + 1) + ". Toca para contar"
      );
      tile.innerHTML = objectSVG(tapKind.id, color, false);
      tile.addEventListener("click", function () {
        handleTap(this);
      });
      grid.appendChild(tile);
    }
    root.appendChild(grid);

    var reset = document.createElement("button");
    reset.type = "button";
    reset.className = "ej-mini-btn";
    reset.textContent = "Empezar de nuevo";
    reset.setAttribute("aria-label", "Empezar a contar de nuevo desde cero");
    reset.addEventListener("click", function () {
      counted = 0;
      updateCounter();
      clearCountTimers();
      EJ.Audio.swoosh();
      EJ.Mascot.say("Empezamos de nuevo. Toca las " + tapKind.many + ".", { hold: 2000 });
    });
    root.appendChild(reset);

    stageEl.appendChild(root);
    tapInstruction = tapInstructionText();
    EJ.Mascot.say(tapInstruction, { hold: 2600, mood: "wave" });
  }

  /* ------------------------------------------------------------- Controles */

  function buildToolbar() {
    var bar = document.createElement("div");
    bar.className = "ej-play-toolbar ej-colors-toolbar";
    var buttons = [];

    function refresh() {
      buttons.forEach(function (button) {
        var active = button.dataset.mode === mode;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    MODES.forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ej-mini-btn";
      button.dataset.mode = item.id;
      button.textContent = item.label;
      button.setAttribute("aria-label", item.aria);
      button.addEventListener("click", function () {
        if (mode === item.id) return;
        mode = item.id;
        EJ.Audio.swoosh();
        refresh();
        renderMode();
      });
      bar.appendChild(button);
      buttons.push(button);
    });

    refresh();
    return bar;
  }

  function renderMode() {
    if (!stageEl) return;
    clearCountTimers();
    if (quiz) {
      quiz.destroy();
      quiz = null;
    }
    EJ.Speech.stop();
    Util.clear(stageEl);
    counterEl = null;

    if (mode === "tap") {
      renderTap();
      return;
    }

    quiz = EJ.Engine.createQuiz({
      gameId: "numbers",
      category: "numbers",
      stage: stageEl,
      buildRound: buildRound,
      optionHTML: optionHTML,
      successText: function (opt) {
        return opt.success || "¡Muy bien!";
      },
      hintText: function (opt) {
        return opt.hint || "Mira, este es el número.";
      },
      onRound: function (round) {
        scheduleCount(round);
      },
      onCorrect: function () {
        clearCountTimers();
      },
      onDestroy: function () {
        clearCountTimers();
        clearCountedMarks();
      }
    });
    quiz.start();
  }

  /* ---------------------------------------------------------------- Juego */

  EJ.registerGame({
    id: "numbers",
    name: "Números",
    desc: "Busca, cuenta y aprende",
    cardColor: "#F0E5FF",
    tag: "Aprender",
    order: 30,
    icon: icon,
    start: function (stage) {
      stageEl = stage;
      mode = "find";
      counted = 0;
      tapKind = Util.pick(TAP_KINDS);
      clearCountTimers();
      Util.clear(stage);

      var wrap = document.createElement("div");
      wrap.className = "ej-colors-game";
      var toolbar = buildToolbar();
      var body = document.createElement("div");
      body.className = "ej-colors-game__body";
      wrap.appendChild(toolbar);
      wrap.appendChild(body);
      stage.appendChild(wrap);
      stageEl = body;
      renderMode();

      return {
        repeat: function () {
          if (!quiz) {
            EJ.Mascot.say(tapInstruction || tapInstructionText(), { hold: 2600 });
            return;
          }
          quiz.repeat();
          if (mode === "count" && typeof quiz.getCurrent === "function") {
            var round = quiz.getCurrent();
            if (round) scheduleCount(round);
          }
        },
        destroy: function () {
          clearCountTimers();
          if (quiz) {
            quiz.destroy();
            quiz = null;
          }
          EJ.Speech.stop();
          if (wrap.parentNode) wrap.remove();
          stageEl = null;
          counterEl = null;
          countTimers = [];
        }
      };
    }
  });

  EJ.NUMBERS = { words: WORDS };
})();
