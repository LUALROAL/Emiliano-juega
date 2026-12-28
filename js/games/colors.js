/* =============================================================
   games/colors.js — Juego 1: Encuentra el color
   Juego estrella: reconocimiento de colores y uso del mouse.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var COLORS = [
    { id: "rojo", name: "Rojo", hex: "#F44336", ink: "#FFFFFF" },
    { id: "azul", name: "Azul", hex: "#2196F3", ink: "#FFFFFF" },
    { id: "amarillo", name: "Amarillo", hex: "#FFEB3B", ink: "#4A3A00" },
    { id: "verde", name: "Verde", hex: "#4CAF50", ink: "#FFFFFF" },
    { id: "naranja", name: "Naranja", hex: "#FF9800", ink: "#4A2500" },
    { id: "morado", name: "Morado", hex: "#9C27B0", ink: "#FFFFFF" },
    { id: "rosa", name: "Rosa", hex: "#F48FB1", ink: "#5A1030" },
    { id: "blanco", name: "Blanco", hex: "#FFFFFF", ink: "#22375A" },
    { id: "negro", name: "Negro", hex: "#2E2E3A", ink: "#FFFFFF" }
  ];

  var GREETING = "¡Hola! Elige un color y escucha su nombre.";

  var showNames = EJ.Storage.get("ej.colors.names", true);
  var mode = "quiz";
  var quiz = null;
  var stageEl = null;
  var toolbarEl = null;
  var lastTarget = null;

  /* ------------------------------------------------------------- Utilidades */

  function colorById(id) {
    return COLORS.filter(function (color) {
      return color.id === id;
    })[0];
  }

  function hexToHsl(hex) {
    var value = hex.replace("#", "");
    var r = parseInt(value.substring(0, 2), 16) / 255;
    var g = parseInt(value.substring(2, 4), 16) / 255;
    var b = parseInt(value.substring(4, 6), 16) / 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var h = 0;
    var s = 0;
    var l = (max + min) / 2;
    var delta = max - min;

    if (delta !== 0) {
      s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
      if (max === r) h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / delta + 2) / 6;
      else h = ((r - g) / delta + 4) / 6;
    }
    return { h: h * 360, s: s, l: l };
  }

  /** Evita dos colores demasiado parecidos en la misma ronda. */
  function tooSimilar(a, b) {
    var ca = hexToHsl(a.hex);
    var cb = hexToHsl(b.hex);
    var diff = Math.abs(ca.h - cb.h);
    var hueDistance = Math.min(diff, 360 - diff);
    if (ca.s < 0.22 && cb.s < 0.22) return Math.abs(ca.l - cb.l) < 0.4;
    if (ca.s < 0.22 || cb.s < 0.22) return false;
    return hueDistance < 26;
  }

  function lower(text) {
    return String(text).toLocaleLowerCase("es");
  }

  /* --------------------------------------------------------------- Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<path d="M62 8c31 0 56 18 56 43 0 15-12 21-24 21h-9c-9 0-14 5-14 12 0 8-6 12-15 12C25 96 6 76 6 51 6 27 31 8 62 8z" ' +
      'fill="#FFF7E3" stroke="#22406B" stroke-width="5"/>' +
      '<circle cx="40" cy="39" r="13" fill="#F44336"/>' +
      '<circle cx="74" cy="28" r="12" fill="#FFEB3B"/>' +
      '<circle cx="99" cy="48" r="11" fill="#4CAF50"/>' +
      '<circle cx="36" cy="70" r="11" fill="#2196F3"/>' +
      '<circle cx="66" cy="66" r="10" fill="#9C27B0"/>' +
      '<circle cx="88" cy="70" r="8" fill="#FF9800"/>' +
      '<path d="M96 14 118 36" stroke="#8D6E63" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M108 8 122 22" stroke="#FFC107" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M112 20c6 4 8 10 4 16" fill="none" stroke="#22406B" stroke-width="4" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------ Ronda quiz */

  function buildRound() {
    var optionCount = EJ.State.optionsFor(2, 4);
    var targetPool = COLORS.filter(function (color) {
      return color.id !== lastTarget;
    });
    var target = Util.pick(targetPool.length ? targetPool : COLORS);
    lastTarget = target.id;

    var chosen = [target];
    var candidates = Util.shuffle(
      COLORS.filter(function (color) {
        return color.id !== target.id;
      })
    );

    // Primero los que no se parecen al objetivo ni entre sí.
    candidates.forEach(function (candidate) {
      if (chosen.length >= optionCount) return;
      var clash = chosen.some(function (picked) {
        return tooSimilar(picked, candidate);
      });
      if (!clash) chosen.push(candidate);
    });

    // Si falta alguno, relajamos la regla de parecido.
    candidates.forEach(function (candidate) {
      if (chosen.length >= optionCount) return;
      if (!chosen.some(function (picked) { return picked.id === candidate.id; })) {
        chosen.push(candidate);
      }
    });

    var options = Util.shuffle(chosen).map(function (color) {
      return {
        id: color.id,
        label: color.name,
        ariaLabel: "Color " + lower(color.name),
        correct: color.id === target.id,
        bg: color.hex,
        ink: color.ink
      };
    });

    var prompts = [
      "¿Dónde está el color " + lower(target.name) + "?",
      "Busca el color " + lower(target.name),
      "¿Dónde está el " + lower(target.name) + "?",
      "Presiona el " + lower(target.name),
      "Encuentra el color " + lower(target.name)
    ];
    var prompt = Util.pick(prompts);

    return {
      key: target.id,
      prompt: prompt,
      speak: prompt,
      sub: "Toca el color que te pido",
      options: options
    };
  }

  function optionHTML(opt) {
    var label = showNames
      ? '<span class="ej-option__label">' + Util.escapeHtml(opt.label.toUpperCase()) + "</span>"
      : '<span class="visually-hidden">' + Util.escapeHtml(opt.label) + "</span>";
    return (
      '<span class="ej-option__badge" aria-hidden="true">' +
      '<svg viewBox="0 0 32 32" style="width:34px;height:34px;fill:#fff;stroke:#22406B;stroke-width:1.5px"><use href="#i-check"></use></svg>' +
      "</span>" +
      label
    );
  }

  /* ------------------------------------------------------------ Modo libre */

  function renderFree() {
    Util.clear(stageEl);
    var root = document.createElement("div");
    root.className = "ej-quiz";

    var head = document.createElement("div");
    head.className = "ej-quiz__head";
    var prompt = document.createElement("p");
    prompt.className = "ej-quiz__prompt";
    prompt.textContent = "Toca un color y escucha su nombre";
    var sub = document.createElement("p");
    sub.className = "ej-quiz__sub";
    sub.textContent = "Sin prisa, todos los colores son tuyos";
    head.appendChild(prompt);
    head.appendChild(sub);
    root.appendChild(head);

    var grid = document.createElement("div");
    grid.className = "ej-color-free";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Colores para explorar");

    COLORS.forEach(function (color) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ej-color-free__btn";
      button.style.setProperty("--opt-bg", color.hex);
      button.style.setProperty("--opt-ink", color.ink);
      button.setAttribute("aria-label", "Color " + lower(color.name));
      button.innerHTML =
        (showNames ? '<span class="ej-option__label">' + color.name + "</span>" : "") +
        '<span class="ej-color-free__shine" aria-hidden="true"></span>';
      button.addEventListener("click", function () {
        button.classList.remove("anim-press");
        void button.offsetWidth;
        button.classList.add("anim-press");
        EJ.Audio.select();
        EJ.Rewards.sparkleAt(button, 6);
        EJ.Mascot.say("Este es el color " + lower(color.name) + ".", { hold: 2200 });
      });
      grid.appendChild(button);
    });

    root.appendChild(grid);
    stageEl.appendChild(root);
    EJ.Mascot.say(GREETING);
  }

  /* -------------------------------------------------------------- Controles */

  function buildToolbar() {
    var bar = document.createElement("div");
    bar.className = "ej-play-toolbar ej-colors-toolbar";

    var modeBtn = document.createElement("button");
    modeBtn.type = "button";
    modeBtn.className = "ej-mini-btn";
    modeBtn.dataset.action = "toggle-free";
    bar.appendChild(modeBtn);

    var namesBtn = document.createElement("button");
    namesBtn.type = "button";
    namesBtn.className = "ej-mini-btn";
    namesBtn.dataset.action = "toggle-names";
    bar.appendChild(namesBtn);

    function refreshLabels() {
      modeBtn.textContent = mode === "quiz" ? "Jugar libremente" : "Jugar a buscar";
      modeBtn.setAttribute(
        "aria-label",
        mode === "quiz" ? "Cambiar a modo libre de colores" : "Volver a las preguntas de colores"
      );
      namesBtn.textContent = showNames ? "Ocultar nombres" : "Mostrar nombres";
      namesBtn.setAttribute("aria-pressed", showNames ? "true" : "false");
      namesBtn.setAttribute("aria-label", showNames ? "Ocultar los nombres de los colores" : "Mostrar los nombres de los colores");
    }

    modeBtn.addEventListener("click", function () {
      mode = mode === "quiz" ? "free" : "quiz";
      EJ.Audio.swoosh();
      refreshLabels();
      renderMode();
    });

    namesBtn.addEventListener("click", function () {
      showNames = !showNames;
      EJ.Storage.set("ej.colors.names", showNames);
      refreshLabels();
      renderMode();
    });

    refreshLabels();
    return bar;
  }

  function renderMode() {
    if (!stageEl) return;
    if (quiz) {
      quiz.destroy();
      quiz = null;
    }
    EJ.Speech.stop();
    Util.clear(stageEl);
    if (mode === "free") {
      renderFree();
      return;
    }
    quiz = EJ.Engine.createQuiz({
      gameId: "colors",
      category: "colors",
      stage: stageEl,
      buildRound: buildRound,
      optionHTML: optionHTML,
      successText: function (opt) {
        return "¡Muy bien! Es el color " + lower(opt.label) + ".";
      },
      hintText: function (opt) {
        return "Mira, este es el color " + lower(opt.label) + ".";
      }
    });
    quiz.start();
  }

  /* ------------------------------------------------------------ Interfaz */

  EJ.registerGame({
    id: "colors",
    name: "Colores",
    desc: "Encuentra el color",
    cardColor: "#FFF0D8",
    tag: "Principal",
    order: 10,
    icon: icon,
    start: function (stage) {
      stageEl = stage;
      mode = "quiz";
      lastTarget = null;
      Util.clear(stage);

      var wrap = document.createElement("div");
      wrap.className = "ej-colors-game";
      toolbarEl = buildToolbar();
      var body = document.createElement("div");
      body.className = "ej-colors-game__body";
      wrap.appendChild(toolbarEl);
      wrap.appendChild(body);
      stage.appendChild(wrap);
      stageEl = body;
      renderMode();

      return {
        repeat: function () {
          if (quiz) quiz.repeat();
          else EJ.Mascot.say(GREETING);
        },
        destroy: function () {
          if (quiz) {
            quiz.destroy();
            quiz = null;
          }
          EJ.Speech.stop();
          stageEl = null;
          toolbarEl = null;
        }
      };
    }
  });

  EJ.COLORS = COLORS;
})();
