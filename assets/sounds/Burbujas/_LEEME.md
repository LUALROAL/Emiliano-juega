# `assets/sounds/Burbujas/` — Sonidos reales del juego Burbujas

**Qué va acá:** 2 archivos MP3.
**Ojo con la mayúscula:** la carpeta se llama `Burbujas`, con B mayúscula.
En GitHub Pages las rutas distinguen mayúsculas de minúsculas: si la carpeta
se llama `burbujas`, el sonido no suena en la web (aunque sí en Windows).

> **Ya están puestos:** los 2 MP3 están en esta carpeta y suenan en la app.

## Los 2 archivos

| Archivo | Duración | Para qué suena |
| --- | --- | --- |
| `burbuja-estallando.mp3` | 1,06 s | Al tocar una burbuja. Es el "pop" de verdad y reemplaza a la onomatopeya que decía la narradora. Se dispara **superpuesto**: pueden sonar hasta 4 a la vez. |
| `burbujas-apareciendo.mp3` | 5,50 s | Cuando aparece una burbuja nueva, con **throttle de 9 s**: como dura 5,5 s, si sonara en cada aparición sería un zumbido permanente. |

## Formatos

| Propiedad | Valor |
| --- | --- |
| Formato | MP3 128 kbps (o OGG) |
| Canales | Mono |
| Frecuencia | 44.1 kHz |
| Pico | −3 dBFS máximo |
| Inicio | Fade-in de 20 ms |
| Final | Fade-out de 80 ms, nunca corte seco |

## Advertencias

- **`burbuja-estallando.mp3` se repite mucho** (el nene toca rápido). Tiene
  que ser corto, suave y sin agudo filoso: un "pop" fuerte lastima el oído
  cuando se repite diez veces por segundo.
- **`burbujas-apareciendo.mp3` es un ambiente**, no un efecto puntual. Nada
  de voces ni de melodía: sólo burbujeo. Si se vuelve protagonista, bajale
  el volumen al archivo (no al código).
- **Regla del proyecto:** si al escucharlo con auriculares te sobresaltás,
  no va.

## Si falta un archivo

- Sin `burbuja-estallando.mp3`, la app usa el "pop" sintetizado de
  `js/audio.js`. No se rompe nada.
- Sin `burbujas-apareciendo.mp3`, simplemente no suena nada al aparecer.
  No hay respaldo: es ambiente, no información.
