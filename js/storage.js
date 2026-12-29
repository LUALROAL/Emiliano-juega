/* =============================================================
   storage.js — Almacenamiento local seguro
   Si localStorage no está disponible (modo privado, file://
   restringido, etc.) usamos memoria en RAM y la app sigue
   funcionando exactamente igual durante la sesión.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var memory = {};
  var available = false;

  try {
    var probe = "__ej_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    available = true;
  } catch (error) {
    available = false;
  }

  function get(key, fallback) {
    try {
      var raw = available ? window.localStorage.getItem(key) : memory[key];
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function set(key, value) {
    var raw;
    try {
      raw = JSON.stringify(value);
    } catch (error) {
      return false;
    }
    memory[key] = raw;
    if (!available) return true;
    try {
      window.localStorage.setItem(key, raw);
      return true;
    } catch (error) {
      // Cuota llena o bloqueada: seguimos en memoria.
      return false;
    }
  }

  function remove(key) {
    delete memory[key];
    if (!available) return;
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      /* sin acción */
    }
  }

  EJ.Storage = {
    available: available,
    get: get,
    set: set,
    remove: remove,
    KEYS: {
      settings: "ej.settings.v1",
      progress: "ej.progress.v1",
      // Bandera de "ya preguntamos el nombre". Es explícita a propósito:
      // no la inferimos de si hay ajustes guardados.
      onboarded: "ej.onboarded.v1"
    }
  };
})();
