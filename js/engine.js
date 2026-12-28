/* =============================================================
   engine.js — Motor reutilizable de juegos
   Incluye:
   - Utilidades compartidas.
   - Registro de juegos (tarjetas del menú).
   - Motor de preguntas "¿Dónde está...?" reutilizado por
     colores, animales, números, figuras y tamaños.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  /* -------------------------------------------------------------- Utilidades */
  var Util = {
    clamp: function (value, min, max) {
      return Math.min(max, Math.max(min, value));
    },

    randInt: function (min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    pick: function (list) {
      if (!list || !list.length) return null;
      return list[Math.floor(Math.random() * list.length)];
    },

    shuffle: function (list) {
      var copy = list.slice();
      for (var i = copy.length - 1; i > 0; i -= 1) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
      }
      return copy;
    },

    /** Elige `count` elementos únicos al azar. */
    sample: function (list, count) {
      return Util.shuffle(list).slice(0, Math.max(0, Math.min(count, list.length)));
    },

    escapeHtml: function (text) {
      return String(text === undefined || text === null ? "" : text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },

    clear: function (node) {
      while (node && node.firstChild) node.removeChild(node.firstChild);
    },

    /** Devuelve true si el usuario prefiere menos movimiento. */
    /**
     * Movimiento reducido por el sistema operativo o por "Reducir movimiento".
     * NO mira "Animaciones": ese interruptor es de la mascota y los botones,
     * no del confeti (que tiene su propio interruptor).
     */
    motionReduced: function () {
      var s = (EJ.State && EJ.State.settings) || {};
      if (s.reduceMotion) return true;
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    },

    reducedMotion: function () {
      var s = (EJ.State && EJ.State.settings) || {};
      if (s.animationsEnabled === false) return true;
      return Util.motionReduced();
    }
  };

  /* ------------------------------------------------------ Registro de juegos */
  var Games = {};
  var gameList = [];

  function registerGame(definition) {
    if (!definition || !definition.id || typeof definition.start !== "function") {
      console.warn("[motor] Juego inválido", definition);
      return;
    }
    Games[definition.id] = definition;
    var existing = gameList.findIndex(function (game) {
      return game.id === definition.id;
    });
    if (existing >= 0) gameList[existing] = definition;
    else gameList.push(definition);
    gameList.sort(function (a, b) {
      return (a.order || 50) - (b.order || 50);
    });
  }

  /* -------------------------------------------------------------- Frases base */
  var PHRASES = {
    correct: ["¡Muy bien!", "¡Excelente!", "¡Lo logró!", "¡Qué divertido!", "¡Bravo!", "¡Fantástico!"],
    wrong: ["Casi… vamos otra vez.", "Intentemos de nuevo.", "Busquemos juntos.", "Tú puedes, prueba otra vez."],
    hint: ["Mira, está aquí.", "Te muestro cuál es.", "Mira este."]
  };

  /* ------------------------------------------------------- Motor de preguntas */
  /**
   * config:
   * {
   *   gameId, stage, category,
   *   buildRound(ctx) -> { prompt, speak, sub, visual, options:[...], key },
   *   optionHTML(opt, round) -> string,
   *   optionClass(opt, round) -> string,
   *   optionStyle(opt, round) -> string,
   *   successText(opt) -> string,
   *   hintText(opt) -> string,
   *   onCorrect(opt, button, round),
   *   onWrong(opt, button, round),
   *   onHint(opt, button),
   *   onRound(round, instance),
   *   onDestroy(),
   *   advanceDelay (ms), showDots (bool)
   * }
   */
  function createQuiz(config) {
    var settings = function () {
      return EJ.State.settings;
    };

    var state = {
      destroyed: false,
      paused: false,
      locked: false,
      cooldown: false,
      errors: 0,
      round: 0,
      streak: 0,
      lastKey: null,
      current: null,
      timers: [],
      autoRepeatTimer: null,
      autoRepeatCount: 0,
      speechTimer: null,
      speechWait: 0,
      buttons: []
    };

    var root = document.createElement("div");
    root.className = "ej-quiz";

    var head = document.createElement("div");
    head.className = "ej-quiz__head";

    var promptEl = document.createElement("p");
    promptEl.className = "ej-quiz__prompt";
    promptEl.setAttribute("aria-live", "polite");

    var subEl = document.createElement("p");
    subEl.className = "ej-quiz__sub";
    subEl.hidden = true;

    var visualEl = document.createElement("div");
    visualEl.className = "ej-quiz__visual";

    var dotsEl = document.createElement("div");
    dotsEl.className = "ej-round-dots";
    dotsEl.setAttribute("aria-hidden", "true");

    var optionsEl = document.createElement("div");
    optionsEl.className = "ej-options";
    optionsEl.setAttribute("role", "group");
    optionsEl.setAttribute("aria-label", "Opciones para elegir");

    head.appendChild(promptEl);
    head.appendChild(subEl);
    head.appendChild(visualEl);
    if (config.showDots !== false) head.appendChild(dotsEl);
    root.appendChild(head);
    root.appendChild(optionsEl);
    config.stage.appendChild(root);

    function setTimer(fn, delay) {
      var id = window.setTimeout(function () {
        state.timers = state.timers.filter(function (timer) {
          return timer !== id;
        });
        if (!state.destroyed) fn();
      }, delay);
      state.timers.push(id);
      return id;
    }

    function clearTimers() {
      state.timers.forEach(function (id) {
        window.clearTimeout(id);
      });
      state.timers = [];
      if (state.autoRepeatTimer) {
        window.clearTimeout(state.autoRepeatTimer);
        state.autoRepeatTimer = null;
      }
      if (state.speechTimer) {
        window.clearTimeout(state.speechTimer);
        state.speechTimer = null;
      }
      state.speechWait = 0;
    }

    function renderDots() {
      if (config.showDots === false) return;
      Util.clear(dotsEl);
      for (var i = 0; i < 5; i += 1) {
        var dot = document.createElement("span");
        dot.className = "ej-round-dot" + (i < state.streak ? " is-done" : "");
        dotsEl.appendChild(dot);
      }
    }

    function currentPromptText() {
      if (!state.current) return "";
      return state.current.speak || state.current.prompt || "";
    }

    function speakQuestion() {
      if (!state.current) return;
      var text = currentPromptText();
      if (!text) return;
      // Si otra voz está hablando (por ejemplo el nombre del juego),
      // esperamos un momento para no cortarla.
      if (state.speechWait < 9 && EJ.Speech.isSpeaking && EJ.Speech.isSpeaking()) {
        state.speechWait += 1;
        if (state.speechTimer) window.clearTimeout(state.speechTimer);
        state.speechTimer = window.setTimeout(function () {
          state.speechTimer = null;
          speakQuestion();
        }, 240);
        return;
      }
      state.speechWait = 0;
      if (config.mascot !== false) EJ.Mascot.say(text);
      else EJ.Speech.say(text);
    }

    /**
     * Sonido real de la ronda (adivinar el animal). Se usa al empezar la
     * ronda y también cuando el nene toca "Repetir".
     * Si el mp3 falta, la voz dice la onomatopeya (round.soundText).
     */
    function playRoundSound(delay) {
      var round = state.current;
      if (!round || !round.soundToPlay) return;
      if (!EJ.Assets || typeof EJ.Assets.playSound !== "function") return;

      var fire = function () {
        if (state.destroyed || state.paused) return;
        EJ.Assets.playSound("animals", round.soundToPlay, function () {
          if (round.soundText) EJ.Speech.say(round.soundText);
        });
      };

      if (typeof delay === "number" && delay > 0) setTimer(fire, delay);
      else fire();
    }

    /* Repetición automática: empieza a los 8 segundos y después se
       espacia sola (8 → 16 → 30 → 30…). Así insiste cuando el nene se
       perdió, pero no le taladra la cabeza si se fue a jugar a otra cosa. */
    var AUTO_REPEAT_MS = 8000;
    var AUTO_REPEAT_MAX_MS = 30000;
    var AUTO_REPEAT_RETRY_MS = 1200;

    function autoRepeatDelay() {
      var step = Math.min(state.autoRepeatCount, 3);
      return Math.min(AUTO_REPEAT_MS * Math.pow(2, step), AUTO_REPEAT_MAX_MS);
    }

    function scheduleAutoRepeat(delay) {
      if (state.autoRepeatTimer) window.clearTimeout(state.autoRepeatTimer);
      state.autoRepeatTimer = null;
      if (!settings().autoRepeat || state.locked) return;

      var wait = typeof delay === "number" ? delay : autoRepeatDelay();

      state.autoRepeatTimer = window.setTimeout(function () {
        if (state.destroyed || state.paused || state.locked) return;
        if (EJ.Speech.isSpeaking()) {
          // No cortamos una frase a la mitad: reintentamos en seguida,
          // así la repetición entra apenas termina la voz.
          scheduleAutoRepeat(AUTO_REPEAT_RETRY_MS);
          return;
        }
        state.autoRepeatCount += 1;
        repeat();
        scheduleAutoRepeat();
      }, wait);
    }

    function buildButtons(round) {
      state.buttons = [];
      optionsEl.innerHTML = "";
      optionsEl.dataset.count = String(round.options.length);
      optionsEl.setAttribute("aria-label", "Opciones para elegir: " + round.options.length);

      round.options.forEach(function (opt) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "ej-option";
        if (opt.light) button.classList.add("ej-option--light");
        if (config.optionClass) {
          var extra = config.optionClass(opt, round);
          if (extra) button.className += " " + extra;
        }
        button.dataset.id = String(opt.id);
        button.setAttribute("aria-label", opt.ariaLabel || opt.label || "Opción");
        if (config.optionStyle) {
          var style = config.optionStyle(opt, round);
          if (style) button.style.cssText += style;
        } else if (opt.bg) {
          button.style.setProperty("--opt-bg", opt.bg);
          if (opt.ink) button.style.setProperty("--opt-ink", opt.ink);
        }
        button.innerHTML =
          (config.optionHTML && config.optionHTML(opt, round)) ||
          '<span class="ej-option__label">' + Util.escapeHtml(opt.label) + "</span>";
        button.addEventListener("click", function () {
          handleAnswer(button, opt);
        });
        optionsEl.appendChild(button);
        state.buttons.push(button);
      });
    }

    function nextRound() {
      if (state.destroyed) return;
      clearTimers();
      state.paused = false;
      state.locked = false;
      state.cooldown = false;
      state.errors = 0;
      state.round += 1;
      state.speechWait = 0;

      var round = null;
      var attempts = 0;
      do {
        round = config.buildRound({
          round: state.round,
          previous: state.lastKey,
          difficulty: settings().difficulty
        });
        attempts += 1;
      } while (
        round &&
        round.key &&
        state.lastKey &&
        String(round.key) === String(state.lastKey) &&
        attempts < 18
      );

      if (!round || !round.options || !round.options.length) {
        console.warn("[motor] Ronda inválida en", config.gameId);
        return;
      }

      state.current = round;
      state.autoRepeatCount = 0;
      state.lastKey = round.key || round.prompt;
      promptEl.textContent = round.prompt || "";

      if (round.sub) {
        subEl.textContent = round.sub;
        subEl.hidden = false;
      } else {
        subEl.textContent = "";
        subEl.hidden = true;
      }

      visualEl.innerHTML = round.visual || "";
      visualEl.hidden = !round.visual;
      if (state.streak >= 5) state.streak = 0;
      renderDots();
      buildButtons(round);

      if (config.onRound) {
        try {
          config.onRound(round, instance);
        } catch (error) {
          console.error("[motor] onRound", error);
        }
      }

      if (state.round === 1) {
        // Deja terminar la transición y la voz del nombre del juego.
        if (state.speechTimer) window.clearTimeout(state.speechTimer);
        state.speechTimer = window.setTimeout(function () {
          state.speechTimer = null;
          if (!state.destroyed) speakQuestion();
        }, 420);
      } else {
        speakQuestion();
      }
      scheduleAutoRepeat();

      // Enganche opcional: sonido real de la ronda (adiviná el animal).
      // Va después de la pregunta, para que la voz y el audio no se pisen.
      playRoundSound(760);
    }

    function showHint(announce) {
      if (!state.current) return;
      var correct = state.current.options.filter(function (opt) {
        return opt.correct;
      })[0];
      if (!correct) return;

      var button = state.buttons.find(function (node) {
        return node.dataset.id === String(correct.id);
      });
      if (button) {
        button.classList.remove("is-dimmed");
        button.classList.add("is-hint");
      }

      if (announce !== false) {
        var text =
          (config.hintText && config.hintText(correct)) ||
          Util.pick(PHRASES.hint) + " " + (correct.label ? "Es " + correct.label + "." : "");
        EJ.Mascot.say(text);
      }

      if (config.onHint) config.onHint(correct, button);
    }

    function successMessage(opt) {
      var base = (config.successText && config.successText(opt)) || Util.pick(PHRASES.correct);
      return base;
    }

    /**
     * Sonido real de la opción acertada (si el juego lo trae en opt.sound).
     * Espera a que termine la frase de felicitación, pero nunca más allá
     * de LIMIT: el audio tiene que sonar antes de la próxima ronda.
     */
    function playOptionSound(opt) {
      if (!opt || !opt.sound) return;
      if (!EJ.Assets || typeof EJ.Assets.playSound !== "function") return;

      var STEP = 240;
      var LIMIT = 1400;
      var waited = 0;

      function attempt() {
        if (state.destroyed) return;
        var speaking = !!(EJ.Speech && typeof EJ.Speech.isSpeaking === "function" && EJ.Speech.isSpeaking());
        if (speaking && waited < LIMIT) {
          waited += STEP;
          setTimer(attempt, STEP);
          return;
        }
        EJ.Assets.playSound("animals", opt.sound, null);
      }

      setTimer(attempt, STEP);
    }

    function handleCorrect(opt, button) {
      state.locked = true;
      var delay = config.advanceDelay || settings().answerDelay || 1600;

      state.buttons.forEach(function (node) {
        node.disabled = true;
        if (node !== button) node.classList.add("is-dimmed");
      });
      button.classList.remove("is-hint");
      button.classList.add("is-correct");
      if (!Util.reducedMotion()) {
        button.classList.add("anim-correct");
      }
      button.setAttribute("aria-pressed", "true");

      state.streak = Math.min(5, state.streak + 1);
      renderDots();

      EJ.Audio.correct();
      EJ.State.recordCorrect(config.gameId, config.category || null, opt.id);
      EJ.Rewards.addStar(config.gameId, { element: button });

      var message = successMessage(opt);
      EJ.Mascot.say(message, { mood: "happy" });

      if (config.onCorrect) {
        try {
          config.onCorrect(opt, button, state.current);
        } catch (error) {
          console.error("[motor] onCorrect", error);
        }
      }

      // Enganche opcional: sonido real del animal recién acertado.
      playOptionSound(opt);

      // La respuesta se queda en pantalla hasta que terminan la voz y el
      // sonido, y como mínimo el tiempo configurado. Antes avanzaba a los
      // 1,6 s y se comía la explicación a la mitad.
      var MIN_SHOW = delay;
      var MAX_WAIT = 12000;
      var STEP = 200;
      var waited = 0;

      function stillTalking() {
        if (EJ.Speech && typeof EJ.Speech.isSpeaking === "function" && EJ.Speech.isSpeaking()) {
          return true;
        }
        if (EJ.Assets && typeof EJ.Assets.isPlaying === "function" && EJ.Assets.isPlaying()) {
          return true;
        }
        return false;
      }

      var advance = function () {
        if (state.destroyed) return;
        if (EJ.Rewards.isCelebrating && EJ.Rewards.isCelebrating()) {
          setTimer(advance, 700);
          return;
        }
        nextRound();
      };

      var waitAndAdvance = function () {
        if (state.destroyed) return;
        waited += STEP;
        if (waited < MIN_SHOW) {
          setTimer(waitAndAdvance, STEP);
          return;
        }
        // El tope evita quedarse trabado si la voz nunca avisa que terminó.
        if (stillTalking() && waited < MAX_WAIT) {
          setTimer(waitAndAdvance, STEP);
          return;
        }
        advance();
      };

      setTimer(waitAndAdvance, STEP);
    }

    function handleWrong(opt, button) {
      if (state.cooldown) return;
      state.cooldown = true;
      state.errors += 1;
      button.classList.add("is-wrong");
      EJ.Audio.click();
      window.setTimeout(function () {
        button.classList.remove("is-wrong");
      }, 560);
      window.setTimeout(function () {
        state.cooldown = false;
      }, 480);

      var message = Util.pick(PHRASES.wrong);
      if (settings().visualHints !== false && state.errors >= (settings().errorsBeforeHint || 2)) {
        window.setTimeout(function () {
          showHint(true);
        }, 620);
      } else {
        EJ.Mascot.say(message);
      }

      if (config.onWrong) {
        try {
          config.onWrong(opt, button, state.current);
        } catch (error) {
          console.error("[motor] onWrong", error);
        }
      }
    }

    function handleAnswer(button, opt) {
      if (state.destroyed || state.paused || state.locked) return;
      // El nene interactuó: la próxima repetición vuelve a empezar en 8 s.
      state.autoRepeatCount = 0;
      if (opt.correct) handleCorrect(opt, button);
      else handleWrong(opt, button);
    }

    function repeat() {
      if (!state.current) return;
      // En el modo "El sonido" la pregunta ES el sonido del animal:
      // repetir tiene que volver a reproducirlo, no sólo hablar.
      speakQuestion();
      playRoundSound(0);
    }

    var instance = {
      gameId: config.gameId,
      start: function () {
        nextRound();
        return instance;
      },
      nextRound: nextRound,
      handleAnswer: function (id) {
        var opt = state.current
          ? state.current.options.filter(function (o) {
              return String(o.id) === String(id);
            })[0]
          : null;
        if (!opt) return;
        var button = state.buttons.find(function (node) {
          return node.dataset.id === String(id);
        });
        if (button) handleAnswer(button, opt);
      },
      showHint: function () {
        showHint(true);
      },
      repeat: repeat,
      pause: function () {
        state.paused = true;
        clearTimers();
        EJ.Speech.stop();
      },
      resume: function () {
        state.paused = false;
        repeat();
        scheduleAutoRepeat();
      },
      destroy: function () {
        if (state.destroyed) return;
        state.destroyed = true;
        clearTimers();
        EJ.Speech.stop();
        if (EJ.Assets && typeof EJ.Assets.stopSounds === "function") EJ.Assets.stopSounds();
        root.remove();
        if (config.onDestroy) config.onDestroy();
      },
      getCurrent: function () {
        return state.current;
      }
    };

    return instance;
  }

  EJ.Util = Util;
  EJ.PHRASES = PHRASES;
  EJ.Engine = {
    createQuiz: createQuiz,
    reducedMotion: Util.reducedMotion
  };
  EJ.Games = Games;
  EJ.gameList = gameList;
  EJ.registerGame = registerGame;
})();
