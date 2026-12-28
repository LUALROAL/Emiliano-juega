/* =============================================================
   assets.js — Puente entre los archivos reales y el SVG / la voz
   Las fotos y los sonidos son opcionales: si un archivo falta,
   la app cae al dibujo vectorial y a la onomatopeya narrada.
   Todo con rutas relativas, así funciona desde file://.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  /* SVG de respaldo por clave "kind:id" (se registra al pedir el <img>). */
  var fallbacks = {};
  /* Audios en curso, para poder cortarlos al salir del juego. */
  var playing = [];
  var errorListenerReady = false;

  function settings() {
    return (EJ.State && EJ.State.settings) || {};
  }

  function volumeLevel() {
    var s = settings();
    return typeof s.sfxVolume === "number" ? s.sfxVolume : 0.6;
  }

  /**
   * Silencio pedido por el usuario. Mismo criterio que audio.js:
   * Accesibilidad y mute general apagan todo, el interruptor de efectos
   * apaga sólo los efectos, y volumen 0 también.
   */
  function soundsBlocked() {
    var s = settings();
    if (s.disableSounds || s.masterMuted || s.sfxEnabled === false) return true;
    return volumeLevel() <= 0.01;
  }

  function escapeAttr(text) {
    return String(text === undefined || text === null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Carpeta de una tabla (IMAGES o SOUNDS). Cadena vacía si no existe. */
  function pathFor(table, kind) {
    if (!table || !kind) return "";
    return table[kind] || "";
  }

  function callFail(onFail) {
    if (typeof onFail !== "function") return;
    try {
      onFail();
    } catch (error) {
      console.error("[recursos] respaldo del sonido", error);
    }
  }

  function forget(audio) {
    playing = playing.filter(function (item) {
      return item !== audio;
    });
  }

  /** Corta el sonido anterior: los audios no se apilan. */
  function silenceOthers() {
    playing.forEach(function (item) {
      try {
        item.pause();
        item.currentTime = 0;
      } catch (error) {
        /* sin acción */
      }
    });
    playing = [];
  }

  /* -------------------------------------------------- Respaldo de imágenes */

  /**
   * El evento error no burbujea, por eso el listener va en fase de captura.
   * Se registra una sola vez para todo el documento.
   */
  function onAssetError(event) {
    var img = event && event.target;
    if (!img || !img.getAttribute || String(img.tagName).toUpperCase() !== "IMG") return;

    var key = img.getAttribute("data-ej-asset");
    if (!key) return;

    var svg = fallbacks[key];
    if (!svg) return; /* sin respaldo registrado: no rompemos nada */

    var span = document.createElement("span");
    span.className = "ej-animal-svg";
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = svg;

    if (img.parentNode) img.parentNode.replaceChild(span, img);
  }

  function ensureErrorListener() {
    if (errorListenerReady) return;
    var doc = window.document;
    if (!doc || typeof doc.addEventListener !== "function") return;
    doc.addEventListener("error", onAssetError, true);
    errorListenerReady = true;
  }

  /* ----------------------------------------------------- Sonidos reales */

  function stopSounds() {
    playing.forEach(function (item) {
      try {
        item.pause();
        item.currentTime = 0;
      } catch (error) {
        /* sin acción */
      }
    });
    playing = [];
  }

  function playSound(kind, id, onFail) {
    /* Silencio pedido: no suena y NO cae a la voz. */
    if (soundsBlocked()) return false;

    var base = pathFor(Assets.SOUNDS, kind);
    if (!base || !id) return false;

    var AudioCtor = window.Audio;
    if (typeof AudioCtor !== "function") {
      callFail(onFail);
      return false;
    }

    var audio = null;
    try {
      audio = new AudioCtor(base + id + ".mp3");
      audio.preload = "auto";
    } catch (error) {
      callFail(onFail);
      return false;
    }

    silenceOthers();

    var settled = false;
    function fail() {
      if (settled) return;
      settled = true;
      forget(audio);
      callFail(onFail);
    }

    audio.onerror = fail;
    audio.volume = Math.min(1, volumeLevel());
    playing.push(audio);

    try {
      var attempt = audio.play();
      /* Chrome devuelve una promesa que rechaza si no hubo interacción. */
      if (attempt && typeof attempt.then === "function") {
        attempt.then(null, fail);
      }
    } catch (error) {
      fail();
    }

    return true;
  }

  /* ------------------------------------------------------------- Público */

  var Assets = {
    /* Carpetas (rutas relativas: funcionan desde file://). */
    IMAGES: { animals: "assets/images/animals/", objects: "assets/images/objects/" },
    SOUNDS: { animals: "assets/sounds/animals/" },

    /**
     * HTML de una foto con respaldo SVG. Si el archivo no existe,
     * el listener de error reemplaza el <img> por el dibujo.
     */
    imageTag: function (kind, id, fallbackSvg, className) {
      var key = kind + ":" + id;
      if (fallbackSvg) fallbacks[key] = fallbackSvg;

      var base = pathFor(Assets.IMAGES, kind);
      if (!base) return fallbackSvg || "";

      ensureErrorListener();

      var classes = "ej-animal-img" + (className ? " " + className : "");
      return (
        '<img class="' + escapeAttr(classes) + '"' +
        ' src="' + escapeAttr(base + id + ".jpg") + '"' +
        ' alt="" draggable="false"' +
        ' data-ej-asset="' + escapeAttr(key) + '">'
      );
    },

    /**
     * Reproduce el mp3 del animal. Devuelve true si lo intentó.
     * Si el archivo no existe o el navegador lo bloquea, llama a onFail().
     */
    playSound: playSound,

    /** Corta el audio en curso (al salir del juego o al silenciar). */
    stopSounds: stopSounds
  };

  EJ.Assets = Assets;

  /* Si el adulto silencia la app, se corta lo que esté sonando. */
  if (EJ.State && typeof EJ.State.on === "function") {
    EJ.State.on("settings", function (state) {
      var s = state || {};
      if (s.disableSounds || s.masterMuted) stopSounds();
    });
  }
})();
