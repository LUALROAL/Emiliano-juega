/* =============================================================
   games/balloons.js — Juego: Globos
   Globos grandes que suben muy despacio y estallan al tocarlos.
   Si un globo se escapa, no pasa nada: aparece otro.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var COLORS = [
    { id: "rojo", name: "Rojo", plural: "rojos", hex: "#F44336" },
    { id: "azul", name: "Azul", plural: "azules", hex: "#3AA0F2" },
    { id: "amarillo", name: "Amarillo", plural: "amarillos", hex: "#FFD93B" },
    { id: "verde", name: "Verde", plural: "verdes", hex: "#57C25B" },
    { id: "naranja", name: "Naranja", plural: "naranjas", hex: "#FF9F1C" },
    { id: "morado", name: "Morado", plural: "morados", hex: "#A45BD1" }
  ];

  var MODES = [
    { id: "free", label: "Libre", aria: "Modo libre: atrapa los globos que quieras" },
    { id: "colors", label: "Colores", aria: "Modo colores: atrapa el globo del color que te pido" },
    { id: "count", label: "Conteo", aria: "Modo conteo: cuenta los globos que atrapas" }
  ];

  var COUNT_WORDS = [
    "cero", "uno", "dos", "tres", "cuatro", "cinco",
    "seis", "siete", "ocho", "nueve", "diez"
  ];

  function countWord(n) {
    return COUNT_WORDS[n] || String(n);
  }

  var MAX_BALLOONS = 5;
  var POP_MS = 320;

  var mode = "free";
  var target = null;
  var pops = 0;
  /* El mp3 de "inflando globos" dura 3,3 s: si sonara en cada aparición
     sería un drone. Lo dejamos sonar como máximo cada 7 s. */
  var lastAppearSound = 0;
  var APPEAR_SOUND_MS = 7000;

  var fieldEl = null;
  var wrapEl = null;
  var countEl = null;
  var targetChipEl = null;
  var modeButtons = [];
  var balloons = [];
  var timers = [];
  var wobbleRaf = null;
  var wobbleBalloon = null;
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

  function clearTimer(id) {
    if (!id) return;
    window.clearTimeout(id);
    timers = timers.filter(function (timer) {
      return timer !== id;
    });
  }

  function clearTimers() {
    timers.forEach(function (id) {
      window.clearTimeout(id);
    });
    timers = [];
  }

  /* ------------------------------------------------------------- Tarjeta */

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<path d="M44 78c-9 8 3 12-2 19" fill="none" stroke="#22406B" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M98 57c7 8-3 12 2 19" fill="none" stroke="#22406B" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="44" cy="41" rx="30" ry="34" fill="#FF7D7D" stroke="#22406B" stroke-width="5"/>' +
      '<path d="M44 75l-7 10h14z" fill="#E85C5C" stroke="#22406B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M27 27c5-8 14-11 22-10" fill="none" stroke="#FFF1F1" stroke-width="7" stroke-linecap="round" opacity="0.85"/>' +
      '<ellipse cx="96" cy="28" rx="19" ry="22" fill="#7FD3FF" stroke="#22406B" stroke-width="5"/>' +
      '<path d="M96 50l-4.5 6h9z" fill="#4FB4E8" stroke="#22406B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M86 17c3-4 8-6 12-5" fill="none" stroke="#EFFAFF" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' +
      "</svg>"
    );
  }

  /* ---------------------------------------------------------------- Dibujo */

  function balloonSVG(color) {
    return (
      '<svg viewBox="0 0 120 156" aria-hidden="true">' +
      '<path d="M60 118c11 8-9 14 2 24" fill="none" stroke="#22406B" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="58" rx="45" ry="52" fill="' + color.hex + '" stroke="#22406B" stroke-width="4"/>' +
      '<path d="M50 108h20l-6 11h-8z" fill="' + color.hex + '" stroke="#22406B" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="41" cy="36" rx="12" ry="17" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 41 36)"/>' +
      "</svg>"
    );
  }

  /* ----------------------------------------------------------- Globos: vida */

  function countFor(color) {
    return balloons.filter(function (balloon) {
      return balloon.color.id === color.id;
    }).length;
  }

  function spawnBalloon(forcedColor, startedAt) {
    if (!fieldEl || destroyed || !playing) return null;
    if (balloons.length >= MAX_BALLOONS) return null;

    var width = fieldEl.clientWidth;
    var height = fieldEl.clientHeight;
    if (width < 140 || height < 120) return null;

    var size = Math.round(Util.clamp(Util.randInt(100, 150), 84, Math.max(84, Math.min(150, width * 0.3))));
    var dur = 12 + Math.random() * 8; // 12 a 20 segundos por travesía
    var halfPct = (size / 2 / width) * 100;
    var minLeft = halfPct + 2;
    var maxLeft = 98 - halfPct;
    var leftPct = minLeft > maxLeft ? 50 : Util.clamp(Math.random() * 100, minLeft, maxLeft);
    var color = forcedColor && forcedColor.hex ? forcedColor : Util.pick(COLORS);

    // Con movimiento reducido (o animaciones apagadas) los globos no suben:
    // quedan quietos en una posición visible para poder apuntarlos igual.
    var staticMode = Util.reducedMotion() || EJ.State.settings.animationsEnabled === false;
    var topPct = 14;
    if (staticMode) {
      for (var attempt = 0; attempt < 18; attempt += 1) {
        topPct = 12 + Math.random() * 58;
        var horizontalGap = (size / width) * 100 + 8;
        var clash = balloons.some(function (other) {
          return (
            other.static &&
            Math.abs(other.leftPct - leftPct) < horizontalGap &&
            Math.abs(other.topPct - topPct) < 20
          );
        });
        if (!clash) break;
      }
    }

    var el = document.createElement("button");
    el.type = "button";
    el.className = "ej-balloon-item" + (staticMode ? " is-static" : "");
    el.style.setProperty("--size", size + "px");
    el.style.setProperty("--dur", dur.toFixed(2) + "s");
    el.style.setProperty("--sway", Util.randInt(10, 26) + "px");
    el.style.left = leftPct.toFixed(2) + "%";
    el.style.marginLeft = -(size / 2) + "px";
    if (staticMode) {
      el.style.top = topPct.toFixed(2) + "%";
      el.style.bottom = "auto";
      el.style.animation = "none";
    }
    el.dataset.color = color.id;
    el.setAttribute("aria-label", "Globo " + lower(color.name));
    el.innerHTML = balloonSVG(color);

    var balloon = {
      el: el,
      color: color,
      size: size,
      dur: dur,
      leftPct: leftPct,
      topPct: topPct,
      static: staticMode,
      popping: false,
      escaped: false,
      escapeTimer: null
    };

    el.addEventListener("click", function () {
      popBalloon(balloon);
    });

    if (!staticMode) {
      el.addEventListener("animationend", function () {
        if (balloon.popping || balloon.escaped) return;
        escapeBalloon(balloon);
      });
    }

    fieldEl.appendChild(el);
    balloons.push(balloon);

    if (!staticMode) {
      if (typeof startedAt === "number" && startedAt > 0 && startedAt < 0.92) {
        // Los primeros globos arrancan a media subida: el niño ve algo enseguida.
        el.style.animationDelay = "-" + (dur * startedAt).toFixed(2) + "s";
      }
      var remaining = dur * 1000 * (1 - (typeof startedAt === "number" ? startedAt : 0)) + 900;
      balloon.escapeTimer = setTimer(function () {
        escapeBalloon(balloon);
      }, remaining);
    }

    // Globos inflándose: el mp3 dura 3,3 s, así que suena con throttle.
    if (Date.now() - lastAppearSound > APPEAR_SOUND_MS) {
      lastAppearSound = Date.now();
      if (EJ.Assets && typeof EJ.Assets.playSound === "function") {
        EJ.Assets.playSound("balloons", "inflando-globos", null, { overlap: false });
      }
    }

    return balloon;
  }

  /** Un globo se fue de la pantalla: se quita sin decir nada. */
  function escapeBalloon(balloon) {
    if (!balloon || balloon.popping || balloon.escaped) return;
    balloon.escaped = true;
    clearTimer(balloon.escapeTimer);
    balloon.el.remove();
    balloons = balloons.filter(function (item) {
      return item !== balloon;
    });
    if (!playing) return;
    if (balloons.length >= MAX_BALLOONS) return;
    spawnBalloon(mode === "colors" && target && Math.random() < 0.6 ? target : null);
  }

  function freezeBalloon(balloon) {
    if (!fieldEl) return;
    var fieldRect = fieldEl.getBoundingClientRect();
    var rect = balloon.el.getBoundingClientRect();
    balloon.el.style.top = rect.top - fieldRect.top + "px";
    balloon.el.style.bottom = "auto";
  }

  function stopWobble() {
    if (wobbleRaf) window.cancelAnimationFrame(wobbleRaf);
    wobbleRaf = null;
    if (wobbleBalloon && wobbleBalloon.el) {
      wobbleBalloon.el.style.left = wobbleBalloon.leftPct.toFixed(2) + "%";
    }
    wobbleBalloon = null;
  }

  /** Vaivén suave cuando se toca un globo que no era el pedido. */
  function wobble(balloon) {
    if (Util.reducedMotion()) return;
    stopWobble();
    var start = 0;
    var base = balloon.leftPct;

    function step(now) {
      wobbleRaf = null;
      if (destroyed || !playing || balloon.popping || balloon.escaped) return;
      if (!start) start = now;
      var t = (now - start) / 720;
      if (t >= 1) {
        balloon.el.style.left = base.toFixed(2) + "%";
        wobbleBalloon = null;
        return;
      }
      balloon.el.style.left = (base + Math.sin(t * Math.PI * 2) * 2.2).toFixed(2) + "%";
      wobbleRaf = window.requestAnimationFrame(step);
    }

    wobbleBalloon = balloon;
    wobbleRaf = window.requestAnimationFrame(step);
  }

  /* ------------------------------------------------------ Estrellas y voz */

  function renderCount() {
    if (!countEl) return;
    countEl.style.display = mode === "colors" ? "none" : "";
    countEl.textContent = "Globos: " + pops;
    countEl.setAttribute("aria-label", pops + " globos atrapados");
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
    label.textContent = "Atrapa el globo " + lower(target.name);
    targetChipEl.appendChild(label);
    targetChipEl.setAttribute("aria-label", "Atrapa el globo " + lower(target.name));
  }

  function presentColors() {
    var list = [];
    balloons.forEach(function (balloon) {
      var already = list.some(function (color) {
        return color.id === balloon.color.id;
      });
      if (!already) list.push(balloon.color);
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

  function ensureTargetBalloon() {
    if (mode !== "colors" || !target || !playing) return;
    if (balloons.length >= MAX_BALLOONS) return;
    if (countFor(target) < 2) spawnBalloon(target);
  }

  function introText() {
    if (mode === "colors" && target) {
      return "Atrapa el globo " + lower(target.name) + ". Toca el que quieras.";
    }
    if (mode === "count") return "Atrapa globos y contamos juntos.";
    return "Atrapa los globos que quieras.";
  }

  function speakIntro() {
    if (!playing) return;
    var text =
      mode === "colors" && target
        ? "Atrapa el globo " + lower(target.name) + "."
        : introText();
    EJ.Mascot.say(text, { hold: 3200 });
  }

  /* ------------------------------------------------------------- Explosión */

  function popBalloon(balloon) {
    if (!balloon || balloon.popping || balloon.escaped || destroyed || !playing) return;

    // Modo colores: si no es el color pedido, se balancea y seguimos tranquilos.
    if (mode === "colors" && target && balloon.color.id !== target.id) {
      EJ.Audio.click();
      wobble(balloon);
      EJ.Mascot.say(
        "Ese es " + lower(balloon.color.name) + ". Buscamos el " + lower(target.name) + ".",
        { hold: 2600 }
      );
      return;
    }

    balloon.popping = true;
    clearTimer(balloon.escapeTimer);
    if (wobbleBalloon === balloon) stopWobble();
    freezeBalloon(balloon);

    balloons = balloons.filter(function (item) {
      return item !== balloon;
    });

    balloon.el.classList.add("is-popping");
    balloon.el.setAttribute("aria-disabled", "true");
    // Sonido real del globo; si falta el archivo, cae al sintetizado.
    if (EJ.Assets && typeof EJ.Assets.playSound === "function") {
      EJ.Assets.playSound("balloons", "estallando-globos", function () {
        EJ.Audio.balloon();
      }, { overlap: true });
    } else {
      EJ.Audio.balloon();
    }
    EJ.Rewards.confetti(18);
    EJ.Rewards.sparkleAt(balloon.el, 8);

    pops += 1;
    renderCount();

    var phrase;

    if (mode === "colors" && target) {
      EJ.Rewards.addStar("balloons", { element: balloon.el });
      EJ.State.recordCorrect("balloons", "colors", balloon.color.id);
      phrase = "¡Muy bien! Es el globo " + lower(balloon.color.name) + ".";
    } else {
      if (pops % 5 === 0) EJ.Rewards.addStar("balloons", { element: balloon.el });
      // En conteo se dice sólo el número; en libre no se habla,
      // el sonido real del globo ya cuenta lo que pasó.
      phrase = mode === "count" ? countWord(pops) : "";
    }

    if (phrase) EJ.Mascot.say(phrase, { hold: 2400, mood: "happy" });

    // Igual que en Burbujas: cada acierto cambia el color pedido.
    // Antes el objetivo se quedaba cinco veces seguidas en Colores.
    if (mode === "colors") {
      setTimer(function () {
        if (mode !== "colors") return;
        chooseTarget(balloon.color.id);
        ensureTargetBalloon();
        setTimer(function () {
          if (mode === "colors" && target) {
            EJ.Mascot.say("Ahora, buscamos el globo " + lower(target.name) + ".", { hold: 2800 });
          }
        }, 720);
      }, 1500);
    }

    setTimer(function () {
      if (balloon.el.parentNode) balloon.el.remove();
    }, POP_MS + 60);

    setTimer(function () {
      if (balloons.length >= MAX_BALLOONS) return;
      spawnBalloon(mode === "colors" && target && Math.random() < 0.5 ? target : null);
    }, Util.randInt(800, 1300));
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
    stopWobble();
    clearTimers();
    balloons.forEach(function (balloon) {
      balloon.el.remove();
    });
    balloons = [];
  }

  function fill(count) {
    for (var i = 0; i < count; i += 1) {
      (function (wait, startAt) {
        setTimer(function () {
          spawnBalloon(null, startAt);
        }, wait);
      })(i * 320, Math.min(0.82, 0.18 + i * 0.2));
    }
  }

  function scheduleSpawn(delay) {
    setTimer(function () {
      if (!playing) return;
      if (balloons.length < MAX_BALLOONS) {
        spawnBalloon(mode === "colors" && target && Math.random() < 0.55 ? target : null);
      }
      scheduleSpawn(Util.randInt(1900, 3000));
    }, typeof delay === "number" ? delay : Util.randInt(1900, 2800));
  }

  function applyMode(next) {
    if (mode === next) return;
    mode = next;
    target = null;
    // El contador vuelve a cero al cambiar de modo: antes seguía con los
    // globos de la actividad anterior.
    pops = 0;
    EJ.Audio.swoosh();
    resetField();
    refreshModeButtons();
    renderCount();
    renderTargetChip();

    if (mode === "colors") {
      chooseTarget(null);
      ensureTargetBalloon();
    }

    fill(2);
    scheduleSpawn(1500);
    setTimer(speakIntro, 300);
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
    id: "balloons",
    name: "Globos",
    desc: "Atrapa los globos",
    order: 65,
    cardColor: "#E0F3FF",
    tag: "Divertido",
    icon: icon,
    start: function (stage) {
      mode = "free";
      target = null;
      pops = 0;
        balloons = [];
      timers = [];
      modeButtons = [];
      destroyed = false;
      playing = true;
      wobbleRaf = null;
      wobbleBalloon = null;
      lastAppearSound = 0;

      Util.clear(stage);

      wrapEl = document.createElement("div");
      wrapEl.className = "ej-colors-game";

      var toolbar = buildToolbar();

      fieldEl = document.createElement("div");
      fieldEl.className = "ej-balloon-field";
      fieldEl.setAttribute("role", "group");
      fieldEl.setAttribute("aria-label", "Globos para atrapar");

      wrapEl.appendChild(toolbar);
      wrapEl.appendChild(fieldEl);
      stage.appendChild(wrapEl);

      refreshModeButtons();
      renderCount();
      renderTargetChip();

      fill(3);
      scheduleSpawn(1200);
      setTimer(speakIntro, 260);

      return {
        repeat: speakIntro,
        destroy: function () {
          destroyed = true;
          playing = false;
          stopWobble();
          clearTimers();
          EJ.Speech.stop();
          balloons.forEach(function (balloon) {
            balloon.el.remove();
          });
          balloons = [];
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
