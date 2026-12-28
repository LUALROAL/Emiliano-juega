/* =============================================================
   app.js — Arranque, menú, controles globales y accesibilidad
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var greetingDone = false;
  var openingGame = false;

  /* --------------------------------------------------------------- Utilidades */

  function $(id) {
    return document.getElementById(id);
  }

  function childName() {
    var name = (EJ.State.settings.childName || "").trim();
    return name || "Emiliano";
  }

  function refreshTexts() {
    var name = childName();
    var greeting = $("welcomeGreeting");
    if (greeting) greeting.textContent = "¡Hola, " + name + "! ¿Vamos a jugar?";
    var menuName = $("menuChildName");
    if (menuName) menuName.textContent = name;
    var sub = $("welcomeName");
    if (sub) sub.textContent = "Conmigo vas a aprender un montón.";
  }

  function syncSoundButtons() {
    var cfg = EJ.State.settings;
    // El parlantito miente si sólo mira masterMuted: la política de
    // Accesibilidad también deja todo en silencio.
    var effectiveMuted = !!cfg.masterMuted || !!cfg.disableSounds;
    var label = "Silenciar el sonido";
    if (cfg.disableSounds) label = "El sonido está desactivado desde Accesibilidad";
    else if (cfg.masterMuted) label = "Activar el sonido";

    document.querySelectorAll('[data-action="toggle-sound"]').forEach(function (button) {
      button.setAttribute("aria-pressed", effectiveMuted ? "false" : "true");
      button.setAttribute("aria-label", label);
      var use = button.querySelector("use");
      if (use) use.setAttribute("href", effectiveMuted ? "#i-sound-off" : "#i-sound-on");
    });
  }

  function toggleSound() {
    var s = EJ.State.settings;
    var muted = !!s.masterMuted;
    var next = muted; // si estaba silenciado, activamos
    // Este botón es del nene: toca únicamente el mute global. La preferencia
    // de Accesibilidad (disableSounds) es del adulto y no se pisa nunca.
    EJ.State.updateSettings({ masterMuted: !next });

    // updateSettings arma un objeto NUEVO: la referencia vieja queda obsoleta.
    var cfg = EJ.State.settings;

    if (!next) {
      EJ.Speech.stop();
      EJ.Audio.stopMusic();
      syncSoundButtons();
      EJ.Rewards.toast("Sonido silenciado", 1600);
      return;
    }

    EJ.Audio.syncSettings();

    // Desmutear no alcanza si Accesibilidad sigue apagando todo: no mentimos
    // con "Sonido activado" ni disparamos el chime.
    if (cfg.disableSounds) {
      syncSoundButtons();
      EJ.Rewards.toast("El sonido está desactivado desde Accesibilidad.", 2200);
      return;
    }

    if (cfg.musicEnabled) EJ.Audio.startMusic();
    if (cfg.sfxEnabled) EJ.Audio.chime();
    syncSoundButtons();
    EJ.Rewards.toast("Sonido activado", 1600);
  }

  /* ------------------------------------------------------------------ Menú */

  function renderMenu() {
    var grid = $("menuGrid");
    if (!grid) return;
    grid.innerHTML = "";

    var games = (EJ.gameList || []).slice();
    games.forEach(function (game) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "ej-game-card";
      if (game.id === "freeplay") card.classList.add("ej-game-card--free");
      card.dataset.game = game.id;
      card.style.setProperty("--card-bg", game.cardColor || "#FFFFFF");
      card.setAttribute("aria-label", game.name + ". " + (game.desc || ""));

      var html = "";
      if (game.tag) {
        html += '<span class="ej-game-card__tag">' + game.tag + "</span>";
      }
      html += '<span class="ej-game-card__art">' + (game.icon ? game.icon() : "") + "</span>";
      html += '<span class="ej-game-card__name">' + game.name + "</span>";
      html += '<span class="ej-game-card__desc">' + (game.desc || "") + "</span>";
      card.innerHTML = html;

      card.addEventListener("mouseenter", function () {
        // Vista previa sonora muy corta al pasar el mouse (solo una vez por tarjeta).
        if (card.dataset.previewed === "1") return;
        card.dataset.previewed = "1";
        EJ.Audio.click();
      });

      grid.appendChild(card);
    });
  }

  function openGameFromCard(card) {
    if (openingGame) return;
    openingGame = true;
    window.setTimeout(function () {
      openingGame = false;
    }, 700);

    var id = card.dataset.game;
    var game = EJ.Games[id];
    if (!game) return;

    card.classList.remove("anim-press");
    void card.offsetWidth;
    card.classList.add("anim-press");

    EJ.Audio.select();
    // El motor de preguntas espera a que termine esta voz antes de hablar.
    EJ.Speech.say(game.name, { interrupt: true });
    EJ.Router.openGame(id);
  }

  /* ----------------------------------------------------------- Pulsación larga */

  function bindAdultLock() {
    var holdTimer = null;
    var hintTimer = null;
    var target = null;
    var completed = false;

    function clearHold() {
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (hintTimer) {
        window.clearTimeout(hintTimer);
        hintTimer = null;
      }
      if (target) target.classList.remove("is-holding");
      target = null;
    }

    function startHold(node) {
      if (!node || holdTimer) return;
      clearHold();
      target = node;
      completed = false;
      node.classList.remove("is-holding");
      void node.offsetWidth;
      node.classList.add("is-holding");

      if (EJ.Speech && EJ.Speech.isSpeaking()) EJ.Speech.stop();
      hintTimer = window.setTimeout(function () {
        EJ.Rewards.toast("Sigue presionando para abrir los ajustes…", 2000);
      }, 1200);

      holdTimer = window.setTimeout(function () {
        completed = true;
        clearHold();
        EJ.Audio.chime();
        EJ.Router.openSettings("general");
      }, 3000);
    }

    document.addEventListener("pointerdown", function (event) {
      var node = event.target.closest && event.target.closest('[data-action="settings"]');
      if (!node) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      startHold(node);
    });

    ["pointerup", "pointercancel"].forEach(function (type) {
      document.addEventListener(type, function () {
        if (!completed) clearHold();
      });
    });

    document.addEventListener("pointerleave", function (event) {
      if (!target || completed) return;
      if (event.target === target || !target.contains(event.target)) clearHold();
    }, true);

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      var node = event.target.closest && event.target.closest('[data-action="settings"]');
      if (!node || holdTimer) return;
      event.preventDefault();
      startHold(node);
    });

    document.addEventListener("keyup", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (!completed) clearHold();
    });

    var settingsButtons = document.querySelectorAll('[data-action="settings"]');
    settingsButtons.forEach(function (node) {
      node.addEventListener("contextmenu", function (event) {
        event.preventDefault();
      });
    });
  }

  /* --------------------------------------------------------- Acciones globales */

  function bindActions() {
    document.addEventListener("click", function (event) {
      var actionNode = event.target.closest && event.target.closest("[data-action]");
      if (actionNode) {
        var action = actionNode.dataset.action;
        if (action === "settings") return; // solo por pulsación larga

        if (action === "start") {
          EJ.Audio.select();
          EJ.Router.goMenu();
          return;
        }
        if (action === "home") {
          EJ.Audio.swoosh();
          EJ.Router.goMenu();
          return;
        }
        if (action === "repeat") {
          EJ.Audio.click();
          EJ.Router.repeat();
          return;
        }
        if (action === "toggle-sound") {
          toggleSound();
          return;
        }
        if (action === "fullscreen") {
          EJ.Audio.click();
          EJ.Fullscreen.toggle();
          return;
        }
        if (action === "settings-close") {
          EJ.Audio.swoosh();
          EJ.Router.closeSettings();
          return;
        }
        if (action === "celebration-close") {
          EJ.Rewards.closeCelebration();
          return;
        }
      }

      var card = event.target.closest && event.target.closest(".ej-game-card");
      if (card) {
        openGameFromCard(card);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      var celebration = $("celebration");
      if (celebration && celebration.classList.contains("is-active")) {
        EJ.Rewards.closeCelebration();
        return;
      }
      if (EJ.Router.getCurrent() === "settings") {
        EJ.Router.closeSettings();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) EJ.Speech.stop();
    });

    window.addEventListener("beforeunload", function () {
      EJ.Speech.stop();
    });

    if (EJ.State) {
      EJ.State.on("settings", function () {
        syncSoundButtons();
        if (EJ.Cursor) EJ.Cursor.apply();
      });
    }
  }

  /* -------------------------------------------------------------------- Init */

  function initMascots() {
    var hero = $("mascotHero");
    if (hero) EJ.Mascot.mount(hero);
    var mini = $("mascotMini");
    if (mini) EJ.Mascot.mount(mini);
    EJ.Mascot.setBubble($("mascotBubble"));

    var brand = document.querySelector(".ej-brand-mark");
    if (brand) brand.innerHTML = EJ.Mascot.faceSVG();

    var menuFace = $("menuFace");
    if (menuFace) menuFace.innerHTML = EJ.Mascot.faceSVG();
  }

  function firstGreeting() {
    if (greetingDone) return;
    greetingDone = true;
    if (EJ.Router.getCurrent() !== "welcome") return;
    EJ.Mascot.say("¡Hola " + childName() + "! ¿Vamos a jugar?", { hold: 2600 });
    EJ.Mascot.wave();
  }

  function init() {
    EJ.State.load();
    EJ.State.applyBodyFlags();

    initMascots();
    EJ.Audio.init();
    EJ.Speech.init();
    EJ.Cursor.init();
    EJ.Rewards.init();
    EJ.Settings.init();
    EJ.Router.init();

    renderMenu();
    refreshTexts();
    syncSoundButtons();
    bindAdultLock();
    bindActions();
    EJ.Fullscreen.init();

    var initialFullscreen = EJ.Fullscreen.isActive();
    EJ.Fullscreen.onChange(function (active) {
      if (active === initialFullscreen) return;
      initialFullscreen = active;
      EJ.Rewards.toast(
        active ? "Pantalla completa. Presiona Escape para salir." : "Pantalla completa desactivada",
        2600
      );
    });

    // Saludo inicial: la voz necesita una interacción previa en la mayoría
    // de los navegadores, así que la disparamos con el primer gesto.
    var greeter = function () {
      document.removeEventListener("pointerdown", greeter);
      document.removeEventListener("keydown", greeter);
      window.setTimeout(firstGreeting, 220);
    };
    document.addEventListener("pointerdown", greeter);
    document.addEventListener("keydown", greeter);

    // Si el niño vuelve a la pestaña, no dejar voces colgadas.
    window.addEventListener("pageshow", function () {
      syncSoundButtons();
      EJ.Rewards.renderStars(false);
    });
  }

  EJ.App = {
    init: init,
    renderMenu: renderMenu,
    refreshTexts: refreshTexts,
    syncSoundButtons: syncSoundButtons,
    toast: function (message, duration) {
      if (EJ.Rewards) EJ.Rewards.toast(message, duration);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
