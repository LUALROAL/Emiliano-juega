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
    └── animals/        16 MP3  — los 15 + rana
```

Cada carpeta tiene su propio `_LEEME.md` con los nombres exactos y las
especificaciones. **Abrí el que necesites antes de descargar.**

## La regla de nombres

**El nombre del archivo es el `id` del código.** Sin excepciones.

```text
assets/sounds/animals/leon.mp3   ->   { id: "leon", name: "León" }
assets/images/animals/vaca.jpg   ->   { id: "vaca", name: "Vaca" }
```

Con eso, conectar un archivo nuevo es automático.

## Orden recomendado

1. **`sounds/animals/`** — 16 archivos de 2 segundos. Es el cambio que más
   se nota y el que menos esfuerzo cuesta.
2. **`images/coloring/`** — 8 contornos. Impacto alto, trabajo bajo.
3. **`images/objects/`** — 4 PNG.
4. **`images/animals/`** — 15 ilustraciones del mismo estilo.
5. **`decoration/`** — decoración, cuando sobre tiempo.

## Antes de descargar

Leé la sección de licencias de `RECURSOS.md` y anotá cada fuente en
`CREDITS.md`. Imágenes de Google no, nunca.
