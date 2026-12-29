# Emiliano juega

**Aprendemos jugando** — Aplicación web educativa para niños y niñas de 2 a 4 años.

Diez juegos y un modo libre de exploración, con un elefante azul como mascota, narración en español, sonidos generados en el navegador y un cursor gigante pensado para quien recién empieza a usar el mouse.

Todo está hecho con **HTML5, CSS3 y JavaScript puro**. Sin frameworks, sin backend, sin base de datos, sin dependencias y sin conexión a internet.

---

## 1. Cómo ejecutar la aplicación

1. Descargá o copiá la carpeta completa del proyecto.
2. Hacé doble clic en **`index.html`**.
3. Se abre en el navegador y ya se puede jugar.

No hace falta instalar nada, ni npm, ni Node.js, ni un servidor local.

**Navegadores recomendados:** Chrome, Edge o Firefox actualizados.

- La aplicación funciona desde `file://`.
- La voz usa las voces instaladas en el sistema. Si no hay ninguna voz en español, la app sigue funcionando igual con las instrucciones en pantalla.
- La música y la mayoría de los efectos se generan con Web Audio API. Los sonidos de animales, burbujas y globos son MP3 locales incluidos en el proyecto: no se descarga nada de internet.
- La primera interacción con la página habilita el audio y la voz, por una política de los navegadores.

### Pantalla completa

- Botón con el ícono de pantalla completa, arriba a la derecha, en la bienvenida, el menú y los juegos.
- Se sale con el botón o con **Escape**.
- Si el navegador no permite pantalla completa, la app avisa y se puede usar **F11**.

---

## 2. Cómo jugar

### Pantalla de bienvenida

- El elefante saluda y dice el nombre del niño o la niña.
- **¡Vamos a jugar!** abre el menú de juegos.
- Arriba están los controles de sonido, pantalla completa y configuración de adultos.

### Menú

Cada tarjeta es un botón gigante con una ilustración. Al pasar el mouse crece, al hacer clic se hunde y se reproduce el nombre del juego.

| Juego | Qué trabaja |
| --- | --- |
| **Colores** | Reconocer colores y elegir con el mouse |
| **Animales** | Nombrar animales, asociar onomatopeyas y explorar la granja |
| **Números** | Reconocer numerales, contar objetos y contar con el clic |
| **Figuras** | Diferenciar 11 formas: círculo, cuadrado, triángulo, rectángulo, rombo, pentágono, óvalo, estrella, corazón, nube y cruz |
| **Grande y pequeño** | Comparar tamaños, posiciones y longitudes |
| **Burbujas** | Precisión y coordinación mano-ojo |
| **Globos** | Seguimiento visual y clic en movimiento |
| **Parejas** | Memoria y asociación visual |
| **Piano** | Exploración sonora, causa y efecto, imitación |
| **Dibujar** | Trazo, elección de color y creatividad |
| **Jugar libremente** | Exploración sin objetivos |

Cada juego tiene, arriba:

- **Inicio** (casita): vuelve al menú.
- **Repetir**: vuelve a decir la instrucción y, en “El sonido”, a reproducir el sonido del animal.
- **Sonido**: silencia o activa el audio (voz, efectos y música). Es un atajo del mute general: si en **Accesibilidad** está activado "Desactivar todos los sonidos", el parlantito queda en silencio y lo avisa.
- **Pantalla completa**.
- **Estrellas**: las ganadas hasta ahora.

Dentro de cada juego, el elefante acompaña con una burbuja de texto y voz.

### Cómo son los aciertos y los errores

- Un acierto hace saltar el botón, ilumina la respuesta, **agranda la opción elegida** y muestra estrellas.
- La ronda **no avanza hasta que terminan la voz y el sonido** del animal. Recién ahí pasa a la siguiente pregunta, con un mínimo de espera configurable y un tope de seguridad de 12 segundos.
- Un error **no** hace sonidos feos, **no** quita estrellas y **no** muestra cruces rojas. La mascota dice algo amable y, después de algunos intentos, se resalta suavemente la respuesta correcta.
- Cada 100 estrellas hay una celebración especial: modal, elefante bailando y confeti a montones.
- Aparte, cada 3 estrellas sale un puñado de confeti suelto que **no** abre ningún modal ni frena la ronda.
- No hay vidas, tiempos límite, rankings ni puntajes negativos.

### Detalle por juego

**Colores**
- Niveles de 2, 3 y 4 colores según la dificultad.
- Frases variadas: “¿Dónde está el rojo?”, “Busca el azul”, “Presiona el amarillo”.
- En una misma ronda se evitan colores demasiado parecidos.
- **Jugar libremente**: toca los 9 colores y escucha su nombre.
- **Ocultar nombres**: deja sólo los colores, sin texto.

