/* =============================================================
   cursor.js — Cursor gigante personalizado
   - La punta de la flecha coincide EXACTAMENTE con el puntero.
   - No bloquea clics (pointer-events: none).
   - Sólo oculta el cursor nativo cuando el personalizado ya
     está funcionando.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var el = null;
  var ringEl = null;
  var rippleEl = null;
  var built = false;

  var enabled = false;
  var visible = false;
  var hasMoved = false;
  var isDown = false;
  var hot = false;

  var x = -200;
  var y = -200;
  var ringX = -200;
  var ringY = -200;
  var dirty = true;
  var rafId = null;
  var lastHoverCheck = 0;

  var COLORS = {
    yellow: { fill: "#FFEB3B", stroke: "#18375C", label: "Amarillo" },
    white: { fill: "#FFFFFF", stroke: "#18375C", label: "Blanco" },
    orange: { fill: "#FFB347", stroke: "#4A2500", label: "Naranja" },
    green: { fill: "#9BFFB0", stroke: "#0C3A1B", label: "Verde" },
    sky: { fill: "#8FE3FF", stroke: "#0A3550", label: "Celeste" },
    pink: { fill: "#FFA6C9", stroke: "#4A1030", label: "Rosa" }
  };

  function settings() {
    return (EJ.State && EJ.State.settings) || {};
  }

  function finePointer() {
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }

  function build() {
    if (built) return;
    built = true;

    el = document.createElement("div");
    el.className = "ej-cursor";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<svg viewBox="0 0 64 80" preserveAspectRatio="xMinYMin meet" aria-hidden="true">' +
      '<path d="M0 0 L0 68 L16 52 L26 76 L39 70 L29 47 L47 45 Z" ' +
      'style="fill:var(--cursor-fill,#FFEB3B);stroke:var(--cursor-stroke,#18375C)" ' +
      'stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M10 17 L10 51" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-linecap="round"/>' +
      "</svg>";

    ringEl = document.createElement("div");
    ringEl.className = "ej-cursor-ring";
    ringEl.setAttribute("aria-hidden", "true");

    rippleEl = document.createElement("div");
    rippleEl.className = "ej-cursor-ripple";
    rippleEl.setAttribute("aria-hidden", "true");

    document.body.appendChild(ringEl);
    document.body.appendChild(el);
    document.body.appendChild(rippleEl);

    attach();
    apply();
  }

  function setColor(name) {
    var color = COLORS[name] || COLORS.yellow;
    if (!el) return;
    el.style.setProperty("--cursor-fill", color.fill);
    el.style.setProperty("--cursor-stroke", color.stroke);
  }

  function show() {
    if (!enabled) return;
    if (el) el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    if (!visible) {
      visible = true;
      ringX = x;
      ringY = y;
      el.classList.add("is-visible");
    }
    if (settings().cursorRing) ringEl.classList.add("is-visible");
    // Sólo aquí ocultamos el cursor nativo: el personalizado ya existe.
    if (!hasMoved && finePointer()) {
      hasMoved = true;
      document.documentElement.classList.add("ej-custom-cursor");
    }
    dirty = true;
    startLoop();
  }

  function hide() {
    if (!visible) return;
    visible = false;
    if (el) el.classList.remove("is-visible", "is-hot", "is-pressed");
    if (ringEl) ringEl.classList.remove("is-visible");
    document.documentElement.classList.remove("ej-custom-cursor");
  }

  function apply() {
    var s = settings();
    var want = !!s.cursorEnabled && finePointer();
    enabled = want;
    if (!built) return;

    document.documentElement.style.setProperty("--cursor-size", (s.cursorSize || 90) + "px");
    setColor(s.cursorColor);

    if (ringEl) {
      if (s.cursorRing && visible && enabled) ringEl.classList.add("is-visible");
      else ringEl.classList.remove("is-visible");
    }

    if (!enabled) {
      hide();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      startLoop();
    }
  }

  function startLoop() {
    if (rafId) return;
    var loop = function () {
      rafId = null;
      if (!enabled) return;

      if (dirty && el) {
        el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        dirty = false;
      }

      if (ringEl && settings().cursorRing) {
        ringX += (x - ringX) * 0.24;
        ringY += (y - ringY) * 0.24;
        ringEl.style.transform = "translate3d(" + ringX + "px," + ringY + "px,0)";
      }

      if (visible) rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  function updateHover() {
    if (!visible) return;
    var target = null;
    try {
      target = document.elementFromPoint(x, y);
    } catch (error) {
      target = null;
    }
    var interactive = !!(
      target &&
      target.closest &&
      target.closest(
        "button, a, input, select, label, [role='button'], .ej-game-card, .ej-free-tile, .ej-bubble-item, .ej-balloon-item, .ej-option, .ej-paint-swatch, .ej-memory-card, .ej-key, .ej-hot"
      )
    );
    if (interactive !== hot) {
      hot = interactive;
      el.classList.toggle("is-hot", hot);
    }
  }

  function ripple(px, py) {
    if (!rippleEl) return;
    rippleEl.style.transform = "translate3d(" + px + "px," + py + "px,0)";
    rippleEl.classList.remove("is-active");
    void rippleEl.offsetWidth;
    rippleEl.classList.add("is-active");
  }

  function sparks(px, py) {
    var s = settings();
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!s.cursorParticles || s.disableParticles || s.reduceMotion || s.animationsEnabled === false || prefersReduced) return;
    var count = 6;
    for (var i = 0; i < count; i += 1) {
      var dot = document.createElement("span");
      dot.className = "ej-click-spark";
      dot.style.left = px + "px";
      dot.style.top = py + "px";
      var angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      var distance = 26 + Math.random() * 26;
      var dx = Math.cos(angle) * distance;
      var dy = Math.sin(angle) * distance;
      var size = 9 + Math.random() * 9;
      dot.style.width = size + "px";
      dot.style.height = size + "px";
      dot.style.margin = -size / 2 + "px 0 0 " + -size / 2 + "px";
      dot.style.background = i % 2 ? "#FFF3A8" : "#FFD34D";
      document.body.appendChild(dot);
      var anim = dot.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          { transform: "translate(" + dx + "px," + dy + "px) scale(0.2)", opacity: 0 }
        ],
        { duration: 620, easing: "cubic-bezier(.2,.8,.3,1)" }
      );
      anim.onfinish = (function (node) {
        return function () {
          node.remove();
        };
      })(dot);
    }
  }

  function onPointerMove(event) {
    if (event.pointerType === "touch") {
      hide();
      return;
    }
    if (!enabled) return;
    x = event.clientX;
    y = event.clientY;
    dirty = true;
    show();

    var time = performance.now();
    if (time - lastHoverCheck > 70) {
      lastHoverCheck = time;
      updateHover();
    }
  }

  function onPointerDown(event) {
    if (event.pointerType === "touch" || !enabled) return;
    x = event.clientX;
    y = event.clientY;
    dirty = true;
    isDown = true;
    show();
    if (el) el.classList.add("is-pressed");
    ripple(x, y);
    sparks(x, y);
  }

  function onPointerUp() {
    isDown = false;
    if (el) el.classList.remove("is-pressed");
  }

  function onLeaveWindow(event) {
    if (event.relatedTarget === null && event.type === "mouseout") hide();
  }

  function attach() {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", function () {
      hide();
    });
    document.addEventListener("mouseenter", function () {
      if (finePointer()) show();
    });
    document.addEventListener("mouseout", onLeaveWindow);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", function (event) {
      if (event.key === "Tab") hide();
    });
  }

  function init() {
    build();
    if (EJ.State) {
      EJ.State.on("settings", apply);
    }
    if (window.matchMedia) {
      try {
        window.matchMedia("(hover: hover) and (pointer: fine)").addEventListener("change", apply);
      } catch (error) {
        /* navegadores antiguos */
      }
    }
    apply();
  }

  EJ.Cursor = {
    init: init,
    apply: apply,
    hide: hide,
    colors: COLORS,
    isEnabled: function () {
      return enabled;
    }
  };
})();
