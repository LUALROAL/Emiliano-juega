/* =============================================================
   games/animals.js — Juego 2: Los animales
   Tres modos: "Encuentra el animal", "¿Quién hace ese sonido?"
   y "Granja libre". Ilustraciones SVG hechas a mano, sin
   recursos externos.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});
  var Util = EJ.Util;

  var INK = "#22406B";
  var EYE_INK = "#22375A";
  var PINK = "#FF9EC4";

  var FREE_GREETING = "¡Mira la granja! Toca un animal y escucha su nombre.";

  /* ------------------------------------------------------------- Utilidades */

  function round1(value) {
    return Math.round(value * 10) / 10;
  }

  function frame(parts) {
    return (
      '<svg viewBox="0 0 120 100" aria-hidden="true" focusable="false">' +
      parts.join("") +
      "</svg>"
    );
  }

  function shadow() {
    return '<ellipse cx="60" cy="95" rx="32" ry="4.5" fill="' + INK + '" opacity="0.12"/>';
  }

  /** Par de ojos grandes con brillo, en el estilo de la app. */
  function eyes(leftX, rightX, cy, rx, ry) {
    var eyeRX = rx || 7;
    var eyeRY = ry || 8;
    var pupil = Math.max(2.6, eyeRX * 0.56);
    var shine = Math.max(1.3, eyeRX * 0.24);
    return (
      '<ellipse cx="' + leftX + '" cy="' + cy + '" rx="' + eyeRX + '" ry="' + eyeRY + '" fill="#FFFFFF"/>' +
      '<ellipse cx="' + rightX + '" cy="' + cy + '" rx="' + eyeRX + '" ry="' + eyeRY + '" fill="#FFFFFF"/>' +
      '<circle cx="' + round1(leftX + 0.5) + '" cy="' + round1(cy + 1) + '" r="' + round1(pupil) + '" fill="' + EYE_INK + '"/>' +
      '<circle cx="' + round1(rightX + 0.5) + '" cy="' + round1(cy + 1) + '" r="' + round1(pupil) + '" fill="' + EYE_INK + '"/>' +
      '<circle cx="' + round1(leftX - 1.4) + '" cy="' + round1(cy - 1.6) + '" r="' + round1(shine) + '" fill="#FFFFFF"/>' +
      '<circle cx="' + round1(rightX - 1.4) + '" cy="' + round1(cy - 1.6) + '" r="' + round1(shine) + '" fill="#FFFFFF"/>'
    );
  }

  function cheeks(leftX, rightX, cy) {
    return (
      '<ellipse cx="' + leftX + '" cy="' + cy + '" rx="7" ry="4.4" fill="' + PINK + '" opacity="0.6"/>' +
      '<ellipse cx="' + rightX + '" cy="' + cy + '" rx="7" ry="4.4" fill="' + PINK + '" opacity="0.6"/>'
    );
  }

  /* ------------------------------------------------------ Ilustraciones SVG */

  function dogArt() {
    return frame([
      shadow(),
      '<path d="M88 80c10-3 12-12 6-16" fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>',
      '<ellipse cx="60" cy="83" rx="24" ry="14" fill="#D89A54" stroke="' + INK + '" stroke-width="4"/>',
      '<ellipse cx="60" cy="87" rx="12" ry="7" fill="#F4D3A6" opacity="0.75"/>',
      '<ellipse cx="30" cy="52" rx="11" ry="20" fill="#B97636" stroke="' + INK + '" stroke-width="4" transform="rotate(-16 30 52)"/>',
      '<ellipse cx="90" cy="52" rx="11" ry="20" fill="#B97636" stroke="' + INK + '" stroke-width="4" transform="rotate(16 90 52)"/>',
      '<ellipse cx="60" cy="48" rx="29" ry="26" fill="#E8A45C" stroke="' + INK + '" stroke-width="4.5"/>',
      '<ellipse cx="48" cy="38" rx="10" ry="9" fill="#C98442" opacity="0.45"/>',
      eyes(48, 72, 44, 7, 8),
      '<ellipse cx="60" cy="64" rx="15" ry="11" fill="#FBE7CA" stroke="' + INK + '" stroke-width="3.2"/>',
      '<path d="M54 57h12l-6 7z" fill="#3A2A22" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
      '<path d="M60 64v4" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M60 68c-2 4-7 4-9 1M60 68c2 4 7 4 9 1" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
      '<ellipse cx="62" cy="73" rx="3.6" ry="4.2" fill="#FF8FA3"/>',
      cheeks(39, 81, 57)
    ]);
  }

  function catArt() {
    return frame([
      shadow(),
      '<path d="M86 84c10-2 12-14 4-18" fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>',
      '<path d="M86 84c10-2 12-14 4-18" fill="none" stroke="#F7B267" stroke-width="4" stroke-linecap="round"/>',
      '<ellipse cx="60" cy="84" rx="24" ry="13" fill="#F7B267" stroke="' + INK + '" stroke-width="4"/>',
      '<ellipse cx="60" cy="88" rx="11" ry="6" fill="#FFE7C4" opacity="0.8"/>',
      '<path d="M38 34 42 12 58 26Z" fill="#F9C784" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>',
      '<path d="M43 29 45 19 53 27Z" fill="#FFB7C8"/>',
      '<path d="M82 34 78 12 62 26Z" fill="#F9C784" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>',
      '<path d="M77 29 75 19 67 27Z" fill="#FFB7C8"/>',
      '<ellipse cx="60" cy="50" rx="28" ry="25" fill="#F9C784" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M52 28c-1 3-1 5 0 7M60 26v8M68 28c1 3 1 5 0 7" fill="none" stroke="#C97A3C" stroke-width="3.2" stroke-linecap="round"/>',
      eyes(48, 72, 46, 7.5, 8.5),
      '<path d="M56 55h8l-4 5z" fill="#F08AA5" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>',
      '<path d="M60 60v3M60 63c-2 3-6 3-8 0M60 63c2 3 6 3 8 0" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      '<path d="M24 52h13M24 59h13M96 52H83M96 59H83" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
      cheeks(37, 83, 58)
    ]);
  }

  function cowArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="84" rx="26" ry="13" fill="#FFFFFF" stroke="' + INK + '" stroke-width="4"/>',
      '<ellipse cx="30" cy="46" rx="11" ry="8" fill="#F6C7C7" stroke="' + INK + '" stroke-width="4" transform="rotate(-14 30 46)"/>',
      '<ellipse cx="90" cy="46" rx="11" ry="8" fill="#F6C7C7" stroke="' + INK + '" stroke-width="4" transform="rotate(14 90 46)"/>',
      '<path d="M44 27c-2-8 1-13 9-13-3 4-3 9-1 13z" fill="#FFE7A8" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<path d="M76 27c2-8-1-13-9-13 3 4 3 9 1 13z" fill="#FFE7A8" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<ellipse cx="60" cy="50" rx="28" ry="25" fill="#FFFFFF" stroke="' + INK + '" stroke-width="4.5"/>',
      '<ellipse cx="45" cy="35" rx="9" ry="6" fill="#5C4433" opacity="0.85" transform="rotate(-12 45 35)"/>',
      '<ellipse cx="77" cy="41" rx="7" ry="9" fill="#5C4433" opacity="0.85" transform="rotate(12 77 41)"/>',
      eyes(49, 71, 47, 7, 8),
      '<ellipse cx="60" cy="65" rx="19" ry="12" fill="#FFD9DE" stroke="' + INK + '" stroke-width="3.4"/>',
      '<ellipse cx="53" cy="64" rx="3" ry="4" fill="#C4737E"/>',
      '<ellipse cx="67" cy="64" rx="3" ry="4" fill="#C4737E"/>',
      '<path d="M53 70c2 3 4 3 6 0M61 70c2 3 4 3 6 0" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
      cheeks(36, 84, 57)
    ]);
  }

  function pigArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="84" rx="24" ry="13" fill="#FFAFBF" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M86 78c8 0 10-6 5-9-4-2-7 2-3 5" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>',
      '<path d="M86 78c8 0 10-6 5-9-4-2-7 2-3 5" fill="none" stroke="#FF8DA1" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M39 28 25 38c-4 2-3 7 2 7h15z" fill="#FF9CB0" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>',
      '<path d="M81 28 95 38c4 2 3 7-2 7H78z" fill="#FF9CB0" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>',
      '<path d="M30 40c3 1 6 2 8 4" fill="none" stroke="#E86A85" stroke-width="2.4" stroke-linecap="round"/>',
      '<path d="M90 40c-3 1-6 2-8 4" fill="none" stroke="#E86A85" stroke-width="2.4" stroke-linecap="round"/>',
      '<ellipse cx="60" cy="50" rx="27" ry="24" fill="#FFB7C5" stroke="' + INK + '" stroke-width="4.5"/>',
      eyes(48, 72, 43, 6.5, 7.5),
      '<ellipse cx="60" cy="64" rx="15" ry="11" fill="#FF8DA1" stroke="' + INK + '" stroke-width="3.6"/>',
      '<ellipse cx="54" cy="64" rx="3" ry="4" fill="#C2586C"/>',
      '<ellipse cx="66" cy="64" rx="3" ry="4" fill="#C2586C"/>',
      cheeks(36, 84, 54)
    ]);
  }

  function duckArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="76" rx="30" ry="18" fill="#FFE066" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M41 70c10-8 28-8 38 0-11 10-27 10-38 0z" fill="#FFD24D" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<path d="M44 92v5M38 97h12M76 92v5M70 97h12" stroke="#FFA43B" stroke-width="5" stroke-linecap="round"/>',
      '<circle cx="60" cy="42" r="22" fill="#FFE066" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M45 24c-1-6 4-9 7-7" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>',
      eyes(52, 68, 35, 6, 7),
      '<path d="M46 45c6-5 22-5 28 0 4 3 2 10-6 11H54c-8-1-11-8-4-11z" fill="#FFA43B" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      cheeks(37, 83, 51)
    ]);
  }

  function horseArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="88" rx="26" ry="11" fill="#C98B5E" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M50 56h20v26c0 6-20 6-20 0z" fill="#C98B5E" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M47 20c-9 8-12 20-10 31 2 9 6 15 11 18-7-10-9-19-8-29 1-8 3-14 7-20z" fill="#6E4526" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<path d="M47 21 44 8 54 15Z" fill="#C98B5E" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<path d="M73 21 76 8 66 15Z" fill="#C98B5E" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<path d="M60 14c12 0 20 11 20 25 0 18-9 30-20 30s-20-12-20-30c0-14 8-25 20-25z" fill="#C98B5E" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M54 16c0-6 4-9 8-9-3 4-3 7-2 10" fill="#6E4526" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>',
      eyes(50, 70, 40, 6.5, 7.5),
      '<ellipse cx="60" cy="64" rx="15" ry="11" fill="#F2C9A4" stroke="' + INK + '" stroke-width="3.2"/>',
      '<ellipse cx="55" cy="63" rx="2.8" ry="3.6" fill="#8A5A3C"/>',
      '<ellipse cx="65" cy="63" rx="2.8" ry="3.6" fill="#8A5A3C"/>',
      '<path d="M55 70c2 3 8 3 10 0" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
      cheeks(45, 75, 52)
    ]);
  }

  function henArt() {
    return frame([
      shadow(),
      '<path d="M78 60c9-6 15-12 21-9-2 8-7 13-13 15" fill="#FFE066" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>',
      '<ellipse cx="60" cy="72" rx="27" ry="20" fill="#FFF3C4" stroke="' + INK + '" stroke-width="4.5"/>',
      '<ellipse cx="45" cy="74" rx="9" ry="12" fill="#FFE066" stroke="' + INK + '" stroke-width="3.4" transform="rotate(-12 45 74)"/>',
      '<path d="M50 90v5M44 95h12M70 90v5M64 95h12" stroke="#FFA43B" stroke-width="4.4" stroke-linecap="round"/>',
      '<path d="M49 25c-3-8 4-11 7-5 0-8 8-9 9-2 4-6 10-2 6 6z" fill="#E5484D" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>',
      '<circle cx="60" cy="42" r="19" fill="#FFF8D9" stroke="' + INK + '" stroke-width="4.5"/>',
      eyes(52, 68, 38, 5.6, 6.6),
      '<path d="M54 45h12l-6 8z" fill="#FFA726" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      '<ellipse cx="60" cy="58" rx="5" ry="6" fill="#E5484D" stroke="' + INK + '" stroke-width="2.8"/>',
      cheeks(42, 78, 48)
    ]);
  }

  function sheepArt() {
    var wool = "";
    for (var i = 0; i < 10; i += 1) {
      var angle = (i / 10) * Math.PI * 2;
      var cx = 60 + Math.cos(angle) * 23;
      var cy = 47 + Math.sin(angle) * 19;
      wool +=
        '<circle cx="' + round1(cx) + '" cy="' + round1(cy) +
        '" r="12.5" fill="#FFFFFF" stroke="' + INK + '" stroke-width="4"/>';
    }
    return frame([
      shadow(),
      '<path d="M50 82v9M70 82v9" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>',
      wool,
      '<ellipse cx="60" cy="47" rx="27" ry="24" fill="#FFFFFF"/>',
      '<ellipse cx="40" cy="55" rx="9" ry="6" fill="#46536A" stroke="' + INK + '" stroke-width="3.2" transform="rotate(-16 40 55)"/>',
      '<ellipse cx="80" cy="55" rx="9" ry="6" fill="#46536A" stroke="' + INK + '" stroke-width="3.2" transform="rotate(16 80 55)"/>',
      '<ellipse cx="60" cy="61" rx="17" ry="16" fill="#46536A" stroke="' + INK + '" stroke-width="4"/>',
      eyes(53, 67, 57, 5.4, 6.6),
      '<ellipse cx="60" cy="68" rx="8" ry="6" fill="#6C7A8C" stroke="' + INK + '" stroke-width="2.6"/>',
      '<circle cx="57" cy="67" r="1.4" fill="' + INK + '"/>',
      '<circle cx="63" cy="67" r="1.4" fill="' + INK + '"/>',
      '<path d="M60 71v2M60 73c-2 2-5 2-6 0M60 73c2 2 5 2 6 0" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.9"/>'
    ]);
  }

  function elephantArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="84" rx="23" ry="13" fill="#8FC0EC" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M83 80c8 2 8 8 3 11" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>',
      '<ellipse cx="29" cy="50" rx="12" ry="17" fill="#B7D8F6" stroke="' + INK + '" stroke-width="4" transform="rotate(-14 29 50)"/>',
      '<ellipse cx="91" cy="50" rx="12" ry="17" fill="#B7D8F6" stroke="' + INK + '" stroke-width="4" transform="rotate(14 91 50)"/>',
      '<ellipse cx="60" cy="46" rx="26" ry="23" fill="#9CC5EE" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M55 23c-2-6 2-9 6-9-2 3-2 6 0 9" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>',
      eyes(50, 70, 42, 6.5, 7.5),
      '<path d="M54 58c-2 14 2 24 10 26 6 2 11-2 9-8" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>',
      '<path d="M54 58c-2 14 2 24 10 26 6 2 11-2 9-8" fill="none" stroke="#9CC5EE" stroke-width="6.5" stroke-linecap="round"/>',
      '<path d="M45 62c-3 5-2 8 2 10M76 62c3 5 2 8-2 10" fill="none" stroke="#FFFCF2" stroke-width="5" stroke-linecap="round"/>',
      cheeks(36, 84, 54)
    ]);
  }

  function lionArt() {
    var mane = "";
    for (var i = 0; i < 12; i += 1) {
      var angle = (i / 12) * Math.PI * 2;
      var cx = 60 + Math.cos(angle) * 27;
      var cy = 48 + Math.sin(angle) * 23;
      mane +=
        '<circle cx="' + round1(cx) + '" cy="' + round1(cy) +
        '" r="13" fill="#F0A93B" stroke="' + INK + '" stroke-width="4"/>';
    }
    return frame([
      shadow(),
      mane,
      '<circle cx="60" cy="48" r="26" fill="#F0A93B"/>',
      '<circle cx="44" cy="27" r="6.5" fill="#FFCE7A" stroke="' + INK + '" stroke-width="3.4"/>',
      '<circle cx="76" cy="27" r="6.5" fill="#FFCE7A" stroke="' + INK + '" stroke-width="3.4"/>',
      '<circle cx="60" cy="48" r="24" fill="#FFCE7A" stroke="' + INK + '" stroke-width="4.5"/>',
      eyes(50, 70, 42, 6.6, 7.6),
      '<ellipse cx="60" cy="58" rx="15" ry="11" fill="#FFF1D6" stroke="' + INK + '" stroke-width="3.4"/>',
      '<path d="M54 52h12l-6 7z" fill="#B96A3E" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>',
      '<path d="M60 59v4M60 63c-2 3-6 3-8 0M60 63c2 3 6 3 8 0" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      '<circle cx="50" cy="55" r="1.3" fill="' + INK + '"/>',
      '<circle cx="54" cy="54" r="1.3" fill="' + INK + '"/>',
      '<circle cx="70" cy="55" r="1.3" fill="' + INK + '"/>',
      '<circle cx="66" cy="54" r="1.3" fill="' + INK + '"/>',
      cheeks(41, 79, 53)
    ]);
  }

  function tigerArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="84" rx="24" ry="13" fill="#FFB055" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M36 34 40 14 56 26Z" fill="#FFB055" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>',
      '<path d="M42 29 44 21 51 27Z" fill="#FFD9B0"/>',
      '<path d="M84 34 80 14 64 26Z" fill="#FFB055" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>',
      '<path d="M78 29 76 21 69 27Z" fill="#FFD9B0"/>',
      '<ellipse cx="60" cy="50" rx="28" ry="25" fill="#FFB055" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M60 28v9M52 30c-1 4-1 6 0 8M68 30c1 4 1 6 0 8" fill="none" stroke="#4B3220" stroke-width="3.4" stroke-linecap="round"/>',
      '<path d="M35 42c4 2 6 4 7 7M85 42c-4 2-6 4-7 7" fill="none" stroke="#4B3220" stroke-width="3.2" stroke-linecap="round"/>',
      eyes(49, 71, 45, 7, 8),
      '<ellipse cx="60" cy="63" rx="17" ry="11" fill="#FFF6E8" stroke="' + INK + '" stroke-width="3.4"/>',
      '<path d="M55 57h10l-5 6z" fill="#F08A8A" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>',
      '<path d="M60 63v3M60 66c-2 3-6 3-8 0M60 66c2 3 6 3 8 0" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      cheeks(37, 83, 55)
    ]);
  }

  function giraffeArt() {
    return frame([
      shadow(),
      '<ellipse cx="50" cy="94" rx="5" ry="4" fill="#E8962E" stroke="' + INK + '" stroke-width="3"/>',
      '<ellipse cx="70" cy="94" rx="5" ry="4" fill="#E8962E" stroke="' + INK + '" stroke-width="3"/>',
      '<ellipse cx="60" cy="84" rx="23" ry="11" fill="#FFD97D" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M50 40h20v38c0 6-20 6-20 0z" fill="#FFD97D" stroke="' + INK + '" stroke-width="4"/>',
      '<path d="M70 22c5 10 6 22 4 32" fill="none" stroke="#E8962E" stroke-width="5" stroke-linecap="round"/>',
      '<ellipse cx="57" cy="53" rx="4.5" ry="5.5" fill="#D98B2B" opacity="0.85"/>',
      '<ellipse cx="65" cy="63" rx="4.5" ry="5.5" fill="#D98B2B" opacity="0.85"/>',
      '<ellipse cx="57" cy="70" rx="4" ry="5" fill="#D98B2B" opacity="0.85"/>',
      '<ellipse cx="64" cy="78" rx="4" ry="5" fill="#D98B2B" opacity="0.85"/>',
      '<path d="M52 22v-9M68 22v-9" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>',
      '<circle cx="52" cy="9" r="5" fill="#E8962E" stroke="' + INK + '" stroke-width="3.4"/>',
      '<circle cx="68" cy="9" r="5" fill="#E8962E" stroke="' + INK + '" stroke-width="3.4"/>',
      '<ellipse cx="41" cy="28" rx="7.5" ry="4.5" fill="#FFD97D" stroke="' + INK + '" stroke-width="3.6" transform="rotate(-20 41 28)"/>',
      '<ellipse cx="79" cy="28" rx="7.5" ry="4.5" fill="#FFD97D" stroke="' + INK + '" stroke-width="3.6" transform="rotate(20 79 28)"/>',
      '<ellipse cx="60" cy="34" rx="18" ry="15" fill="#FFD97D" stroke="' + INK + '" stroke-width="4.5"/>',
      '<ellipse cx="50" cy="30" rx="4" ry="5" fill="#D98B2B" opacity="0.8"/>',
      '<ellipse cx="70" cy="28" rx="3.4" ry="4" fill="#D98B2B" opacity="0.8"/>',
      '<ellipse cx="60" cy="43" rx="11" ry="8" fill="#FFEFC9" stroke="' + INK + '" stroke-width="3.2"/>',
      '<circle cx="56" cy="42" r="1.8" fill="' + INK + '"/>',
      '<circle cx="64" cy="42" r="1.8" fill="' + INK + '"/>',
      eyes(52, 68, 33, 5.4, 6.4),
      cheeks(44, 76, 40)
    ]);
  }

  function monkeyArt() {
    return frame([
      shadow(),
      '<path d="M84 76c11 4 11 15 0 17" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>',
      '<path d="M84 76c11 4 11 15 0 17" fill="none" stroke="#A9714B" stroke-width="3" stroke-linecap="round"/>',
      '<ellipse cx="60" cy="86" rx="20" ry="11" fill="#A9714B" stroke="' + INK + '" stroke-width="4"/>',
      '<circle cx="30" cy="48" r="11" fill="#A9714B" stroke="' + INK + '" stroke-width="4"/>',
      '<circle cx="90" cy="48" r="11" fill="#A9714B" stroke="' + INK + '" stroke-width="4"/>',
      '<circle cx="30" cy="48" r="5.5" fill="#E8B48D"/>',
      '<circle cx="90" cy="48" r="5.5" fill="#E8B48D"/>',
      '<ellipse cx="60" cy="48" rx="26" ry="24" fill="#A9714B" stroke="' + INK + '" stroke-width="4.5"/>',
      '<path d="M60 32c-12 0-20 8-20 18 0 12 9 19 20 19s20-7 20-19c0-10-8-18-20-18z" fill="#F0C39B" stroke="' + INK + '" stroke-width="3.4"/>',
      '<path d="M56 24c-1-6 4-9 7-8-3 2-4 5-3 8" fill="#7A4A2C"/>',
      eyes(51, 69, 46, 6.2, 7.2),
      '<ellipse cx="60" cy="61" rx="10" ry="7" fill="#FFE3C6" stroke="' + INK + '" stroke-width="2.8"/>',
      '<circle cx="56" cy="60" r="1.5" fill="' + INK + '"/>',
      '<circle cx="64" cy="60" r="1.5" fill="' + INK + '"/>',
      '<path d="M54 65c2 3 10 3 12 0" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
      cheeks(41, 79, 55)
    ]);
  }

  function rabbitArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="86" rx="20" ry="11" fill="#F6E3EE" stroke="' + INK + '" stroke-width="4"/>',
      '<ellipse cx="47" cy="26" rx="8.5" ry="18" fill="#F6E3EE" stroke="' + INK + '" stroke-width="4" transform="rotate(-8 47 26)"/>',
      '<ellipse cx="47" cy="27" rx="4.4" ry="12" fill="#FFB7C8" transform="rotate(-8 47 27)"/>',
      '<ellipse cx="73" cy="26" rx="8.5" ry="18" fill="#F6E3EE" stroke="' + INK + '" stroke-width="4" transform="rotate(8 73 26)"/>',
      '<ellipse cx="73" cy="27" rx="4.4" ry="12" fill="#FFB7C8" transform="rotate(8 73 27)"/>',
      '<ellipse cx="60" cy="58" rx="25" ry="21" fill="#F6E3EE" stroke="' + INK + '" stroke-width="4.5"/>',
      eyes(50, 70, 54, 6.4, 7.4),
      '<path d="M56 62h8l-4 5z" fill="#F08AA5" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>',
      '<path d="M60 67v3M60 70c-2 3-6 3-8 0M60 70c2 3 6 3 8 0" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      '<rect x="56.4" y="72" width="3.6" height="5.6" rx="1.3" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/>',
      '<rect x="60.6" y="72" width="3.6" height="5.6" rx="1.3" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/>',
      '<path d="M32 60h12M32 66h12M88 60H76M88 66H76" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
      cheeks(42, 78, 64)
    ]);
  }

  function bearArt() {
    return frame([
      shadow(),
      '<ellipse cx="60" cy="86" rx="22" ry="11" fill="#B8835A" stroke="' + INK + '" stroke-width="4"/>',
      '<circle cx="38" cy="28" r="10" fill="#A9764E" stroke="' + INK + '" stroke-width="4"/>',
      '<circle cx="82" cy="28" r="10" fill="#A9764E" stroke="' + INK + '" stroke-width="4"/>',
      '<circle cx="38" cy="28" r="5" fill="#C99A72"/>',
      '<circle cx="82" cy="28" r="5" fill="#C99A72"/>',
      '<ellipse cx="60" cy="50" rx="28" ry="25" fill="#B8835A" stroke="' + INK + '" stroke-width="4.5"/>',
      eyes(49, 71, 44, 6.6, 7.6),
      '<ellipse cx="60" cy="62" rx="15" ry="12" fill="#EBCBA6" stroke="' + INK + '" stroke-width="3.2"/>',
      '<ellipse cx="60" cy="56" rx="7" ry="5" fill="#3A2A22" stroke="' + INK + '" stroke-width="2.4"/>',
      '<path d="M60 61v4M60 65c-2 3-6 3-8 0M60 65c2 3 6 3 8 0" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      cheeks(38, 82, 54)
    ]);
  }

  /* --------------------------------------------------------------- Catálogo */

  var ANIMALS = [
    { id: "perro", name: "Perro", article: "el", sound: "guau", bg: "#FFE6C7", art: dogArt },
    { id: "gato", name: "Gato", article: "el", sound: "miau", bg: "#FFE1EC", art: catArt },
    { id: "vaca", name: "Vaca", article: "la", sound: "muu", bg: "#E4F1FF", art: cowArt },
    { id: "cerdo", name: "Cerdo", article: "el", sound: "oinc", bg: "#FFE0E6", art: pigArt },
    { id: "pato", name: "Pato", article: "el", sound: "cuac", bg: "#DFF6E3", art: duckArt },
    { id: "caballo", name: "Caballo", article: "el", sound: "jii", bg: "#F4E3CD", art: horseArt },
    { id: "gallina", name: "Gallina", article: "la", sound: "cocorocó", bg: "#FFF3C4", art: henArt },
    { id: "oveja", name: "Oveja", article: "la", sound: "bee", bg: "#F0F0F8", art: sheepArt },
    { id: "elefante", name: "Elefante", article: "el", sound: "prrr", bg: "#DCEBFF", art: elephantArt },
    { id: "leon", name: "León", article: "el", sound: "grrr", bg: "#FFEFC2", art: lionArt },
    { id: "tigre", name: "Tigre", article: "el", sound: "grrr", bg: "#FFE3C7", art: tigerArt },
    { id: "jirafa", name: "Jirafa", article: "la", sound: "hum", bg: "#FFF5D1", art: giraffeArt },
    { id: "mono", name: "Mono", article: "el", sound: "u-u-á", bg: "#F0E2D0", art: monkeyArt },
    { id: "conejo", name: "Conejo", article: "el", sound: "sigue saltando", bg: "#F1E8FF", art: rabbitArt },
    { id: "oso", name: "Oso", article: "el", sound: "grrr suave", bg: "#EADFD5", art: bearArt }
  ];

  var artCache = {};

  function artOf(animal) {
    if (!artCache[animal.id]) artCache[animal.id] = animal.art();
    return artCache[animal.id];
  }

  /**
   * Ajusta el arte de las opciones al alto real de la tarjeta.
   * Se hace con JS porque los porcentajes no son fiables cuando
   * la tarjeta crece con su propio contenido.
   */
  function fitOptionArt() {
    if (!bodyEl) return;
    var spans = bodyEl.querySelectorAll(".ej-option__art");
    Array.prototype.forEach.call(spans, function (span) {
      var svg = span.querySelector("svg");
      if (!svg) return;
      var height = span.clientHeight;
      if (!height || height < 24) return;
      svg.style.height = height + "px";
      svg.style.width = "auto";
      svg.style.maxHeight = "none";
    });
  }

  function lower(text) {
    return String(text).toLocaleLowerCase("es");
  }

  function soundSentence(animal) {
    var text = String(animal.sound);
    return text.charAt(0).toUpperCase() + text.slice(1) + ".";
  }

  function animalPhrase(animal) {
    return animal.article + " " + lower(animal.name);
  }

  function animalNameForAria(animal) {
    return (animal.article === "la" ? "La " : "El ") + lower(animal.name);
  }

  /* --------------------------------------------------------------- Tarjeta */

  function icon() {
    var mane = "";
    for (var i = 0; i < 12; i += 1) {
      var angle = (i / 12) * Math.PI * 2;
      var cx = 65 + Math.cos(angle) * 25;
      var cy = 50 + Math.sin(angle) * 22;
      mane +=
        '<circle cx="' + round1(cx) + '" cy="' + round1(cy) +
        '" r="12" fill="#F0A93B" stroke="#22406B" stroke-width="4"/>';
    }
    return (
      '<svg viewBox="0 0 130 104" aria-hidden="true">' +
      '<path d="M62 6c31 0 56 18 56 43 0 15-12 22-24 22h-9c-9 0-14 5-14 12 0 8-6 12-15 12C25 95 6 75 6 50 6 26 31 6 62 6z" ' +
      'fill="#FFF7E3" stroke="#22406B" stroke-width="5"/>' +
      mane +
      '<circle cx="65" cy="50" r="25" fill="#F0A93B"/>' +
      '<circle cx="47" cy="30" r="6.5" fill="#FFCE7A" stroke="#22406B" stroke-width="4"/>' +
      '<circle cx="83" cy="30" r="6.5" fill="#FFCE7A" stroke="#22406B" stroke-width="4"/>' +
      '<circle cx="65" cy="51" r="23" fill="#FFCE7A" stroke="#22406B" stroke-width="4.5"/>' +
      '<ellipse cx="56" cy="46" rx="6" ry="7" fill="#FFFFFF"/>' +
      '<ellipse cx="74" cy="46" rx="6" ry="7" fill="#FFFFFF"/>' +
      '<circle cx="57" cy="47.5" r="3.4" fill="#22375A"/>' +
      '<circle cx="75" cy="47.5" r="3.4" fill="#22375A"/>' +
      '<circle cx="55.6" cy="45" r="1.3" fill="#FFFFFF"/>' +
      '<circle cx="73.6" cy="45" r="1.3" fill="#FFFFFF"/>' +
      '<ellipse cx="65" cy="60" rx="13" ry="9" fill="#FFF1D6" stroke="#22406B" stroke-width="3.2"/>' +
      '<path d="M60 55h10l-5 6z" fill="#B96A3E" stroke="#22406B" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M65 61v3M65 64c-2 2-5 2-6 0M65 64c2 2 5 2 6 0" fill="none" stroke="#22406B" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse cx="47" cy="58" rx="6" ry="4" fill="#FF9EC4" opacity="0.6"/>' +
      '<ellipse cx="83" cy="58" rx="6" ry="4" fill="#FF9EC4" opacity="0.6"/>' +
      '<path d="M104 20l4 9 9 2-7 6 2 9-8-5-8 5 2-9-7-6 9-2z" fill="#FFC107" stroke="#22406B" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="24" cy="24" r="4.5" fill="#4CAF50" stroke="#22406B" stroke-width="3"/>' +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------------ Estado */

  var MODES = [
    { id: "find", label: "Encuentra", aria: "Jugar a encontrar el animal" },
    { id: "sound", label: "El sonido", aria: "Jugar a adivinar quién hace ese sonido" },
    { id: "free", label: "Granja", aria: "Jugar en la granja libre con todos los animales" }
  ];

  var mode = "find";
  var quiz = null;
  var bodyEl = null;
  var toolbarEl = null;
  var wrapEl = null;
  var chips = [];
  var lastTarget = null;
  var freeTimers = [];

  function later(fn, delay) {
    var id = window.setTimeout(function () {
      freeTimers = freeTimers.filter(function (timer) {
        return timer !== id;
      });
      fn();
    }, delay);
    freeTimers.push(id);
    return id;
  }

  function clearFreeTimers() {
    freeTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    freeTimers = [];
  }

  /* ------------------------------------------------------------- Rondas quiz */

  function pickTarget() {
    var pool = ANIMALS.filter(function (animal) {
      return animal.id !== lastTarget;
    });
    var target = Util.pick(pool.length ? pool : ANIMALS);
    lastTarget = target.id;
    return target;
  }

  function buildOptions(target, optionCount, withNames) {
    var pool = ANIMALS.filter(function (animal) {
      return animal.id !== target.id;
    });
    var chosen = [target].concat(
      Util.sample(pool, Math.max(0, optionCount - 1))
    );

    return Util.shuffle(chosen).map(function (animal) {
      return {
        id: animal.id,
        label: animal.name,
        ariaLabel: animalNameForAria(animal) + ", que hace " + animal.sound,
        correct: animal.id === target.id,
        bg: animal.bg,
        art: artOf(animal),
        named: withNames
      };
    });
  }

  function buildFindRound() {
    var optionCount = EJ.State.optionsFor(2, 3);
    var target = pickTarget();
    var phrase = animalPhrase(target);
    var prompts = [
      "¿Dónde está " + phrase + "?",
      "Busca " + phrase,
      "¿Puedes encontrar " + phrase + "?",
      "Toca " + phrase,
      "¿Cuál es " + phrase + "?"
    ];
    var prompt = Util.pick(prompts);

    return {
      key: target.id,
      prompt: prompt,
      speak: prompt,
      sub: "Toca el animal que te pido",
      options: buildOptions(target, optionCount, true)
    };
  }

  function speakerVisual() {
    return (
      '<svg viewBox="0 0 64 64" aria-hidden="true">' +
      '<path d="M10 25h9l11-9v32l-11-9h-9z" fill="#FFC107" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M37 22c7 6 7 14 0 20" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M45 13c12 9 12 29 0 38" fill="none" stroke="#2196F3" stroke-width="4.5" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  function buildSoundRound() {
    var optionCount = EJ.State.optionsFor(2, 3);
    var target = pickTarget();
    var sound = target.sound;
    var shout = sound.charAt(0).toUpperCase() + sound.slice(1);

    return {
      key: target.id,
      prompt: "¿Quién hace «" + sound + "»?",
      speak: shout + ". ¿Quién hace " + sound + "?",
      sub: "Escucha con atención y toca el animal",
      visual: speakerVisual(),
      options: buildOptions(target, optionCount, false)
    };
  }

  function animalOptionHTML(opt) {
    var badge =
      '<span class="ej-option__badge" aria-hidden="true">' +
      '<svg viewBox="0 0 32 32" style="width:34px;height:34px;fill:#fff;stroke:#22406B;stroke-width:1.5px">' +
      '<use href="#i-check"></use></svg></span>';
    var art =
      '<span class="ej-option__art" aria-hidden="true">' + opt.art + "</span>";
    var label = opt.named
      ? '<span class="ej-option__label">' + Util.escapeHtml(opt.label) + "</span>"
      : '<span class="visually-hidden">' + Util.escapeHtml(opt.label) + "</span>";
    return badge + art + label;
  }

  function animalById(id) {
    return ANIMALS.filter(function (animal) {
      return animal.id === id;
    })[0];
  }

  function successText(opt) {
    var animal = animalById(opt.id);
    if (!animal) return "¡Muy bien!";
    return "¡Muy bien! Es " + animalPhrase(animal) + ". " + soundSentence(animal);
  }

  function hintText(opt) {
    var animal = animalById(opt.id);
    if (!animal) return "Mira, está aquí.";
    return "Mira, es " + animalPhrase(animal) + ".";
  }

  /* ------------------------------------------------------------ Modo libre */

  function introSentence(animal) {
    var opening = animal.article === "la" ? "Esta es " : "Este es ";
    return opening + animalPhrase(animal) + ". " + soundSentence(animal);
  }

  function renderFree() {
    var root = document.createElement("div");
    root.className = "ej-quiz";

    var head = document.createElement("div");
    head.className = "ej-quiz__head";

    var prompt = document.createElement("p");
    prompt.className = "ej-quiz__prompt";
    prompt.textContent = "Toca un animal y escucha su nombre";

    var sub = document.createElement("p");
    sub.className = "ej-quiz__sub";
    sub.textContent = "La granja está llena de amigos";

    head.appendChild(prompt);
    head.appendChild(sub);
    root.appendChild(head);

    var grid = document.createElement("div");
    grid.className = "ej-free-grid";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Animales de la granja");

    ANIMALS.forEach(function (animal, index) {
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "ej-free-tile";
      tile.style.setProperty("--tile-bg", animal.bg);
      tile.setAttribute("aria-label", animalNameForAria(animal) + ", hace " + animal.sound);
      tile.innerHTML =
        artOf(animal) +
        '<span class="ej-free-tile__label">' + Util.escapeHtml(animal.name) + "</span>";

      tile.addEventListener("click", function () {
        var anim = index % 2 === 0 ? "anim-bounce" : "anim-shake";
        tile.classList.remove("anim-bounce", "anim-shake");
        void tile.offsetWidth;
        tile.classList.add(anim);
        later(function () {
          tile.classList.remove(anim);
        }, 780);

        EJ.Audio.select();
        EJ.Rewards.sparkleAt(tile, 7);
        EJ.Mascot.say(introSentence(animal), { hold: 3000, mood: "happy" });
      });

      grid.appendChild(tile);
    });

    root.appendChild(grid);
    bodyEl.appendChild(root);
    EJ.Mascot.say(FREE_GREETING, { mood: "wave" });
  }

  /* -------------------------------------------------------------- Controles */

  function refreshChips() {
    chips.forEach(function (chip) {
      var active = chip.dataset.mode === mode;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function buildToolbar() {
    var bar = document.createElement("div");
    bar.className = "ej-play-toolbar ej-colors-toolbar";
    chips = [];

    MODES.forEach(function (definition) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ej-mini-btn";
      button.dataset.mode = definition.id;
      button.textContent = definition.label;
      button.setAttribute("aria-label", definition.aria);
      button.addEventListener("click", function () {
        if (mode === definition.id) {
          if (quiz) quiz.repeat();
          else EJ.Mascot.say(FREE_GREETING);
          return;
        }
        mode = definition.id;
        lastTarget = null;
        EJ.Audio.swoosh();
        refreshChips();
        renderMode();
      });
      chips.push(button);
      bar.appendChild(button);
    });

    refreshChips();
    return bar;
  }

  function renderMode() {
    if (!bodyEl) return;
    if (quiz) {
      quiz.destroy();
      quiz = null;
    }
    clearFreeTimers();
    EJ.Speech.stop();
    Util.clear(bodyEl);

    if (mode === "free") {
      renderFree();
      refreshChips();
      return;
    }

    var isSound = mode === "sound";
    quiz = EJ.Engine.createQuiz({
      gameId: "animals",
      category: "animals",
      stage: bodyEl,
      buildRound: isSound ? buildSoundRound : buildFindRound,
      optionHTML: animalOptionHTML,
      optionClass: function () {
        return "ej-option--animal";
      },
      successText: successText,
      hintText: hintText,
      advanceDelay: isSound ? 2100 : 1900,
      onRound: function () {
        fitOptionArt();
      }
    });
    quiz.start();
    refreshChips();
  }

  function handleResize() {
    if (bodyEl && mode !== "free") fitOptionArt();
  }

  /* --------------------------------------------------------------- Registro */

  EJ.ANIMALS = ANIMALS;

  EJ.registerGame({
    id: "animals",
    name: "Animales",
    desc: "Descubre los animales",
    cardColor: "#E4F6E9",
    tag: "Sonidos",
    order: 20,
    icon: icon,
    start: function (stage) {
      mode = "find";
      lastTarget = null;
      Util.clear(stage);

      var wrap = document.createElement("div");
      wrap.className = "ej-colors-game";
      wrapEl = wrap;

      toolbarEl = buildToolbar();

      bodyEl = document.createElement("div");
      bodyEl.className = "ej-colors-game__body";

      wrap.appendChild(toolbarEl);
      wrap.appendChild(bodyEl);
      stage.appendChild(wrap);

      window.addEventListener("resize", handleResize);
      window.addEventListener("orientationchange", handleResize);

      renderMode();

      return {
        repeat: function () {
          if (quiz) quiz.repeat();
          else EJ.Mascot.say(FREE_GREETING);
        },
        destroy: function () {
          if (quiz) {
            quiz.destroy();
            quiz = null;
          }
          clearFreeTimers();
          EJ.Speech.stop();
          window.removeEventListener("resize", handleResize);
          window.removeEventListener("orientationchange", handleResize);
          chips = [];
          bodyEl = null;
          toolbarEl = null;
          if (wrapEl && wrapEl.parentNode) wrapEl.parentNode.removeChild(wrapEl);
          wrapEl = null;
        }
      };
    }
  });
})();
