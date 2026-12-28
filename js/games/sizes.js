/* =============================================================
   games/sizes.js — Juego: Grande y pequeño
   Conceptos opuestos con escenas claras y sin distracciones:
   tamaño, posición (arriba/abajo), dentro/fuera y longitud.
   Todas las ilustraciones son SVG locales dibujados con código.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var INK = "#22406B";
  var SUB = "Toca el dibujo que te digo";
  var GREETING_FREE = "Toca un dibujo y escucha.";

  /* ---------------------------------------------------------- Escenas SVG */

  function f(value) {
    return Math.round(value * 10) / 10;
  }

  function scene(inner) {
    return '<svg viewBox="0 0 160 160" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }

  /** Pelota redonda con una franja y un brillo. */
  function ball(cx, cy, r, fill, stripe) {
    return (
      '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill +
      '" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="' + f(cx - r * 0.32) + '" cy="' + f(cy - r * 0.38) + '" rx="' + f(r * 0.3) +
      '" ry="' + f(r * 0.2) + '" fill="#FFFFFF" opacity="0.72" transform="rotate(-24 ' +
      f(cx - r * 0.32) + " " + f(cy - r * 0.38) + ')"/>' +
      '<ellipse cx="' + f(cx + r * 0.36) + '" cy="' + f(cy + r * 0.4) + '" rx="' + f(r * 0.16) +
      '" ry="' + f(r * 0.1) + '" fill="#FFFFFF" opacity="0.38"/>'
    );
  }

  function floorLine(y) {
    return '<path d="M14 ' + y + 'h132" stroke="' + INK + '" stroke-width="5" ' +
      'stroke-linecap="round" opacity="0.16"/>';
  }

  /** Grande vs pequeño: misma pelota, tamaño muy distinto. */
  function sizeScene(isBig) {
    var r = isBig ? 58 : 25;
    var cy = isBig ? 74 : 110;
    return scene(
      '<ellipse cx="80" cy="' + f(cy + r + 8) + '" rx="' + f(r * 0.92) + '" ry="' +
      f(Math.max(5, r * 0.2)) + '" fill="' + INK + '" opacity="0.13"/>' +
      ball(80, cy, r, "#FF7043")
    );
  }

  /** Arriba vs abajo: una línea de referencia y la misma pelota. */
  function positionScene(isTop) {
    var cy = isTop ? 44 : 126;
    return scene(
      '<path d="M18 86h124" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      ball(80, cy, 22, "#FFD54F", "#FFF6D8")
    );
  }

  /** Caja con tapa abierta. */
  function box(x, y, w) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="14" fill="#D79A63" ' +
      'stroke="' + INK + '" stroke-width="5"/>' +
      '<rect x="' + (x - 7) + '" y="' + (y - 14) + '" width="' + (w + 14) + '" height="22" rx="10" ' +
      'fill="#EFBB86" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M' + (x + 12) + " " + (y + 27) + "h" + (w - 24) + '" stroke="#B87A46" ' +
      'stroke-width="4" stroke-linecap="round" opacity="0.5"/>' +
      '<path d="M' + (x + 12) + " " + (y + 39) + "h" + (w - 24) + '" stroke="#B87A46" ' +
      'stroke-width="4" stroke-linecap="round" opacity="0.35"/>'
    );
  }

  /** Dentro vs fuera: la pelota dentro de la caja o al lado. */
  function insideScene(isInside) {
    var parts = [];
    if (isInside) {
      parts.push(ball(80, 84, 28, "#FF7043"));
      parts.push(box(44, 98, 72));
    } else {
      parts.push(box(88, 98, 62));
      parts.push(ball(40, 126, 22, "#FF7043"));
    }
    parts.push(floorLine(152));
    return scene(parts.join(""));
  }

  /** Lápiz horizontal: mismo grosor, distinta longitud. */
  function pencil(x, w) {
    var y = 66;
    var h = 28;
    var tip = 26;
    var eraser = 18;
    var bodyX = x + tip;
    var bodyW = w - tip - eraser;
    var body = bodyX + bodyW;
    return (
      '<path d="M' + x + " " + (y + h / 2) + "l" + tip + " " + (-h / 2) + "v" + h + 'z" ' +
      'fill="#F6D7B0" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M' + x + " " + (y + h / 2) + 'l10 -5v10z" fill="#3C4658"/>' +
      '<rect x="' + bodyX + '" y="' + y + '" width="' + bodyW + '" height="' + h + '" ' +
      'fill="#FFC93C" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<rect x="' + (bodyX + 9) + '" y="' + (y + 7) + '" width="' + Math.max(4, bodyW - 18) +
      '" height="7" rx="3.5" fill="#FFE9A6"/>' +
      '<rect x="' + (body - 8) + '" y="' + y + '" width="8" height="' + h + '" fill="#B9C4CC" ' +
      'stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="' + (x + w - eraser) + '" y="' + (y + 2) + '" width="' + eraser + '" height="' +
      (h - 4) + '" rx="8" fill="#F48FB1" stroke="' + INK + '" stroke-width="4"/>'
    );
  }

  /** Largo vs corto: dos lápices centrados, uno casi del ancho entero. */
  function lengthScene(isLong) {
    var art = isLong ? pencil(10, 140) : pencil(44, 72);
    return scene(art + floorLine(112));
  }

  /* ------------------------------------------------------------- Conceptos */

  var CONCEPTS = [
    {
      id: "size",
      prompts: {
        big: ["¿Cuál es el grande?", "¿Cuál es la pelota grande?", "Busca la pelota grande"],
        small: ["¿Cuál es el pequeño?", "¿Cuál es la pelota pequeña?", "Busca la pelota pequeña"]
      },
      sides: [
        {
          id: "big",
          label: "Grande",
          aria: "La pelota grande",
          say: "Esta es grande.",
          success: "¡Muy bien! Esta es la grande.",
          hint: "Mira, esta es la grande.",
          art: function () { return sizeScene(true); }
        },
        {
          id: "small",
          label: "Pequeño",
          aria: "La pelota pequeña",
          say: "Esta es pequeña.",
          success: "¡Muy bien! Esta es la pequeña.",
          hint: "Mira, esta es la pequeña.",
          art: function () { return sizeScene(false); }
        }
      ]
    },
    {
      id: "position",
      prompts: {
        top: ["¿Dónde está arriba?", "¿Cuál está arriba?", "Busca la que está arriba"],
        bottom: ["¿Dónde está abajo?", "¿Cuál está abajo?", "Busca la que está abajo"]
      },
      sides: [
        {
          id: "top",
          label: "Arriba",
          aria: "La pelota arriba de la línea",
          say: "Esta está arriba.",
          success: "¡Sí! Esta está arriba.",
          hint: "Mira, esta está arriba.",
          art: function () { return positionScene(true); }
        },
        {
          id: "bottom",
          label: "Abajo",
          aria: "La pelota abajo de la línea",
          say: "Esta está abajo.",
          success: "¡Sí! Esta está abajo.",
          hint: "Mira, esta está abajo.",
          art: function () { return positionScene(false); }
        }
      ]
    },
    {
      id: "inside",
      prompts: {
        "in": ["¿Cuál está dentro?", "¿Dónde está la pelota dentro?", "Busca la que está dentro"],
        out: ["¿Cuál está fuera?", "¿Dónde está la pelota fuera?", "Busca la que está fuera"]
      },
      sides: [
        {
          id: "in",
          label: "Dentro",
          aria: "La pelota dentro de la caja",
          say: "Esta está dentro.",
          success: "¡Sí! Esta está dentro de la caja.",
          hint: "Mira, esta está dentro.",
          art: function () { return insideScene(true); }
        },
        {
          id: "out",
          label: "Fuera",
          aria: "La pelota fuera de la caja",
          say: "Esta está fuera.",
          success: "¡Sí! Esta está fuera de la caja.",
          hint: "Mira, esta está fuera.",
          art: function () { return insideScene(false); }
        }
      ]
    },
    {
      id: "length",
      prompts: {
        long: ["¿Cuál es largo?", "¿Cuál lápiz es largo?", "Busca el lápiz largo"],
        short: ["¿Cuál es corto?", "¿Cuál lápiz es corto?", "Busca el lápiz corto"]
      },
      sides: [
        {
          id: "long",
          label: "Largo",
          aria: "El lápiz largo",
          say: "Este es largo.",
          success: "¡Muy bien! Este es el largo.",
          hint: "Mira, este es el largo.",
          art: function () { return lengthScene(true); }
        },
        {
          id: "short",
          label: "Corto",
          aria: "El lápiz corto",
          say: "Este es corto.",
          success: "¡Muy bien! Este es el corto.",
          hint: "Mira, este es el corto.",
          art: function () { return lengthScene(false); }
        }
      ]
    }
  ];

  /* ------------------------------------------------------------ Ronda quiz */

  function buildRound(ctx) {
    var previous = ctx && ctx.previous ? String(ctx.previous) : null;
    var fresh = CONCEPTS.filter(function (concept) {
      return concept.id !== previous;
    });
    var concept = Util.pick(fresh.length ? fresh : CONCEPTS);
    var target = Util.pick(concept.sides);
    var prompt = Util.pick(concept.prompts[target.id] || ["¿Cuál es?"]);

    var options = Util.shuffle(concept.sides).map(function (side) {
      return {
        id: concept.id + "-" + side.id,
        label: side.label,
        ariaLabel: side.aria,
        correct: side.id === target.id,
        success: side.success,
        hint: side.hint,
        bg: "#FBFDFF",
        ink: INK,
        art: side.art()
      };
    });

    return {
      key: concept.id,
      prompt: prompt,
      speak: prompt,
      sub: SUB,
      options: options
    };
  }

  function optionHTML(opt) {
    return (
      '<span class="ej-option__badge" aria-hidden="true">' +
      '<svg viewBox="0 0 32 32" style="width:34px;height:34px;fill:#fff;stroke:#22406B;stroke-width:1.5px">' +
      '<use href="#i-check"></use></svg>' +
      "</span>" +
      '<span class="ej-option__art" aria-hidden="true">' + opt.art + "</span>"
    );
  }

  /* ------------------------------------------------------------ Modo libre */

  var stageEl = null;
  var quiz = null;
  var mode = "quiz";
  var lastFreeText = GREETING_FREE;

  function renderFree() {
    Util.clear(stageEl);

    var root = document.createElement("div");
    root.className = "ej-quiz";

    var head = document.createElement("div");
    head.className = "ej-quiz__head";

    var prompt = document.createElement("p");
    prompt.className = "ej-quiz__prompt";
    prompt.textContent = "Toca y escucha";

    var sub = document.createElement("p");
    sub.className = "ej-quiz__sub";
    sub.textContent = "Grande, pequeño, arriba, abajo, dentro, fuera, largo y corto";

    head.appendChild(prompt);
    head.appendChild(sub);
    root.appendChild(head);

    var grid = document.createElement("div");
    grid.className = "ej-free-grid ej-free-grid--four";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Dibujos para explorar y escuchar");

    CONCEPTS.forEach(function (concept) {
      concept.sides.forEach(function (side) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "ej-free-tile";
        button.style.setProperty("--tile-bg", "#FBFDFF");
        button.setAttribute("aria-label", side.aria + ". Toca para escuchar.");
        button.innerHTML =
          side.art() +
          '<span class="ej-free-tile__label">' + Util.escapeHtml(side.label) + "</span>";
        button.addEventListener("click", function () {
          button.classList.remove("anim-press");
          void button.offsetWidth;
          button.classList.add("anim-press");
          lastFreeText = side.say;
          EJ.Audio.select();
          EJ.Rewards.sparkleAt(button, 5);
          EJ.Mascot.say(side.say, { hold: 2400 });
        });
        grid.appendChild(button);
      });
    });

    root.appendChild(grid);
    stageEl.appendChild(root);
    lastFreeText = GREETING_FREE;
    EJ.Mascot.say(GREETING_FREE);
  }

  /* -------------------------------------------------------------- Controles */

  function buildToolbar() {
    var bar = document.createElement("div");
    bar.className = "ej-play-toolbar ej-colors-toolbar";

    var modeBtn = document.createElement("button");
    modeBtn.type = "button";
    modeBtn.className = "ej-mini-btn";
    modeBtn.dataset.action = "toggle-free";

    function refresh() {
      modeBtn.textContent = mode === "quiz" ? "Explorar dibujos" : "Jugar a buscar";
      modeBtn.setAttribute(
        "aria-label",
        mode === "quiz"
          ? "Cambiar al modo explorar dibujos"
          : "Volver a las preguntas de grande y pequeño"
      );
    }

    modeBtn.addEventListener("click", function () {
      mode = mode === "quiz" ? "free" : "quiz";
      EJ.Audio.swoosh();
      refresh();
      renderMode();
    });

    refresh();
    bar.appendChild(modeBtn);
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
      gameId: "sizes",
      category: "sizes",
      stage: stageEl,
      buildRound: buildRound,
      optionHTML: optionHTML,
      optionClass: function () {
        return "ej-size-option";
      },
      successText: function (opt) {
        return opt.success || "¡Muy bien!";
      },
      hintText: function (opt) {
        return opt.hint || "Mira, este es.";
      },
      advanceDelay: 1700
    });
    quiz.start();
  }

  /* --------------------------------------------------------------- Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<ellipse cx="46" cy="94" rx="33" ry="6" fill="#22406B" opacity="0.12"/>' +
      '<ellipse cx="101" cy="94" rx="15" ry="4.5" fill="#22406B" opacity="0.12"/>' +
      '<circle cx="46" cy="60" r="34" fill="#FF7043" stroke="#22406B" stroke-width="5"/>' +
      '<ellipse cx="34" cy="46" rx="10" ry="7" fill="#FFFFFF" opacity="0.72" transform="rotate(-24 34 46)"/>' +
      '<ellipse cx="58" cy="76" rx="5" ry="3.4" fill="#FFFFFF" opacity="0.4"/>' +
      '<circle cx="101" cy="78" r="15" fill="#FF7043" stroke="#22406B" stroke-width="5"/>' +
      '<ellipse cx="96" cy="73" rx="4.6" ry="3.2" fill="#FFFFFF" opacity="0.7" transform="rotate(-24 96 73)"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------ Interfaz */

  EJ.registerGame({
    id: "sizes",
    name: "Grande y pequeño",
    shortName: "Tamaños",
    desc: "Compara y aprende",
    cardColor: "#E8F4FF",
    tag: "Aprender",
    order: 50,
    icon: icon,
    start: function (stage) {
      mode = "quiz";
      Util.clear(stage);

      var wrap = document.createElement("div");
      wrap.className = "ej-colors-game";
      wrap.appendChild(buildToolbar());

      var body = document.createElement("div");
      body.className = "ej-colors-game__body";
      wrap.appendChild(body);
      stage.appendChild(wrap);

      stageEl = body;
      renderMode();

      return {
        repeat: function () {
          if (quiz) quiz.repeat();
          else EJ.Mascot.say(lastFreeText || GREETING_FREE);
        },
        destroy: function () {
          if (quiz) {
            quiz.destroy();
            quiz = null;
          }
          EJ.Speech.stop();
          stageEl = null;
          mode = "quiz";
          lastFreeText = GREETING_FREE;
        }
      };
    }
  });

  EJ.SIZES = CONCEPTS;
})();
