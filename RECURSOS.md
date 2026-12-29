# RECURSOS.md — Lista completa de assets

Inventario de todo lo que se podría reemplazar o mejorar con archivos reales
(imágenes y sonidos). Extraído del código actual, no de memoria.

> **Estado actual:** los 16 animales ya tienen **foto y sonido reales**
> en `assets/images/animals/` (JPG de 600 × 600, fondo blanco) y
> `assets/sounds/animals/` (MP3). Burbujas y Globos ya tienen sus **4
> efectos reales** en `assets/sounds/Burbujas/` y `assets/sounds/Globos/`.
> El resto de los juegos sigue con SVG inline y audio sintetizado con
> Web Audio API. Esta lista es para cuando quieras subir la calidad de lo
> que falta.

---

## 0. Antes de descargar nada: licencias (LEER PRIMERO)

Esto es una app para un nene. Si mañana la compartís, publicás o regalás,
las imágenes tienen que ser tuyas o tener licencia que lo permita.

**✅ Seguro:**

| Fuente | Licencia | Notas |
| --- | --- | --- |
| **Pixabay** | Propietaria, uso libre | Imágenes y sonidos. Sin atribución. |
| **Openverse** | Filtrable a CC0 / Dominio público | Buscador de Creative Commons. |
| **Wikimedia Commons** | Dominio público / CC | Filtrá a PD o CC0. |
| **Freesound** | Filtrá a **CC0** | La mejor fuente para sonidos de animales. |
| **Kenney.nl** | CC0 | Packs de UI y animales estilo cartoon. |
| **Openclipart** | CC0 | SVG listos para usar. |

**❌ Nunca:**

- Imágenes de Google Images (casi todas tienen copyright).
- Licencias **CC-BY-NC** (prohíben uso comercial; si algún día cobrás, se cae).
- Webs que dicen *"free for personal use"* (no sirve si lo compartís).
- Sonidos de películas, dibujitos o YouTube.

**Guardá un archivo `CREDITS.md`** con la URL y la licencia de cada cosa.
Te va a salvar el día.

---

## 1. Ilustraciones de animales — 15 (juego Animales)

Ruta: `assets/images/animals/<id>.jpg` — **ya están puestas**, 600 × 600,
fondo blanco, calidad 85 (0,82 MB las 16 fotos juntas).

| # | `id` | Nombre | Artículo | Onomatopeya actual |
| --- | --- | --- | --- | --- |
| 1 | `perro` | Perro | el | guau |
| 2 | `gato` | Gato | el | miau |
| 3 | `vaca` | Vaca | la | muu |
| 4 | `cerdo` | Cerdo | el | oinc |
| 5 | `pato` | Pato | el | cuac |
| 6 | `caballo` | Caballo | el | jii |
| 7 | `gallina` | Gallina | la | cocorocó |
| 8 | `oveja` | Oveja | la | bee |
| 9 | `elefante` | Elefante | el | prrr |
| 10 | `leon` | León | el | grrr |
| 11 | `tigre` | Tigre | el | grrr |
| 12 | `buho` | Búho | el | uu uu |
| 13 | `mono` | Mono | el | u-u-á |
| 14 | `conejo` | Conejo | el | sigue saltando |
| 15 | `oso` | Oso | el | grrr suave |

**+ 1 extra:**

| 16 | `rana` | Rana | la | croac | (sólo la usa `freeplay.js`) |

> El `id` es el nombre del archivo. Si falta una foto, la app muestra el
> SVG de siempre: no hay que tocar código.

---

## 2. Sonidos de animales — 16

Ruta: `assets/sounds/animals/<id>.mp3`

Mismos 16 `id` de arriba. **Ya están puestos y suenan en la app.** Si
falta un mp3, cae a la onomatopeya narrada por la voz del sistema.

| Archivo | Qué tiene que sonar |
| --- | --- |
| `perro.mp3` | Ladrido, uno o dos, no agresivo |
| `gato.mp3` | Miau corto |
| `vaca.mp3` | Muu grave |
| `cerdo.mp3` | Oinc / gruñido corto |
| `pato.mp3` | Cuac cuac |
| `caballo.mp3` | Relincho |
| `gallina.mp3` | Cloqueo o cacareo |
| `oveja.mp3` | Beee |
| `elefante.mp3` | Barrito |
| `leon.mp3` | Rugido lejano, no aterrador |
| `tigre.mp3` | Rugido suave, no aterrador |
| `buho.mp3` | Uu uu (ululato suave) |
| `mono.mp3` | Chillido corto |
| `conejo.mp3` | (casi muda; un resoplido) |
| `oso.mp3` | Gruñido grave pero suave |
| `rana.mp3` | Croac |

