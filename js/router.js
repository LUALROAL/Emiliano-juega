/* =============================================================
   router.js — Navegación tipo SPA y ciclo de vida de los juegos
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var screens = {};
  var current = "welcome";
  var returnScreen = "menu";
  var activeGame = null;
  var activeId = null;
  var switchLock = false;

  function cacheScreens() {
    screens = {
      welcome: document.getElementById("screenWelcome"),
      menu: document.getElementById("screenMenu"),
      game: document.getElementById("screenGame"),
      settings: document.getElementById("screenSettings")
    };
  }

  function show(name) {
    if (!screens[name]) return;
    Object.keys(screens).forEach(function (key) {
      var screen = screens[key];
      if (!screen) return;
      var isActive = key === name;
      screen.classList.toggle("is-active", isActive);
      screen.setAttribute("aria-hidden", isActive ? "false" : "true");
    });
    current = name;
    document.body.dataset.screen = name;
    window.scrollTo(0, 0);
  }

  function destroyGame() {
    if (activeGame && typeof activeGame.destroy === "function") {
      try {
        activeGame.destroy();
      } catch (error) {
        console.error("[router] al cerrar el juego", error);
      }
    }
    activeGame = null;
    activeId = null;
    var stage = document.getElementById("gameStage");
    if (stage) stage.innerHTML = "";
    EJ.Speech.stop();
    EJ.Mascot.reset();
    EJ.Mascot.hideBubble();
  }

  function goWelcome() {
    destroyGame();
    show("welcome");
    if (EJ.App && EJ.App.refreshTexts) EJ.App.refreshTexts();
    var name = (EJ.State.settings.childName || "Emiliano").trim();
    EJ.Mascot.say("¡Hola " + name + "! ¿Vamos a jugar?", { hold: 2600 });
  }

  function goMenu() {
    destroyGame();
    show("menu");
    if (EJ.App && EJ.App.renderMenu) EJ.App.renderMenu();
    EJ.Mascot.say("¡Elige un juego!", { hold: 2200 });
  }

  function openGame(gameId) {
    if (switchLock) return;
    var definition = EJ.Games[gameId];
    if (!definition) {
      console.warn("[router] Juego no encontrado:", gameId);
      return;
    }
    switchLock = true;
    window.setTimeout(function () {
      switchLock = false;
    }, 450);

    destroyGame();
    EJ.Mascot.reset();

    var stage = document.getElementById("gameStage");
    var title = document.getElementById("gameTitle");
    var screen = screens.game;

    if (title) title.textContent = definition.shortName || definition.name;
    if (stage) {
      stage.innerHTML = "";
      stage.setAttribute("aria-label", definition.name);
    }
    if (screen) {
      screen.style.setProperty("--game-bg", definition.cardColor || "#FFF7E6");
      screen.style.setProperty("--game-bg-2", definition.cardColor2 || "#EAF6FF");
    }

    show("game");
    activeId = gameId;
    EJ.State.startGame(gameId);
    EJ.Rewards.renderStars(false);

    try {
      activeGame = definition.start(stage) || null;
    } catch (error) {
      console.error("[router] al iniciar el juego", error);
      activeGame = null;
      if (stage) {
        stage.innerHTML = '<p class="ej-chip">Ups, este juego no pudo empezar. Vuelve a intentarlo.</p>';
      }
    }
    EJ.Mascot.setBubble(document.getElementById("mascotBubble"));
  }

  function repeat() {
    if (activeGame && typeof activeGame.repeat === "function") {
      activeGame.repeat();
      return;
    }
    if (EJ.Speech.getLastText()) EJ.Speech.repeat();
  }

  function openSettings(tab) {
    if (current === "settings") return;
    if (current === "game") {
      destroyGame();
      returnScreen = "menu";
    } else {
      returnScreen = current;
    }
    show("settings");
    if (EJ.Settings) EJ.Settings.open(tab);
  }

  function closeSettings() {
    if (EJ.Settings) EJ.Settings.flush();
    show(returnScreen === "game" ? "menu" : returnScreen || "menu");
    if (returnScreen === "menu" || returnScreen === "game") {
      if (EJ.App && EJ.App.renderMenu) EJ.App.renderMenu();
      EJ.Mascot.say("¡Elige un juego!", { hold: 2200 });
    }
    returnScreen = "menu";
  }

  function init() {
    cacheScreens();
  }

  EJ.Router = {
    init: init,
    show: show,
    goWelcome: goWelcome,
    goMenu: goMenu,
    openGame: openGame,
    openSettings: openSettings,
    closeSettings: closeSettings,
    repeat: repeat,
    getCurrent: function () {
      return current;
    },
    getActiveGame: function () {
      return activeGame;
    },
    getActiveGameId: function () {
      return activeId;
    }
  };
})();
