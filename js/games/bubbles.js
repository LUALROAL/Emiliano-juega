/* =============================================================
   games/bubbles.js — Juego: Burbujas
   Burbujas grandes que flotan MUY despacio y explotan al tocarlas.
   Sin tiempos, sin vidas y sin castigos: solo calma y popping.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var COLORS = [
    { id: "rojo", name: "Rojo", fem: "roja", hex: "#F44336", rgb: "244, 67, 54" },
    { id: "azul", name: "Azul", fem: "azul", hex: "#2196F3", rgb: "33, 150, 243" },
    { id: "amarillo", name: "Amarillo", fem: "amarilla", hex: "#FFD93B", rgb: "255, 217, 59" },
    { id: "verde", name: "Verde", fem: "verde", hex: "#4CAF50", rgb: "76, 175, 80" },
    { id: "naranja", name: "Naranja", fem: "naranja", hex: "#FF9800", rgb: "255, 152, 0" },
    { id: "morado", name: "Morado", fem: "morada", hex: "#9C27B0", rgb: "156, 39, 176" }
  ];

  var MODES = [
    { id: "free", label: "Libre", aria: "Modo libre: explota las burbujas que quieras" },
    { id: "colors", label: "Colores", aria: "Modo colores: busca la burbuja del color que te pido" },
    { id: "count", label: "Conteo", aria: "Modo conteo: cuenta las burbujas que explotas" }
  ];

  var COUNT_WORDS = [
    "cero", "uno", "dos", "tres", "cuatro", "cinco",
    "seis", "siete", "ocho", "nueve", "diez"
  ];

  function countWord(n) {
    return COUNT_WORDS[n] || String(n);
  }

  var MAX_BUBBLES = 9;
  var POP_MS = 380;
  var NUDGE_MS = 780;
  var SPEED_MIN = 10;
  var SPEED_MAX = 25;

  var mode = "free";
  var target = null;
  var pops = 0;
  /* El mp3 de "burbujas apareciendo" dura 5,5 s: si sonara en cada
     aparición sería un drone. Lo dejamos sonar como máximo cada 9 s. */
  var lastAppearSound = 0;
  var APPEAR_SOUND_MS = 9000;

  var fieldEl = null;
  var wrapEl = null;
  var countEl = null;
  var targetChipEl = null;
  var modeButtons = [];
  var bubbles = [];
  var timers = [];
  var rafId = null;
  var lastFrame = 0;
  var refillClock = 0;
  var bounds = { w: 0, h: 0 };
  var playing = false;
  var destroyed = false;

  /* ---------------------------------------------------------- Utilidades */

  function lower(text) {
    return String(text).toLocaleLowerCase("es");
  }

  function setTimer(fn, delay) {
    var id = window.setTimeout(function () {
      timers = timers.filter(function (timer) {
        return timer !== id;
      });
      if (!destroyed && playing) fn();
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

  function measure() {
    if (!fieldEl) return;
    bounds.w = fieldEl.clientWidth;
    bounds.h = fieldEl.clientHeight;
  }

  /* ------------------------------------------------------------- Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<circle cx="56" cy="55" r="39" fill="#CDEFFF" stroke="#22406B" stroke-width="5"/>' +
      '<path d="M32 40c7-11 19-17 31-16" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="0.9"/>' +
      '<circle cx="101" cy="31" r="17" fill="#FFD9EC" stroke="#22406B" stroke-width="4"/>' +
      '<path d="M92 25c4-5 10-7 15-6" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.9"/>' +
      '<circle cx="99" cy="79" r="14" fill="#E4FFC9" stroke="#22406B" stroke-width="4"/>' +
      '<path d="M103 14l2.6 6.4 6.4 2.6-6.4 2.6L103 32l-2.6-6.4L94 23l6.4-2.6z" ' +
      'fill="#FFC107" stroke="#22406B" stroke-width="2.6" stroke-linejoin="round"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------- Burbujas: campo */

  function overlaps(x, y, size) {
    return bubbles.some(function (other) {
      var minDist = (other.size + size) * 0.46;
      var dx = other.x - x;
      var dy = other.y - y;
      return Math.sqrt(dx * dx + dy * dy) < minDist;
    });
  }

  /** Busca un hueco libre (hasta 20 intentos) dentro del campo. */
  function findSpot(size) {
    var pad = 8;
    var half = size / 2;
    var minX = half + pad;
    var maxX = Math.max(minX, bounds.w - half - pad);
    var minY = half + pad;
    var maxY = Math.max(minY, bounds.h - half - pad);
    var i;

    for (i = 0; i < 20; i += 1) {
      var x = Util.randInt(Math.round(minX), Math.round(maxX));
      var y = Util.randInt(Math.round(minY), Math.round(maxY));
      if (!overlaps(x, y, size)) return { x: x, y: y };
    }

    return {
      x: Util.clamp(Math.round(minX + (maxX - minX) / 2), 0, Math.max(0, bounds.w)),
      y: Util.clamp(Math.round(minY + (maxY - minY) / 2), 0, Math.max(0, bounds.h))
    };
  }

  function randomVelocity() {
    if (Util.reducedMotion()) return { vx: 0, vy: 0 };
    var speed = Util.randInt(SPEED_MIN, SPEED_MAX);
    var angle = Math.random() * Math.PI * 2;
    return {
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed * 0.7
    };
  }

  function bubbleColor(forced) {
    return forced && forced.hex ? forced : Util.pick(COLORS);
  }

  function spawnBubble(forcedColor) {
    if (!fieldEl || destroyed || !playing) return null;
    if (bubbles.length >= MAX_BUBBLES) return null;

    measure();
    if (bounds.w < 90 || bounds.h < 90) return null;

    var limit = Math.min(bounds.w, bounds.h) * 0.62;
    var size = Math.round(Util.clamp(Util.randInt(100, 180), 84, Math.max(84, limit)));
    var color = bubbleColor(forcedColor);
    var spot = findSpot(size);
    var velocity = randomVelocity();

    var el = document.createElement("button");
    el.type = "button";
    el.className = "ej-bubble-item";
    el.style.setProperty("--size", size + "px");
    el.style.setProperty("--bubble-color", "rgba(" + color.rgb + ", 0.62)");
    el.style.setProperty("--bob-delay", (Math.random() * 1.8).toFixed(2) + "s");
    el.style.left = spot.x + "px";
    el.style.top = spot.y + "px";
    el.dataset.color = color.id;
    el.setAttribute("aria-label", "Burbuja " + lower(color.fem));

    var bubble = {
      el: el,
      color: color,
      size: size,
      x: spot.x,
      y: spot.y,
      vx: velocity.vx,
      vy: velocity.vy,
      popping: false,
      nudge: 0,
      nudgeDir: 1
    };

    el.addEventListener("click", function () {
      popBubble(bubble);
    });

    fieldEl.appendChild(el);
    bubbles.push(bubble);

    // Burbujas apareciendo: el mp3 dura 5,5 s, así que suena con throttle.
    if (Date.now() - lastAppearSound > APPEAR_SOUND_MS) {
      lastAppearSound = Date.now();
      if (EJ.Assets && typeof EJ.Assets.playSound === "function") {
        EJ.Assets.playSound("bubbles", "burbujas-apareciendo", null, { overlap: false });
      }
    }

    return bubble;
  }

  function removeBubble(bubble) {
    bubbles = bubbles.filter(function (item) {
      return item !== bubble;
    });
  }

  /* ------------------------------------------------------ Estrellas y voz */

  function renderCount() {
    if (!countEl) return;
    countEl.style.display = mode === "colors" ? "none" : "";
    countEl.textContent = "Burbujas: " + pops;
    countEl.setAttribute("aria-label", pops + " burbujas explotadas");
  }

  function renderTargetChip() {
    if (!targetChipEl) return;
    if (mode !== "colors" || !target) {
      targetChipEl.style.display = "none";
      return;
    }
    targetChipEl.style.display = "";
    Util.clear(targetChipEl);

    var dot = document.createElement("span");
    dot.style.cssText =
      "display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid #22406B;" +
      "background:" + target.hex + ";";
    targetChipEl.appendChild(dot);

    var label = document.createElement("span");
    label.textContent = "Buscamos la " + lower(target.fem);
    targetChipEl.appendChild(label);
    targetChipEl.setAttribute("aria-label", "Buscamos la burbuja " + lower(target.fem));
  }

  function presentColors() {
    var list = [];
    bubbles.forEach(function (bubble) {
      var already = list.some(function (color) {
        return color.id === bubble.color.id;
      });
      if (!already) list.push(bubble.color);
    });
    return list;
  }

  function chooseTarget(previousId) {
    // Nunca repetimos el color anterior, aunque ya no quede ninguno de ese
    // color en pantalla: antes, si quedaba uno solo, el pedido se repetía.
    var distintos = COLORS.filter(function (color) {
      return color.id !== previousId;
    });
    if (!distintos.length) distintos = COLORS;

    var present = presentColors().filter(function (color) {
      return color.id !== previousId;
    });
    var pool = present.length ? present : distintos;

    target = Util.pick(pool) || distintos[0];
    renderTargetChip();
    return target;
  }

  /** Garantiza que el color pedido esté disponible en el campo. */
  function ensureTarget(minimum) {
    if (mode !== "colors" || !target) return;
    var have = bubbles.filter(function (bubble) {
      return bubble.color.id === target.id;
    }).length;
    var guard = 0;

    while (have < minimum && guard < 4) {
      guard += 1;
      if (bubbles.length >= MAX_BUBBLES) {
        var spare = bubbles.filter(function (bubble) {
          return bubble.color.id !== target.id;
        })[0];
        if (!spare) break;
        removeBubble(spare);
        spare.el.remove();
      }
      if (!spawnBubble(target)) break;
      have += 1;
    }
  }

  function introText() {
    if (mode === "colors" && target) {
      return "Explota la burbuja " + lower(target.fem) + ". Toca las burbujas que quieras.";
    }
    if (mode === "count") return "Explota burbujas y contamos juntos.";
    return "Explota las burbujas que quieras.";
  }

  function speakIntro() {
    if (!playing) return;
    var text = mode === "colors" && target ? "Busquemos la burbuja " + lower(target.fem) + "." : introText();
    EJ.Mascot.say(text, { hold: 3200 });
  }

  /* ------------------------------------------------------------- Explosión */

  function popBubble(bubble) {
    if (!bubble || bubble.popping || destroyed || !playing) return;

    // Modo colores: si no es el color pedido, la burbuja se mece y seguimos.
    if (mode === "colors" && target && bubble.color.id !== target.id) {
      bubble.nudge = NUDGE_MS;
      bubble.nudgeDir = Math.random() < 0.5 ? -1 : 1;
      EJ.Audio.click();
      EJ.Mascot.say(
        "Esa es " + lower(bubble.color.fem) + ". Buscamos la " + lower(target.fem) + ".",
        { hold: 2600 }
      );
      return;
    }

    bubble.popping = true;
    removeBubble(bubble);
    bubble.el.classList.add("is-popping");
    bubble.el.setAttribute("aria-disabled", "true");
    // Sonido real de la burbuja; si falta el archivo, cae al sintetizado.
    if (EJ.Assets && typeof EJ.Assets.playSound === "function") {
      EJ.Assets.playSound("bubbles", "burbuja-estallando", function () {
        EJ.Audio.pop();
      }, { overlap: true });
    } else {
      EJ.Audio.pop();
    }
    EJ.Rewards.sparkleAt(bubble.el, 8);

    pops += 1;
    renderCount();

    var phrase;
    if (mode === "colors" && target) {
      EJ.Rewards.addStar("bubbles", { element: bubble.el });
      EJ.State.recordCorrect("bubbles", "colors", bubble.color.id);
      phrase = "¡Era la burbuja " + lower(bubble.color.fem) + "! ¡Muy bien!";
    } else {
      if (pops % 5 === 0) EJ.Rewards.addStar("bubbles", { element: bubble.el });
      // En conteo se dice sólo el número; en libre no se habla,
      // el sonido real de la burbuja ya cuenta lo que pasó.
      phrase = mode === "count" ? countWord(pops) : "";
    }
    if (phrase) EJ.Mascot.say(phrase, { hold: 2400, mood: "happy" });

    if (mode === "colors") {
      setTimer(function () {
        if (mode !== "colors") return;
        chooseTarget(bubble.color.id);
        ensureTarget(2);
        setTimer(function () {
          if (mode === "colors" && target) {
            EJ.Mascot.say("Ahora, buscamos la burbuja " + lower(target.fem) + ".", { hold: 2800 });
          }
        }, 720);
      }, 1500);
    }

    setTimer(function () {
      if (bubble.el.parentNode) bubble.el.remove();
    }, POP_MS + 80);

    setTimer(function () {
      if (bubbles.length >= MAX_BUBBLES) return;
      spawnBubble(mode === "colors" && target && Math.random() < 0.45 ? target : null);
    }, Util.randInt(700, 1200));
  }

  /* --------------------------------------------------------------- Movimiento */

  function update(now) {
    rafId = null;
    if (!playing) return;

    if (bounds.w < 90 || bounds.h < 90) measure();

    var dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;

    // Vigilancia amable: si el campo quedó muy vacío, aparece otra burbuja.
    refillClock += dt;
    if (refillClock >= 2.4) {
      refillClock = 0;
      if (bubbles.length < 4) spawnBubble(mode === "colors" && target ? target : null);
    }

    if (bounds.w > 0 && bounds.h > 0) {
      bubbles.forEach(function (bubble) {
        var half = bubble.size / 2;

        if (bubble.nudge > 0) bubble.nudge = Math.max(0, bubble.nudge - dt * 1000);

        bubble.x += bubble.vx * dt;
        bubble.y += bubble.vy * dt;

        if (bubble.x - half < 0) {
          bubble.x = half;
          bubble.vx = Math.abs(bubble.vx);
        } else if (bubble.x + half > bounds.w) {
          bubble.x = Math.max(half, bounds.w - half);
          bubble.vx = -Math.abs(bubble.vx);
        }

        if (bubble.y - half < 0) {
          bubble.y = half;
          bubble.vy = Math.abs(bubble.vy);
        } else if (bubble.y + half > bounds.h) {
          bubble.y = Math.max(half, bounds.h - half);
          bubble.vy = -Math.abs(bubble.vy);
        }

        var sway = 0;
        if (bubble.nudge > 0) {
          var progress = 1 - bubble.nudge / NUDGE_MS;
          sway = Math.sin(progress * Math.PI * 2) * 12 * bubble.nudgeDir;
        }

        bubble.el.style.left = bubble.x + sway + "px";
        bubble.el.style.top = bubble.y + "px";
      });
    }

    rafId = window.requestAnimationFrame(update);
  }

  function startFrame() {
    if (rafId || destroyed) return;
    lastFrame = 0;
    rafId = window.requestAnimationFrame(update);
  }

  function handleResize() {
    measure();
  }

  /* ------------------------------------------------------------------ Modos */

  function refreshModeButtons() {
    modeButtons.forEach(function (button) {
      var active = button.dataset.mode === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function resetField() {
    clearTimers();
    bubbles.forEach(function (bubble) {
      bubble.el.remove();
    });
    bubbles = [];
  }

  function fillField(count) {
    var delay = 0;
    for (var i = 0; i < count; i += 1) {
      (function (wait) {
        setTimer(function () {
          spawnBubble();
        }, wait);
      })(delay);
      delay += 130;
    }
    return delay;
  }

  function applyMode(next) {
    if (mode === next) return;
    mode = next;
    target = null;
    // El contador vuelve a cero al cambiar de modo: antes seguía con las
    // burbujas de la actividad anterior.
    pops = 0;
    EJ.Audio.swoosh();
    resetField();
    refreshModeButtons();
    renderCount();
    renderTargetChip();

    if (mode === "colors") {
      chooseTarget(null);
      ensureTarget(2);
    }

    var delay = fillField(8);
    if (mode === "colors") {
      setTimer(function () {
        ensureTarget(2);
      }, delay + 420);
    }
    setTimer(speakIntro, 280);
  }

  /* ---------------------------------------------------------------- Interfaz */

  function buildToolbar() {
    var bar = document.createElement("div");
    bar.className = "ej-play-toolbar";

    MODES.forEach(function (def) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ej-mini-btn";
      button.dataset.mode = def.id;
      button.textContent = def.label;
      button.setAttribute("aria-label", def.aria);
      button.addEventListener("click", function () {
        applyMode(def.id);
      });
      bar.appendChild(button);
      modeButtons.push(button);
    });

    targetChipEl = document.createElement("span");
    targetChipEl.className = "ej-chip";
    targetChipEl.style.display = "none";
    bar.appendChild(targetChipEl);

    countEl = document.createElement("span");
    countEl.className = "ej-chip ej-chip--count";
    bar.appendChild(countEl);

    return bar;
  }

  EJ.registerGame({
    id: "bubbles",
    name: "Burbujas",
    desc: "Explota las burbujas",
    order: 60,
    cardColor: "#FFF3C4",
    tag: "Tranquilo",
    icon: icon,
    start: function (stage) {
      mode = "free";
      target = null;
      pops = 0;
      bubbles = [];
      timers = [];
      modeButtons = [];
      destroyed = false;
      playing = true;
      rafId = null;
      refillClock = 0;
      lastAppearSound = 0;

      Util.clear(stage);

      wrapEl = document.createElement("div");
      wrapEl.className = "ej-colors-game";

      var toolbar = buildToolbar();

      fieldEl = document.createElement("div");
      fieldEl.className = "ej-bubble-field";
      fieldEl.setAttribute("role", "group");
      fieldEl.setAttribute("aria-label", "Burbujas para explotar");

      wrapEl.appendChild(toolbar);
      wrapEl.appendChild(fieldEl);
      stage.appendChild(wrapEl);

      measure();
      window.addEventListener("resize", handleResize);

      refreshModeButtons();
      renderCount();
      renderTargetChip();

      fillField(8);
      startFrame();
      setTimer(speakIntro, 260);

      return {
        repeat: speakIntro,
        destroy: function () {
          destroyed = true;
          playing = false;
          clearTimers();
          if (rafId) window.cancelAnimationFrame(rafId);
          rafId = null;
          window.removeEventListener("resize", handleResize);
          EJ.Speech.stop();
          bubbles.forEach(function (bubble) {
            bubble.el.remove();
          });
          bubbles = [];
          if (wrapEl && wrapEl.parentNode) wrapEl.remove();
          wrapEl = null;
          fieldEl = null;
          countEl = null;
          targetChipEl = null;
          modeButtons = [];
        }
      };
    }
  });
})();