**Animales**
- 15 animales con ilustración SVG propia, nombre y onomatopeya.
- **Encuentra el animal**: “¿Dónde está el gato?”.
- **El sonido**: suena el animal y hay que tocar cuál es; la pregunta es “¿Quién hace este sonido?”.
- **Granja**: todos los animales se pueden tocar para escuchar su nombre y su sonido.
- **La narradora no imita sonidos**: dice sólo el nombre (“Este es el gato.”, “¡Muy bien! Es la vaca.”). El sonido lo pone el mp3. La onomatopeya escrita sigue en el `aria-label` de las tarjetas, para lectores de pantalla.
- **Fotos y sonidos reales**: si existe `assets/images/animals/<id>.jpg` se muestra la foto; si no, el SVG de siempre. Lo mismo con `assets/sounds/animals/<id>.mp3`: si está, suena el animal; si falta, la onomatopeya la narra la voz del sistema. Se pueden agregar de a uno sin romper nada.

**Números**
- **Encuentra el número**: todas las opciones van de 0 a 10, siempre. La dificultad cambia cuántas opciones se muestran (2 a 4), no qué números aparecen.
- **Contemos juntos**: aparecen manzanas o estrellas y la mascota cuenta lentamente, iluminando cada objeto.
- **Presiona y cuenta**: cada clic suma uno y dice el número. Se puede reiniciar el conteo.

**Figuras**
- Once figuras: círculo, cuadrado, triángulo, rectángulo, rombo, pentágono, óvalo, estrella, corazón, nube y cruz.
- En las primeras rondas todas las figuras tienen el mismo color, para mirar la forma y no el color.
- **Encuentra la figura** y **juego libre**.
- Al acertar, la figura gira suavemente.

**Grande y pequeño**
- Pares: grande/pequeño, arriba/abajo, dentro/fuera, largo/corto.
- Escenas grandes, sin distractores.

**Burbujas**
- Burbujas de 100 a 180 px que flotan despacio. Hasta 9 a la vez.
- Modos **Libre**, **Colores** y **Conteo**.
- **Sonido real**: al explotar suena `assets/sounds/Burbujas/burbuja-estallando.mp3` (se puede superponer: hasta 4 a la vez). Cuando aparece una burbuja, cada 9 segundos como máximo, suena `burbujas-apareciendo.mp3`. Si falta un archivo, vuelve el “pop” sintetizado.
- **La voz** ya no imita el sonido. En **Libre** no habla al explotar: alcanza con el efecto real. En **Colores** felicita el color (“¡Era la burbuja roja!”). En **Conteo** dice sólo el número: “uno”, “dos”, “tres”…
- El contador vuelve a **cero** al cambiar de modo.
- En modo colores, si toca otra burbuja no hay castigo: la mascota nombra el color y vuelve a pedir el correcto.

**Globos**
- Globos grandes que suben lentamente. Al tocarlos explotan con confeti.
- Modos **Libre**, **Colores** y **Conteo**.
- En **Colores**, cada acierto cambia el color pedido (igual que en Burbujas) y el nuevo color nunca es el mismo que el anterior.
- **Sonido real**: al reventar suena `assets/sounds/Globos/estallando-globos.mp3` (hasta 4 superpuestos) y al aparecer un globo, cada 7 segundos como máximo, suena `inflando-globos.mp3`. Si falta un archivo, vuelve el estallido sintetizado.
- **La voz** ya no imita el sonido. En **Libre** no habla al reventar. En **Colores** felicita el color. En **Conteo** dice sólo el número: “uno”, “dos”, “tres”…
- El contador vuelve a **cero** al cambiar de modo.
- Si un globo se va de la pantalla no pasa nada.

**Parejas**
- 4 tarjetas (2 parejas) o 6 tarjetas (3 parejas).
- Modo **Fácil** con las cartas boca arriba y modo **Memoria** con las cartas ocultas.
- Si dos cartas no coinciden, simplemente se dan vuelta otra vez.

**Piano**
- Teclas gigantes de colores: 3, 5 u 8.
- Notas generadas con Web Audio API (no hay melodías comerciales).
- Modo **Tocar libre** y modo de **imitación**: la mascota ilumina una tecla, suena, y el niño la repite.

**Dibujar**
- Lienzo HTML Canvas que se adapta a la pantalla.
- Colores grandes, tres grosores, borrador, sellos y figuras para colorear.
- **Limpiar** pide confirmación en dos pasos para que no se borre el dibujo por accidente.

