/* =============================================================
   speech.js — Narración con Web Speech API
   Prioriza voces locales en español (es-CO, es-MX, es-*).
   Si el navegador no soporta voz, la app sigue funcionando:
   todas las instrucciones también se muestran en pantalla.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var synth = window.speechSynthesis || null;
  var voices = [];
  var chosenVoice = null;
  var lastText = "";
  var speaking = false;
  var pendingTimer = null;
  var listeners = [];

  var PREFERRED = [
    "es-CO", "es-MX", "es-US", "es-419", "es-ES", "es-AR", "es-CL", "es-PE", "es-VE"
  ];

  /* Parámetros de la narración. Elegidos a oído: velocidad natural (1.00)
     y un tono apenas más alegre que el normal (1.15), sin llegar al tono
     agudo que hacía sonar la voz robótica o caricaturesca. */
  var VOICE_DEFAULTS = {
    rate: 1,
    pitch: 1.15
  };

  function supported() {
    return !!synth && typeof window.SpeechSynthesisUtterance === "function";
  }

  function refreshVoices() {
    if (!synth) return;
    try {
      voices = synth.getVoices() || [];
    } catch (error) {
      voices = [];
    }
    chosenVoice = pickVoice(voices);
    listeners.forEach(function (fn) {
      try {
        fn(voices, chosenVoice);
      } catch (error) {
        /* sin acción */
      }
    });
  }

  function pickVoice(list) {
    if (!list || !list.length) return null;

    var spanish = list.filter(function (voice) {
      return /^es/i.test(voice.lang || "");
    });
    var pool = spanish.length ? spanish : list;

    // 1) Coincidencia exacta con el orden de preferencia.
    for (var i = 0; i < PREFERRED.length; i += 1) {
      var match = pool.filter(function (voice) {
        return (voice.lang || "").toLowerCase().indexOf(PREFERRED[i].toLowerCase()) === 0;
      });
      var localMatch = match.filter(function (voice) {
        return voice.localService;
      });
      if (localMatch.length) return localMatch[0];
      if (match.length) return match[0];
    }

    // 2) Cualquier voz en español, prefiriendo las locales.
    if (spanish.length) {
      var localSpanish = spanish.filter(function (voice) {
        return voice.localService;
      });
      return localSpanish[0] || spanish[0];
    }

    // 3) Cualquier voz disponible.
    return pool[0] || null;
  }

  function settings() {
    return (EJ.State && EJ.State.settings) || {};
  }

  function cancel() {
    if (pendingTimer) {
      window.clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    if (!synth) return;
    try {
      synth.cancel();
    } catch (error) {
      /* sin acción */
    }
    speaking = false;
  }

  /**
   * Narra un texto. Por defecto interrumpe lo anterior para que
   * nunca se acumulen instrucciones.
   */
  function say(text, options) {
    if (!text) return false;
    var opts = options || {};
    var s = settings();
    lastText = String(text);

    if (!supported()) return false;
    if (s.voiceEnabled === false && !opts.force) return false;
    if (s.disableSounds && !opts.force) return false;
    if (s.masterMuted && !opts.force) return false;

    var volume = typeof s.voiceVolume === "number" ? s.voiceVolume : 1;
    if (opts.volume !== undefined) volume = Math.max(0, Math.min(1, opts.volume));
    if (volume <= 0.01 && !opts.force) {
      cancel();
      return false;
    }

    if (opts.interrupt !== false) cancel();

    var utterance = new window.SpeechSynthesisUtterance(String(text));
    utterance.lang = (chosenVoice && chosenVoice.lang) || "es-CO";
    utterance.rate = opts.rate !== undefined ? opts.rate : VOICE_DEFAULTS.rate;
    utterance.pitch = opts.pitch !== undefined ? opts.pitch : VOICE_DEFAULTS.pitch;
    // El volumen sale del ajuste "Volumen de la narración" del panel, así
    // el adulto lo puede bajar. El 1.0 es el valor por defecto.
    utterance.volume = volume;
    if (chosenVoice) utterance.voice = chosenVoice;

    utterance.onstart = function () {
      speaking = true;
    };
    utterance.onend = function () {
      speaking = false;
    };
    utterance.onerror = function () {
      speaking = false;
    };

    // Pequeña espera: Chrome ignora speak() inmediatamente después de cancel().
    pendingTimer = window.setTimeout(function () {
      pendingTimer = null;
      if (!supported()) return;
      try {
        if (synth.paused) synth.resume();
        synth.speak(utterance);
        speaking = true;
      } catch (error) {
        speaking = false;
      }
    }, opts.delay !== undefined ? opts.delay : 40);

    return true;
  }

  function repeat() {
    if (!lastText) return false;
    say(lastText, { interrupt: true });
    return true;
  }

  function init() {
    if (!supported()) return;
    refreshVoices();
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", refreshVoices);
    } else {
      synth.onvoiceschanged = refreshVoices;
    }
    // Algunos navegadores cargan las voces más tarde.
    window.setTimeout(refreshVoices, 300);
    window.setTimeout(refreshVoices, 1200);
    window.setTimeout(refreshVoices, 2600);

    // Si la app pasa a segundo plano, detener la voz.
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancel();
    });

    if (EJ.State) {
      EJ.State.on("settings", function (state) {
        if (!state.voiceEnabled || state.disableSounds || state.masterMuted) cancel();
      });
    }
  }

  EJ.Speech = {
    init: init,
    supported: supported,
    say: say,
    repeat: repeat,
    stop: cancel,
    cancel: cancel,
    onVoices: function (fn) {
      listeners.push(fn);
      if (voices.length) fn(voices, chosenVoice);
    },
    getVoices: function () {
      return voices.slice();
    },
    getVoice: function () {
      return chosenVoice;
    },
    getVoiceLabel: function () {
      if (!supported()) return "No disponible";
      if (!chosenVoice) return voices.length ? "Voz del sistema" : "Cargando voces…";
      return chosenVoice.name + " (" + chosenVoice.lang + ")";
    },
    isSpeaking: function () {
      return speaking;
    },
    getLastText: function () {
      return lastText;
    }
  };

  // Carga temprana de voces.
  if (supported()) {
    refreshVoices();
  }
})();
