# RECURSOS.md — Lista completa de assets

Inventario de todo lo que se podría reemplazar o mejorar con archivos reales
(imágenes y sonidos). Extraído del código actual, no de memoria.

> **Estado actual:** el proyecto **no necesita ningún archivo externo**.
> Todo es SVG inline y audio sintetizado con Web Audio API. Esta lista es
> para cuando quieras subir la calidad visual y sonora.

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

Ruta: `assets/images/animals/<id>.png`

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
| 12 | `jirafa` | Jirafa | la | hum |
| 13 | `mono` | Mono | el | u-u-á |
| 14 | `conejo` | Conejo | el | sigue saltando |
| 15 | `oso` | Oso | el | grrr suave |

**+ 1 extra:**

| 16 | `rana` | Rana | la | croac | (sólo la usa `freeplay.js`) |

> El `id` es el nombre del archivo. Si el archivo se llama `leon.png`,
> se conecta solo. No hace falta renombrar nada.

---

## 2. Sonidos de animales — 16

Ruta: `assets/sounds/animals/<id>.mp3`

Mismos 16 `id` de arriba. **Este es el cambio de mayor impacto del proyecto.**

Hoy la onomatopeya la dice la voz del sistema ("muu", "guau"). Un nene de
2 años aprende mucho más con el sonido real de un animal que con una voz
leyendo "muu". Es la diferencia entre un dato y una experiencia.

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
| `jirafa.mp3` | (casi muda; un resoplido suave) |
| `mono.mp3` | Chillido corto |
| `conejo.mp3` | (casi muda; un resoplido) |
| `oso.mp3` | Gruñido grave pero suave |
| `rana.mp3` | Croac |

**Cuidado con león, tigre y oso:** para un nene de 2 años, un rugido real
puede asustar. Buscá versiones **cortas, a volumen parejo y sin ataque
brusco**. Si no encontrás una suave, mejor dejarlos con la voz.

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
| Formato | **PNG-24 con transparencia** (o WebP si el navegador es moderno) |
| Tamaño | **512×512** para animales y objetos |
| Fondo | Transparente, sin sombra propia |
| Peso | Menos de **80 KB** por archivo |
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

## 9. Cómo se conecta (para cuando tengas los archivos)

1. Creá `assets/images/animals/`, `assets/sounds/animals/`, etc.
2. Nombrá cada archivo con el `id` exacto de las tablas de arriba.
3. Avisame y yo agrego los campos `image` y `audio` a los objetos de
   `animals.js` y `numbers.js`, con **fallback al SVG actual**: si falta un
   archivo, la app sigue funcionando con el dibujo vectorial.

Ese fallback es importante: así podés ir agregando de a uno sin que se
rompa nada.

---

## 10. Prioridad — qué hacer primero

| Prioridad | Qué | Impacto | Esfuerzo |
| --- | --- | --- | --- |
| **1** | Sonidos reales de animales (16) | 🔥🔥🔥 Altísimo | Bajo |
| **2** | Ilustraciones de animales (15) | 🔥🔥 Alto | Medio |
| **3** | Figuras para colorear (8) | 🔥🔥 Alto | Bajo |
| **4** | Objetos para contar (4) | 🔥 Medio | Bajo |
| 5 | Imagen para compartir | Bajo | Trivial |
| 6 | Samples de piano | Cero | No hacerlo |

**Mi recomendación:** arrancá por los **sonidos**. Son 16 archivos de 2
segundos, los baja en una tarde, y el cambio se nota más que cualquier
imagen. Después seguís con las ilustraciones.

---

## 11. Lo que NO necesitás

- **Colores:** son rectángulos de color. No hay nada que ilustrar.
- **Figuras geométricas:** son SVG puros y perfectos.
- **Burbujas y globos:** se dibujan con CSS y canvas.
- **Parejas:** reusa los animales.
- **Cursor gigante:** es un SVG de 20 líneas que funciona bien.