**Jugar libremente**
- Nueve tarjetas que responden al primer clic: color mágico, animalito, figura, estrellas, globo, burbuja, piano, música y sorpresa.
- Sin reglas, sin objetivos y sin puntaje.

---

## 3. Panel de configuración para adultos

Se abre **tocando el engranaje 3 veces seguidas**: entre toque y toque hay que esperar menos de un segundo. Al segundo toque aparece el aviso "Un toque más para abrir los ajustes…", así el adulto descubre el gesto sin adivinar. También se abre con **Enter o Espacio** sobre el engranaje enfocado (accesibilidad para adultos). No se abre con un toque suelto, para que el niño no entre por accidente.

**El nombre, la primera vez.** La primera vez que se abre la app en un dispositivo, antes de saludar, pregunta cómo se llama el niño o la niña. El nombre se guarda en ese dispositivo (en el perfil activo) y **no se vuelve a preguntar**: si el adulto toca "Ahora no", queda el nombre por defecto y listo. Después se puede cambiar desde **General → Nombre del niño o la niña**, o con el perfil.

Adentro hay cinco pestañas:

### General
- **Perfiles.** Arriba de todo está el bloque "Perfil del niño o la niña", uno por cada nene que use la app:
  - **Usar**: cambia el perfil activo. El saludo, el nombre del menú y el progreso pasan a ser los de ese perfil.
  - **Renombrar**: edita el nombre en la misma fila. Se confirma con Enter o con **Guardar**; Escape cancela sin cerrar el panel.
  - **Borrar**: pide confirmación en dos pasos (el botón pasa a "¿Seguro?" y espera 4 segundos). Está deshabilitado cuando queda un solo perfil; si se borra el que está en uso, pasa a ser activo el primero que quede.
  - **＋ Nuevo perfil**: abre un campo para escribir el nombre y lo agrega a la lista sin activarlo. Los nombres repetidos se guardan como "Sofía 2", "Sofía 3"…
- Nombre del niño o la niña: edita el perfil **activo**.
- **Sonido general.** Es el interruptor maestro: silencia todo (voz, efectos y música) por un rato. Es exactamente el mismo que el botón del parlantito de la barra superior, así que al tocarlo se mueven los dos. Cuando está activo, el panel lo muestra con un recuadro y el aviso "Todo el audio está silenciado".
- Narración por voz.
- Música de fondo.
- Efectos de sonido.
- Volumen de efectos y de narración.
- Botones para probar la narración y el sonido.
- Animaciones y confeti.
- Nombre de la voz que se está usando.

**Jerarquía del audio:** **Accesibilidad → Desactivar todos los sonidos** (`disableSounds`) es política del adulto y manda sobre todo lo demás. El parlantito es un atajo para el nene: sólo prende y apaga el mute general (`masterMuted`) y **nunca** toca `disableSounds`. Si la accesibilidad sigue apagando el audio, el parlantito queda en modo silencio y avisa "El sonido está desactivado desde Accesibilidad" en vez de decir que se activó.

### Mouse
- Activar o desactivar el cursor gigante.
- Tamaño: de 60 a 160 px (90 por defecto).
- Color: amarillo, blanco, naranja, verde, celeste o rosa.
- Círculo de seguimiento.
- Partículas al hacer clic.

### Dificultad
- Fácil, Intermedio o Avanzado.
- Opciones por pregunta: automático, 2, 3 o 4.
- Tiempo entre preguntas (0,7 a 3 segundos).
- Pistas visuales.
- Intentos antes de mostrar la pista.
- La dificultad **nunca** cambia sola.

### Accesibilidad
- Reducir movimiento.
- Alto contraste.
- Botones extra grandes.
- Desactivar partículas.
- Desactivar todos los sonidos.
- **Confeti**: qué interruptores lo apagan, en orden. `Desactivar partículas`
  y `Reducir movimiento` (Accesibilidad) mandan siempre; después el ajuste
  de confeti; y si el sistema operativo pide menos movimiento, también se
  respeta. El interruptor **Animaciones** (mascota y botones) **no** lo apaga.
- Repetir las instrucciones automáticamente (a los 8 segundos sin respuesta, y después cada vez más espaciado; en “El sonido” repite también el sonido).

### Progreso
- Estrellas ganadas.
- Aciertos totales y juegos iniciados.
- Colores, animales, números, figuras y conceptos reconocidos.
- Aciertos y estrellas por juego.
- **Reiniciar progreso** con confirmación en dos pasos.

Todo se guarda automáticamente en `localStorage`. Si el navegador no permite guardar, la app funciona igual durante la sesión y lo avisa en el panel.