**Cuidado con león, tigre y oso:** para un nene de 2 años, un rugido real
puede asustar. Buscá versiones **cortas, a volumen parejo y sin ataque
brusco**. Si no encontrás una suave, mejor dejarlos con la voz.

Además: la narradora **ya no imita el sonido**. En "El sonido" pregunta
"¿Quién hace este sonido?" y el mp3 hace el resto; al acertar dice sólo
"¡Muy bien! Es el gato.". La onomatopeya escrita quedó únicamente en el
`aria-label` de las tarjetas, para lectores de pantalla.

---

## 2b. Efectos de Burbujas y Globos — 4

**Ya están puestos y suenan.** Son los únicos sonidos reales fuera de los
animales.

> **Ojo con la mayúscula:** las carpetas llevan mayúscula inicial
> (`Burbujas`, `Globos`). En GitHub Pages las rutas distinguen mayúsculas de
> minúsculas, así que el nombre tiene que ser exacto.

### `assets/sounds/Burbujas/` — 2 archivos

| Archivo | Duración | Para qué suena |
| --- | --- | --- |
| `burbuja-estallando.mp3` | 1.06 s | Al tocar una burbuja. Reemplaza al "pop" sintetizado y al "¡Pop!" de la narradora. Se reproduce **superpuesto**: hasta 4 a la vez. |
| `burbujas-apareciendo.mp3` | 5.50 s | Cuando aparece una burbuja nueva, con **throttle de 9 s**. Es ambiente: si sonara en cada aparición (hay hasta 9 burbujas) sería un drone permanente. |

### `assets/sounds/Globos/` — 2 archivos

| Archivo | Duración | Para qué suena |
| --- | --- | --- |
| `estallando-globos.mp3` | 1.03 s | Al tocar un globo. Reemplaza al estallido sintetizado y al "¡Pop!" de la narradora. Se reproduce **superpuesto**: hasta 4 a la vez. |
| `inflando-globos.mp3` | 3.29 s | Cuando aparece un globo nuevo, con **throttle de 7 s**. Es ambiente: el globo tarda entre 12 y 20 segundos en cruzar la pantalla y van apareciendo de a uno. |

**Por qué el throttle:** un efecto de 1 s puede pisarse sin problema (por eso
`overlap`), pero un ambiente de 5,5 s reproducido cada 130 ms no se escucha:
se convierte en ruido constante. Con el throttle suena una vez cada tanto y
se nota.

**Por qué no hay respaldo narrado:** si falta el `burbuja-estallando.mp3`, la
app vuelve al "pop" sintetizado de `audio.js`. Si falta el de aparecer, no
suena nada: es color, no información.

---

## 3. Objetos para contar (juego Números) — 4

Ruta: `assets/images/objects/<id>.png`

| `id` | Objeto | Notas |
| --- | --- | --- |
| `manzana` | Manzana | Roja, entera, con hojita |
| `estrella` | Estrella | Amarilla |
| `pelota` | Pelota | De colores |
| `globo` | Globo | Forma clásica |

Se muestran **de 1 a 10 a la vez**, chicos y separados. Tienen que
reconocerse a 60 px. Nada de detalle fino.

---

## 4. Dibujo — sellos (8) y figuras para colorear

Los sellos actuales están en `drawing.js` (`STAMPS`), todos en SVG:

| # | `id` | Qué es |
| --- | --- | --- |
| 1 | `estrella` | Estrella amarilla |
| 2 | `corazon` | Corazón rosa |
| 3 | `elefante` | La mascota |
| 4 | `globo` | Globo |
| 5 | `flor` | Flor |
| 6 | `casa` | Casita |

**Figuras para colorear:** contornos gruesos (trazo 6-8 px) de cosas
simples que el nene pueda rellenar con el pincel. Sugerencia de set:

| Archivo | Qué es |
| --- | --- |
| `sol.png` | Sol con rayos |
| `flor.png` | Flor de 5 pétalos |
| `casa.png` | Casa con techo y puerta |
| `pez.png` | Pez simple |
| `mariposa.png` | Mariposa simétrica |
| `arbol.png` | Árbol con copa redonda |
| `nube.png` | Nube |
| `auto.png` | Auto de perfil |

Formato: **PNG de línea negra sobre transparente**, 800×800, trazo grueso.
Nada de relleno: el relleno lo pone el nene.

---

## 5. Piano — notas (opcional, NO recomendado cambiar)

Hoy las notas se sintetizan con Web Audio API (`audio.js`). Suenan bien,
pesan cero y no dependen de archivos.

