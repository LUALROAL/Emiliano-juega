/* =============================================================
   audio.js — Sonidos sintetizados con Web Audio API
   Nada de archivos externos: todo se genera en el navegador.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var ctx = null;
  var master = null;
  var musicBus = null;
  var musicTimer = null;
  var musicStep = 0;
  var unlocked = false;
  var noiseBuffer = null;

  var NOTE = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
    C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760.0
  };

  function settings() {
    return (EJ.State && EJ.State.settings) || {};
  }

  function soundAllowed() {
    var s = settings();
    return !!s.sfxEnabled && !s.disableSounds && !s.masterMuted;
  }

  function volume() {
    var s = settings();
    var base = typeof s.sfxVolume === "number" ? s.sfxVolume : 0.6;
    return s.masterMuted ? 0 : base;
  }

  function createContext() {
    if (ctx) return ctx;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      ctx = new Ctx();
      master = ctx.createGain();
      master.gain.value = volume() * 0.9;
      master.connect(ctx.destination);
      musicBus = ctx.createGain();
      musicBus.gain.value = 0;
      musicBus.connect(master);
      noiseBuffer = makeNoise(1.2);
    } catch (error) {
      ctx = null;
    }
    return ctx;
  }

  function makeNoise(seconds) {
    if (!ctx) return null;
    var length = Math.floor(ctx.sampleRate * seconds);
    var buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function unlock() {
    var c = createContext();
    if (!c) return;
    if (c.state === "suspended") c.resume();
    unlocked = true;
  }

  function now() {
    return ctx ? ctx.currentTime : 0;
  }

  /**
   * Tono suave con envolvente (sin clics ni picos de volumen).
   */
  function tone(options) {
    if (!ctx) return;
    var opts = options || {};
    var freq = opts.freq || 440;
    var dur = opts.dur || 0.2;
    var type = opts.type || "sine";
    var gainValue = opts.gain === undefined ? 0.22 : opts.gain;
    var when = now() + (opts.when || 0);
    var attack = opts.attack === undefined ? 0.012 : opts.attack;
    var release = opts.release === undefined ? Math.max(0.04, dur * 0.55) : opts.release;

    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, when);
    if (opts.slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, opts.slideTo), when + dur);
    }
    filter.type = "lowpass";
    filter.frequency.value = opts.cutoff || 3200;
    filter.Q.value = 0.4;

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, gainValue), when + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(opts.bus || master);
    osc.start(when);
    osc.stop(when + release + 0.06);

    osc.onended = function () {
      try {
        osc.disconnect();
        filter.disconnect();
        gain.disconnect();
      } catch (error) {
        /* sin acción */
      }
    };
  }

  function noiseHit(options) {
    if (!ctx || !noiseBuffer) return;
    var opts = options || {};
    var dur = opts.dur || 0.12;
    var when = now() + (opts.when || 0);
    var source = ctx.createBufferSource();
    var filter = ctx.createBiquadFilter();
    var gain = ctx.createGain();

    source.buffer = noiseBuffer;
    source.playbackRate.value = opts.rate || 1;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(opts.freq || 900, when);
    if (opts.slideTo) filter.frequency.exponentialRampToValueAtTime(opts.slideTo, when + dur);
    filter.Q.value = opts.q || 1.2;

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, opts.gain || 0.14), when + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    source.start(when);
    source.stop(when + dur + 0.05);
    source.onended = function () {
      try {
        source.disconnect();
        filter.disconnect();
        gain.disconnect();
      } catch (error) {
        /* sin acción */
      }
    };
  }

  /* --------------------------------------------------------- Efectos públicos */

  function click() {
    if (!soundAllowed()) return;
    unlock();
    tone({ freq: NOTE.E5, dur: 0.08, type: "triangle", gain: 0.1 });
  }

  function select() {
    if (!soundAllowed()) return;
    unlock();
    tone({ freq: NOTE.C5, dur: 0.1, type: "triangle", gain: 0.12 });
    tone({ freq: NOTE.G5, dur: 0.14, type: "sine", gain: 0.09, when: 0.06 });
  }

  function correct() {
    if (!soundAllowed()) return;
    unlock();
    var melody = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6];
    melody.forEach(function (freq, index) {
      tone({
        freq: freq,
        dur: 0.24,
        type: "triangle",
        gain: 0.16,
        when: index * 0.085,
        release: 0.3
      });
    });
  }

  function celebrate() {
    if (!soundAllowed()) return;
    unlock();
    var melody = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.G5, NOTE.C6, NOTE.E6];
    melody.forEach(function (freq, index) {
      tone({
        freq: freq,
        dur: 0.26,
        type: index % 2 === 0 ? "triangle" : "sine",
        gain: 0.15,
        when: index * 0.11,
        release: 0.32
      });
    });
    for (var i = 0; i < 5; i += 1) {
      tone({
        freq: NOTE.A5 * (1 + i * 0.06),
        dur: 0.16,
        type: "sine",
        gain: 0.06,
        when: 0.5 + i * 0.09
      });
    }
  }

  function pop() {
    if (!soundAllowed()) return;
    unlock();
    tone({ freq: 780, slideTo: 210, dur: 0.13, type: "sine", gain: 0.16, cutoff: 2200 });
    noiseHit({ freq: 1500, slideTo: 600, dur: 0.09, gain: 0.06, q: 0.8 });
  }

  function balloon() {
    if (!soundAllowed()) return;
    unlock();
    noiseHit({ freq: 900, slideTo: 260, dur: 0.14, gain: 0.1, q: 0.7 });
    tone({ freq: 520, slideTo: 180, dur: 0.16, type: "triangle", gain: 0.12 });
  }

  function swoosh() {
    if (!soundAllowed()) return;
    unlock();
    noiseHit({ freq: 700, slideTo: 1500, dur: 0.2, gain: 0.05, q: 0.9 });
  }

  function star() {
    if (!soundAllowed()) return;
    unlock();
    tone({ freq: NOTE.C6, dur: 0.18, type: "sine", gain: 0.08, when: 0 });
    tone({ freq: NOTE.E6, dur: 0.2, type: "sine", gain: 0.06, when: 0.07 });
  }

  function note(freq, duration) {
    if (!soundAllowed()) return;
    unlock();
    tone({
      freq: freq || NOTE.C5,
      dur: duration || 0.55,
      type: "triangle",
      gain: 0.2,
      attack: 0.008,
      release: 0.6,
      cutoff: 5200
    });
    tone({
      freq: (freq || NOTE.C5) * 2,
      dur: Math.min(0.35, duration || 0.5),
      type: "sine",
      gain: 0.05,
      release: 0.4
    });
  }

  function chime() {
    if (!soundAllowed()) return;
    unlock();
    tone({ freq: NOTE.G4, dur: 0.14, type: "sine", gain: 0.08 });
    tone({ freq: NOTE.B4, dur: 0.16, type: "sine", gain: 0.07, when: 0.1 });
    tone({ freq: NOTE.D5, dur: 0.2, type: "sine", gain: 0.06, when: 0.2 });
  }

  /* ------------------------------------------------------------- Música suave */

  var MUSIC_SEQUENCE = [
    NOTE.C5, NOTE.E5, NOTE.G5, NOTE.A5, NOTE.G5, NOTE.E5,
    NOTE.D5, NOTE.G5, NOTE.E5, NOTE.C5, NOTE.A4, NOTE.C5
  ];

  function startMusic() {
    var s = settings();
    if (!s.musicEnabled || s.masterMuted || s.disableSounds) return;
    var c = createContext();
    if (!c) return;
    unlock();
    if (c.state === "suspended") c.resume();
    if (musicTimer) return;
    musicStep = 0;
    musicBus.gain.cancelScheduledValues(now());
    musicBus.gain.setValueAtTime(0.0001, now());
    musicBus.gain.linearRampToValueAtTime(0.5, now() + 1.2);

    musicTimer = window.setInterval(function () {
      if (!ctx || !settings().musicEnabled) return;
      var freq = MUSIC_SEQUENCE[musicStep % MUSIC_SEQUENCE.length];
      var octave = musicStep % 4 === 3 ? 0.5 : 1;
      tone({
        freq: freq * octave,
        dur: 0.7,
        type: "sine",
        gain: 0.05,
        attack: 0.05,
        release: 0.8,
        bus: musicBus,
        cutoff: 2000
      });
      if (musicStep % 6 === 0) {
        tone({
          freq: freq / 2,
          dur: 1.2,
          type: "triangle",
          gain: 0.03,
          attack: 0.15,
          release: 1.2,
          bus: musicBus
        });
      }
      musicStep += 1;
    }, 460);
  }

  function stopMusic() {
    if (musicTimer) {
      window.clearInterval(musicTimer);
      musicTimer = null;
    }
    if (musicBus && ctx) {
      try {
        musicBus.gain.cancelScheduledValues(now());
        musicBus.gain.setValueAtTime(musicBus.gain.value || 0.0001, now());
        musicBus.gain.linearRampToValueAtTime(0.0001, now() + 0.4);
      } catch (error) {
        /* sin acción */
      }
    }
  }

  function syncSettings() {
    if (!ctx) return;
    var s = settings();
    var target = s.masterMuted || s.disableSounds
      ? 0
      : (typeof s.sfxVolume === "number" ? s.sfxVolume : 0.6) * 0.9;
    try {
      master.gain.setTargetAtTime(target, now(), 0.05);
    } catch (error) {
      master.gain.value = target;
    }
    if (s.musicEnabled && !s.disableSounds && !s.masterMuted) startMusic();
    else stopMusic();
  }

  function stopAll() {
    stopMusic();
  }

  function isUnlocked() {
    return !!ctx && ctx.state === "running";
  }

  // Desbloqueo de audio en la primera interacción (política de autoplay).
  function attachUnlock() {
    var handler = function () {
      unlock();
      window.removeEventListener("pointerdown", handler, true);
      window.removeEventListener("keydown", handler, true);
    };
    window.addEventListener("pointerdown", handler, true);
    window.addEventListener("keydown", handler, true);
  }

  EJ.Audio = {
    NOTE: NOTE,
    init: function () {
      createContext();
      attachUnlock();
      if (settings().musicEnabled) {
        // La música arranca realmente tras la primera interacción.
        var once = function () {
          startMusic();
          window.removeEventListener("pointerdown", once);
        };
        window.addEventListener("pointerdown", once);
      }
      if (EJ.State) {
        EJ.State.on("settings", function () {
          syncSettings();
        });
      }
    },
    unlock: unlock,
    isUnlocked: isUnlocked,
    click: click,
    select: select,
    correct: correct,
    celebrate: celebrate,
    pop: pop,
    balloon: balloon,
    swoosh: swoosh,
    star: star,
    chime: chime,
    note: note,
    tone: tone,
    noiseHit: noiseHit,
    startMusic: startMusic,
    stopMusic: stopMusic,
    stopAll: stopAll,
    syncSettings: syncSettings
  };
})();