**Progreso por perfil, ajustes por dispositivo.** Las estrellas, los aciertos, los juegos iniciados y lo que cada nene ya reconoce son de **cada perfil**. El sonido, el cursor, la dificultad y la accesibilidad son del **dispositivo**: valen para todos los perfiles. Cambiar de perfil no borra nada de nadie.

---

## 4. Cómo configurar el cursor gigante

El cursor personalizado es una flecha SVG amarilla con borde azul oscuro, sombra y un halo de seguimiento.

- **Punta exacta:** el vértice de la flecha está en el píxel `(0, 0)` del elemento y el elemento se posiciona con `translate3d(x, y)`. El punto de clic coincide con la punta, sin desplazamientos.
- **No bloquea clics:** todo el cursor usa `pointer-events: none`.
- **Sin retraso:** la flecha se mueve con `requestAnimationFrame` y transformaciones 3D; el halo acompaña con una suavidad mínima.
- **Cursor nativo:** se oculta **sólo** cuando el cursor personalizado ya se movió correctamente. Al salir de la ventana, vuelve el cursor normal.
- **Botones y tarjetas:** al pasar sobre algo interactivo, la flecha crece y brilla.
- **Clic:** se achica, aparece una onda y salen estrellitas.
- **Pantallas táctiles:** el cursor flotante no se muestra; se juega con el dedo normalmente.

Para cambiarlo: **Configuración → Mouse**. Los cambios se ven al instante, incluso sin cerrar el panel.

---

## 5. Cómo cambiar el nombre del niño

**Configuración → General → Nombre**.

Se actualiza el saludo de la bienvenida, el nombre del menú y la narración. Ese campo edita el nombre del **perfil activo**: cambiarlo en la pestaña General es lo mismo que usar **Renombrar** en la fila del perfil. El nombre se guarda en el dispositivo. No se envía a ningún lado.

Para agregar otro nene: **Configuración → General → ＋ Nuevo perfil**, escribís el nombre y después tocás **Usar**. Cada perfil arranca con su progreso en cero y no toca el de los demás.

---

## 6. Cómo agregar nuevos juegos

1. Creá un archivo en `js/games/mi-juego.js`.
2. Agregá el `<script src="js/games/mi-juego.js" defer></script>` en `index.html`, antes de `js/settings.js` (o al menos antes de `js/app.js`).
3. Registrá el juego con el motor común:

```js
(function () {
  "use strict";
  var EJ = window.EJ;
  var Util = EJ.Util;

  EJ.registerGame({
    id: "mi-juego",
    name: "Mi juego",
    shortName: "Juego",       // opcional, para el encabezado en pantallas angostas
    desc: "Una frase corta para el menú",
    order: 55,                 // orden en el menú
    cardColor: "#E8F7FF",      // fondo de la tarjeta y del juego
    tag: "Nuevo",              // opcional
    icon: function () {
      return '<svg viewBox="0 0 130 104" aria-hidden="true">...</svg>';
    },
    start: function (stage) {
      var quiz = EJ.Engine.createQuiz({
        gameId: "mi-juego",
        category: "mi-categoria", // opcional, para el progreso
        stage: stage,
        buildRound: function () {
          return {
            key: "ronda-1",
            prompt: "¿Dónde está el sol?",
            speak: "¿Dónde está el sol?",
            sub: "Toca el dibujo que te pido",
            options: [
              {
                id: "sol",
                label: "Sol",
                ariaLabel: "Sol amarillo",
                correct: true,
                bg: "#FFF3C4"
              },
              {
                id: "luna",
                label: "Luna",
                correct: false,
                bg: "#E3E8FF"
              }
            ]
          };
        },
        successText: function (opt) {
          return "¡Muy bien! Es el sol.";
        },
        hintText: function () {
          return "Mira, el sol está aquí.";
        }
      });

      quiz.start();

      return {
        repeat: function () {
          quiz.repeat();
        },
        destroy: function () {
          quiz.destroy();
        }
      };
    }
  });
})();
```

El motor `EJ.Engine.createQuiz` ya se encarga de:

- mostrar las opciones y la pregunta;
- detectar aciertos y errores;
- dar estrellas y guardar el progreso;
- mostrar la pista después de N errores;
- hablar con la mascota;
- pasar a la siguiente ronda;
- bloquear dobles clics;
- limpiar temporizadores al salir.

### Contrato de cada juego

```js
{
  id, name, desc, order, cardColor, tag, icon,
  start(stage) {
    // dibuja el juego dentro de `stage`
    return {
      repeat() { /* repetir instrucción */ },
      destroy() { /* limpiar timers, listeners y voz */ }
    };
  }
}
```

Reglas de oro:

