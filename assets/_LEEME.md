# `assets/` — Recursos externos

Carpeta para **imágenes y sonidos reales**, cuando quieras reemplazar los
SVG y la síntesis de audio por archivos.

> **La app no necesita nada de acá para funcionar.**
> Si esta carpeta está vacía, todo sigue andando con los SVG inline y el
> audio sintetizado. Los archivos se usan sólo si existen.

## Estructura

```text
assets/
├── images/
│   ├── animals/        16 JPG  — Perro, Gato, Vaca, Cerdo, Pato, Caballo,
│   │                            Gallina, Oveja, Elefante, León, Tigre,
│   │                            Búho, Mono, Conejo, Oso, Rana
│   ├── objects/         4 PNG  — manzana, estrella, pelota, globo
│   ├── coloring/        8 PNG  — contornos para pintar
│   └── decoration/      4 archivos — fondo, og, favicon, rana
└── sounds/
    ├── animals/        16 MP3  — los 15 + rana
    ├── Burbujas/        2 MP3  — burbuja-estallando, burbujas-apareciendo
    └── Globos/          2 MP3  — estallando-globos, inflando-globos
```

**Ojo con `Burbujas` y `Globos`:** van con mayúscula inicial, tal cual. En
GitHub Pages las rutas distinguen mayúsculas de minúsculas; en Windows no.
Si renombrás esas carpetas a minúscula, los efectos dejan de sonar sólo en
la web publicada.

Cada carpeta tiene su propio `_LEEME.md` con los nombres exactos y las
especificaciones. **Abrí el que necesites antes de descargar.**

## La regla de nombres

**El nombre del archivo es el `id` del código.** Sin excepciones.

```text
assets/sounds/animals/leon.mp3      ->   { id: "leon", name: "León" }
assets/images/animals/vaca.jpg      ->   { id: "vaca", name: "Vaca" }
assets/sounds/Burbujas/burbuja-estallando.mp3  ->  playSound("bubbles", "burbuja-estallando")
```

Con eso, conectar un archivo nuevo es automático.

## Orden recomendado

1. **`sounds/animals/`** — 16 archivos de 2 segundos. Es el cambio que más
   se nota y el que menos esfuerzo cuesta. ✅ hecho
2. **`images/coloring/`** — 8 contornos. Impacto alto, trabajo bajo.
3. **`images/objects/`** — 4 PNG.
4. **`images/animals/`** — 15 ilustraciones del mismo estilo. ✅ hecho
5. **`decoration/`** — decoración, cuando sobre tiempo.

### Efectos de Burbujas y Globos

Los 4 efectos de los juegos de burbujas y globos **ya están puestos**:

| Carpeta | Archivo | Duración | Uso |
| --- | --- | --- | --- |
| `sounds/Burbujas/` | `burbuja-estallando.mp3` | 1,06 s | Al explotar una burbuja (superpuesto, hasta 4 a la vez) |
| `sounds/Burbujas/` | `burbujas-apareciendo.mp3` | 5,50 s | Cuando aparece una burbuja (throttle de 9 s) |
| `sounds/Globos/` | `estallando-globos.mp3` | 1,03 s | Al reventar un globo (superpuesto, hasta 4 a la vez) |
| `sounds/Globos/` | `inflando-globos.mp3` | 3,29 s | Cuando aparece un globo (throttle de 7 s) |

Desde que existen estos archivos, la narradora **no imita sonidos**: dice
"¡Muy bien!", "¡Era la burbuja roja!" y nada más. El "pop" lo pone el mp3.

## Antes de descargar

Leé la sección de licencias de `RECURSOS.md` y anotá cada fuente en
`CREDITS.md`. Imágenes de Google no, nunca.
