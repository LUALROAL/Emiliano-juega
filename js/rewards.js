/* =============================================================
   rewards.js — Estrellas, confeti, celebraciones y avisos
   Gamificación 100% positiva: nunca se quitan estrellas.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var fxLayer = null;
  var celebrationEl = null;
  var celebrationTimer = null;
  var milestoneLock = false;

  var CONFETTI_COLORS = ["#F44336", "#2196F3", "#FFEB3B", "#4CAF50", "#FF9800", "#9C27B0", "#F48FB1", "#00BCD4"];

  /* Cada cuántas estrellas sale la celebración grande: modal, elefante
     bailando y confeti a montones. Interrumpe el juego, así que va bien
     espaciada. */
  var CELEBRATION_EVERY = 100;

  /* Confeti suelto: no abre modal ni frena la ronda, sólo adorna el acierto. */
  var CONFETTI_EVERY = 3;

  function settings() {
    return (EJ.State && EJ.State.settings) || {};
  }

  /**
   * Movimiento reducido por el sistema o por Accesibilidad. A propósito
   * NO consulta "Animaciones": el confeti tiene su propio interruptor, y
   * que uno apague al otro en silencio era el bug.
   */
  function motionReduced() {
    var util = EJ.Util || {};
    if (typeof util.motionReduced === "function") return util.motionReduced();
    if (typeof util.reducedMotion === "function") return util.reducedMotion();
    return false;
  }

  function progress() {
    return (EJ.State && EJ.State.progress) || {};
  }

  function starIcon(size) {
    return (
      '<svg viewBox="0 0 32 32" aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px">' +
      '<use href="#i-star"></use></svg>'
    );
  }

  function starMarkup(count) {
    return starIcon(30) + "<span>" + count + "</span>";
  }

  function renderStars(pop) {
    var total = progress().totalStars || 0;
    ["gameStars", "menuStars"].forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      node.innerHTML = starMarkup(total);
      node.setAttribute("aria-label", total + " estrellas ganadas");
      if (pop) {
        node.classList.remove("is-pop");
        void node.offsetWidth;
        node.classList.add("is-pop");
      }
    });
  }

  function pointFromElement(element) {
    if (!element || !element.getBoundingClientRect) return null;
    var rect = element.getBoundingClientRect();
    if (!rect.width && !rect.height) return null;
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function sparklePoint(x, y, count) {
    var s = settings();
    if (motionReduced() || s.disableParticles || !fxLayer) return;
    var total = count || 7;
    for (var i = 0; i < total; i += 1) {
      var star = document.createElement("span");
      star.className = "ej-spark-star";
      var angle = Math.random() * Math.PI * 2;
      var radius = 16 + Math.random() * 62;
      star.style.left = x + Math.cos(angle) * radius + "px";
      star.style.top = y + Math.sin(angle) * radius * 0.8 + "px";
      star.style.setProperty("--dur", 0.7 + Math.random() * 0.5 + "s");
      star.innerHTML = '<svg viewBox="0 0 32 32"><use href="#i-star"></use></svg>';
      star.style.color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      fxLayer.appendChild(star);
      window.setTimeout(
        (function (node) {
          return function () {
            node.remove();
          };
        })(star),
        1300
      );
    }
  }

  function sparkleAt(element, count) {
    var point = pointFromElement(element);
    if (point) sparklePoint(point.x, point.y, count);
  }

  function confetti(amount) {
    var s = settings();
    if (!fxLayer) return;
    if (!s.confettiEnabled || motionReduced() || s.disableParticles) return;

    var existing = fxLayer.querySelectorAll(".ej-confetti-piece").length;
    var max = 110;
    var count = Math.min(amount || 60, Math.max(0, max - existing));
    for (var i = 0; i < count; i += 1) {
      var piece = document.createElement("span");
      piece.className = "ej-confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.width = 8 + Math.random() * 10 + "px";
      piece.style.height = 12 + Math.random() * 12 + "px";
      piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      if (i % 3 === 0) piece.style.borderRadius = "50%";
      piece.style.setProperty("--drift", Math.round((Math.random() - 0.5) * 320) + "px");
      piece.style.setProperty("--spin", Math.round(360 + Math.random() * 720) + "deg");
      piece.style.setProperty("--dur", 2.4 + Math.random() * 1.8 + "s");
      piece.style.animationDelay = Math.random() * 0.5 + "s";
      fxLayer.appendChild(piece);
      window.setTimeout(
        (function (node) {
          return function () {
            node.remove();
          };
        })(piece),
        5200
      );
    }
  }

  function celebrate(stars) {
    if (!celebrationEl) return;
    if (milestoneLock) return;
    milestoneLock = true;

    var totalAhora = progress().totalStars || CELEBRATION_EVERY;
    var starCount = stars || Math.max(
      CELEBRATION_EVERY,
      Math.floor(totalAhora / CELEBRATION_EVERY) * CELEBRATION_EVERY
    );
    var title = document.getElementById("celebrationTitle");
    var text = document.getElementById("celebrationText");
    var starsBox = document.getElementById("celebrationStars");

    if (title) title.textContent = "¡Bravo!";
    if (text) {
      text.textContent =
        "¡Conseguimos " + starCount + " " + (starCount === 1 ? "estrella" : "estrellas") + "!";
    }
    if (starsBox) {
      starsBox.innerHTML = "";
      for (var i = 0; i < 5; i += 1) {
        var star = document.createElement("span");
        star.innerHTML = starIcon(34);
        star.style.animationDelay = i * 0.08 + "s";
        starsBox.appendChild(star);
      }
    }

    celebrationEl.classList.add("is-active");
    celebrationEl.setAttribute("aria-hidden", "false");
    EJ.Audio.celebrate();
    EJ.Mascot.dance();
    EJ.Mascot.say("¡Bravo! ¡Conseguimos " + starCount + " estrellas!", { speak: true, hold: 4200 });
    confetti(90);

    if (celebrationTimer) window.clearTimeout(celebrationTimer);
    celebrationTimer = window.setTimeout(closeCelebration, 6500);
  }

  function closeCelebration() {
    if (!celebrationEl) return;
    if (celebrationTimer) {
      window.clearTimeout(celebrationTimer);
      celebrationTimer = null;
    }
    celebrationEl.classList.remove("is-active");
    celebrationEl.setAttribute("aria-hidden", "true");
    EJ.Mascot.stopDance();
    milestoneLock = false;
  }

  function addStar(gameId, options) {
    var opts = options || {};
    var previousTotal = progress().totalStars || 0;
    var total = EJ.State.addStar(gameId);
    renderStars(true);

    if (opts.element) sparkleAt(opts.element, 9);

    var s = settings();
    if (!opts.silent && s.confettiEnabled && !motionReduced() && !s.disableParticles) {
      if (total % CONFETTI_EVERY === 0) confetti(22);
    }

    var milestone = Math.floor(total / CELEBRATION_EVERY) * CELEBRATION_EVERY;
    var celebrated = progress().celebratedAt || 0;
    if (milestone > 0 && milestone > celebrated && total > previousTotal) {
      EJ.State.markCelebrated(milestone);
      if (!opts.silent) {
        window.setTimeout(function () {
          celebrate(milestone);
        }, 420);
      }
    }
    return total;
  }

  function toast(message, duration) {
    var node = document.getElementById("toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () {
      node.classList.remove("is-visible");
    }, duration || 2400);
  }

  function init() {
    fxLayer = document.getElementById("fxLayer");
    celebrationEl = document.getElementById("celebration");
    renderStars(false);

    var mascot = document.getElementById("celebrationMascot");
    if (mascot) EJ.Mascot.mount(mascot);

    if (celebrationEl) {
      celebrationEl.addEventListener("click", function (event) {
        if (event.target === celebrationEl) closeCelebration();
        if (event.target.closest("[data-action='celebration-close']")) closeCelebration();
      });
    }

    if (EJ.State) {
      EJ.State.on("progress", function () {
        renderStars(false);
      });
      EJ.State.on("settings", function () {
        renderStars(false);
      });
    }
  }

  EJ.Rewards = {
    init: init,
    renderStars: renderStars,
    addStar: addStar,
    celebrate: celebrate,
    closeCelebration: closeCelebration,
    isCelebrating: function () {
      return !!(celebrationEl && celebrationEl.classList.contains("is-active"));
    },
    confetti: confetti,
    sparkleAt: sparkleAt,
    sparklePoint: sparklePoint,
    toast: toast,
    starIcon: starIcon
  };
})();