- No uses `fetch`, módulos ES ni rutas absolutas.
- No dejes `setInterval` sin limpiar en `destroy`.
- Todos los botones deben ser `<button>` con `aria-label`.
- Nada de castigos, vidas ni tiempos.
- Las ilustraciones nuevas van en SVG, dentro del propio archivo.

---

## 7. Cómo agregar animales

Los animales están en `js/games/animals.js`, en el arreglo `ANIMALS`. Cada uno tiene esta forma:

```js
{
  id: "mapache",          // único, sin espacios
  name: "Mapache",        // cómo se muestra
  article: "el",          // "el" o "la"
  sound: "grr",           // onomatopeya que dice la voz
  bg: "#EDE7F6",          // fondo amable para su tarjeta
  art: mapacheArt         // función que devuelve un SVG
}
```

Para agregarlo:

1. Escribí una función `mapacheArt()` que devuelva un `<svg viewBox="0 0 120 100">…</svg>`.
2. Usá el estilo de la app: trazo `#22406B` de 4–5 px, rellenos planos, ojos grandes, mejillas y sombra suave.
3. Sumá el objeto al arreglo `ANIMALS`.
4. Guardá y recargá: aparece en los tres modos automáticamente.

Reglas para las ilustraciones:

- Debe reconocerse la especie (orejas, hocico, melena, pico, manchas…).
- Nada de imágenes remotas ni emojis como ilustración principal.
- Nada de sonidos de animales inventados: si no hay archivo de audio real, usá la onomatopeya escrita y la voz.

Archivos opcionales (no hay que tocar código, `js/assets.js` los busca por `id`):

- **Foto:** `assets/images/animals/<id>.jpg` (600 × 600, fondo blanco). Si existe se muestra la foto; si falta, queda el SVG de siempre.
- **Sonido:** `assets/sounds/animals/<id>.mp3`. Si existe suena el animal; si falta, la voz narra la onomatopeya.

---

## 8. Cómo modificar los colores

En `js/games/colors.js`:

```js
var COLORS = [
  { id: "rojo", name: "Rojo", hex: "#F44336", ink: "#FFFFFF" },
  ...
];
```

- `id`: identificador interno; se guarda en el progreso.
- `name`: texto del botón y de la narración (“rojo”).
- `hex`: color del botón.
- `ink`: color del texto encima (`#FFFFFF` en colores oscuros, oscuro en amarillo/blanco).

La función `tooSimilar()` compara tono, saturación y luminosidad para no poner dos colores casi iguales en la misma ronda. Si agregás un color, verificá que se distinga de los demás con esa regla.

Las tarjetas del menú usan `cardColor` en cada juego; también podés cambiar la paleta general en `css/variables.css`.

---

## 9. Cómo agregar sonidos

Todos los efectos se sintetizan en `js/audio.js` con Web Audio API:

```js
EJ.Audio.tone({ freq: 523.25, dur: 0.2, type: "triangle", gain: 0.15 });
EJ.Audio.noiseHit({ freq: 900, dur: 0.12, gain: 0.1 });
```

Funciones disponibles:

`click()`, `select()`, `correct()`, `celebrate()`, `pop()`, `balloon()`, `swoosh()`, `star()`, `chime()`, `note(freq, dur)`.

Para agregar un sonido:

1. Creá una función nueva en `audio.js` usando `tone()` y/o `noiseHit()`.
2. Usá envolventes suaves (`attack`/`release`) y volúmenes bajos.
3. Exportala en `EJ.Audio`.
4. Llamala desde el juego.

Reglas:

- Nada de sonidos fuertes, repentinos o estridentes.
- No superponer muchos efectos ni varias narraciones.
- Los efectos de la app (`click`, `select`, `correct`, `celebrate`, `pop`, `balloon`, `swoosh`, `star`, `chime`, `note`) respetan automáticamente `sfxEnabled`, `disableSounds` y `sfxVolume` a través de `soundAllowed()`.
- Ojo: `tone()` y `noiseHit()` son las primitivas internas y **no filtran nada**. Cada efecto público arranca con `if (!soundAllowed()) return;`. Si llamás `tone()` o `noiseHit()` directo desde un juego, tenés que consultar `EJ.State.settings` a mano o envolverlo en un efecto nuevo.
- El audio se desbloquea con la primera interacción del usuario.
- La música de fondo es opcional y está apagada por defecto.

**Si querés usar archivos de audio propios:** guardalos en `assets/sounds/` y
reproducilos con `new Audio("assets/sounds/nombre.mp3")`. Al abrir con
`file://` funcionan, pero conviene mantener la síntesis actual para no depender
de archivos ni de formatos.

