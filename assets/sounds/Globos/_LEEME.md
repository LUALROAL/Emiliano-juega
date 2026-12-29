# `assets/sounds/Globos/` — Sonidos reales del juego Globos

**Qué va acá:** 2 archivos MP3.
**Ojo con la mayúscula:** la carpeta se llama `Globos`, con G mayúscula.
En GitHub Pages las rutas distinguen mayúsculas de minúsculas: si la carpeta
se llama `globos`, el sonido no suena en la web (aunque sí en Windows).

> **Ya están puestos:** los 2 MP3 están en esta carpeta y suenan en la app.

## Los 2 archivos

| Archivo | Duración | Para qué suena |
| --- | --- | --- |
| `estallando-globos.mp3` | 1,03 s | Al tocar un globo. Reemplaza al estallido sintetizado y a la onomatopeya "¡Pop!" de la narradora. Se dispara **superpuesto**: pueden sonar hasta 4 a la vez. |
| `inflando-globos.mp3` | 3,29 s | Cuando aparece un globo nuevo, con **throttle de 7 s**: como dura 3,3 s, si sonara en cada aparición sería un zumbido permanente. |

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

- **`estallando-globos.mp3` se repite mucho.** Un estallido real de globo
  asusta a un nene de 2 años: buscá uno **corto, opaco y sin agudo**. Si el
  archivo actual tiene un "crack" fuerte, conviene reemplazarlo.
- **`inflando-globos.mp3` es un ambiente** (aire entrando). Nada de voces ni
  de melodía.
- **Regla del proyecto:** si al escucharlo con auriculares te sobresaltás,
  no va.

## Si falta un archivo

- Sin `estallando-globos.mp3`, la app usa el estallido sintetizado de
  `js/audio.js`. No se rompe nada.
- Sin `inflando-globos.mp3`, simplemente no suena nada al aparecer.
  No hay respaldo: es ambiente, no información.
