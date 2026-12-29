/* =============================================================
   onboarding.js — El nombre, la primera vez
   Preguntamos cómo se llama el nene una sola vez. Se guarda en
   este dispositivo y no se vuelve a preguntar: si el adulto toca
   "Ahora no", se queda el nombre por defecto y listo.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var DEFAULT_NAME = "Emiliano";
  var MAX_LENGTH = 24;

  var overlay = null;
  var form = null;
  var input = null;
  var skipButton = null;
  var bound = false;
  var lastFocus = null;
  var pending = null;
  var focusTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function storageKey() {
    return (EJ.Storage.KEYS && EJ.Storage.KEYS.onboarded) || "ej.onboarded.v1";
  }

  /* Cada vez, porque el markup puede venir después del init. */
  function cache() {
    overlay = $("onboarding");
    form = $("onboardingForm");
    input = $("onboardingName");
    skipButton = overlay ? overlay.querySelector('[data-action="onboarding-skip"]') : null;
    return !!overlay;
  }

  /** Saca espacios, saca < y >, corta en 24 y nunca queda vacío. */
  function cleanName(value) {
    var name = String(value === undefined || value === null ? "" : value)
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, MAX_LENGTH)
      .trim();
    return name || DEFAULT_NAME;
  }

  function needed() {
    if (!EJ.Storage) return false;
    return !EJ.Storage.get(storageKey(), false);
  }

  function isVisible() {
    if (!overlay) cache();
    return !!(overlay && overlay.classList.contains("is-active"));
  }

  function markOnboarded() {
    if (EJ.Storage) EJ.Storage.set(storageKey(), true);
  }

  function focusInput() {
    if (!input) return;
    try {
      input.focus();
    } catch (error) {
      /* sin acción */
    }
  }

  function openOverlay() {
    if (!cache()) return false;

    if (typeof document.activeElement !== "undefined" && document.activeElement) {
      lastFocus = document.activeElement;
    }
    overlay.classList.add("is-active");
    overlay.setAttribute("aria-hidden", "false");
    if (input) input.value = "";

    // Enfocamos ya y, por las dudas de la transición, una vez más.
    focusInput();
    if (focusTimer) window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(function () {
      focusTimer = null;
      if (isVisible()) focusInput();
    }, 120);
    return true;
  }

  function closeOverlay() {
    if (!overlay) cache();
    if (!overlay) return;

    overlay.classList.remove("is-active");
    overlay.setAttribute("aria-hidden", "true");

    if (focusTimer) {
      window.clearTimeout(focusTimer);
      focusTimer = null;
    }

    if (typeof document.activeElement !== "undefined" && document.activeElement) {
      try {
        // Sólo soltamos el foco si lo tenía el diálogo: no se lo robamos a nadie.
        if (overlay.contains(document.activeElement)) document.activeElement.blur();
      } catch (error) {
        /* sin acción */
      }
    }

    // El foco vuelve al botón grande de inicio, o a donde estaba antes.
    var start = $("btnStart") || lastFocus;
    if (start && start.focus) {
      try {
        start.focus();
      } catch (error) {
        /* sin acción */
      }
    }
    lastFocus = null;
  }

  function updateName(name) {
    if (!name) return;
    if (!EJ.State || !EJ.State.updateSettings) return;
    EJ.State.updateSettings({ childName: name });
  }

  /** Cierra, marca y avisa. Sin nombre = "Ahora no" o Escape. */
  function finish(name) {
    var callback = pending;
    pending = null;
    markOnboarded();
    updateName(name);
    closeOverlay();
    if (callback) callback(name);
  }

  function show(onDone) {
    pending = typeof onDone === "function" ? onDone : null;
    if (!openOverlay()) {
      // Sin markup no rompemos nada, pero tampoco dejamos colgado al que llamó.
      var callback = pending;
      pending = null;
      if (callback) callback(null);
    }
  }

  function hide() {
    pending = null;
    closeOverlay();
  }

  /* ------------------------------------------------------------- Eventos */

  function onSubmit(event) {
    if (event && event.preventDefault) event.preventDefault();
    finish(cleanName(input ? input.value : ""));
  }

  function onSkip() {
    finish(null);
  }

  function onKeyDown(event) {
    if (!isVisible()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      finish(null);
      return;
    }

    // Enter en el campo: guardamos. preventDefault para que el navegador
    // no dispare además el submit del formulario y guardemos dos veces.
    if (event.key === "Enter" && event.target === input) {
      event.preventDefault();
      finish(cleanName(input ? input.value : ""));
    }
  }

  function init() {
    if (!cache()) return;
    if (bound) return;

    if (form) form.addEventListener("submit", onSubmit);
    if (skipButton) skipButton.addEventListener("click", onSkip);
    document.addEventListener("keydown", onKeyDown);
    bound = true;
  }

  EJ.Onboarding = {
    init: init,
    needed: needed,
    show: show,
    hide: hide,
    /** Para que app.js sepa si esperar antes de saludar. */
    isVisible: isVisible,
    cleanName: cleanName
  };
})();