Los efectos de Burbujas y Globos **ya usan archivos reales** a través de
`EJ.Assets`, que es la vía recomendada:

```js
// Un audio por vez (lo de siempre).
EJ.Assets.playSound("animals", "gato", onFail);

// Efecto corto en ráfaga: no corta el anterior y tope de 4 a la vez.
EJ.Assets.playSound("bubbles", "burbuja-estallando", onFail, { overlap: true });
```

Las carpetas están en `EJ.Assets.SOUNDS`: `animals` → `assets/sounds/animals/`,
`bubbles` → `assets/sounds/Burbujas/`, `balloons` → `assets/sounds/Globos/`.
**Ojo con las mayúsculas:** en GitHub Pages las rutas distinguen mayúsculas.

---

## 10. Cómo configurar la narración

La narración está en `js/speech.js` y usa `window.speechSynthesis`.

- Idioma principal: español.
- Orden de preferencia: `es-CO` → `es-MX` → `es-US` → `es-419` → `es-ES` → `es-AR` → `es-CL` → `es-PE` → `es-VE` → cualquier voz en español.
- Dentro de cada idioma prefiere voces **locales** (funcionan sin internet).
- Parámetros pensados para sonar como una maestra de preescolar: velocidad apenas más lenta que lo normal (`rate = 0.92`) y tono casi normal (`pitch = 1.05`), que es lo que evita el sonido robótico o caricaturesco. El volumen sale del ajuste «Volumen de la narración» (por defecto 1).
- Las voces se cargan de forma asíncrona (`voiceschanged`) y se reintenta la carga varias veces.
- Cada instrucción cancela la anterior: no se acumulan voces.
- El botón **Repetir** vuelve a decir la última instrucción y, en “El sonido”, vuelve a reproducir el mp3.
- Sin respuesta, la pregunta se repite sola a los 8 segundos, después a los 16 y después cada 30 (si el ajuste está activo). Cada respuesta reinicia la cuenta.
- Si el navegador no soporta voz, todo sigue funcionando con texto, burbujas e íconos.

Para forzar otro idioma o velocidad, editá `PREFERRED` o los valores de `utterance.rate` / `utterance.pitch` en `speak()`.

En **Configuración → General** se ve el nombre de la voz elegida y hay un botón para probarla.

---

## 11. Cómo reiniciar el progreso

**Configuración → Progreso → Reiniciar progreso**. Hay que tocar dos veces para confirmar.

Borra las estrellas, los aciertos, los juegos iniciados y los elementos reconocidos **del perfil activo**. Los otros perfiles y los ajustes quedan como estaban.

Si querés borrar también los ajustes y todos los perfiles, abrí la consola del navegador y ejecutá:

```js
localStorage.removeItem("ej.settings.v1");
localStorage.removeItem("ej.profiles.v1");
localStorage.removeItem("ej.progress.v2");
localStorage.removeItem("ej.progress.v1"); // respaldo viejo, ya no se usa
localStorage.removeItem("ej.onboarded.v1"); // la próxima vez vuelve a preguntar el nombre
location.reload();
```

---

## 12. Estructura del proyecto

```text
Juegos/
├── index.html
├── README.md
├── RECURSOS.md          Inventario de imágenes y sonidos
├── CREDITS.md           Fuente y licencia de cada recurso externo
├── .gitignore
├── css/
│   ├── reset.css          Base y normalización
│   ├── variables.css      Paleta, tipografías, medidas
│   ├── styles.css         Pantallas, topbar, menú, panel
│   ├── animations.css     Animaciones y mascota
│   ├── cursor.css         Cursor gigante
│   ├── games.css          Componentes de los juegos
│   └── responsive.css     Tablets, móviles y pantallas bajas
├── js/
    ├── store.js           Perfiles y progreso por perfil (única puerta a los datos)
    ├── storage.js         localStorage seguro con respaldo en memoria
    ├── state.js           Estado, ajustes y progreso
    ├── audio.js           Efectos y música con Web Audio API
    ├── speech.js          Narración con Web Speech API
    ├── mascot.js          Elefante SVG y animaciones
    ├── cursor.js          Cursor gigante
    ├── rewards.js         Estrellas, confeti y celebraciones
    ├── fullscreen.js      Pantalla completa
    ├── engine.js          Utilidades, registro y motor de preguntas
    ├── assets.js          Fotos y sonidos reales, con respaldo al SVG
    ├── settings.js        Panel de adultos
    ├── router.js          Navegación y ciclo de vida de los juegos
    ├── adult-lock.js      Candado de adultos: tres toques en el engranaje
    ├── onboarding.js      Pregunta el nombre la primera vez
    ├── app.js             Arranque, menú y controles globales
    └── games/
        ├── colors.js      Colores
        ├── animals.js     Animales
        ├── numbers.js     Números
        ├── shapes.js      Figuras
        ├── sizes.js       Grande y pequeño
        ├── bubbles.js     Burbujas
        ├── balloons.js    Globos
        ├── memory.js      Parejas
        ├── piano.js       Piano
        ├── drawing.js     Dibujo
        └── freeplay.js    Jugar libremente
└── assets/              Opcional: fotos y sonidos reales
    ├── images/
    │   ├── animals/       16 JPG   (600 × 600, fondo blanco)
    │   ├── objects/        4 PNG   (opcional)
    │   ├── coloring/       8 PNG   (opcional)
    │   └── decoration/     Fondo, og, favicon (opcional)
    └── sounds/
        ├── animals/       16 MP3   (ya incluidos)
        ├── Burbujas/       2 MP3   (burbuja-estallando, burbujas-apareciendo)
        └── Globos/         2 MP3   (estallando-globos, inflando-globos)
```