Si igual querés samples reales: `assets/sounds/notes/do.mp3`, `re.mp3`,
`mi.mp3`… hasta 8 notas. Pero **no lo haría**: es el único lugar donde la
síntesis es tan buena como un sample, y ganás 500 KB de peso.

---

## 6. La mascota (elefante)

Es SVG animado por partes: parpadea, mueve las orejas, salta. **No se puede
reemplazar por una imagen** sin perder todas esas animaciones. Si querés
mejorarla, es rehacer el SVG a mano, no un archivo nuevo.

---

## 7. Decoración (opcional, y acá el raster SÍ conviene)

| Archivo | Uso | Tamaño |
| --- | --- | --- |
| `assets/images/og.png` | Imagen al compartir el link | 1200×630 |
| `assets/images/welcome-bg.jpg` | Fondo de la bienvenida | 1920×1080 |
| `favicon.png` | Ícono del navegador | 512×512 |

El favicon hoy es un SVG embebido y funciona bien. Sólo cambialo si
querés algo más elaborado.

---

## 8. Especificaciones técnicas

### Imágenes

| Propiedad | Valor |
| --- | --- |
| Formato | **JPG** de fondo blanco (los actuales) o PNG-24 con transparencia |
| Tamaño | **600 × 600** |
| Fondo | Blanco, sin sombra propia |
| Peso | Menos de **120 KB** por archivo |
| Estilo | Trazo oscuro, relleno plano, sin degradados |

### Sonidos

| Propiedad | Valor |
| --- | --- |
| Formato | **MP3 128 kbps** (o OGG) |
| Canales | Mono |
| Frecuencia | 44.1 kHz |
| Duración | **0.5 a 2.5 segundos** |
| Normalización | Pico máximo **−3 dBFS** |
| Inicio | Sin ataque brusco; 20 ms de fade-in |
| Final | Fade-out de 80 ms, nunca corte seco |

**Regla de oro del proyecto:** nada de sonidos fuertes, repentinos ni
estridentes. Si al escucharlo con auriculares te sobresaltás, no va.

---

## 9. Cómo se conecta (ya está hecho)

`js/assets.js` expone `EJ.Assets` y hace todo el trabajo:

1. `EJ.Assets.imageTag("animals", id, svg)` devuelve un `<img>` que apunta a
   `assets/images/animals/<id>.jpg`. Si el archivo no existe, un listener de
   `error` en captura cambia ese `<img>` por el SVG de respaldo.
2. `EJ.Assets.playSound("animals", id, onFail)` reproduce el mp3. Si falta el
   archivo o el navegador bloquea el audio, llama a `onFail()` para que la
   voz diga la onomatopeya.
3. `EJ.Assets.playSound(kind, id, onFail, { overlap: true })` es la variante
   para **efectos cortos en ráfaga** (el "pop" de burbujas y globos): no corta
   el audio anterior y deja sonar hasta **4 a la vez**; a partir del quinto
   pausa y descarta el más viejo. Sin `options`, se comporta como siempre:
   un audio por vez.
4. `EJ.Assets.stopSounds()` corta el audio en curso al salir del juego.

Para sumar un animal nuevo alcanza con nombrar los archivos con su `id`.
No hay que tocar el código de los juegos.

---

## 10. Prioridad — qué hacer primero

| Prioridad | Qué | Impacto | Esfuerzo |
| --- | --- | --- | --- |
| ~~1~~ | ~~Sonidos reales de animales (16)~~ ✅ hecho | 🔥🔥🔥 Altísimo | Bajo |
| ~~2~~ | ~~Ilustraciones de animales (15)~~ ✅ hecho | 🔥🔥 Alto | Medio |
| ~~3~~ | ~~Efectos de Burbujas y Globos (4)~~ ✅ hecho | 🔥🔥 Alto | Bajo |
| **4** | Figuras para colorear (8) | 🔥🔥 Alto | Bajo |
| **5** | Objetos para contar (4) | 🔥 Medio | Bajo |
| 6 | Imagen para compartir | Bajo | Trivial |
| 7 | Samples de piano | Cero | No hacerlo |

**Mi recomendación:** los tres primeros ya están. Lo que sigue con mejor
relación impacto/esfuerzo son las **figuras para colorear** y los
**objetos para contar**.

---

## 11. Lo que NO necesitás

- **Colores:** son rectángulos de color. No hay nada que ilustrar.
- **Figuras geométricas:** son SVG puros y perfectos.
- **Burbujas y globos:** el dibujo sale de CSS y canvas (no hay nada que
  ilustrar), pero los **efectos de sonido ya son reales** (ver sección 2b).
- **Parejas:** reusa los animales.
- **Cursor gigante:** es un SVG de 20 líneas que funciona bien.
