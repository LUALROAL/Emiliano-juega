/* =============================================================
   adult-lock.js — Candado del panel de adultos: tres toques
   El engranaje no abre con un toque suelto, así el nene no entra
   por accidente. Al segundo toque el aviso le cuenta al adulto
   que falta uno más. Con teclado alcanza un Enter o un Espacio:
   un nene no usa teclado, un adulto con lector de pantalla sí.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var TAPS_NEEDED = 3;
  var TAP_WINDOW = 1000; // Si pasa más de un segundo, la cuenta vuelve a cero.
  var TAP_FEEDBACK = 220; // Lo que dura el pulso del anillo.

  var taps = 0;
  var lastTapAt = 0;

  function settingsButton(event) {
    var target = event.target;
    if (!target || !target.closest) return null;
    return target.closest('[data-action="settings"]');
  }

  /**
   * El panel ya está abierto: no tiene sentido seguir contando.
   * Miramos el router (fuente de verdad) y, por las dudas, la
   * pantalla de ajustes por si alguien la mostró a mano.
   */
  function settingsOpen() {
    if (EJ.Router && EJ.Router.getCurrent && EJ.Router.getCurrent() === "settings") return true;
    var screen = document.getElementById("screenSettings");
    return !!(screen && screen.classList.contains("is-active"));
  }

  function flash(node) {
    if (!node) return;
    node.classList.add("is-tapping");
    window.setTimeout(function () {
      node.classList.remove("is-tapping");
    }, TAP_FEEDBACK);
  }

  function reset() {
    taps = 0;
    lastTapAt = 0;
  }

  function open() {
    reset();
    if (EJ.Speech && EJ.Speech.isSpeaking && EJ.Speech.isSpeaking()) EJ.Speech.stop();
    if (EJ.Audio && EJ.Audio.chime) EJ.Audio.chime();
    if (EJ.Router && EJ.Router.openSettings) EJ.Router.openSettings("general");
  }

  function onPointerDown(event) {
    var node = settingsButton(event);
    if (!node) return;
    // Botón derecho (o del medio): no cuenta.
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (settingsOpen()) return;

    var now = Date.now();
    if (now - lastTapAt > TAP_WINDOW) taps = 0;
    lastTapAt = now;
    taps += 1;

    flash(node);

    if (taps === 2) {
      if (EJ.Rewards && EJ.Rewards.toast) {
        EJ.Rewards.toast("Un toque más para abrir los ajustes…", 1600);
      }
      return;
    }

    if (taps >= TAPS_NEEDED) open();
  }

  function onKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.repeat) return;
    var node = settingsButton(event);
    if (!node) return;

    // Nunca dejamos que el navegador "haga clic" solo: el candado
    // lo manejamos acá, con una sola pulsación.
    event.preventDefault();
    if (settingsOpen()) return;
    flash(node);
    open();
  }

  function bind() {
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    document.querySelectorAll('[data-action="settings"]').forEach(function (node) {
      node.addEventListener("contextmenu", function (event) {
        event.preventDefault();
      });
    });
  }

  EJ.AdultLock = {
    bind: bind,
    /** Cuántos toques lleva la cuenta (lo usan las pruebas). */
    taps: function () {
      return taps;
    },
    reset: reset
  };
})();