La carpeta `assets/` **ya tiene las fotos y los sonidos de los 16 animales**
(optimizados a 600 × 600 y pocos KB por archivo) y los **4 efectos de Burbujas
y Globos**, pero sigue siendo opcional: si un archivo falta, la app usa su
versión vectorial y la voz.

Si querés agregar imágenes o sonidos reales, la estructura y los nombres
exactos de archivo están documentados en `assets/_LEEME.md` y en
`RECURSOS.md`. Mientras un archivo falte, la app usa su versión vectorial:
se pueden agregar de a uno sin romper nada.

### Esquema de datos

Todo vive en `localStorage`, en cuatro claves con nombre versionado:

| Clave | Contenido |
| --- | --- |
| `ej.profiles.v1` | `{ version: 1, activeId: "p_…", items: [{ id, name, avatar, createdAt }] }` |
| `ej.progress.v2` | `{ "p_…": { totalStars, correctAnswers, … } }`, un progreso por perfil |
| `ej.settings.v1` | Ajustes del dispositivo: sonido, cursor, dificultad, accesibilidad |
| `ej.onboarded.v1` | `true` cuando ya se preguntó el nombre. Es una bandera explícita: no se infiere de si hay ajustes guardados |

- `avatar` ya está en el esquema (por ahora siempre `null`); el día que haya selector de avatar no hay que migrar nada.
- `ej.progress.v1` era el formato viejo (un único objeto de progreso). Ahora **sólo se lee**, para migrar: en el primer arranque se copia al perfil activo dentro de `ej.progress.v2` y nunca más se escribe. Queda ahí como respaldo.
- La migración es idempotente y defensiva: si el JSON está roto, si `items` no es un array o si falta `activeId`, se reconstruye un estado válido y la app sigue andando.
- `settings.childName` sigue existiendo, pero es un **espejo** del nombre del perfil activo. Lo escribe `State.load()` y se actualiza al cambiar de perfil, al renombrar o al editar el campo de nombre. Por eso `router.js`, `app.js` y el panel siguen leyendo un solo lugar sin saber que existen los perfiles.

**Una sola puerta a los datos: `js/store.js` (`EJ.Store`).** La interfaz nunca toca `localStorage`; pide todo por `EJ.Store.profiles` y `EJ.Store.progress`, que a su vez escriben con `EJ.Storage` (y así conservan el respaldo en memoria cuando el navegador bloquea el guardado). Si algún día hace falta SQLite u otra base, se cambia el cuerpo de `EJ.Store` y ni las pantallas ni los juegos se enteran.

**¿Por qué no SQLite?** Porque la app se abre con doble clic desde `file://`, y SQLite en el navegador se compila a WebAssembly: el `.wasm` se baja con `fetch`, y los navegadores bloquean esas peticiones desde `file://` por CORS (el origen es `null`). Para usar SQLite habría que servir la app con un servidor local, y eso rompe la promesa de "doble clic y jugar". `localStorage` funciona sin servidor, es sincrónico y sobra para unos pocos perfiles y contadores.

### Decisiones técnicas

- Scripts clásicos con `defer`, sin módulos ES, para que funcione con `file://`.
- Namespace global `window.EJ` con submódulos (`State`, `Store`, `Speech`, `Audio`, `Cursor`, `Rewards`, `Mascot`, `Settings`, `Router`, `Engine`).
- `EJ.Store` es la única capa que conoce las claves de `localStorage`: la interfaz no sabe cómo se guardan los perfiles.
- Sin `fetch` ni JSON externo: los datos viven en los archivos JS.
- Sin `eval` ni inyección de código.
- SVG inline en lugar de imágenes: escalan perfecto, pesan poco y se pueden animar por partes.
- Animaciones con `transform` y `opacity`; se respeta `prefers-reduced-motion`.
- Un único bucle de `requestAnimationFrame` para el cursor.
- Delegación de eventos en los controles globales y limpieza explícita en cada juego.

