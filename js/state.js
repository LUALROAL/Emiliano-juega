/* =============================================================
   state.js — Estado central de la aplicación
   Configuración + progreso + estado de ejecución.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var DEFAULT_SETTINGS = {
    childName: "Emiliano",
    voiceEnabled: true,
    musicEnabled: false,
    masterMuted: false,
    sfxEnabled: true,
    sfxVolume: 0.6,
    voiceVolume: 1,
    animationsEnabled: true,
    confettiEnabled: true,

    cursorEnabled: true,
    cursorSize: 90,
    cursorColor: "yellow",
    cursorRing: true,
    cursorParticles: true,

    difficulty: "easy",
    optionsPerRound: "auto", // "auto" | 2 | 3 | 4
    answerDelay: 1600,
    visualHints: true,
    errorsBeforeHint: 2,

    reduceMotion: false,
    highContrast: false,
    bigButtons: false,
    disableParticles: false,
    disableSounds: false,
    autoRepeat: true,

    /* Versión del formato de ajustes. Sirve para migrar preferencias
       viejas una sola vez. Ver State.load(). */
    settingsVersion: 3
  };

  var DEFAULT_PROGRESS = {
    totalStars: 0,
    correctAnswers: 0,
    gamesStarted: 0,
    byGame: {},
    learned: { colors: [], animals: [], numbers: [], shapes: [], sizes: [] },
    celebratedAt: 0
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function mergeDeep(base, patch) {
    var out = clone(base);
    Object.keys(patch || {}).forEach(function (key) {
      var value = patch[key];
      if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        out[key] &&
        typeof out[key] === "object" &&
        !Array.isArray(out[key])
      ) {
        out[key] = mergeDeep(out[key], value);
      } else if (value !== undefined) {
        out[key] = value;
      }
    });
    return out;
  }

  var listeners = { settings: [], progress: [] };

  var State = {
    settings: clone(DEFAULT_SETTINGS),
    progress: clone(DEFAULT_PROGRESS),
    runtime: {
      currentGame: null,
      isProcessingAnswer: false,
      currentRound: 0,
      lastInstruction: ""
    },

    load: function () {
      var storedSettings = EJ.Storage.get(EJ.Storage.KEYS.settings, {});
      this.settings = mergeDeep(DEFAULT_SETTINGS, storedSettings || {});

      // Migraciones de ajustes, por versión. Cada una se aplica una sola vez
      // y sube el número, así un ajuste que el adulto cambie después se respeta.
      var versionAjustes = (storedSettings && Number(storedSettings.settingsVersion)) || 0;
      if (storedSettings && versionAjustes < 2) {
        // v1 guardaba la repetición automática apagada.
        this.settings.autoRepeat = true;
      }
      if (storedSettings && versionAjustes < 3) {
        // v2 guardaba el volumen de la narración en 0.9.
        this.settings.voiceVolume = 1;
      }
      if (storedSettings && versionAjustes < DEFAULT_SETTINGS.settingsVersion) {
        // Sin esta línea el merge dejaba la versión vieja y la migración
        // se reaplicaba en cada arranque, pisando lo que el adulto cambiara.
        this.settings.settingsVersion = DEFAULT_SETTINGS.settingsVersion;
        this.saveSettings();
      }

      // Perfiles: acá se migra una sola vez. El nombre del niño pasa a
      // vivir en el perfil activo y settings.childName queda como espejo,
      // así router.js, app.js y el panel siguen funcionando igual.
      var active = this.migrateProfiles();
      if (active) this.settings.childName = active.name;

      var storedProgress = active
        ? this.readProfileProgress(active.id)
        : EJ.Storage.get(EJ.Storage.KEYS.progress, {});

      this.progress = mergeDeep(DEFAULT_PROGRESS, storedProgress || {});
      this.sanitize();
      this.applyBodyFlags();
      return this;
    },

    /** Crea el perfil por defecto si hace falta y migra el progreso viejo. */
    migrateProfiles: function () {
      if (!EJ.Store || !EJ.Store.profiles) return null;
      try {
        EJ.Store.profiles.migrate();
        return EJ.Store.profiles.active();
      } catch (error) {
        console.error("[estado] al preparar los perfiles", error);
        return null;
      }
    },

    /** Progreso guardado de un perfil, o null si todavía no jugó. */
    readProfileProgress: function (profileId) {
      if (!EJ.Store || !EJ.Store.progress) return null;
      try {
        return EJ.Store.progress.get(profileId);
      } catch (error) {
        console.error("[estado] al leer el progreso del perfil", error);
        return null;
      }
    },

    sanitize: function () {
      var s = this.settings;
      s.cursorSize = clamp(Number(s.cursorSize) || 90, 60, 160);
      s.sfxVolume = clamp(Number(s.sfxVolume), 0, 1);
      s.voiceVolume = clamp(Number(s.voiceVolume), 0, 1);
      s.answerDelay = clamp(Number(s.answerDelay) || 1600, 700, 4000);
      s.errorsBeforeHint = clamp(Number(s.errorsBeforeHint) || 2, 1, 4);
      if (["easy", "medium", "advanced"].indexOf(s.difficulty) === -1) s.difficulty = "easy";
      if (["auto", 2, 3, 4].indexOf(s.optionsPerRound) === -1 && ["2", "3", "4"].indexOf(String(s.optionsPerRound)) === -1) {
        s.optionsPerRound = "auto";
      }
      if (s.optionsPerRound !== "auto") s.optionsPerRound = Number(s.optionsPerRound);
      if (!this.progress.learned || typeof this.progress.learned !== "object") {
        this.progress.learned = clone(DEFAULT_PROGRESS.learned);
      }
      if (!this.progress.byGame || typeof this.progress.byGame !== "object") {
        this.progress.byGame = {};
      }
      if (!Array.isArray(this.progress.learned.colors)) this.progress.learned.colors = [];
      if (!Array.isArray(this.progress.learned.animals)) this.progress.learned.animals = [];
      if (!Array.isArray(this.progress.learned.numbers)) this.progress.learned.numbers = [];
      if (!Array.isArray(this.progress.learned.shapes)) this.progress.learned.shapes = [];
      if (!Array.isArray(this.progress.learned.sizes)) this.progress.learned.sizes = [];
      this.progress.totalStars = Math.max(0, Number(this.progress.totalStars) || 0);
      this.progress.correctAnswers = Math.max(0, Number(this.progress.correctAnswers) || 0);
      this.progress.gamesStarted = Math.max(0, Number(this.progress.gamesStarted) || 0);
      this.progress.celebratedAt = Math.max(0, Number(this.progress.celebratedAt) || 0);
    },

    saveSettings: function () {
      EJ.Storage.set(EJ.Storage.KEYS.settings, this.settings);
    },

    saveProgress: function () {
      var active = this.activeProfile();
      if (active && EJ.Store && EJ.Store.progress) {
        EJ.Store.progress.set(active.id, this.progress);
        return;
      }
      // Sin perfiles (navegador raro) seguimos con la clave vieja.
      EJ.Storage.set(EJ.Storage.KEYS.progress, this.progress);
    },

    updateSettings: function (patch, options) {
      var previousName = this.settings.childName;
      this.settings = mergeDeep(this.settings, patch);
      this.sanitize();

      // El campo de nombre del panel edita el perfil activo: si cambió
      // el nombre, lo renombramos también. Un nombre vacío no se aplica
      // (mientras el adulto borra letra por letra).
      if (
        patch &&
        Object.prototype.hasOwnProperty.call(patch, "childName") &&
        this.settings.childName !== previousName &&
        String(this.settings.childName || "").replace(/[<>]/g, "").trim() !== ""
      ) {
        var active = this.activeProfile();
        if (active) EJ.Store.profiles.rename(active.id, this.settings.childName);
      }

      this.saveSettings();
      this.applyBodyFlags();
      this.emit("settings", this.settings, options || {});
      return this.settings;
    },

    applyBodyFlags: function () {
      var s = this.settings;
      var body = document.body;
      if (!body) return;
      body.classList.toggle("ej-reduce-motion", !!s.reduceMotion);
      body.classList.toggle("ej-no-animations", s.animationsEnabled === false);
      body.classList.toggle("ej-contrast", !!s.highContrast);
      body.classList.toggle("ej-big-buttons", !!s.bigButtons);
    },

    /** Número de opciones que debe mostrar una ronda. */
    optionsFor: function (min, max) {
      var base = { easy: 2, medium: 3, advanced: 4 }[this.settings.difficulty] || 2;
      if (this.settings.optionsPerRound !== "auto") base = this.settings.optionsPerRound;
      if (typeof min === "number") base = Math.max(base, min);
      if (typeof max === "number") base = Math.min(base, max);
      return base;
    },

    startGame: function (gameId) {
      this.runtime.currentGame = gameId;
      this.runtime.currentRound = 0;
      this.runtime.isProcessingAnswer = false;
      this.progress.gamesStarted = (this.progress.gamesStarted || 0) + 1;
      this.progress.lastPlayed = gameId;
      this.saveProgress();
    },

    recordCorrect: function (gameId, category, itemId) {
      var p = this.progress;
      p.correctAnswers = (p.correctAnswers || 0) + 1;
      if (!p.byGame[gameId]) p.byGame[gameId] = { correct: 0, stars: 0 };
      p.byGame[gameId].correct += 1;

      if (category && itemId !== undefined && itemId !== null) {
        if (!p.learned[category]) p.learned[category] = [];
        var key = String(itemId);
        if (p.learned[category].indexOf(key) === -1) p.learned[category].push(key);
      }
      this.saveProgress();
      this.emit("progress", p);
    },

    addStar: function (gameId) {
      var p = this.progress;
      p.totalStars = (p.totalStars || 0) + 1;
      if (!p.byGame[gameId]) p.byGame[gameId] = { correct: 0, stars: 0 };
      p.byGame[gameId].stars = (p.byGame[gameId].stars || 0) + 1;
      this.saveProgress();
      this.emit("progress", p);
      return p.totalStars;
    },

    markCelebrated: function (stars) {
      this.progress.celebratedAt = stars;
      this.saveProgress();
    },

    resetProgress: function () {
      // Sólo el perfil activo: cada perfil tiene su propio progreso.
      this.progress = clone(DEFAULT_PROGRESS);
      this.saveProgress();
      this.emit("progress", this.progress);
    },

    resetSettings: function () {
      this.settings = clone(DEFAULT_SETTINGS);
      // Los ajustes se reinician, pero el nombre sigue siendo el del perfil:
      // childName es un espejo, no la fuente de verdad.
      var active = this.activeProfile();
      if (active) this.settings.childName = active.name;
      this.saveSettings();
      this.applyBodyFlags();
      this.emit("settings", this.settings, { reset: true });
    },

    /* ------------------------------------------------------------ Perfiles */

    /** Lista de perfiles del dispositivo. */
    profiles: function () {
      if (!EJ.Store || !EJ.Store.profiles) return [];
      return EJ.Store.profiles.all();
    },

    /** Perfil activo (o null si algo salió mal). */
    activeProfile: function () {
      if (!EJ.Store || !EJ.Store.profiles) return null;
      return EJ.Store.profiles.active();
    },

    /**
     * Cambia el perfil activo: recarga el nombre y el progreso del perfil
     * nuevo, y avisa a toda la interfaz.
     */
    setActiveProfile: function (id) {
      if (!EJ.Store || !EJ.Store.profiles) return false;
      if (!EJ.Store.profiles.setActive(id)) return false;

      var active = this.reloadActiveProfile();
      return !!active;
    },

    /** Crea un perfil sin cambiar el activo. */
    createProfile: function (name) {
      if (!EJ.Store || !EJ.Store.profiles) return null;
      return EJ.Store.profiles.create(name);
    },

    /** Renombra un perfil; si es el activo, actualiza también el saludo. */
    renameProfile: function (id, name) {
      if (!EJ.Store || !EJ.Store.profiles) return false;
      if (!EJ.Store.profiles.rename(id, name)) return false;

      var active = this.activeProfile();
      if (active && active.id === id && this.settings.childName !== active.name) {
        this.settings.childName = active.name;
        this.saveSettings();
        this.emit("settings", this.settings, { profile: true });
      }
      return true;
    },

    /** Borra un perfil. Nunca deja la app sin perfil activo. */
    deleteProfile: function (id) {
      if (!EJ.Store || !EJ.Store.profiles) return false;

      var before = EJ.Store.profiles.activeId();
      if (!EJ.Store.profiles.remove(id)) return false;

      if (EJ.Store.profiles.activeId() !== before) this.reloadActiveProfile();
      return true;
    },

    /**
     * Relee nombre y progreso del perfil activo y emite ambos eventos.
     * La usan el cambio de perfil y el borrado del perfil activo.
     */
    reloadActiveProfile: function () {
      var active = this.activeProfile();
      if (!active) return null;

      if (this.settings.childName !== active.name) {
        this.settings.childName = active.name;
        this.saveSettings();
      }

      this.progress = mergeDeep(DEFAULT_PROGRESS, this.readProfileProgress(active.id) || {});
      this.sanitize();
      this.applyBodyFlags();
      this.emit("settings", this.settings, { profile: true });
      this.emit("progress", this.progress);
      return active;
    },

    on: function (event, handler) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(handler);
      return function () {
        listeners[event] = listeners[event].filter(function (fn) {
          return fn !== handler;
        });
      };
    },

    emit: function (event, payload, extra) {
      (listeners[event] || []).forEach(function (handler) {
        try {
          handler(payload, extra);
        } catch (error) {
          console.error("[estado]", error);
        }
      });
    }
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  State.DEFAULT_SETTINGS = DEFAULT_SETTINGS;
  State.DEFAULT_PROGRESS = DEFAULT_PROGRESS;
  EJ.State = State;
})();
