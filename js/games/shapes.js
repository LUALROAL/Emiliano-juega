/* =============================================================
   games/shapes.js — Juego 4: Las figuras geométricas
   Dos modos: encontrar la figura y jugar libremente con ellas.
   Todas las figuras son SVG locales con carita.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var INK = "#22406B";

  var SHAPES = [
    { id: "circulo", name: "Círculo", article: "el", faceY: 58, faceScale: 1 },
    { id: "cuadrado", name: "Cuadrado", article: "el", faceY: 60, faceScale: 1 },
    { id: "triangulo", name: "Triángulo", article: "el", faceY: 74, faceScale: 0.82 },
    { id: "rectangulo", name: "Rectángulo", article: "el", faceY: 62, faceScale: 0.92 },
    { id: "rombo", name: "Rombo", article: "el", faceY: 62, faceScale: 0.9 },
    { id: "pentagono", name: "Pentágono", article: "el", faceY: 66, faceScale: 0.9 },
    { id: "ovalo", name: "Óvalo", article: "el", faceY: 60, faceScale: 0.85 },
    { id: "estrella", name: "Estrella", article: "la", faceY: 64, faceScale: 0.78 },
    { id: "corazon", name: "Corazón", article: "el", faceY: 52, faceScale: 0.86 },
    { id: "nube", name: "Nube", article: "la", faceY: 62, faceScale: 0.85 },
    { id: "cruz", name: "Cruz", article: "la", faceY: 60, faceScale: 0.7 }
  ];

  var SHAPE_COLORS = [
    { hex: "#F2544B", tint: "#FFEDEA" },
    { hex: "#3D8BFD", tint: "#E9F2FF" },
    { hex: "#FFC93C", tint: "#FFF7D6" },
    { hex: "#4CC46A", tint: "#E9FBE9" },
    { hex: "#A46BE8", tint: "#F3EBFF" },
    { hex: "#FF9F43", tint: "#FFEFDC" },
    { hex: "#FF7EB6", tint: "#FFEAF3" },
    { hex: "#2EC4C6", tint: "#E3FBFA" }
  ];

  var MODES = [
    { id: "quiz", label: "Encuentra la figura", aria: "Modo: encuentra la figura" },
    { id: "free", label: "Juega libremente", aria: "Modo libre: toca las figuras" }
  ];

  var FREE_GREETING = "Toca una figura y escucha su nombre.";

  /* -------------------------------------------------------------- Estado */
  var mode = "quiz";
  var quiz = null;
  var stageEl = null;

  /* ---------------------------------------------------------- Utilidades */

  function lower(text) {
    return String(text || "").toLocaleLowerCase("es");
  }

  function articleOf(shape) {
    return shape.article === "la" ? "la" : "el";
  }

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

  /* ------------------------------------------------------------ Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<rect x="6" y="10" width="118" height="82" rx="20" fill="#E1F7DF" stroke="#22406B" stroke-width="5"/>' +
      '<circle cx="36" cy="34" r="16" fill="#FFC93C" stroke="#22406B" stroke-width="4.5"/>' +
      '<rect x="68" y="20" width="40" height="40" rx="9" fill="#4CC46A" stroke="#22406B" stroke-width="4.5"/>' +
      '<path d="M40 86 L20 56 H60 Z" fill="#3D8BFD" stroke="#22406B" stroke-width="4.5" stroke-linejoin="round"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------ Figuras con carita */

  function faceArt(cy, scale) {
    return (
      '<g transform="translate(60 ' + cy + ') scale(' + scale + ')">' +
      '<ellipse cx="-13" cy="-6" rx="7.4" ry="8.8" fill="#FFFFFF"/>' +
      '<ellipse cx="13" cy="-6" rx="7.4" ry="8.8" fill="#FFFFFF"/>' +
      '<circle cx="-12" cy="-4.6" r="3.9" fill="#22375A"/>' +
      '<circle cx="14" cy="-4.6" r="3.9" fill="#22375A"/>' +
      '<circle cx="-13.4" cy="-6.2" r="1.3" fill="#FFFFFF"/>' +
      '<circle cx="12.6" cy="-6.2" r="1.3" fill="#FFFFFF"/>' +
      '<path d="M-10 6 Q0 17 10 6" fill="none" stroke="#22406B" stroke-width="4.2" stroke-linecap="round"/>' +
      '<ellipse cx="-24" cy="6" rx="6" ry="4" fill="#FF9EC4" opacity="0.72"/>' +
      '<ellipse cx="24" cy="6" rx="6" ry="4" fill="#FF9EC4" opacity="0.72"/>' +
      "</g>"
    );
  }

  function shapeArt(shapeId, color) {
    var stroke = ' fill="' + color + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"';
    if (shapeId === "circulo") {
      return '<circle cx="60" cy="60" r="47"' + stroke + "/>";
    }
    if (shapeId === "cuadrado") {
      return '<rect x="16" y="16" width="88" height="88" rx="16"' + stroke + "/>";
    }
    if (shapeId === "triangulo") {
      return '<path d="M60 10 L110 106 L10 106 Z"' + stroke + "/>";
    }
    if (shapeId === "rectangulo") {
      return '<rect x="6" y="28" width="108" height="64" rx="14"' + stroke + "/>";
    }
    if (shapeId === "rombo") {
      return '<path d="M60 8 L112 60 L60 112 L8 60 Z"' + stroke + "/>";
    }
    if (shapeId === "pentagono") {
      return '<path d="M60 10 L110 46 L91 104 L29 104 L10 46 Z"' + stroke + "/>";
    }
    if (shapeId === "ovalo") {
      return '<ellipse cx="60" cy="60" rx="52" ry="38"' + stroke + "/>";
    }
    if (shapeId === "estrella") {
      return '<path d="' + starPath(60, 61, 47, 19.5) + '"' + stroke + "/>";
    }
    if (shapeId === "corazon") {
      return (
        '<path d="M60 104 C44 92 8 70 8 41 C8 23 22 10 38 10 C50 10 57 18 60 25 ' +
        'C63 18 70 10 82 10 C98 10 112 23 112 41 C112 70 76 92 60 104 Z"' + stroke + "/>"
      );
    }
    if (shapeId === "nube") {
      return (
        '<path d="M32 86 C16 86 8 76 8 66 C8 56 16 48 26 48 C26 34 38 24 52 24 ' +
        'C64 24 74 32 78 43 C82 39 88 37 94 37 C106 37 114 46 114 58 ' +
        'C114 74 103 86 88 86 Z"' + stroke + "/>"
      );
    }
    if (shapeId === "cruz") {
      return '<path d="M46 12 H74 V46 H108 V74 H74 V108 H46 V74 H12 V46 H46 Z"' + stroke + "/>";
    }
    // Respaldo: si algún id quedó sin dibujo, mostramos un círculo
    // en vez de una figura equivocada (antes caía en el corazón).
    return '<circle cx="60" cy="60" r="47"' + stroke + "/>";
  }

  function shapeSVG(shape, color) {
    return (
      '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      shapeArt(shape.id, color) +
      faceArt(shape.faceY, shape.faceScale) +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------- Rondas */

  function buildRound(ctx) {
    var roundNumber = ctx && ctx.round ? ctx.round : 1;
    var sameColor = roundNumber <= 4;
    var wanted = Math.min(Math.max(2, EJ.State.optionsFor(2, 4)), SHAPES.length);
    var target = Util.pick(SHAPES);

    var rest = Util.shuffle(
      SHAPES.filter(function (shape) {
        return shape.id !== target.id;
      })
    );
    var chosen = Util.shuffle([target].concat(rest.slice(0, wanted - 1)));
    var sharedColor = Util.pick(SHAPE_COLORS);
    var colorBag = Util.shuffle(SHAPE_COLORS);

    var options = chosen.map(function (shape, index) {
      var color = sameColor ? sharedColor : colorBag[index % colorBag.length];
      return {
        id: shape.id,
        label: shape.name,
        ariaLabel: "Figura: " + lower(shape.name),
        correct: shape.id === target.id,
        shape: shape,
        color: color.hex,
        bg: "#FFFCF3",
        ink: "#22406B"
      };
    });

    var article = articleOf(target);
    var name = lower(target.name);
    var prompt = Util.pick([
      "¿Dónde está " + article + " " + name + "?",
      "Busca " + article + " " + name,
      "Presiona " + article + " " + name,
      "Encuentra " + article + " " + name
    ]);

    return {
      key: target.id,
      prompt: prompt,
      speak: prompt,
      sub: sameColor ? "Mira bien la forma de cada figura" : "Toca la figura que te pido",
      options: options
    };
  }

  function optionHTML(opt) {
    return (
      '<span class="ej-option__badge" aria-hidden="true">' +
      '<svg viewBox="0 0 32 32" style="width:34px;height:34px;fill:#fff;stroke:#22406B;stroke-width:1.5px"><use href="#i-check"></use></svg>' +
      "</span>" +
      '<span class="ej-option__art">' +
      shapeSVG(opt.shape, opt.color) +
      "</span>"
    );
  }

  /* ------------------------------------------------------------ Animación */

  function spinShape(svg) {
    if (!svg || typeof svg.animate !== "function" || Util.reducedMotion()) return;
    try {
      svg.animate(
        [
          { transform: "rotate(0deg) scale(1)" },
          { transform: "rotate(180deg) scale(1.08)" },
          { transform: "rotate(360deg) scale(1)" }
        ],
        { duration: 1100, easing: "cubic-bezier(.34,1.2,.64,1)", fill: "none" }
      );
    } catch (error) {
      /* sin acción */
    }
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
    prompt.textContent = "Toca una figura y escucha su nombre";
    var sub = document.createElement("p");
    sub.className = "ej-quiz__sub";
    sub.textContent = "Cada una tiene su propia forma";
    head.appendChild(prompt);
    head.appendChild(sub);
    root.appendChild(head);

    var grid = document.createElement("div");
    // Con muchas figuras conviene 4 columnas: si no, quedan 4 filas apretadas.
    grid.className =
      "ej-free-grid " +
      (SHAPES.length > 8 ? "ej-free-grid--four" : "ej-free-grid--three");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Figuras para explorar");

    SHAPES.forEach(function (shape, index) {
      var color = SHAPE_COLORS[index % SHAPE_COLORS.length];
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "ej-free-tile";
      tile.style.setProperty("--tile-bg", color.tint);
      tile.setAttribute("aria-label", "Figura " + lower(shape.name) + ". Toca para escuchar su nombre");
      tile.innerHTML =
        shapeSVG(shape, color.hex) +
        '<span class="ej-free-tile__label">' +
        Util.escapeHtml(shape.name) +
        "</span>";
      tile.addEventListener("click", function () {
        spinShape(tile.querySelector("svg"));
        EJ.Audio.select();
        tile.classList.remove("anim-press");
        void tile.offsetWidth;
        tile.classList.add("anim-press");
        EJ.Rewards.sparkleAt(tile, 5);
        EJ.Mascot.say(
          (articleOf(shape) === "la" ? "Esta es la " : "Este es el ") + lower(shape.name) + ".",
          { hold: 2100, mood: "happy" }
        );
      });
      grid.appendChild(tile);
    });

    root.appendChild(grid);
    stageEl.appendChild(root);
    EJ.Mascot.say(FREE_GREETING);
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
      gameId: "shapes",
      category: "shapes",
      stage: stageEl,
      buildRound: buildRound,
      optionHTML: optionHTML,
      successText: function (opt) {
        return "¡Muy bien! Es " + articleOf(opt.shape) + " " + lower(opt.shape.name) + ".";
      },
      hintText: function (opt) {
        var shape = opt.shape;
        return articleOf(shape) === "la"
          ? "Mira, esta es la " + lower(shape.name) + "."
          : "Mira, este es el " + lower(shape.name) + ".";
      },
      onCorrect: function (opt, button) {
        if (button) spinShape(button.querySelector("svg"));
        EJ.Mascot.happy();
      }
    });
    quiz.start();
  }

  /* ---------------------------------------------------------------- Juego */

  EJ.registerGame({
    id: "shapes",
    name: "Figuras",
    desc: "Descubre las formas",
    cardColor: "#E1F7DF",
    tag: "Aprender",
    order: 40,
    icon: icon,
    start: function (stage) {
      stageEl = stage;
      mode = "quiz";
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
          if (quiz) quiz.repeat();
          else EJ.Mascot.say(FREE_GREETING, { hold: 2600 });
        },
        destroy: function () {
          if (quiz) {
            quiz.destroy();
            quiz = null;
          }
          EJ.Speech.stop();
          if (wrap.parentNode) wrap.remove();
          stageEl = null;
        }
      };
    }
  });

  EJ.SHAPES = SHAPES;
})();