---

## 13. Seguridad, privacidad y accesibilidad

- Sin publicidad, compras, enlaces externos ni formularios.
- Sin registro, sin cuentas, sin cámaras ni micrófonos.
- Sin conexiones a servicios externos.
- Sin contenido violento, sin sonidos fuertes ni destellos rápidos.
- Sin mensajes negativos, sin vidas, sin tiempos, sin rankings.
- El nombre y el progreso quedan sólo en `localStorage` de ese navegador.
- Se respetan `prefers-reduced-motion` y los ajustes de accesibilidad del panel.
- Todos los botones son `<button>` con `aria-label`; se puede navegar con Tab, Enter y Espacio.
- El texto de los juegos no se puede seleccionar por accidente.
- El panel de adultos está protegido por triple toque.

---

## 14. Pruebas manuales sugeridas

**Cursor**
- Mueve el mouse y comprueba que la punta de la flecha esté justo en el punto del clic.
- Pasa sobre un botón: la flecha crece.
- Haz clic: onda y estrellitas.
- Cambia tamaño y color desde el panel.
- Desactívalo y comprueba que vuelve el cursor normal.
- En una tablet o celular, comprueba que no aparece el cursor flotante.

**Colores**
- Cada ronda tiene una única respuesta correcta.
- No se repite la misma pregunta consecutiva.
- Los colores de una ronda se distinguen.
- Después de dos errores aparece la pista.
- El botón **Ocultar nombres** funciona y no rompe la accesibilidad.

**Animales**
- Cada nombre coincide con su ilustración.
- El modo sonido pregunta “¿Quién hace este sonido?” y la narradora **no** dice la onomatopeya: la pone el mp3.
- La granja responde al primer clic.

**Números**
- El conteo coincide con la cantidad de objetos.
- Siempre hay una única respuesta correcta y las opciones van de 0 a 10.
- Los números equivocados se eligen **entre los más cercanos al correcto** (nunca a más de 3 de distancia): distinguir el 6 del 8 enseña más que distinguirlo del 0, y evita pares confusos como “0” y “10”.
- En «Contemos juntos» nunca se piden cero objetos, pero 0 sí aparece como opción.

**Narración**
- Repite la instrucción con el botón.
- No se superponen dos voces.
- Si se desactiva la voz, los juegos siguen siendo jugables.

**Navegación**
- Inicio vuelve al menú y no quedan sonidos ni temporizadores activos.
- Repetir funciona en todos los juegos.
- Escape cierra la configuración y la celebración.

**Persistencia**
- Cambia ajustes, recarga la página y comprueba que se mantienen.
- Reinicia el progreso y verifica que las estrellas vuelven a cero.
- Abre en modo privado: la app debe funcionar igual (sin guardar).

**Perfiles**
- Crea un segundo perfil, dále **Usar**, ganá una estrella y volvé al primer perfil: cada uno tiene sus propias estrellas.
- Renombralo con Enter y con **Guardar**; Escape debe cancelar sin cerrar el panel.
- Intentá borrar el único perfil: el botón tiene que estar deshabilitado.
- Borrá el perfil en uso: el saludo del menú y el campo de nombre deben pasar al que queda.
- Recargá la página: el perfil activo y el progreso de cada uno se mantienen.

**Responsive**
- 1920×1080, 1440×900 y 1366×768 sin botones cortados ni scroll innecesario.
- En el celular, la granja de Animales entra completa: 3 columnas y, si no alcanza el alto, la grilla scrollea en vez de recortarse.
- Prueba también en ventana angosta y en horizontal de celular.

---

## 15. Limitaciones conocidas

- La calidad de la voz depende de las voces instaladas en el sistema operativo.
- En algunos navegadores, `localStorage` puede estar restringido al abrir archivos locales; en ese caso la app avisa y usa memoria durante la sesión.
- La pantalla completa y el audio necesitan una interacción previa del usuario (política del navegador).
- Si falta el mp3 de un animal, la onomatopeya la narra la voz del sistema (no es una grabación).
- Si falta el mp3 de burbujas o globos, vuelve el efecto sintetizado. Los ambientes de “aparecer” no tienen respaldo: si faltan, no suena nada.

---

Hecho con cariño para que jugar y aprender sea lo mismo.
