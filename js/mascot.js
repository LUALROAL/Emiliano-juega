/* =============================================================
   mascot.js — El elefante azul (SVG reutilizable)
   Todas las ilustraciones son SVG locales, sin recursos externos.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var uid = 0;
  var bubbleEl = null;
  var bubbleTimer = null;
  var liveInstances = [];

  var INK = "#22406B";

  function buildSVG() {
    uid += 1;
    var g = "ejBody" + uid;
    var gEar = "ejEar" + uid;
    return (
      '<svg class="ej-mascot-svg" viewBox="0 0 240 240" role="img" aria-label="Elefante azul, la mascota de Emiliano juega">' +
      '<defs>' +
      '<linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="0" y1="46" x2="0" y2="214">' +
      '<stop offset="0" stop-color="#9AD6FF"/>' +
      '<stop offset="0.55" stop-color="#63AEEE"/>' +
      '<stop offset="1" stop-color="#4A97DD"/>' +
      "</linearGradient>" +
      '<linearGradient id="' + gEar + '" gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2="160">' +
      '<stop offset="0" stop-color="#7FC1F7"/>' +
      '<stop offset="1" stop-color="#4F9BE0"/>' +
      "</linearGradient>" +
      "</defs>" +

      /* Sombra */
      '<ellipse cx="120" cy="226" rx="68" ry="9" fill="#22406B" opacity="0.14"/>' +

      /* Cola */
      '<path d="M174 186c14 2 16 12 11 20" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M174 186c14 2 16 12 11 20" fill="none" stroke="#5BA6E8" stroke-width="3" stroke-linecap="round"/>' +

      /* Orejas grandes */
      '<g class="ej-ear-l">' +
      '<ellipse cx="57" cy="114" rx="35" ry="45" fill="url(#' + gEar + ')" stroke="' + INK + '" stroke-width="5" transform="rotate(-12 57 114)"/>' +
      '<ellipse cx="59" cy="116" rx="21" ry="30" fill="#C3E6FF" transform="rotate(-12 59 116)"/>' +
      "</g>" +
      '<g class="ej-ear-r">' +
      '<ellipse cx="183" cy="114" rx="35" ry="45" fill="url(#' + gEar + ')" stroke="' + INK + '" stroke-width="5" transform="rotate(12 183 114)"/>' +
      '<ellipse cx="181" cy="116" rx="21" ry="30" fill="#C3E6FF" transform="rotate(12 181 116)"/>' +
      "</g>" +

      '<g class="ej-mascot-body">' +
      /* Patas */
      '<ellipse cx="94" cy="210" rx="23" ry="12" fill="#4A97DD" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<ellipse cx="146" cy="210" rx="23" ry="12" fill="#4A97DD" stroke="' + INK + '" stroke-width="4.5"/>' +
      /* Cuerpo */
      '<ellipse cx="120" cy="170" rx="57" ry="46" fill="url(#' + g + ')" stroke="' + INK + '" stroke-width="5"/>' +
      /* Panza más clara */
      '<ellipse cx="120" cy="180" rx="36" ry="30" fill="#9FD3FA" opacity="0.55"/>' +
      /* Colmillos */
      '<path d="M100 136c-5 8-4 13 2 17" fill="none" stroke="#FFFCF2" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M140 136c5 8 4 13-2 17" fill="none" stroke="#FFFCF2" stroke-width="8" stroke-linecap="round"/>' +
      /* Cabeza */
      '<ellipse cx="120" cy="104" rx="62" ry="55" fill="url(#' + g + ')" stroke="' + INK + '" stroke-width="5"/>' +
      /* Mechoncito */
      '<path d="M113 51c-3-9 2-15 8-18M124 49c3-8 9-10 14-8" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      /* Ojos */
      '<ellipse cx="97" cy="97" rx="13" ry="15" fill="#FFFFFF"/>' +
      '<ellipse cx="143" cy="97" rx="13" ry="15" fill="#FFFFFF"/>' +
      '<circle cx="99" cy="100" r="7.2" fill="#22375A"/>' +
      '<circle cx="145" cy="100" r="7.2" fill="#22375A"/>' +
      '<circle cx="96.4" cy="96.6" r="2.5" fill="#FFFFFF"/>' +
      '<circle cx="142.4" cy="96.6" r="2.5" fill="#FFFFFF"/>' +
      /* Párpados (parpadeo) */
      '<ellipse class="ej-lid" cx="97" cy="97" rx="13.4" ry="15.4" fill="url(#' + g + ')"/>' +
      '<ellipse class="ej-lid" cx="143" cy="97" rx="13.4" ry="15.4" fill="url(#' + g + ')"/>' +
      /* Mejillas */
      '<ellipse cx="76" cy="122" rx="12" ry="7.5" fill="#FF9EC4" opacity="0.62"/>' +
      '<ellipse cx="164" cy="122" rx="12" ry="7.5" fill="#FF9EC4" opacity="0.62"/>' +
      /* Trompa */
      '<g class="ej-trunk">' +
      '<path d="M120 130c0 23-5 37 0 51 6 14 22 17 31 6" fill="none" stroke="' + INK + '" stroke-width="35" stroke-linecap="round"/>' +
      '<path d="M120 130c0 23-5 37 0 51 6 14 22 17 31 6" fill="none" stroke="url(#' + g + ')" stroke-width="26" stroke-linecap="round"/>' +
      '<path d="M110 143c-1 12 0 22 5 31" fill="none" stroke="#BFE4FF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>' +
      '<ellipse cx="147" cy="180" rx="3.2" ry="4.4" fill="' + INK + '" opacity="0.4" transform="rotate(-28 147 180)"/>' +
      "</g>" +
      "</g>" +
      "</svg>"
    );
  }

  function faceSVG() {
    return (
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<ellipse cx="28" cy="62" rx="19" ry="24" fill="#6FB6F2" stroke="' + INK + '" stroke-width="4" transform="rotate(-12 28 62)"/>' +
      '<ellipse cx="92" cy="62" rx="19" ry="24" fill="#6FB6F2" stroke="' + INK + '" stroke-width="4" transform="rotate(12 92 62)"/>' +
      '<ellipse cx="60" cy="56" rx="36" ry="33" fill="#63AEEE" stroke="' + INK + '" stroke-width="4"/>' +
      '<ellipse cx="47" cy="52" rx="8" ry="9.5" fill="#fff"/>' +
      '<ellipse cx="73" cy="52" rx="8" ry="9.5" fill="#fff"/>' +
      '<circle cx="48.5" cy="54" r="4.4" fill="#22375A"/>' +
      '<circle cx="74.5" cy="54" r="4.4" fill="#22375A"/>' +
      '<path d="M60 72c0 12 4 18 4 24a8 8 0 0 0 16 0" fill="none" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M60 72c0 12 4 18 4 24a8 8 0 0 0 16 0" fill="none" stroke="#63AEEE" stroke-width="10" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="68" rx="6" ry="4" fill="#FF9EC4" opacity="0.65"/>' +
      '</svg>'
    );
  }

  function mount(el, options) {
    if (!el) return null;
    el.innerHTML = buildSVG();
    var svg = el.querySelector("svg");
    if (options && options.size) {
      el.style.width = options.size;
      el.style.height = options.size;
    }
    liveInstances.push(svg);
    return svg;
  }

  function eachSVG() {
    liveInstances = liveInstances.filter(function (svg) {
      return svg && svg.isConnected;
    });
    return liveInstances;
  }

  function animate(cls, duration) {
    eachSVG().forEach(function (svg) {
      svg.classList.remove(cls);
      void svg.offsetWidth;
      svg.classList.add(cls);
    });
    if (duration) {
      window.setTimeout(function () {
        eachSVG().forEach(function (svg) {
          svg.classList.remove(cls);
        });
      }, duration);
    }
  }

  function setBubble(el) {
    bubbleEl = el;
  }

  function hideBubble() {
    if (bubbleEl) bubbleEl.classList.remove("is-visible");
  }

  /**
   * El elefante dice algo: burbuja visual + narración.
   */
  function say(text, options) {
    var opts = options || {};
    if (bubbleEl) {
      bubbleEl.textContent = text;
      bubbleEl.classList.add("is-visible");
      if (bubbleTimer) window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(function () {
        bubbleEl.classList.remove("is-visible");
      }, opts.hold || 3600);
    }
    if (opts.speak !== false && text) {
      EJ.Speech.say(text);
    }
    if (opts.mood === "happy") happy();
    else if (opts.mood === "wave") wave();
    return text;
  }

  function wave() {
    animate("is-waving", 2800);
  }

  function happy() {
    animate("is-happy", 1500);
  }

  function dance() {
    eachSVG().forEach(function (svg) {
      svg.classList.add("is-dancing");
    });
  }

  function stopDance() {
    eachSVG().forEach(function (svg) {
      svg.classList.remove("is-dancing");
    });
  }

  function reset() {
    if (bubbleTimer) window.clearTimeout(bubbleTimer);
    hideBubble();
    eachSVG().forEach(function (svg) {
      svg.classList.remove("is-waving", "is-happy", "is-dancing");
    });
  }

  EJ.Mascot = {
    svg: buildSVG,
    faceSVG: faceSVG,
    mount: mount,
    setBubble: setBubble,
    say: say,
    wave: wave,
    happy: happy,
    dance: dance,
    stopDance: stopDance,
    reset: reset,
    hideBubble: hideBubble
  };
})();
