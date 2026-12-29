/* =============================================================
   games/piano.js — Juego 8: Piano infantil
   Teclas gigantes de colores con notas sintetizadas y un modo
   de imitación amable, sin castigos ni melodías comerciales.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var KEY_COUNTS = [3, 5, 8];
  var COUNT_WORDS = { 3: "tres", 5: "cinco", 8: "ocho" };

  /* Do Re Mi Fa Sol La Si Do (la octava sube una nota). */
  var KEYS = [
    { label: "Do", note: "C4", color: "#F44336", deep: "#B71C1C" },
    { label: "Re", note: "D4", color: "#FB8C00", deep: "#E65100" },
    { label: "Mi", note: "E4", color: "#FDD835", deep: "#F9A825", light: true },
    { label: "Fa", note: "F4", color: "#66BB6A", deep: "#2E7D32" },
    { label: "Sol", note: "G4", color: "#26C6DA", deep: "#00838F" },
    { label: "La", note: "A4", color: "#42A5F5", deep: "#1565C0" },
    { label: "Si", note: "B4", color: "#AB47BC", deep: "#6A1B9A" },
    { label: "Do", note: "C5", color: "#F06292", deep: "#AD1457" }
  ];

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<rect x="8" y="24" width="114" height="70" rx="18" fill="#B2EBF2" stroke="#22406B" stroke-width="5"/>' +
      '<rect x="17" y="50" width="96" height="36" rx="9" fill="#FFFFFF" stroke="#22406B" stroke-width="4"/>' +
      '<rect x="21" y="54" width="15" height="28" rx="4" fill="#F44336"/>' +
      '<rect x="40" y="54" width="15" height="28" rx="4" fill="#FB8C00"/>' +
      '<rect x="59" y="54" width="15" height="28" rx="4" fill="#FDD835"/>' +
      '<rect x="78" y="54" width="15" height="28" rx="4" fill="#66BB6A"/>' +
      '<rect x="97" y="54" width="15" height="28" rx="4" fill="#42A5F5"/>' +
      '<path d="M99 16c0-6 6-9 10-11" fill="none" stroke="#22406B" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="96" cy="17" r="6" fill="#FFC107" stroke="#22406B" stroke-width="3"/>' +
      '<path d="M117 31c0-4 4-6 6-8" fill="none" stroke="#22406B" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="115" cy="32" r="4.6" fill="#F06292" stroke="#22406B" stroke-width="2.6"/>' +
      "</svg>"
    );
  }

  EJ.registerGame({
    id: "piano",
    name: "Piano",
    desc: "Toca y canta",
    order: 80,
    cardColor: "#E0F7F4",
    tag: "Música",
    icon: icon,
    start: function (stage) {
      var destroyed = false;
      var timers = [];
      var pulseTimers = {};
      var keys = [];
      var keyCount = 3;
      var mode = "free";
      var target = -1;
      var judging = false;
      var retryTimer = 0;
      var advanceTimer = 0;
      var targetTimer = 0;
      var rootEl = null;
      var pianoEl = null;
      var promptEl = null;
      var subEl = null;
      var modeBtn = null;
      var countBtns = [];


      function later(fn, delay) {
        var id = window.setTimeout(function () {
          timers = timers.filter(function (timer) {
            return timer !== id;
          });
          if (!destroyed) fn();
        }, delay);
        timers.push(id);
        return id;
      }

      function clearAllTimers() {
        timers.forEach(function (id) {
          window.clearTimeout(id);
        });
        timers = [];
        retryTimer = 0;
        advanceTimer = 0;
        targetTimer = 0;
        Object.keys(pulseTimers).forEach(function (key) {
          window.clearTimeout(pulseTimers[key]);
        });
        pulseTimers = {};
      }

      function clearAdvance() {
        if (!advanceTimer) return;
        window.clearTimeout(advanceTimer);
        timers = timers.filter(function (timer) {
          return timer !== advanceTimer;
        });
        advanceTimer = 0;
      }

      function clearTargetNote() {
        if (!targetTimer) return;
        window.clearTimeout(targetTimer);
        timers = timers.filter(function (timer) {
          return timer !== targetTimer;
        });
        targetTimer = 0;
      }

      function clearRetry() {
        if (!retryTimer) return;
        window.clearTimeout(retryTimer);
        timers = timers.filter(function (timer) {
          return timer !== retryTimer;
        });
        retryTimer = 0;
      }

      function keyFreq(index) {
        var noteName = KEYS[index] ? KEYS[index].note : "C4";
        var table = (EJ.Audio && EJ.Audio.NOTE) || {};
        return table[noteName] || 440;
      }

      function pulse(index) {
        var button = keys[index];
        if (!button) return;
        if (pulseTimers[index]) window.clearTimeout(pulseTimers[index]);
        button.classList.remove("is-down");
        void button.offsetWidth;
        button.classList.add("is-down");
        pulseTimers[index] = window.setTimeout(function () {
          delete pulseTimers[index];
          button.classList.remove("is-down");
        }, 160);
      }

      function clearTips() {
        keys.forEach(function (button) {
          button.classList.remove("is-tip");
        });
      }

      function updatePrompt() {
        if (!promptEl) return;
        if (mode === "copy") {
          promptEl.textContent = "Toca la tecla que brilla";
          subEl.textContent = "Escucha la nota y búscala";
        } else {
          promptEl.textContent = "Toca las teclas de colores";
          subEl.textContent = "Cada tecla tiene su sonido";
        }
      }

      function updateToolbar() {
        if (modeBtn) {
          modeBtn.textContent = mode === "copy" ? "Imitar" : "Tocar libre";
          modeBtn.classList.toggle("is-active", mode === "copy");
          modeBtn.setAttribute("aria-pressed", mode === "copy" ? "true" : "false");
          modeBtn.setAttribute(
            "aria-label",
            mode === "copy" ? "Dejar el juego de imitación y tocar libremente" : "Jugar a imitar las notas"
          );
        }
        countBtns.forEach(function (item) {
          var active = Number(item.button.dataset.count) === keyCount;
          item.button.classList.toggle("is-active", active);
          item.button.setAttribute("aria-pressed", active ? "true" : "false");
        });
      }

      function buildKeys() {
        Util.clear(pianoEl);
        keys = [];
        KEYS.slice(0, keyCount).forEach(function (def, index) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "ej-key";
          button.style.setProperty("--key-color", def.color);
          button.style.setProperty("--key-color-deep", def.deep);
          button.setAttribute("aria-label", "Tecla " + def.label);
          var noteStyle = def.light
            ? ' style="color:#4A3A00;text-shadow:0 2px 0 rgba(255,255,255,0.5);"'
            : "";
          button.innerHTML =
            '<span class="ej-key__spark" aria-hidden="true">♪</span>' +
            '<span class="ej-key__note" aria-hidden="true"' + noteStyle + ">" +
            Util.escapeHtml(def.label) +
            "</span>";
          button.addEventListener("click", function () {
            pressKey(index);
          });
          keys.push(button);
          pianoEl.appendChild(button);
        });
      }

      function playKey(index) {
        EJ.Audio.note(keyFreq(index), 0.6);
      }

      function newTarget(announce) {
        if (mode !== "copy" || !keys.length || destroyed) return;
        clearRetry();
        var pool = [];
        for (var i = 0; i < keys.length; i += 1) {
          if (i !== target) pool.push(i);
        }
        target = Util.pick(pool.length ? pool : [0]);
        clearTips();
        if (keys[target]) keys[target].classList.add("is-tip");
        updatePrompt();

        if (announce) {
          EJ.Mascot.say("Escucha esta nota. Toca la tecla que brilla.");
        }
        clearTargetNote();
        targetTimer = later(function () {
          targetTimer = 0;
          if (mode === "copy" && target >= 0) EJ.Audio.note(keyFreq(target), 0.7);
        }, announce ? 950 : 260);
      }

      function celebrateCorrect(index) {
        judging = true;
        clearRetry();
        clearTargetNote();
        EJ.Audio.chime();
        EJ.Mascot.say("¡Muy bien! Esa era.", { mood: "happy", hold: 2200 });
        EJ.Rewards.addStar("piano", { element: keys[index] });
        clearAdvance();
        advanceTimer = later(function () {
          advanceTimer = 0;
          judging = false;
          newTarget(true);
        }, 1550);
      }

      function tryAgain(index) {
        if (index !== target) {
          clearRetry();
          EJ.Mascot.say("Esa es otra. Escucha otra vez.", { hold: 2600 });
          retryTimer = later(function () {
            retryTimer = 0;
            if (mode !== "copy" || target < 0) return;
            pulse(target);
            EJ.Audio.note(keyFreq(target), 0.7);
          }, 1050);
          return;
        }
        celebrateCorrect(index);
      }

      function pressKey(index) {
        if (destroyed) return;
        pulse(index);
        playKey(index);
        if (mode !== "copy" || judging) return;
        if (target < 0) {
          newTarget(true);
          return;
        }
        tryAgain(index);
      }

      function setMode(next) {
        mode = next === "copy" ? "copy" : "free";
        target = -1;
        judging = false;
        clearRetry();
        clearAdvance();
        clearTargetNote();
        clearTips();
        updateToolbar();
        updatePrompt();
        if (mode === "copy") {
          newTarget(true);
        } else {
          EJ.Mascot.say("Ahora, toca las teclas que quieras.");
        }
      }

      function setCount(next) {
        if (KEY_COUNTS.indexOf(next) === -1) return;
        keyCount = next;
        target = -1;
        judging = false;
        clearRetry();
        clearAdvance();
        clearTargetNote();
        Object.keys(pulseTimers).forEach(function (key) {
          window.clearTimeout(pulseTimers[key]);
        });
        pulseTimers = {};
        buildKeys();
        updateToolbar();
        updatePrompt();
        if (mode === "copy") {
          newTarget(true);
        } else {
          EJ.Mascot.say("Ahora, hay " + COUNT_WORDS[keyCount] + " teclas.", { hold: 2000 });
        }
      }

      function buildToolbar() {
        var bar = document.createElement("div");
        bar.className = "ej-play-toolbar ej-colors-toolbar";

        var hint = document.createElement("span");
        hint.className = "ej-chip";
        hint.textContent = "Teclas";
        bar.appendChild(hint);

        countBtns = KEY_COUNTS.map(function (count) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "ej-mini-btn ej-chip--count";
          button.dataset.count = String(count);
          button.textContent = String(count);
          button.setAttribute("aria-label", COUNT_WORDS[count] + " teclas");
          button.addEventListener("click", function () {
            if (destroyed || Number(button.dataset.count) === keyCount) return;
            EJ.Audio.click();
            setCount(Number(button.dataset.count));
          });
          bar.appendChild(button);
          return { button: button };
        });

        modeBtn = document.createElement("button");
        modeBtn.type = "button";
        modeBtn.className = "ej-mini-btn";
        modeBtn.addEventListener("click", function () {
          if (destroyed) return;
          EJ.Audio.swoosh();
          setMode(mode === "copy" ? "free" : "copy");
        });
        bar.appendChild(modeBtn);

        return bar;
      }

      /* ------------------------------------------------------------ Montaje */

      rootEl = document.createElement("div");
      rootEl.className = "ej-colors-game";

      var toolbar = buildToolbar();
      rootEl.appendChild(toolbar);

      var body = document.createElement("div");
      body.className = "ej-colors-game__body";

      var pianoWrap = document.createElement("div");
      pianoWrap.className = "ej-piano-wrap";

      var center = document.createElement("div");
      center.className = "ej-stage-center";
      center.style.flex = "0 1 auto";

      promptEl = document.createElement("p");
      promptEl.className = "ej-quiz__prompt";
      promptEl.style.fontSize = "clamp(1.2rem, 2.6vw, 2rem)";
      promptEl.setAttribute("aria-live", "polite");

      subEl = document.createElement("p");
      subEl.className = "ej-quiz__sub";

      center.appendChild(promptEl);
      center.appendChild(subEl);
      pianoWrap.appendChild(center);

      pianoEl = document.createElement("div");
      pianoEl.className = "ej-piano";
      pianoEl.setAttribute("role", "group");
      pianoEl.setAttribute("aria-label", "Teclas del piano");
      pianoWrap.appendChild(pianoEl);

      body.appendChild(pianoWrap);
      rootEl.appendChild(body);
      stage.appendChild(rootEl);

      buildKeys();
      updateToolbar();
      updatePrompt();
      EJ.Mascot.say("Toca las teclas de colores.");

      return {
        repeat: function () {
          if (destroyed) return;
          if (mode === "copy" && target >= 0 && keys[target]) {
            clearTips();
            keys[target].classList.add("is-tip");
            EJ.Mascot.say("Escucha otra vez. Toca la tecla que brilla.");
            clearTargetNote();
            targetTimer = later(function () {
              targetTimer = 0;
              if (mode === "copy" && target >= 0) {
                pulse(target);
                EJ.Audio.note(keyFreq(target), 0.7);
              }
            }, 750);
            return;
          }
          if (mode === "copy") {
            newTarget(true);
            return;
          }
          EJ.Mascot.say("Toca las teclas de colores.");
        },
        destroy: function () {
          if (destroyed) return;
          destroyed = true;
          clearAllTimers();
          clearTips();
          EJ.Speech.stop();
          keys = [];
          pianoEl = null;
          promptEl = null;
          subEl = null;
          modeBtn = null;
          countBtns = [];
          if (rootEl && rootEl.parentNode) rootEl.parentNode.removeChild(rootEl);
          rootEl = null;
        }
      };
    }
  });
})();
