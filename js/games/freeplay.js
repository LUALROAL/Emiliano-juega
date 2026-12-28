/* =============================================================
   games/freeplay.js — Juego 10: Jugar libremente
   Nueve tarjetas que responden al primer clic. Sin objetivos,
   sin estrellas por logros, sin tiempos ni castigos.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var COLORS = [
    { name: "rojo", hex: "#F44336" },
    { name: "naranja", hex: "#FB8C00" },
    { name: "amarillo", hex: "#FDD835" },
    { name: "verde", hex: "#66BB6A" },
    { name: "azul", hex: "#42A5F5" },
    { name: "morado", hex: "#AB47BC" },
    { name: "rosa", hex: "#F06292" }
  ];

  var SHAPES = [
    {
      name: "círculo",
      svg:
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<circle cx="50" cy="50" r="38" fill="#42A5F5" stroke="#22406B" stroke-width="5"/>' +
        "</svg>"
    },
    {
      name: "cuadrado",
      svg:
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<rect x="16" y="16" width="68" height="68" rx="8" fill="#66BB6A" stroke="#22406B" stroke-width="5"/>' +
        "</svg>"
    },
    {
      name: "triángulo",
      svg:
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<path d="M50 12 90 84H10z" fill="#FFB74D" stroke="#22406B" stroke-width="5" stroke-linejoin="round"/>' +
        "</svg>"
    },
    {
      name: "estrella",
      svg:
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<path d="M50 8 62 36 92 39 69 59 76 88 50 72 24 88 31 59 8 39 38 36z" ' +
        'fill="#FFD54F" stroke="#22406B" stroke-width="5" stroke-linejoin="round"/>' +
        "</svg>"
    },
    {
      name: "corazón",
      svg:
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<path d="M50 88C24 68 8 52 8 34 8 18 20 8 34 8c8 0 13 4 16 10 3-6 8-10 16-10 14 0 26 10 26 26 0 18-16 34-42 54z" ' +
        'fill="#F06292" stroke="#22406B" stroke-width="5" stroke-linejoin="round"/>' +
        "</svg>"
    }
  ];

  var ANIMALS = [
    { name: "perro", sound: "Guau guau", svg: animalArt("perro") },
    { name: "gato", sound: "Miau", svg: animalArt("gato") },
    { name: "vaca", sound: "Muu", svg: animalArt("vaca") },
    { name: "pato", sound: "Cuac cuac", svg: animalArt("pato") },
    { name: "oveja", sound: "Beee", svg: animalArt("oveja") },
    { name: "rana", sound: "Croac croac", svg: animalArt("rana") }
  ];

  var PIANO_NOTES = [
    { name: "Do", note: "C4" },
    { name: "Re", note: "D4" },
    { name: "Mi", note: "E4" },
    { name: "Fa", note: "F4" },
    { name: "Sol", note: "G4" },
    { name: "La", note: "A4" },
    { name: "Si", note: "B4" }
  ];

  var BUBBLE_COLORS = [
    "rgba(66, 165, 245, 0.62)",
    "rgba(240, 98, 146, 0.6)",
    "rgba(102, 187, 106, 0.6)",
    "rgba(255, 213, 79, 0.65)",
    "rgba(171, 71, 188, 0.58)"
  ];

  /* ------------------------------------------------------------- Ilustrar */

  function animalSVG(kind) {
    var base =
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<g stroke="#22406B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">';

    if (kind === "perro") {
      return (
        base +
        '<ellipse cx="19" cy="44" rx="13" ry="23" fill="#8D6E63" transform="rotate(-15 19 44)"/>' +
        '<ellipse cx="81" cy="44" rx="13" ry="23" fill="#8D6E63" transform="rotate(15 81 44)"/>' +
        '<circle cx="50" cy="54" r="31" fill="#D7A87A"/>' +
        '<ellipse cx="50" cy="68" rx="18" ry="13" fill="#FFF3E0" stroke-width="3"/>' +
        '<ellipse cx="40" cy="49" rx="4.2" ry="5.2" fill="#22375A" stroke="none"/>' +
        '<ellipse cx="60" cy="49" rx="4.2" ry="5.2" fill="#22375A" stroke="none"/>' +
        '<ellipse cx="50" cy="63" rx="7" ry="5" fill="#22375A" stroke="none"/>' +
        '<path d="M50 68v6" fill="none" stroke-width="3"/>' +
        '<path d="M50 74c-4 0-7-2-8-4M50 74c4 0 7-2 8-4" fill="none" stroke-width="3"/>' +
        '<ellipse cx="28" cy="64" rx="5.5" ry="3.6" fill="#FF9EC4" stroke="none" opacity="0.7"/>' +
        '<ellipse cx="72" cy="64" rx="5.5" ry="3.6" fill="#FF9EC4" stroke="none" opacity="0.7"/>' +
        "</g></svg>"
      );
    }

    if (kind === "gato") {
      return (
        base +
        '<path d="M25 34 21 10 43 24z" fill="#FFB74D"/>' +
        '<path d="M75 34 79 10 57 24z" fill="#FFB74D"/>' +
        '<circle cx="50" cy="55" r="31" fill="#FFCC80"/>' +
        '<ellipse cx="39" cy="50" rx="4.2" ry="5.6" fill="#22375A" stroke="none"/>' +
        '<ellipse cx="61" cy="50" rx="4.2" ry="5.6" fill="#22375A" stroke="none"/>' +
        '<path d="M50 62l-5 4h10z" fill="#EF9A9A" stroke-width="3"/>' +
        '<path d="M50 68c-3 4-7 4-9 1M50 68c3 4 7 4 9 1" fill="none" stroke-width="3"/>' +
        '<path d="M22 58h-9M22 64l-9 3M78 58h9M78 64l9 3" fill="none" stroke-width="2.6"/>' +
        '<ellipse cx="29" cy="63" rx="5" ry="3.4" fill="#FF9EC4" stroke="none" opacity="0.65"/>' +
        '<ellipse cx="71" cy="63" rx="5" ry="3.4" fill="#FF9EC4" stroke="none" opacity="0.65"/>' +
        "</g></svg>"
      );
    }

    if (kind === "vaca") {
      return (
        base +
        '<ellipse cx="20" cy="48" rx="12" ry="9" fill="#FFFDF7" transform="rotate(-18 20 48)"/>' +
        '<ellipse cx="80" cy="48" rx="12" ry="9" fill="#FFFDF7" transform="rotate(18 80 48)"/>' +
        '<path d="M30 30c-2-8 2-12 6-13M70 30c2-8-2-12-6-13" fill="none" stroke="#8D6E63" stroke-width="5"/>' +
        '<circle cx="50" cy="55" r="30" fill="#FFFDF7"/>' +
        '<path d="M34 38c8-6 16 0 14 8-9 4-17 1-14-8z" fill="#5D4037" stroke="none"/>' +
        '<ellipse cx="50" cy="68" rx="18" ry="13" fill="#FFCDD2" stroke-width="3.4"/>' +
        '<circle cx="43" cy="66" r="2.6" fill="#B71C1C" stroke="none"/>' +
        '<circle cx="57" cy="66" r="2.6" fill="#B71C1C" stroke="none"/>' +
        '<ellipse cx="39" cy="50" rx="4" ry="5" fill="#22375A" stroke="none"/>' +
        '<ellipse cx="61" cy="50" rx="4" ry="5" fill="#22375A" stroke="none"/>' +
        "</g></svg>"
      );
    }

    if (kind === "pato") {
      return (
        base +
        '<circle cx="50" cy="53" r="31" fill="#FFE082"/>' +
        '<path d="M50 22c-2-8 4-11 9-10-1 4 0 7 4 8" fill="#FFE082" stroke-width="3.4"/>' +
        '<ellipse cx="39" cy="48" rx="4.6" ry="5.6" fill="#22375A" stroke="none"/>' +
        '<ellipse cx="61" cy="48" rx="4.6" ry="5.6" fill="#22375A" stroke="none"/>' +
        '<path d="M50 60c9-1 14 3 14 7 0 4-7 6-14 2-7 4-14 2-14-2 0-4 5-8 14-7z" fill="#FB8C00" stroke-width="3.4"/>' +
        '<ellipse cx="28" cy="58" rx="6" ry="3.8" fill="#FFAB91" stroke="none" opacity="0.7"/>' +
        '<ellipse cx="72" cy="58" rx="6" ry="3.8" fill="#FFAB91" stroke="none" opacity="0.7"/>' +
        "</g></svg>"
      );
    }

    if (kind === "oveja") {
      return (
        base +
        '<circle cx="22" cy="44" r="12" fill="#FFFFFF"/>' +
        '<circle cx="78" cy="44" r="12" fill="#FFFFFF"/>' +
        '<circle cx="34" cy="32" r="12" fill="#FFFFFF"/>' +
        '<circle cx="50" cy="26" r="13" fill="#FFFFFF"/>' +
        '<circle cx="66" cy="32" r="12" fill="#FFFFFF"/>' +
        '<circle cx="32" cy="58" r="12" fill="#FFFFFF"/>' +
        '<circle cx="68" cy="58" r="12" fill="#FFFFFF"/>' +
        '<circle cx="50" cy="56" r="26" fill="#FFE0B2" stroke-width="3.6"/>' +
        '<ellipse cx="41" cy="52" rx="3.8" ry="4.8" fill="#22375A" stroke="none"/>' +
        '<ellipse cx="59" cy="52" rx="3.8" ry="4.8" fill="#22375A" stroke="none"/>' +
        '<path d="M50 62v5M46 68c2 3 6 3 8 0" fill="none" stroke-width="3"/>' +
        '<ellipse cx="33" cy="62" rx="5" ry="3.2" fill="#FFAB91" stroke="none" opacity="0.7"/>' +
        '<ellipse cx="67" cy="62" rx="5" ry="3.2" fill="#FFAB91" stroke="none" opacity="0.7"/>' +
        "</g></svg>"
      );
    }

    return (
      base +
      '<circle cx="32" cy="28" r="15" fill="#81C784"/>' +
      '<circle cx="68" cy="28" r="15" fill="#81C784"/>' +
      '<circle cx="32" cy="28" r="8" fill="#FFFFFF" stroke-width="3"/>' +
      '<circle cx="68" cy="28" r="8" fill="#FFFFFF" stroke-width="3"/>' +
      '<circle cx="32" cy="28" r="3.6" fill="#22375A" stroke="none"/>' +
      '<circle cx="68" cy="28" r="3.6" fill="#22375A" stroke="none"/>' +
      '<circle cx="50" cy="58" r="32" fill="#81C784"/>' +
      '<path d="M26 64c6 12 42 12 48 0" fill="none" stroke-width="4"/>' +
      '<ellipse cx="28" cy="74" rx="5.5" ry="3.4" fill="#FF9EC4" stroke="none" opacity="0.7"/>' +
      '<ellipse cx="72" cy="74" rx="5.5" ry="3.4" fill="#FF9EC4" stroke="none" opacity="0.7"/>' +
      "</g></svg>"
    );
  }

  /**
   * Arte de la tarjeta de animal: foto real si existe (con el SVG de
   * respaldo) o el dibujo vectorial si todavía no hay archivo.
   */
  function animalArt(name) {
    if (EJ.Assets && EJ.Assets.imageTag) {
      return EJ.Assets.imageTag("animals", name, animalSVG(name));
    }
    return animalSVG(name);
  }

  function balloonSVG(color) {
    return (
      '<svg viewBox="0 0 100 120" aria-hidden="true">' +
      '<ellipse cx="50" cy="44" rx="34" ry="38" fill="' + color + '" stroke="#22406B" stroke-width="4.5"/>' +
      '<ellipse cx="37" cy="30" rx="9" ry="12" fill="#FFFFFF" opacity="0.55"/>' +
      '<path d="M50 82l-8 10h16z" fill="' + color + '" stroke="#22406B" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<path d="M50 92c0 10 10 9 6 18" fill="none" stroke="#22406B" stroke-width="3" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  function pianoArt() {
    return (
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect x="6" y="28" width="88" height="50" rx="11" fill="#B2EBF2" stroke="#22406B" stroke-width="4.5"/>' +
      '<rect x="12" y="44" width="76" height="28" rx="5" fill="#FFFFFF" stroke="#22406B" stroke-width="3.4"/>' +
      '<rect x="16" y="47" width="11" height="22" rx="2.5" fill="#F44336"/>' +
      '<rect x="30" y="47" width="11" height="22" rx="2.5" fill="#FB8C00"/>' +
      '<rect x="44" y="47" width="11" height="22" rx="2.5" fill="#FDD835"/>' +
      '<rect x="58" y="47" width="11" height="22" rx="2.5" fill="#66BB6A"/>' +
      '<rect x="72" y="47" width="11" height="22" rx="2.5" fill="#42A5F5"/>' +
      "</svg>"
    );
  }

  function musicArt() {
    return (
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="M40 72V26l34-9v46" fill="none" stroke="#22406B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<ellipse cx="31" cy="74" rx="13" ry="10" fill="#42A5F5" stroke="#22406B" stroke-width="4"/>' +
      '<ellipse cx="65" cy="65" rx="13" ry="10" fill="#F06292" stroke="#22406B" stroke-width="4"/>' +
      "</svg>"
    );
  }

  function surpriseArt() {
    return (
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect x="18" y="42" width="64" height="46" rx="8" fill="#7E57C2" stroke="#22406B" stroke-width="4.5"/>' +
      '<rect x="13" y="30" width="74" height="18" rx="6" fill="#9575CD" stroke="#22406B" stroke-width="4.5"/>' +
      '<path d="M50 30v58" stroke="#FFD54F" stroke-width="7"/>' +
      '<path d="M50 29c-14 0-22-6-18-14 4-7 16-2 18 14z" fill="#FFD54F" stroke="#22406B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M50 29c14 0 22-6 18-14-4-7-16-2-18 14z" fill="#FFD54F" stroke="#22406B" stroke-width="4" stroke-linejoin="round"/>' +
      "</svg>"
    );
  }

  function bubbleArt() {
    return (
      '<span aria-hidden="true" style="display:block;width:clamp(56px,8.5vh,96px);height:clamp(56px,8.5vh,96px);' +
      "border-radius:50%;border:4px solid rgba(255,255,255,0.9);" +
      "background:radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0 9%, rgba(255,255,255,0.28) 10% 24%, transparent 25%), rgba(66,165,245,0.6);" +
      'box-shadow:0 10px 20px rgba(30,70,120,0.18);"></span>'
    );
  }

  function colorArt(hex) {
    return (
      '<span aria-hidden="true" style="display:block;width:clamp(52px,8vh,92px);height:clamp(52px,8vh,92px);' +
      "border-radius:50%;border:5px solid #22406B;background:" + hex + ";" +
      'box-shadow:inset -10px -12px 0 rgba(0,0,0,0.12), inset 8px 8px 0 rgba(255,255,255,0.32);"></span>'
    );
  }

  function noteArt(name) {
    return (
      '<span aria-hidden="true" style="display:grid;place-items:center;width:clamp(48px,7.6vh,86px);' +
      "height:clamp(48px,7.6vh,86px);border-radius:50%;background:#FFFDF2;border:5px solid #22406B;" +
      'font-weight:800;font-size:clamp(0.95rem,2vw,1.5rem);color:#22406B;box-shadow:0 5px 0 rgba(34,55,90,0.18);">' +
      Util.escapeHtml(name) +
      "</span>"
    );
  }

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<rect x="10" y="12" width="50" height="38" rx="12" fill="#FFE082" stroke="#22406B" stroke-width="4.5"/>' +
      '<circle cx="35" cy="31" r="10" fill="#F44336" stroke="#22406B" stroke-width="3.5"/>' +
      '<rect x="70" y="12" width="50" height="38" rx="12" fill="#B2EBF2" stroke="#22406B" stroke-width="4.5"/>' +
      '<path d="M86 42c2-14 10-18 18-18 6 0 10 3 10 7" fill="none" stroke="#22406B" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="10" y="58" width="50" height="36" rx="12" fill="#F8BBD0" stroke="#22406B" stroke-width="4.5"/>' +
      '<path d="M35 66 40 77 52 78 43 86 46 98 35 91 24 98 27 86 18 78 30 77z" fill="#FFD54F" stroke="#22406B" stroke-width="4" stroke-linejoin="round" transform="translate(0 -6)"/>' +
      '<rect x="70" y="58" width="50" height="36" rx="12" fill="#D1C4E9" stroke="#22406B" stroke-width="4.5"/>' +
      '<path d="M84 84c-4-4-7-7-7-11a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 4-3 7-7 11l-2 2z" fill="#F06292" stroke="#22406B" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="106" cy="74" r="6" fill="#4FC3F7" stroke="#22406B" stroke-width="4"/>' +
      "</svg>"
    );
  }

  EJ.registerGame({
    id: "freeplay",
    name: "Jugar libremente",
    shortName: "Libre",
    desc: "Explora sin reglas",
    order: 100,
    cardColor: "#F6EBFF",
    tag: "Sin reglas",
    icon: icon,
    start: function (stage) {
      var destroyed = false;
      var timers = [];
      var rootEl = null;
      var tiles = [];
      var colorIndex = 0;
      var animalIndex = 0;
      var shapeIndex = 0;
      var pianoIndex = -1;
      var danceTimer = null;
      var balloonCount = 0;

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
        if (danceTimer) {
          window.clearTimeout(danceTimer);
          danceTimer = null;
        }
      }

      function freqFor(noteName) {
        var table = (EJ.Audio && EJ.Audio.NOTE) || {};
        return table[noteName] || 440;
      }

      /* ------------------------------------------------------------- Globos */

      function spawnBalloon(tile) {
        if (balloonCount >= 3) return;
        balloonCount += 1;

        var balloon = document.createElement("button");
        balloon.type = "button";
        balloon.setAttribute("aria-label", "Explotar el globo");
        balloon.style.cssText =
          "position:absolute;left:" + Util.randInt(10, 68) + "%;bottom:-46%;z-index:3;" +
          "width:clamp(52px,7vh,72px);height:clamp(64px,9vh,88px);padding:0;border:0;" +
          "background:none;cursor:pointer;touch-action:manipulation;" +
          "transition:bottom 3.6s linear, transform 0.24s ease, opacity 0.24s ease;";
        balloon.innerHTML = balloonSVG(Util.pick(["#EF5350", "#42A5F5", "#66BB6A", "#FFCA28", "#AB47BC"]));
        tile.appendChild(balloon);
        void balloon.offsetWidth;
        balloon.style.bottom = "108%";

        var settled = false;
        function removeBalloon() {
          if (settled) return;
          settled = true;
          if (balloon.parentNode) balloon.parentNode.removeChild(balloon);
          balloonCount = Math.max(0, balloonCount - 1);
        }

        balloon.addEventListener("click", function (event) {
          event.stopPropagation();
          if (settled) return;
          settled = true;
          EJ.Audio.balloon();
          EJ.Rewards.sparkleAt(balloon, 8);
          balloon.style.transform = "scale(1.4)";
          balloon.style.opacity = "0";
          balloon.style.pointerEvents = "none";
          balloonCount = Math.max(0, balloonCount - 1);
          later(function () {
            if (balloon.parentNode) balloon.parentNode.removeChild(balloon);
          }, 280);
        });

        later(removeBalloon, 3900);
      }

      /* ----------------------------------------------------------- Burbujas */

      function spawnBubble(tile) {
        var alive = tile.querySelectorAll(".ej-bubble-item").length;
        if (alive >= 6) return;

        var bubble = document.createElement("button");
        bubble.type = "button";
        bubble.className = "ej-bubble-item";
        bubble.setAttribute("aria-label", "Explotar la burbuja");
        bubble.style.setProperty("--size", Util.randInt(44, 72) + "px");
        bubble.style.setProperty("--bubble-color", Util.pick(BUBBLE_COLORS));
        bubble.style.left = Util.randInt(20, 80) + "%";
        bubble.style.top = Util.randInt(26, 68) + "%";
        bubble.style.setProperty("--bob-delay", (Math.random() * 1.2).toFixed(1) + "s");

        bubble.addEventListener("click", function (event) {
          event.stopPropagation();
          if (bubble.classList.contains("is-popping")) return;
          bubble.classList.add("is-popping");
          EJ.Audio.pop();
          EJ.Rewards.sparkleAt(bubble, 7);
          later(function () {
            if (bubble.parentNode) bubble.parentNode.removeChild(bubble);
          }, 380);
        });

        tile.appendChild(bubble);
        later(function () {
          if (bubble.parentNode) bubble.parentNode.removeChild(bubble);
        }, 9000);
      }

      /* -------------------------------------------------------------- Figuras */

      function spin(svg) {
        if (!svg || Util.reducedMotion()) return;
        svg.style.transition = "none";
        svg.style.transform = "rotate(0deg)";
        void svg.offsetWidth;
        svg.style.transition = "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)";
        svg.style.transform = "rotate(360deg)";
        later(function () {
          if (svg) svg.style.transform = "rotate(0deg)";
        }, 620);
      }

      /* -------------------------------------------------------------- Acciones */

      function actColor(tile, art, label) {
        colorIndex = (colorIndex + 1) % COLORS.length;
        var entry = COLORS[colorIndex];
        art.innerHTML = colorArt(entry.hex);
        label.textContent = entry.name;
        EJ.Audio.select();
        EJ.Rewards.sparkleAt(tile, 8);
        EJ.Mascot.say("Color " + entry.name + ". ¡Mira cómo brilla!", { hold: 1900 });
      }

      /** Habla el nombre (y la onomatopeya sólo si el mp3 no sonó). */
      function sayAnimalName(entry, withSound) {
        var name = entry.name.charAt(0).toUpperCase() + entry.name.slice(1);
        var text = withSound ? name + ". " + entry.sound + "." : name + ".";
        EJ.Mascot.say(text, { hold: withSound ? 2300 : 1700 });
      }

      function actAnimal(tile, art, label) {
        animalIndex = (animalIndex + 1) % ANIMALS.length;
        var entry = ANIMALS[animalIndex];
        art.innerHTML = entry.svg;
        label.textContent = entry.name;
        EJ.Audio.select();
        EJ.Rewards.sparkleAt(tile, 5);

        // Suena el animal de verdad; si el archivo falla, la voz lo imita.
        if (!EJ.Assets || typeof EJ.Assets.playSound !== "function") {
          sayAnimalName(entry, true);
          return;
        }
        var played = EJ.Assets.playSound("animals", entry.name, function () {
          if (!destroyed) sayAnimalName(entry, true);
        });
        if (played) sayAnimalName(entry, false);
      }

      function actShape(tile, art, label) {
        shapeIndex = (shapeIndex + 1) % SHAPES.length;
        var entry = SHAPES[shapeIndex];
        art.innerHTML = entry.svg;
        label.textContent = entry.name;
        EJ.Audio.select();
        EJ.Mascot.say((entry.name === "estrella" ? "Una " : "Un ") + entry.name + ".", { hold: 1500 });
        spin(art.querySelector("svg"));
      }

      function actStars(tile) {
        EJ.Audio.star();
        EJ.Rewards.sparkleAt(tile, 10);
        later(function () {
          EJ.Rewards.sparkleAt(tile, 10);
          EJ.Audio.star();
        }, 180);
        later(function () {
          EJ.Rewards.sparkleAt(tile, 8);
        }, 360);
        EJ.Rewards.confetti(30);
        EJ.Mascot.say("¡Lluvia de estrellas!", { hold: 1900 });
      }

      function actBalloon(tile) {
        EJ.Audio.swoosh();
        spawnBalloon(tile);
      }

      function actBubble(tile) {
        EJ.Audio.select();
        spawnBubble(tile);
        later(function () {
          spawnBubble(tile);
        }, 160);
        later(function () {
          spawnBubble(tile);
        }, 320);
      }

      function actPiano(tile, art, label) {
        var next = Util.randInt(0, PIANO_NOTES.length - 1);
        if (next === pianoIndex) next = (next + 1) % PIANO_NOTES.length;
        pianoIndex = next;
        var entry = PIANO_NOTES[next];
        art.innerHTML = noteArt(entry.name);
        label.textContent = "♪ " + entry.name;
        EJ.Audio.note(freqFor(entry.note), 0.65);
        EJ.Rewards.sparkleAt(tile, 6);
        EJ.Mascot.say("Suena " + entry.name + ".", { hold: 1500 });
      }

      function actMusic(tile) {
        var melody = ["C5", "E5", "G5", "C6"];
        melody.forEach(function (noteName, index) {
          later(function () {
            EJ.Audio.note(freqFor(noteName), 0.55);
            EJ.Rewards.sparkleAt(tile, 4);
          }, index * 230);
        });
        EJ.Mascot.say("¡Escucha la melodía!", { hold: 2000 });
      }

      function actSurprise(tile) {
        EJ.Audio.celebrate();
        EJ.Rewards.confetti(80);
        EJ.Rewards.sparkleAt(tile, 12);
        EJ.Mascot.dance();
        EJ.Mascot.say("¡Sorpresa! ¡A bailar!", { mood: "happy", hold: 2600 });
        if (danceTimer) window.clearTimeout(danceTimer);
        danceTimer = window.setTimeout(function () {
          danceTimer = null;
          if (destroyed) return;
          EJ.Mascot.stopDance();
        }, 2800);
      }

      /* --------------------------------------------------------------- Tarjetas */

      var definitions = [
        {
          id: "color",
          label: "rojo",
          bg: "#FFE0E0",
          aria: "Color mágico: cada toque cambia el color",
          art: colorArt(COLORS[0].hex),
          run: actColor
        },
        {
          id: "animal",
          label: "animal",
          bg: "#FFF3C4",
          aria: "Animalito: descubre un animal y su sonido",
          art: ANIMALS[0].svg,
          run: actAnimal
        },
        {
          id: "figura",
          label: "círculo",
          bg: "#E3F6E5",
          aria: "Figura: mira cómo cambia y gira",
          art: SHAPES[0].svg,
          run: actShape
        },
        {
          id: "estrellas",
          label: "estrellas",
          bg: "#DFF2FF",
          aria: "Estrellas: lluvia de estrellas brillantes",
          art: SHAPES[3].svg,
          run: actStars
        },
        {
          id: "globo",
          label: "globo",
          bg: "#FFE4E1",
          aria: "Globo: aparece un globo para explotar",
          art: balloonSVG("#EF5350"),
          run: actBalloon
        },
        {
          id: "burbuja",
          label: "burbuja",
          bg: "#E0F7FA",
          aria: "Burbuja: aparecen burbujas para explotar",
          art: bubbleArt(),
          run: actBubble
        },
        {
          id: "piano",
          label: "piano",
          bg: "#E0F7F4",
          aria: "Piano: toca una nota al azar",
          art: pianoArt(),
          run: actPiano
        },
        {
          id: "musica",
          label: "música",
          bg: "#FFF0D8",
          aria: "Música: escucha una melodía cortita",
          art: musicArt(),
          run: actMusic
        },
        {
          id: "sorpresa",
          label: "sorpresa",
          bg: "#F3E5FF",
          aria: "Sorpresa: confeti y la mascota bailando",
          art: surpriseArt(),
          run: actSurprise
        }
      ];

      rootEl = document.createElement("div");
      rootEl.className = "ej-free-grid ej-free-grid--three";
      rootEl.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
      rootEl.style.maxWidth = "980px";
      rootEl.style.margin = "0 auto";
      rootEl.setAttribute("role", "group");
      rootEl.setAttribute("aria-label", "Cosas para tocar y descubrir");

      definitions.forEach(function (def) {
        var tile = document.createElement("div");
        tile.className = "ej-free-tile";
        tile.setAttribute("role", "button");
        tile.setAttribute("tabindex", "0");
        tile.style.setProperty("--tile-bg", def.bg);
        tile.setAttribute("aria-label", def.aria);

        var art = document.createElement("div");
        art.style.cssText =
          "position:absolute;inset:0 0 12px 0;display:grid;place-items:center;" +
          "padding:8px 8px 24px;box-sizing:border-box;";
        art.innerHTML = def.art;

        var label = document.createElement("span");
        label.className = "ej-free-tile__label";
        label.textContent = def.label;

        tile.appendChild(art);
        tile.appendChild(label);

        function activate() {
          if (destroyed) return;
          def.run(tile, art, label);
        }

        tile.addEventListener("click", activate);
        tile.addEventListener("keydown", function (event) {
          if (event.target !== tile) return;
          if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            activate();
          }
        });

        rootEl.appendChild(tile);
        tiles.push(tile);
      });

      stage.appendChild(rootEl);
      EJ.Mascot.say("Toca lo que quieras y descubre qué pasa.");

      return {
        repeat: function () {
          if (destroyed) return;
          EJ.Mascot.say("Toca lo que quieras y descubre qué pasa.");
        },
        destroy: function () {
          if (destroyed) return;
          destroyed = true;
          clearAllTimers();
          if (EJ.Assets && EJ.Assets.stopSounds) EJ.Assets.stopSounds();
          EJ.Speech.stop();
          EJ.Mascot.stopDance();
          balloonCount = 0;
          if (rootEl && rootEl.parentNode) rootEl.parentNode.removeChild(rootEl);
          rootEl = null;
          tiles = [];
        }
      };
    }
  });
})();
