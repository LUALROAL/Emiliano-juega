/* =============================================================
   games/drawing.js — Juego 9: Dibuja y colorea
   Lienzo real con pinceles gruesos, estampas y figuras para
   colorear. Todo local: los SVG se dibujan como data URI.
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

  var BRUSHES = [
    { name: "fino", width: 8 },
    { name: "mediano", width: 18 },
    { name: "grueso", width: 34 }
  ];

  function uri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function withXmlns(svg) {
    return String(svg).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  }

  var STAR_PATH =
    "M50 8 62 36 92 39 69 59 76 88 50 72 24 88 31 59 8 39 38 36z";
  var HEART_PATH =
    "M50 88C24 68 8 52 8 34 8 18 20 8 34 8c8 0 13 4 16 10 3-6 8-10 16-10 14 0 26 10 26 26 0 18-16 34-42 54z";

  var STAMPS = [
    {
      id: "estrella",
      label: "estrella",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
        '<path d="' + STAR_PATH + '" fill="#FFD54F" stroke="#22406B" stroke-width="5" stroke-linejoin="round"/>' +
        "</svg>"
    },
    {
      id: "corazon",
      label: "corazón",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
        '<path d="' + HEART_PATH + '" fill="#F06292" stroke="#22406B" stroke-width="5" stroke-linejoin="round"/>' +
        "</svg>"
    },
    {
      id: "elefante",
      label: "carita de elefante",
      svg: withXmlns(EJ.Mascot.faceSVG())
    },
    {
      id: "globo",
      label: "globo",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
        '<ellipse cx="50" cy="40" rx="32" ry="35" fill="#4FC3F7" stroke="#22406B" stroke-width="5"/>' +
        '<ellipse cx="38" cy="27" rx="8" ry="11" fill="#FFFFFF" opacity="0.6"/>' +
        '<path d="M50 75l-8 10h16z" fill="#4FC3F7" stroke="#22406B" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M50 85c0 8 9 8 5 15" fill="none" stroke="#22406B" stroke-width="3" stroke-linecap="round"/>' +
        "</svg>"
    },
    {
      id: "flor",
      label: "flor",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
        '<g fill="#FFB74D" stroke="#22406B" stroke-width="4">' +
        '<circle cx="50" cy="24" r="16"/><circle cx="77" cy="43" r="16"/>' +
        '<circle cx="67" cy="74" r="16"/><circle cx="33" cy="74" r="16"/>' +
        '<circle cx="23" cy="43" r="16"/>' +
        "</g>" +
        '<circle cx="50" cy="50" r="16" fill="#FFD54F" stroke="#22406B" stroke-width="4"/>' +
        "</svg>"
    }
  ];

  var FIGURES = [
    {
      id: "elefante",
      label: "un elefante",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<g fill="#FFFFFF" stroke="#22406B" stroke-width="6" stroke-linejoin="round">' +
        '<ellipse cx="62" cy="72" rx="40" ry="29"/>' +
        '<rect x="39" y="92" width="15" height="18" rx="7"/>' +
        '<rect x="73" y="92" width="15" height="18" rx="7"/>' +
        '<circle cx="60" cy="46" r="26"/>' +
        '<ellipse cx="34" cy="44" rx="15" ry="19"/>' +
        '<ellipse cx="86" cy="44" rx="15" ry="19"/>' +
        "</g>" +
        '<path d="M60 64c0 16 6 22 6 30a10 10 0 0 0 20 0" fill="none" stroke="#22406B" stroke-width="11" stroke-linecap="round"/>' +
        '<circle cx="50" cy="42" r="2.8" fill="#22406B"/>' +
        '<circle cx="70" cy="42" r="2.8" fill="#22406B"/>' +
        "</svg>"
    },
    {
      id: "estrella",
      label: "una estrella",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<path d="M60 12 74 44 108 48 82 70 90 104 60 86 30 104 38 70 12 48 46 44z" ' +
        'fill="#FFFFFF" stroke="#22406B" stroke-width="6" stroke-linejoin="round"/>' +
        "</svg>"
    },
    {
      id: "casa",
      label: "una casa",
      svg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<rect x="26" y="56" width="68" height="52" rx="5" fill="#FFFFFF" stroke="#22406B" stroke-width="6"/>' +
        '<path d="M16 58 60 18 104 58" fill="#FFFFFF" stroke="#22406B" stroke-width="6" stroke-linejoin="round"/>' +
        '<rect x="50" y="76" width="21" height="32" rx="3" fill="#FFFFFF" stroke="#22406B" stroke-width="5"/>' +
        '<rect x="34" y="66" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#22406B" stroke-width="5"/>' +
        '<rect x="72" y="66" width="14" height="14" rx="3" fill="#FFFFFF" stroke="#22406B" stroke-width="5"/>' +
        "</svg>"
    }
  ];

  function icon() {
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<rect x="8" y="14" width="114" height="78" rx="16" fill="#FFF6FA" stroke="#22406B" stroke-width="5"/>' +
      '<path d="M26 72c8-18 18-27 26-18 8 8 17-7 26-6 6 1 12 8 18 24" fill="none" stroke="#F06292" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="96" cy="34" r="10" fill="#FFD54F" stroke="#22406B" stroke-width="4"/>' +
      '<path d="M98 44c1 6 6 9 12 8" fill="none" stroke="#22406B" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M30 34c0-7 7-11 13-8 5 3 5 12-2 16-5 3-11 0-11-8z" fill="#42A5F5" stroke="#22406B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M22 88 34 14" stroke="#22406B" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M22 88 34 14" stroke="#FFB74D" stroke-width="4" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  EJ.registerGame({
    id: "drawing",
    name: "Dibujar",
    desc: "Dibuja y colorea",
    order: 90,
    cardColor: "#FFE9F0",
    tag: "Crear",
    icon: icon,
    start: function (stage) {
      var destroyed = false;
      var timers = [];
      var rootEl = null;
      var wrapEl = null;
      var canvas = null;
      var ctx = null;
      var barEl = null;
      var stampsMenu = null;
      var stampsBtn = null;
      var confirmEl = null;
      var stampLayer = null;

      var dpr = 0;
      var viewW = 0;
      var viewH = 0;
      var items = [];
      var currentStroke = null;
      var drawing = false;
      var color = COLORS[0].hex;
      var colorName = COLORS[0].name;
      var brushWidth = BRUSHES[1].width;
      var eraser = false;
      var pendingStamp = null;
      var figureIndex = -1;
      var imageCache = {};
      var resizeObserver = null;
      var rafId = 0;
      var swatchButtons = [];
      var brushButtons = [];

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
      }

      /* -------------------------------------------------- Imágenes locales */

      function getImage(src) {
        if (imageCache[src]) return imageCache[src];
        var img = new window.Image();
        var entry = { img: img, ready: false };
        img.onload = function () {
          entry.ready = true;
          if (!destroyed) redraw();
        };
        img.onerror = function () {
          entry.ready = false;
        };
        img.src = src;
        imageCache[src] = entry;
        return entry;
      }

      /* ------------------------------------------------- Lienzo y redibujo */

      function fitCanvas() {
        if (destroyed || !canvas) return;
        var rect = canvas.getBoundingClientRect();
        var width = Math.round(rect.width);
        var height = Math.round(rect.height);
        if (!width || !height) return;
        var ratio = window.devicePixelRatio || 1;
        var pixelWidth = Math.max(1, Math.round(width * ratio));
        var pixelHeight = Math.max(1, Math.round(height * ratio));
        viewW = width;
        viewH = height;
        if (canvas.width === pixelWidth && canvas.height === pixelHeight && dpr === ratio) return;
        dpr = ratio;
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        redraw();
      }

      function drawStroke(stroke) {
        if (!ctx || !stroke || !stroke.points.length) return;
        var points = stroke.points;
        ctx.save();
        ctx.strokeStyle = stroke.color;
        ctx.fillStyle = stroke.color;
        ctx.lineWidth = stroke.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (points.length === 1) {
          ctx.beginPath();
          ctx.arc(points[0].x, points[0].y, stroke.width / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (var i = 1; i < points.length; i += 1) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawSegment(from, to, stroke) {
        if (!ctx) return;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.restore();
      }

      function redraw() {
        if (!ctx || !viewW || !viewH) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, viewW, viewH);

        items.forEach(function (item) {
          if (item.kind === "stroke") {
            drawStroke(item);
            return;
          }
          if (item.kind !== "stamp") return;
          var entry = getImage(item.src);
          if (!entry.ready) return;
          var size = item.size;
          ctx.drawImage(entry.img, item.x - size / 2, item.y - size / 2, size, size);
        });
      }

      /* --------------------------------------------------------- Punteros */

      function pointFor(event) {
        var rect = canvas.getBoundingClientRect();
        return {
          x: Util.clamp(event.clientX - rect.left, 0, rect.width),
          y: Util.clamp(event.clientY - rect.top, 0, rect.height)
        };
      }

      function stampSize() {
        return Util.clamp(Math.min(viewW || 600, viewH || 400) * 0.3, 64, 150);
      }

      function placeStamp(point) {
        if (!pendingStamp) return;
        items.push({
          kind: "stamp",
          src: pendingStamp.uri,
          x: point.x,
          y: point.y,
          size: stampSize()
        });
        getImage(pendingStamp.uri);
        cancelPending();
        EJ.Audio.select();
        redraw();
      }

      function onPointerDown(event) {
        if (destroyed) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        event.preventDefault();
        closeStampsMenu();
        hideConfirm();
        var point = pointFor(event);

        if (pendingStamp) {
          placeStamp(point);
          return;
        }

        drawing = true;
        currentStroke = {
          kind: "stroke",
          color: eraser ? "#FFFFFF" : color,
          width: eraser ? Math.max(brushWidth + 10, 18) : brushWidth,
          points: [point]
        };
        items.push(currentStroke);
        drawStroke(currentStroke);
        if (canvas.setPointerCapture) {
          try {
            canvas.setPointerCapture(event.pointerId);
          } catch (error) {
            /* sin acción */
          }
        }
      }

      function onPointerMove(event) {
        if (!drawing || !currentStroke) return;
        event.preventDefault();
        var point = pointFor(event);
        var points = currentStroke.points;
        var last = points[points.length - 1];
        if (!last) return;
        var dx = point.x - last.x;
        var dy = point.y - last.y;
        if (dx * dx + dy * dy < 0.5) return;
        points.push(point);
        drawSegment(last, point, currentStroke);
      }

      function endStroke(event) {
        if (!drawing) return;
        drawing = false;
        currentStroke = null;
        if (canvas && canvas.releasePointerCapture && event && event.pointerId !== undefined) {
          try {
            canvas.releasePointerCapture(event.pointerId);
          } catch (error) {
            /* sin acción */
          }
        }
      }

      /* ------------------------------------------------------- Herramientas */

      function cancelPending() {
        pendingStamp = null;
        if (stampsBtn) stampsBtn.classList.remove("is-active");
        if (stampsMenu) {
          Array.prototype.forEach.call(stampsMenu.querySelectorAll("button"), function (button) {
            button.classList.remove("is-active");
          });
        }
      }

      function updateTools() {
        swatchButtons.forEach(function (item) {
          var active = !eraser && item.hex === color;
          item.button.classList.toggle("is-active", active);
          item.button.setAttribute("aria-pressed", active ? "true" : "false");
        });
        brushButtons.forEach(function (item) {
          var active = !eraser && item.width === brushWidth;
          item.button.classList.toggle("is-active", active);
          item.button.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (eraserBtn) {
          eraserBtn.classList.toggle("is-active", eraser);
          eraserBtn.setAttribute("aria-pressed", eraser ? "true" : "false");
        }
      }

      var eraserBtn = null;

      function chooseColor(entry) {
        color = entry.hex;
        colorName = entry.name;
        eraser = false;
        cancelPending();
        updateTools();
        EJ.Audio.select();
        EJ.Mascot.say("Color " + colorName + ".", { hold: 1600 });
      }

      function chooseBrush(entry) {
        brushWidth = entry.width;
        eraser = false;
        cancelPending();
        updateTools();
        EJ.Audio.click();
      }

      function chooseEraser() {
        eraser = true;
        cancelPending();
        updateTools();
        EJ.Audio.click();
        EJ.Mascot.say("El borrador pinta de blanco.", { hold: 2000 });
      }

      function clearAll() {
        items = [];
        pendingStamp = null;
        cancelPending();
        redraw();
        EJ.Audio.swoosh();
        EJ.Mascot.say("¡Hoja nueva para dibujar!", { hold: 2200 });
      }

      function hideConfirm() {
        if (confirmEl && confirmEl.parentNode) confirmEl.parentNode.removeChild(confirmEl);
        confirmEl = null;
      }

      function showConfirm() {
        if (confirmEl) {
          hideConfirm();
          return;
        }
        cancelPending();
        closeStampsMenu();
        confirmEl = document.createElement("div");
        confirmEl.setAttribute("role", "dialog");
        confirmEl.setAttribute("aria-label", "Confirmar borrar todo el dibujo");
        confirmEl.style.cssText =
          "position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:6;" +
          "display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;" +
          "padding:10px 14px;border-radius:20px;background:rgba(255,255,255,0.98);" +
          "border:3px solid #22406B;box-shadow:0 12px 26px rgba(24,40,70,0.22);" +
          "width:max-content;max-width:calc(100% - 24px);";

        var text = document.createElement("span");
        text.textContent = "¿Borrar todo el dibujo?";
        text.style.cssText = "font-family:inherit;font-weight:800;color:#22406B;font-size:0.95rem;";
        confirmEl.appendChild(text);

        var yes = document.createElement("button");
        yes.type = "button";
        yes.className = "ej-mini-btn";
        yes.textContent = "Sí, borrar";
        yes.style.cssText += "font-size:0.72rem;padding:6px 10px;opacity:0.85;";
        yes.setAttribute("aria-label", "Sí, borrar todo el dibujo");
        yes.addEventListener("click", function () {
          hideConfirm();
          clearAll();
        });

        var no = document.createElement("button");
        no.type = "button";
        no.className = "ej-mini-btn";
        no.textContent = "Seguir dibujando";
        no.style.cssText += "font-size:1rem;padding:10px 20px;background:#FFF9C4;";
        no.setAttribute("aria-label", "Seguir dibujando sin borrar");
        no.addEventListener("click", function () {
          hideConfirm();
          EJ.Audio.click();
        });

        confirmEl.appendChild(yes);
        confirmEl.appendChild(no);
        wrapEl.appendChild(confirmEl);
        try {
          no.focus();
        } catch (error) {
          /* sin acción */
        }
      }

      function buildStampsMenu() {
        var menu = document.createElement("div");
        menu.setAttribute("role", "group");
        menu.setAttribute("aria-label", "Estampas para el dibujo");
        menu.style.cssText =
          "position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:6;" +
          "display:none;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;" +
          "padding:8px 10px;border-radius:20px;background:rgba(255,255,255,0.98);" +
          "border:3px solid #22406B;box-shadow:0 12px 26px rgba(24,40,70,0.22);" +
          "max-width:calc(100% - 24px);";

        STAMPS.forEach(function (stamp) {
          stamp.uri = uri(stamp.svg);
          var button = document.createElement("button");
          button.type = "button";
          button.className = "ej-paint-tool";
          button.style.cssText += "width:clamp(44px,4.6vw,58px);height:clamp(44px,4.6vw,58px);";
          button.setAttribute("aria-label", "Estampa de " + stamp.label);
          button.innerHTML =
            '<img src="' + stamp.uri + '" alt="" style="width:72%;height:72%;object-fit:contain;pointer-events:none;">';
          button.addEventListener("click", function () {
            cancelPending();
            pendingStamp = stamp;
            if (stampsBtn) stampsBtn.classList.add("is-active");
            menu.style.display = "none";
            EJ.Audio.click();
            EJ.Mascot.say("Toca el dibujo para poner la estampa.", { hold: 2400 });
          });
          menu.appendChild(button);
        });

        wrapEl.appendChild(menu);
        return menu;
      }

      function toggleStampsMenu() {
        if (!stampsMenu) return;
        var visible = stampsMenu.style.display !== "none";
        stampsMenu.style.display = visible ? "none" : "flex";
        if (!visible) {
          hideConfirm();
          EJ.Audio.click();
        }
      }

      function closeStampsMenu() {
        if (stampsMenu) stampsMenu.style.display = "none";
      }

      function stampFigure() {
        if (!viewW || !viewH) return;
        figureIndex = (figureIndex + 1) % FIGURES.length;
        var figure = FIGURES[figureIndex];
        figure.uri = figure.uri || uri(figure.svg);
        var size = Math.min(viewW, viewH) * 0.82;
        items.push({
          kind: "stamp",
          src: figure.uri,
          x: viewW / 2,
          y: viewH / 2,
          size: Math.max(120, size)
        });
        getImage(figure.uri);
        cancelPending();
        closeStampsMenu();
        EJ.Audio.select();
        EJ.Mascot.say("¡" + figure.label.charAt(0).toUpperCase() + figure.label.slice(1) + " para pintar!", {
          hold: 2200
        });
        redraw();
      }

      /* ---------------------------------------------------------------- Barra */

      function buildBar() {
        var bar = document.createElement("div");
        bar.className = "ej-draw__bar";
        bar.setAttribute("role", "toolbar");
        bar.setAttribute("aria-label", "Herramientas de dibujo");

        COLORS.forEach(function (entry) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "ej-paint-swatch";
          button.style.setProperty("--paint", entry.hex);
          button.setAttribute("aria-label", "Color " + entry.name);
          button.setAttribute("aria-pressed", "false");
          button.addEventListener("click", function () {
            chooseColor(entry);
          });
          swatchButtons.push({ button: button, hex: entry.hex });
          bar.appendChild(button);
        });

        BRUSHES.forEach(function (entry) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "ej-paint-tool";
          button.setAttribute("aria-label", "Pincel " + entry.name);
          button.setAttribute("aria-pressed", "false");
          var dot = Math.round(Math.min(entry.width, 24));
          button.innerHTML =
            '<span aria-hidden="true" style="display:block;width:' + dot + "px;height:" + dot +
            'px;border-radius:50%;background:#22406B;"></span>';
          button.addEventListener("click", function () {
            chooseBrush(entry);
          });
          brushButtons.push({ button: button, width: entry.width });
          bar.appendChild(button);
        });

        eraserBtn = document.createElement("button");
        eraserBtn.type = "button";
        eraserBtn.className = "ej-paint-tool";
        eraserBtn.setAttribute("aria-label", "Borrador que pinta de blanco");
        eraserBtn.setAttribute("aria-pressed", "false");
        eraserBtn.innerHTML =
          '<svg viewBox="0 0 32 32" aria-hidden="true" style="width:22px;height:22px">' +
          '<path d="M9 21 20 10l6 6-11 11H9z" fill="#FFCC80" stroke="#22406B" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<path d="M16 14l6 6" fill="none" stroke="#22406B" stroke-width="2.4"/>' +
          '<path d="M6 28h20" fill="none" stroke="#22406B" stroke-width="2.8" stroke-linecap="round"/>' +
          "</svg>";
        eraserBtn.addEventListener("click", function () {
          chooseEraser();
        });
        bar.appendChild(eraserBtn);

        stampsBtn = document.createElement("button");
        stampsBtn.type = "button";
        stampsBtn.className = "ej-paint-tool";
        stampsBtn.setAttribute("aria-label", "Abrir las estampas");
        stampsBtn.innerHTML =
          '<svg viewBox="0 0 32 32" aria-hidden="true" style="width:22px;height:22px;color:#F5A623">' +
          '<use href="#i-star"></use></svg>';
        stampsBtn.addEventListener("click", function () {
          toggleStampsMenu();
        });
        bar.appendChild(stampsBtn);

        var figureBtn = document.createElement("button");
        figureBtn.type = "button";
        figureBtn.className = "ej-mini-btn";
        figureBtn.textContent = "Colorear";
        figureBtn.setAttribute("aria-label", "Colorear un dibujo");
        figureBtn.addEventListener("click", function () {
          stampFigure();
        });
        bar.appendChild(figureBtn);

        var clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "ej-mini-btn";
        clearBtn.textContent = "Limpiar";
        clearBtn.setAttribute("aria-label", "Borrar todo el dibujo");
        clearBtn.addEventListener("click", function () {
          EJ.Audio.click();
          closeStampsMenu();
          showConfirm();
        });
        bar.appendChild(clearBtn);

        return bar;
      }

      /* --------------------------------------------------------- Montaje */

      rootEl = document.createElement("div");
      rootEl.className = "ej-draw";

      wrapEl = document.createElement("div");
      wrapEl.className = "ej-draw__canvas-wrap";

      canvas = document.createElement("canvas");
      canvas.className = "ej-draw__canvas";
      canvas.setAttribute("aria-label", "Área para dibujar y colorear");
      canvas.setAttribute("role", "img");

      stampLayer = document.createElement("div");
      stampLayer.className = "ej-draw__stamp-layer";
      stampLayer.setAttribute("aria-hidden", "true");

      wrapEl.appendChild(canvas);
      wrapEl.appendChild(stampLayer);
      rootEl.appendChild(wrapEl);

      barEl = buildBar();
      rootEl.appendChild(barEl);
      stage.appendChild(rootEl);

      stampsMenu = buildStampsMenu();
      ctx = canvas.getContext("2d");

      canvas.addEventListener("pointerdown", onPointerDown, { passive: false });
      canvas.addEventListener("pointermove", onPointerMove, { passive: false });
      canvas.addEventListener("pointerup", endStroke);
      canvas.addEventListener("pointercancel", endStroke);

      window.addEventListener("resize", fitCanvas);
      window.addEventListener("orientationchange", fitCanvas);
      document.addEventListener("keydown", onKeyDown);

      if (window.ResizeObserver) {
        resizeObserver = new window.ResizeObserver(function () {
          if (!destroyed) fitCanvas();
        });
        resizeObserver.observe(canvas);
      }

      function onKeyDown(event) {
        if (event.key === "Escape") {
          hideConfirm();
          closeStampsMenu();
        }
      }

      STAMPS.concat(FIGURES).forEach(function (entry) {
        entry.uri = entry.uri || uri(entry.svg);
        getImage(entry.uri);
      });

      rafId = window.requestAnimationFrame(function () {
        rafId = 0;
        if (!destroyed) fitCanvas();
      });

      updateTools();
      EJ.Mascot.say("¡A dibujar! Elige un color.");

      return {
        repeat: function () {
          if (destroyed) return;
          EJ.Mascot.say("Elige un color y dibuja con el mouse.");
        },
        destroy: function () {
          if (destroyed) return;
          destroyed = true;
          clearAllTimers();
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          if (resizeObserver) {
            resizeObserver.disconnect();
            resizeObserver = null;
          }
          window.removeEventListener("resize", fitCanvas);
          window.removeEventListener("orientationchange", fitCanvas);
          document.removeEventListener("keydown", onKeyDown);
          if (canvas) {
            canvas.removeEventListener("pointerdown", onPointerDown);
            canvas.removeEventListener("pointermove", onPointerMove);
            canvas.removeEventListener("pointerup", endStroke);
            canvas.removeEventListener("pointercancel", endStroke);
            canvas.width = 0;
            canvas.height = 0;
          }
          EJ.Speech.stop();
          items = [];
          currentStroke = null;
          imageCache = {};
          swatchButtons = [];
          brushButtons = [];
          hideConfirm();
          if (stampsMenu && stampsMenu.parentNode) stampsMenu.parentNode.removeChild(stampsMenu);
          stampsMenu = null;
          stampsBtn = null;
          eraserBtn = null;
          if (rootEl && rootEl.parentNode) rootEl.parentNode.removeChild(rootEl);
          rootEl = null;
          wrapEl = null;
          canvas = null;
          ctx = null;
          barEl = null;
          stampLayer = null;
        }
      };
    }
  });
})();
