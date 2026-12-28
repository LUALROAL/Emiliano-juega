/* =============================================================
   fullscreen.js — Pantalla completa (Fullscreen API)
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var listeners = [];

  function getElement() {
    return document.documentElement;
  }

  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement || null;
  }

  function supported() {
    var el = getElement();
    return !!(
      document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      document.msFullscreenEnabled ||
      el.requestFullscreen ||
      el.webkitRequestFullscreen
    );
  }

  function isActive() {
    return !!fullscreenElement();
  }

  function request() {
    var el = getElement();
    var result = null;
    try {
      if (el.requestFullscreen) result = el.requestFullscreen();
      else if (el.webkitRequestFullscreen) result = el.webkitRequestFullscreen();
      else if (el.msRequestFullscreen) result = el.msRequestFullscreen();
      else return Promise.reject(new Error("sin soporte"));
    } catch (error) {
      return Promise.reject(error);
    }
    return Promise.resolve(result).catch(function () {
      EJ.Rewards.toast("Este navegador no permite pantalla completa.");
      return null;
    });
  }

  function exit() {
    try {
      if (document.exitFullscreen) return document.exitFullscreen();
      if (document.webkitExitFullscreen) return document.webkitExitFullscreen();
      if (document.msExitFullscreen) return document.msExitFullscreen();
    } catch (error) {
      /* sin acción */
    }
    return Promise.resolve();
  }

  function toggle() {
    if (!supported()) {
      EJ.Rewards.toast("Tu navegador no permite pantalla completa. Puedes usar F11.");
      return;
    }
    if (isActive()) {
      Promise.resolve(exit()).catch(function () {
        EJ.Rewards.toast("No se pudo salir de pantalla completa.");
      });
    } else {
      request();
    }
  }

  function notify() {
    var active = isActive();
    document.querySelectorAll('[data-action="fullscreen"]').forEach(function (button) {
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.setAttribute("aria-label", active ? "Salir de pantalla completa" : "Pantalla completa");
    });
    listeners.forEach(function (fn) {
      try {
        fn(active);
      } catch (error) {
        /* sin acción */
      }
    });
  }

  function init() {
    document.addEventListener("fullscreenchange", notify);
    document.addEventListener("webkitfullscreenchange", notify);
    document.addEventListener("MSFullscreenChange", notify);
    notify();
  }

  EJ.Fullscreen = {
    init: init,
    supported: supported,
    isActive: isActive,
    toggle: toggle,
    request: request,
    exit: exit,
    onChange: function (fn) {
      listeners.push(fn);
    }
  };
})();
