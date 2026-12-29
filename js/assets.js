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
  /* Techo de efectos cortos superpuestos (los "pop" se disparan en ráfaga). */
  var MAX_OVERLAP = 4;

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

  function isFinished(audio) {
    if (!audio) return true;
    if (audio.paused || audio.ended) return true;
    // Si el navegador nunca avisa que terminó, igual lo damos por
    // terminado al vencer el plazo.
    if (audio.__ejDeadline && Date.now() > audio.__ejDeadline) return true;
    return (
      typeof audio.currentTime === "number" &&
      typeof audio.duration === "number" &&
      audio.duration > 0 &&
      audio.currentTime >= audio.duration
    );
  }

  /** Suelta los audios que ya terminaron: no cuentan como simultáneos. */
  function pruneFinished() {
    playing = playing.filter(function (item) {
      return !isFinished(item);
    });
  }

  /** Pausa y quita el más viejo de la lista (para respetar el techo). */
  function dropOldest() {
    var oldest = playing.shift();
    if (!oldest) return;
    try {
      oldest.pause();
      oldest.currentTime = 0;
    } catch (error) {
      /* sin acción */
    }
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

  /** ¿Hay algún mp3 sonando ahora mismo? Lo usa el motor para no pasar
   *  de ronda antes de que el animal termine de sonar. */
  function isPlaying() {
    for (var i = 0; i < playing.length; i += 1) {
      if (!isFinished(playing[i])) return true;
    }
    return false;
  }

  /**
   * Reproduce el mp3. Devuelve true si lo intentó.
   * options.overlap === true  ->  no corta lo que ya suena (efectos cortos
   *                               disparados en ráfaga) y se limita a
   *                               MAX_OVERLAP audios a la vez.
   * Sin options, el comportamiento es el de siempre: un audio por vez.
   */
  function playSound(kind, id, onFail, options) {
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

    if (options && options.overlap === true) {
      // Efecto de ráfaga: dejamos sonar el anterior y ponemos un techo.
      pruneFinished();
      while (playing.length >= MAX_OVERLAP) dropOldest();
    } else {
      silenceOthers();
    }

    var settled = false;
    function fail() {
      if (settled) return;
      settled = true;
      forget(audio);
      callFail(onFail);
    }

    audio.onerror = fail;
    audio.volume = Math.min(1, volumeLevel());
    // Plazo de seguridad: si 'ended' nunca llega, no trabamos la ronda.
    audio.__ejDeadline = Date.now() + 8000;
    if (typeof audio.addEventListener === "function") {
      audio.addEventListener("loadedmetadata", function () {
        if (audio.duration && isFinite(audio.duration)) {
          audio.__ejDeadline = Date.now() + audio.duration * 1000 + 600;
        }
      });
    }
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
    SOUNDS: {
      animals: "assets/sounds/animals/",
      bubbles: "assets/sounds/Burbujas/",
      balloons: "assets/sounds/Globos/"
    },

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
    stopSounds: stopSounds,

    /** true mientras haya un mp3 sonando. */
    isPlaying: isPlaying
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
