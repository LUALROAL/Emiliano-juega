/* =============================================================
   store.js — Perfiles y progreso por perfil
   Es el ÚNICO lugar que sabe cómo se guardan los perfiles.
   La interfaz nunca toca localStorage: todo pasa por acá.
   Ojo: este archivo se carga antes que storage.js, así que
   EJ.Storage se usa SIEMPRE dentro de las funciones, nunca al
   armar el módulo (cuando se llama a Store ya existe).
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var KEYS = {
    profiles: "ej.profiles.v1",
    progress: "ej.progress.v2", // clave nueva: un progreso por perfil
    settings: "ej.settings.v1", // ya existía, no se toca
    legacyProgress: "ej.progress.v1" // sólo lectura, para migrar
  };

  var DEFAULT_NAME = "Emiliano";
  var NEW_PROFILE_NAME = "Peque";
  var MAX_NAME = 24;

  // La migración del progreso viejo corre una sola vez por sesión.
  var migrated = false;

  /* --------------------------------------------------------- Utilidades */

  function read(key, fallback) {
    return EJ.Storage.get(key, fallback);
  }

  function write(key, value) {
    return EJ.Storage.set(key, value);
  }

  function clone(value) {
    try {
      return JSON.parse(JSON.stringify(value));
    } catch (error) {
      return null;
    }
  }

  function isPlainObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  // Mismo criterio que el campo de nombre del panel: sin < > y con tope.
  function cleanName(value) {
    if (typeof value !== "string") return "";
    return value.replace(/[<>]/g, "").trim().slice(0, MAX_NAME);
  }

  function makeId() {
    return "p_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
  }

  function findById(items, id) {
    var i;
    if (!id) return null;
    for (i = 0; i < items.length; i += 1) {
      if (items[i].id === id) return items[i];
    }
    return null;
  }

  function indexById(items, id) {
    var i;
    for (i = 0; i < items.length; i += 1) {
      if (items[i].id === id) return i;
    }
    return -1;
  }

  function hasName(items, name) {
    var i;
    for (i = 0; i < items.length; i += 1) {
      if (items[i].name === name) return true;
    }
    return false;
  }

  /* ------------------------------------------------------------ Sanitizar */

  // Nombre que tenía la app antes de los perfiles. Lo usamos como
  // semilla del primer perfil para no perder lo que ya estaba escrito.
  function settingsName() {
    var settings = read(KEYS.settings, {});
    if (!isPlainObject(settings)) settings = {};
    return cleanName(settings.childName) || DEFAULT_NAME;
  }

  function sanitizeItems(items) {
    var out = [];
    var seen = {};
    var list = Array.isArray(items) ? items : [];

    list.forEach(function (item) {
      if (!isPlainObject(item)) return;
      var id = typeof item.id === "string" ? item.id.trim() : "";
      if (!id || seen[id] === true) return;
      seen[id] = true;

      var createdAt = Number(item.createdAt);
      out.push({
        id: id,
        name: cleanName(item.name) || DEFAULT_NAME,
        avatar: typeof item.avatar === "string" && item.avatar ? item.avatar : null,
        createdAt: isFinite(createdAt) && createdAt > 0 ? createdAt : Date.now()
      });
    });

    return out;
  }

  // Devuelve SIEMPRE un estado usable, aunque el JSON esté roto.
  function sanitizeState(raw, fallbackName) {
    var state = { version: 1, activeId: "", items: [] };

    if (isPlainObject(raw)) {
      state.items = sanitizeItems(raw.items);
      if (typeof raw.activeId === "string") state.activeId = raw.activeId.trim();
    }

    if (!state.items.length) {
      state.items.push({
        id: makeId(),
        name: cleanName(fallbackName) || DEFAULT_NAME,
        avatar: null,
        createdAt: Date.now()
      });
    }

    if (!findById(state.items, state.activeId)) {
      state.activeId = state.items[0].id;
    }

    return state;
  }

  function safeStringify(value) {
    try {
      return JSON.stringify(value);
    } catch (error) {
      return "";
    }
  }

  /* ------------------------------------------------------ Lectura / escritura */

  function loadState() {
    var raw = read(KEYS.profiles, null);
    var state = sanitizeState(raw, settingsName());
    // Sólo escribimos si hubo que reparar algo: si estaba todo bien,
    // no tocamos nada en disco.
    if (safeStringify(raw) !== safeStringify(state)) write(KEYS.profiles, state);
    return state;
  }

  function saveState(state) {
    return write(KEYS.profiles, state);
  }

  // Copia el progreso viejo (un único objeto) al perfil activo.
  // No borra la clave vieja: queda como respaldo de sólo lectura.
  function migrateLegacyProgress(profileId) {
    if (!profileId) return false;

    var legacy = read(KEYS.legacyProgress, null);
    if (!isPlainObject(legacy)) return false;
    if (!Object.keys(legacy).length) return false;

    var all = read(KEYS.progress, null);
    if (!isPlainObject(all)) all = {};
    if (isPlainObject(all[profileId])) return false; // ya tiene progreso propio

    all[profileId] = legacy;
    return write(KEYS.progress, all);
  }

  // Idempotente: correrla dos veces no duplica perfiles ni reescribe
  // el progreso del perfil activo.
  function migrate() {
    var state = loadState();
    if (!migrated) {
      migrateLegacyProgress(state.activeId);
      migrated = true;
    }
    return state;
  }

  /* ------------------------------------------------------------- Progreso */

  function getProgress(profileId) {
    if (!profileId) return null;
    if (!migrated) migrate();

    var all = read(KEYS.progress, null);
    if (!isPlainObject(all)) return null;
    if (!isPlainObject(all[profileId])) return null;
    return clone(all[profileId]);
  }

  function setProgress(profileId, value) {
    if (!profileId) return false;
    if (!isPlainObject(value)) return false;

    var copy = clone(value);
    if (!isPlainObject(copy)) return false;

    if (!migrated) migrate();

    var all = read(KEYS.progress, null);
    if (!isPlainObject(all)) all = {};
    all[profileId] = copy;
    return write(KEYS.progress, all);
  }

  /* -------------------------------------------------------------- Perfiles */

  function uniqueName(items, name) {
    var base = cleanName(name) || NEW_PROFILE_NAME;
    var candidate = base;
    var counter = 2;
    while (hasName(items, candidate) && counter < 100) {
      candidate = base.slice(0, MAX_NAME - 3) + " " + counter;
      counter += 1;
    }
    return candidate;
  }

  var profiles = {
    // Migración explícita: la llama State.load() una sola vez.
    migrate: migrate,

    all: function () {
      var state = migrate();
      return clone(state.items) || [];
    },

    active: function () {
      var state = migrate();
      var profile = findById(state.items, state.activeId);
      return profile ? clone(profile) : null;
    },

    activeId: function () {
      return migrate().activeId;
    },

    get: function (id) {
      var state = migrate();
      var profile = findById(state.items, id);
      return profile ? clone(profile) : null;
    },

    create: function (name) {
      var state = migrate();
      var profile = {
        id: makeId(),
        name: uniqueName(state.items, name),
        avatar: null,
        createdAt: Date.now()
      };
      state.items.push(profile);
      saveState(state);
      return clone(profile);
    },

    // Devuelve false si el perfil no existe o el nombre queda vacío.
    rename: function (id, name) {
      var state = migrate();
      var profile = findById(state.items, id);
      if (!profile) return false;

      var clean = cleanName(name);
      if (!clean) return false;
      if (profile.name === clean) return true;

      profile.name = clean;
      return saveState(state);
    },

    remove: function (id) {
      var state = migrate();
      if (state.items.length <= 1) return false; // siempre queda uno

      var index = indexById(state.items, id);
      if (index === -1) return false;

      var wasActive = state.items[index].id === state.activeId;
      state.items.splice(index, 1);

      if (wasActive) state.activeId = state.items[0].id;
      if (!findById(state.items, state.activeId)) state.activeId = state.items[0].id;

      return saveState(state);
    },

    setActive: function (id) {
      var state = migrate();
      var profile = findById(state.items, id);
      if (!profile) return false;
      if (state.activeId === profile.id) return true;

      state.activeId = profile.id;
      return saveState(state);
    }
  };

  EJ.Store = {
    KEYS: KEYS,
    profiles: profiles,
    progress: {
      get: getProgress,
      set: setProgress
    }
  };
})();
