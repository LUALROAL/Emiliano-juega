# Prompt — Aplicación educativa interactiva para niños de 2 años

## 1. Objetivo del proyecto

Actúa como un desarrollador frontend senior especializado en aplicaciones educativas infantiles, diseño UX/UI, accesibilidad, gamificación y experiencias interactivas para niños pequeños.

Desarrolla una aplicación web educativa, completamente funcional, utilizando exclusivamente:

- HTML5.
- CSS3.
- JavaScript puro (Vanilla JS).
- SVG para ilustraciones e iconos.
- Web Speech API para narración por voz.
- Web Audio API para efectos de sonido.

No utilizar frameworks, Angular, React, Vue, Bootstrap, backend, bases de datos ni dependencias externas.

La aplicación debe funcionar abriendo directamente el archivo `index.html` en el navegador, incluso sin conexión a internet, salvo las limitaciones propias de las voces disponibles en el dispositivo.

El público objetivo es un niño de aproximadamente 2 años que está comenzando a interactuar con un computador y a utilizar el mouse.

La experiencia debe ser extremadamente sencilla, visual, divertida, intuitiva, segura y tolerante a errores.

---

## 2. Nombre de la aplicación

Nombre provisional:

**Emiliano juega**

Subtítulo:

"Aprendemos jugando"

Diseñar una identidad visual infantil, alegre, amigable y colorida.

Crear una mascota principal que acompañe al niño durante toda la experiencia.

### Mascota

Un elefante pequeño, adorable, azul, con orejas grandes, ojos expresivos y una personalidad alegre.

La mascota debe:

- Saludar al iniciar.
- Dar instrucciones.
- Celebrar los aciertos.
- Animarse cuando el niño interactúe.
- Dar pistas cuando el niño se equivoque.
- Tener animaciones de parpadeo, movimiento de orejas y pequeños saltos.
- Mantener un estilo visual consistente en toda la aplicación.

Crear la mascota mediante SVG o ilustraciones locales reutilizables.

---

## 3. Diseño visual y experiencia de usuario

<AsyncImageGroup query={["cute toddler educational learning game colorful pastel cartoon interface","preschool learning game giant colorful buttons cute animals","kids educational game colorful rounded interface friendly elephant mascot"]} aspectRatio="5:4" layout="bento-three"/>

La interfaz debe parecer un videojuego educativo infantil de alta calidad.

### Estilo visual

- Colores vivos, alegres y diferenciables.
- Fondos pastel suaves.
- Botones grandes y redondeados.
- Bordes gruesos.
- Sombras suaves.
- Efecto visual tipo juguete.
- Ilustraciones grandes y expresivas.
- Animaciones fluidas.
- Tipografías redondeadas, gruesas y fáciles de leer.
- Espacios amplios entre elementos.
- Sin saturación visual.
- Sin textos largos.
- Sin menús complejos.
- Sin publicidad.
- Sin enlaces externos.
- Sin necesidad de registro.

### Paleta sugerida

<row align="center" wrap="wrap">
  {#each [{n:"Rojo",c:"#F44336"},{n:"Azul",c:"#2196F3"},{n:"Amarillo",c:"#FFEB3B"},{n:"Verde",c:"#4CAF50"},{n:"Naranja",c:"#FF9800"},{n:"Morado",c:"#9C27B0"},{n:"Rosa",c:"#F48FB1"}] as item}
    <box gap=1 align="center">
      <box background={item.c} size="52px" radius="lg"/>
      <caption>{item.n}</caption>
    </box>
  {/each}
</row>

Utilizar colores con suficiente contraste y acompañar las instrucciones con elementos visuales.

---

## 4. Cursor gigante personalizado

Esta es una de las funcionalidades MÁS IMPORTANTES del proyecto.

El niño debe poder identificar fácilmente dónde se encuentra el puntero del mouse.

Implementar un cursor personalizado gigante que siga exactamente el movimiento del mouse.

<AsyncImageGroup query={["large colorful cartoon computer mouse pointer arrow cursor yellow blue outline","kids educational game oversized hand pointer cursor","colorful accessibility large mouse cursor arrow"]} aspectRatio="1:1" layout="bento-three"/>

### Características del cursor

- Tamaño predeterminado de 90 píxeles.
- Configurable entre 60 y 160 píxeles.
- Forma de flecha clásica de mouse.
- Relleno amarillo brillante.
- Borde grueso azul oscuro.
- Sombra visible.
- Excelente contraste sobre cualquier fondo.
- Pequeño círculo luminoso alrededor del punto de clic.
- Animación de pulsación al hacer clic.
- Efecto de estrellas o partículas al seleccionar correctamente.
- Cambio visual cuando pasa sobre un botón interactivo.
- Sin retraso perceptible al mover el mouse.
- No debe bloquear los clics sobre los botones.

### Implementación técnica

Crear un elemento flotante con SVG que siga las coordenadas del mouse.

Utilizar:

- `pointermove`.
- `pointerdown`.
- `pointerup`.
- `pointer-events: none`.
- `position: fixed`.
- `requestAnimationFrame`.
- `transform: translate3d(...)`.

Ocultar el cursor nativo únicamente cuando el cursor personalizado esté activo y funcionando correctamente.

El punto activo de la flecha debe coincidir exactamente con las coordenadas reales del clic.

El cursor gigante no debe desplazar visualmente el punto de selección.

Agregar una configuración para:

- Activar o desactivar el cursor gigante.
- Cambiar su tamaño.
- Cambiar su color.
- Activar o desactivar el círculo de seguimiento.
- Activar o desactivar las partículas del clic.

En dispositivos táctiles, permitir jugar normalmente sin mostrar un cursor flotante innecesario.

---

## 5. Pantalla principal

Crear una pantalla de bienvenida que ocupe todo el espacio disponible del navegador.

### Estructura

Parte superior:

- Logo de la aplicación.
- Título "Emiliano juega".
- Botón de sonido.
- Botón de configuración para adultos.
- Botón para activar pantalla completa.

Centro:

- Mascota del elefante.
- Saludo animado.
- Mensaje corto: "¡Hola! ¿Vamos a jugar?".

Debajo:

Mostrar tarjetas grandes con ilustraciones para seleccionar los juegos.

<grid columns={2} gap={3}>
  <grid-item>
    <box background="#FFF0D8" radius="2xl" padding={3} align="center">
      <AsyncImage query="cute cartoon rainbow colorful paint palette preschool illustration" aspectRatio="16:9" radius="xl"/>
      **Colores**
      <caption>Encuentra el color</caption>
    </box>
  </grid-item>
  <grid-item>
    <box background="#E0F3FF" radius="2xl" padding={3} align="center">
      <AsyncImage query="cute cartoon elephant lion giraffe baby animals illustration" aspectRatio="16:9" radius="xl"/>
      **Animales**
      <caption>Descubre los animales</caption>
    </box>
  </grid-item>
  <grid-item>
    <box background="#F0E5FF" radius="2xl" padding={3} align="center">
      <AsyncImage query="colorful cute numbers 1 2 3 preschool cartoon illustration" aspectRatio="16:9" radius="xl"/>
      **Números**
      <caption>Aprendamos a contar</caption>
    </box>
  </grid-item>
  <grid-item>
    <box background="#E1F7DF" radius="2xl" padding={3} align="center">
      <AsyncImage query="cute colorful geometric shapes circle square triangle cartoon preschool" aspectRatio="16:9" radius="xl"/>
      **Figuras**
      <caption>Encuentra la figura</caption>
    </box>
  </grid-item>
  <grid-item>
    <box background="#FFE4EF" radius="2xl" padding={3} align="center">
      <AsyncImage query="cute cartoon farm animals music notes animal sounds illustration" aspectRatio="16:9" radius="xl"/>
      **Sonidos**
      <caption>Escucha y adivina</caption>
    </box>
  </grid-item>
  <grid-item>
    <box background="#FFF3C4" radius="2xl" padding={3} align="center">
      <AsyncImage query="cute colorful bubbles balloons popping preschool cartoon game" aspectRatio="16:9" radius="xl"/>
      **Burbujas**
      <caption>Explota las burbujas</caption>
    </box>
  </grid-item>
</grid>

Las imágenes anteriores son referencias conceptuales. Implementar las ilustraciones definitivas mediante SVG locales o recursos incluidos en el proyecto, sin depender de servicios externos.

### Navegación

- Cada tarjeta debe ser completamente clicable.
- Al pasar el mouse, debe aumentar ligeramente de tamaño.
- Al hacer clic, debe realizar una animación de pulsación.
- Reproducir el nombre del juego por voz.
- Entrar al juego seleccionado.
- Siempre mostrar un botón grande para volver al inicio.

---

## 6. Juego 1: Encuentra el color

Este será el juego principal y debe tener la mayor prioridad.

### Objetivo

Enseñar al niño a reconocer colores y a utilizar el mouse.

### Mecánica

Mostrar entre 2 y 4 botones gigantes de diferentes colores.

Ejemplo:

<card gap={3}>
  <box align="center" gap={1}>
    <title size="xl" textAlign="center">¿Dónde está el color rojo?</title>
    <caption>La mascota pronuncia la instrucción</caption>
  </box>
  <grid columns={2} gap={3}>
    {#each [{n:"ROJO",c:"#F44336"},{n:"AZUL",c:"#2196F3"},{n:"AMARILLO",c:"#FFEB3B"},{n:"VERDE",c:"#4CAF50"}] as item}
      <grid-item>
        <box background={item.c} radius="2xl" height="105px" align="center" justify="center">
          <title size="xl" color={item.n==="AMARILLO"?"#333333":"#FFFFFF"}>{item.n}</title>
        </box>
      </grid-item>
    {/each}
  </grid>
</card>

La mascota debe decir en voz alta:

- "Busca el color rojo".
- "¿Dónde está el azul?".
- "Presiona el amarillo".
- "Encuentra el verde".

### Colores disponibles

- Rojo.
- Azul.
- Amarillo.
- Verde.
- Naranja.
- Morado.
- Rosa.
- Blanco.
- Negro.

### Niveles

**Nivel 1:** dos colores.

**Nivel 2:** tres colores.

**Nivel 3:** cuatro colores.

Comenzar siempre con dos colores para evitar sobrecargar al niño.

### Cuando acierta

- El botón hace un pequeño salto.
- Aparecen estrellas.
- Suena una melodía corta y alegre.
- La mascota dice "¡Muy bien!".
- Se ilumina el botón correcto.
- Después de una pausa breve, aparece una nueva pregunta.

### Cuando se equivoca

No utilizar sonidos de error, alarmas, cruces rojas ni mensajes negativos.

La mascota debe decir:

- "Inténtelo otra vez".
- "Casi, busquemos juntos".
- "Mire, este es el color".

Después de dos errores, resaltar suavemente la respuesta correcta.

No quitar puntos ni recompensas.

### Funcionalidades adicionales

- Posiciones aleatorias de los colores.
- No repetir continuamente la misma pregunta.
- Botón para repetir la instrucción.
- Modo libre para presionar colores y escuchar sus nombres.
- Opción para ocultar los nombres escritos y trabajar únicamente con colores.
- No utilizar colores demasiado similares dentro de una misma ronda.

---

## 7. Juego 2: Los animales

### Objetivo

Reconocer animales mediante imágenes, nombres y sonidos.

<AsyncImageGroup query={["cute cartoon lion elephant giraffe cow farm animal preschool illustration","cute cartoon dog cat duck horse educational animal characters"]} aspectRatio="16:9" layout="bento-four"/>

### Animales disponibles

- Perro.
- Gato.
- Vaca.
- Cerdo.
- Pato.
- Caballo.
- Gallina.
- Oveja.
- Elefante.
- León.
- Tigre.
- Jirafa.
- Mono.
- Conejo.
- Oso.

Cada animal debe tener:

- Ilustración grande.
- Nombre en español.
- Sonido característico.
- Animación al seleccionarlo.
- Identificador único.
- Color de fondo amigable.

### Modo 1: Encuentra el animal

La mascota pregunta:

"¿Dónde está el gato?".

Mostrar dos o tres animales grandes.

El niño debe seleccionar el animal correcto.

### Modo 2: ¿Quién hace ese sonido?

Reproducir un sonido de animal.

El niño debe seleccionar la ilustración correspondiente.

Ejemplo:

Sonido: "Muuu".

Opciones: perro, vaca y gato.

### Modo 3: Granja libre

Mostrar una escena de granja con animales interactivos.

Al presionar cada animal:

- Se mueve.
- Emite su sonido.
- Aparece su nombre.
- La mascota pronuncia el nombre.

Si no hay archivos de audio disponibles, utilizar narración por voz como alternativa. No reproducir sonidos incorrectos asociados a los animales.

---

## 8. Juego 3: Los números

### Objetivo

Enseñar reconocimiento numérico y conteo básico.

<AsyncImageGroup query={["preschool counting colorful apples numbers 1 2 3 cartoon","cute colorful number blocks counting game for toddlers"]} aspectRatio="16:9"/>

### Nivel inicial

Números del 1 al 3.

### Nivel intermedio

Números del 1 al 5.

### Nivel avanzado

Números del 1 al 10.

### Modo 1: Encuentra el número

La mascota dice:

"Busque el número tres".

Mostrar botones gigantes con números.

### Modo 2: Contemos juntos

Mostrar objetos grandes y separados.

Ejemplo:

<card gap={3}>
  <title size="lg" textAlign="center">¿Cuántas manzanas hay?</title>
  <row justify="center" gap={3}>
    {#each [1,2,3] as n}
      <AsyncImage query="single red cartoon apple transparent background" aspectRatio="1:1" maxWidth="85px"/>
    {/each}
  </row>
  <grid columns={3}>
    {#each [1,2,3] as n}
      <grid-item>
        <box background="#DCEEFF" radius="xl" height="65px" align="center" justify="center">
          <title size="2xl">{n}</title>
        </box>
      </grid-item>
    {/each}
  </grid>
</card>

La mascota debe contar lentamente:

"Uno, dos, tres".

Cada objeto se ilumina mientras es contado.

### Modo 3: Presiona y cuenta

Mostrar objetos interactivos.

Cada clic aumenta el contador y pronuncia el número correspondiente.

Utilizar frutas, estrellas, pelotas, animales y globos.

---

## 9. Juego 4: Figuras geométricas

### Objetivo

Reconocer formas básicas.

<AsyncImageGroup query={["colorful basic geometric shapes circle square triangle rectangle star heart preschool cartoon illustration"]} aspectRatio="16:9" layout="bento-three"/>

Figuras disponibles:

- Círculo.
- Cuadrado.
- Triángulo.
- Rectángulo.
- Estrella.
- Corazón.

### Mecánica

La mascota pregunta:

"¿Dónde está el círculo?".

Mostrar figuras grandes y fáciles de diferenciar.

Al seleccionar correctamente, la figura debe girar suavemente y celebrar.

Agregar un modo libre donde el niño pueda presionar cada figura y escuchar su nombre.

En las primeras rondas, utilizar figuras del mismo color para que el niño aprenda a reconocer la forma y no solamente el color.

---

## 10. Juego 5: Explota las burbujas

### Objetivo

Desarrollar la coordinación mano-ojo y la precisión del mouse.

Crear una pantalla llena de burbujas grandes que aparezcan lentamente.

<AsyncImageGroup query={["colorful giant soap bubbles cartoon kids game blue sky background","cute preschool bubble popping game colorful floating bubbles illustration"]} aspectRatio="16:9"/>

### Mecánica

- Las burbujas aparecen en diferentes posiciones.
- Tamaño entre 100 y 180 píxeles.
- Movimiento lento y suave.
- Al hacer clic, explotan.
- Emiten un sonido agradable.
- Aparecen pequeñas estrellas.
- Se generan nuevas burbujas.

### Modos de juego

**Modo libre:** explotar cualquier burbuja.

**Modo colores:** explotar únicamente las burbujas del color solicitado.

**Modo conteo:** contar cuántas burbujas explota el niño.

No utilizar temporizadores ni límites de tiempo.

Evitar movimientos rápidos o impredecibles.

---

## 11. Juego 6: Atrapa los globos

### Objetivo

Practicar el movimiento y los clics del mouse.

Mostrar globos grandes que suben lentamente.

### Funcionalidades

- Globos de diferentes colores.
- Movimiento lento.
- Al hacer clic, el globo explota.
- Sonido suave.
- Animación de confeti.
- La mascota celebra.
- Aparece otro globo.

Agregar instrucciones como:

- "Atrape el globo azul".
- "Presione el globo rojo".
- "Vamos a explotar un globo".

El juego no debe castigar si un globo sale de la pantalla.

---

## 12. Juego 7: Encuentra la pareja

### Objetivo

Estimular la memoria y la asociación visual.

Crear un juego de parejas extremadamente sencillo.

### Nivel 1

Cuatro tarjetas, dos parejas.

### Nivel 2

Seis tarjetas, tres parejas.

Utilizar animales, colores o figuras.

### Mecánica

- Las tarjetas comienzan visibles en el modo fácil.
- El niño selecciona dos tarjetas iguales.
- Las parejas correctas celebran.
- Si son diferentes, simplemente regresan a su estado anterior.
- No utilizar penalizaciones.

Agregar una opción de memoria tradicional con tarjetas ocultas para cuando el niño tenga mayor experiencia.

---

## 13. Juego 8: Piano infantil

### Objetivo

Estimular la exploración auditiva y la relación entre causa y efecto.

<AsyncImageGroup query={["colorful rainbow piano keyboard toddler musical toy cartoon","cute colorful xylophone musical instrument preschool illustration"]} aspectRatio="16:9"/>

Crear un piano con teclas gigantes de colores.

Cada tecla debe:

- Reproducir una nota musical.
- Iluminarse al presionar.
- Tener una animación de pulsación.
- Mostrar una estrella o nota musical.
- Permitir clics consecutivos sin bloquearse.

Generar las notas utilizando Web Audio API.

Agregar un modo de imitación:

1. La mascota ilumina una tecla.
2. Reproduce su nota.
3. El niño intenta presionar la misma tecla.

Comenzar con tres teclas y permitir aumentar la cantidad.

No utilizar melodías comerciales ni audios protegidos por derechos de autor.

---

## 14. Juego 9: Grande y pequeño

### Objetivo

Enseñar conceptos básicos de tamaño.

Mostrar dos objetos iguales de diferentes tamaños.

Ejemplo:

- Un elefante grande.
- Un elefante pequeño.

La mascota pregunta:

"¿Cuál es el grande?".

También trabajar:

- Grande y pequeño.
- Arriba y abajo.
- Dentro y fuera.
- Largo y corto.

Utilizar ilustraciones claras y sin elementos distractores.

---

## 15. Juego 10: Dibuja y colorea

### Objetivo

Practicar movimientos del mouse y creatividad.

Crear un área de dibujo utilizando HTML Canvas.

### Funcionalidades

- Dibujar manteniendo presionado el clic.
- Pinceles gruesos.
- Colores grandes para seleccionar.
- Borrador.
- Botón para limpiar.
- Fondo blanco.
- Estampas de estrellas, corazones y animales.
- Posibilidad de colorear figuras sencillas.
- Tamaño de pincel configurable por el adulto.

El lienzo debe adaptarse al tamaño de la pantalla.

Evitar que el niño pierda su dibujo por un clic accidental en el botón de limpiar. Solicitar confirmación al adulto cuando corresponda.

---

## 16. Sistema de narración por voz

La narración es fundamental porque el niño todavía no sabe leer.

Utilizar `window.speechSynthesis` y `SpeechSynthesisUtterance`.

### Requisitos

- Idioma principal: español.
- Preferir voces `es-CO`.
- Si no existe, utilizar `es-MX`.
- Después, cualquier voz disponible en español.
- Velocidad de narración lenta.
- Tono alegre y amigable.
- Volumen moderado.
- Frases cortas.
- Pronunciación clara.

### Frases de ejemplo

**Bienvenida:**

- "¡Hola, Emiliano!".
- "¡Vamos a jugar!".
- "¡Elija un juego!".

**Aciertos:**

- "¡Muy bien!".
- "¡Excelente!".
- "¡Lo logró!".
- "¡Qué divertido!".
- "¡Bravo!".

**Ayuda:**

- "Vamos otra vez".
- "Busquemos juntos".
- "Mire este color".

### Consideraciones técnicas

- Crear un servicio centralizado de voz.
- Cancelar la narración anterior cuando cambie el juego.
- Evitar que se acumulen instrucciones.
- Permitir repetir la última instrucción.
- Manejar correctamente la carga asíncrona de voces.
- No depender exclusivamente de la voz para comunicar una instrucción.
- Si el navegador no soporta narración, mantener todos los juegos funcionales.
- Priorizar voces locales cuando estén disponibles.

---

## 17. Sistema de recompensas

Implementar gamificación positiva.

### Recompensas

- Estrellas.
- Corazones.
- Confeti.
- Pequeños trofeos.
- Celebraciones de la mascota.
- Animaciones de animales.

### Reglas

- No utilizar vidas.
- No utilizar puntuaciones negativas.
- No quitar estrellas.
- No utilizar rankings.
- No competir contra otros jugadores.
- No introducir presión por tiempo.
- No bloquear juegos por falta de puntos.
- No utilizar recompensas aleatorias manipulativas.

Después de cinco aciertos, realizar una celebración especial.

Ejemplo:

"¡Bravo! ¡Conseguimos cinco estrellas!".

Mostrar al elefante bailando durante unos segundos.

Guardar el progreso localmente utilizando `localStorage`.

---

## 18. Modo libre de exploración

Crear una sección llamada "Jugar libremente".

Esta sección permitirá al niño experimentar con el mouse sin necesidad de cumplir objetivos.

Incluir:

- Botones de colores.
- Animales interactivos.
- Sonidos.
- Formas.
- Estrellas.
- Globos.
- Burbujas.
- Instrumentos musicales.

Cada elemento debe responder inmediatamente al clic.

Este modo es especialmente importante para que el niño comprenda la relación entre mover el mouse, ver el cursor y presionar los elementos.

---

## 19. Configuración para adultos

Crear un panel de configuración independiente de los juegos.

Debe estar protegido contra accesos accidentales del niño.

Utilizar una pulsación prolongada de 3 segundos para abrirlo.

### Configuraciones disponibles

**General**

- Nombre del niño.
- Activar o desactivar narración.
- Activar o desactivar música de fondo.
- Activar o desactivar efectos de sonido.
- Volumen de efectos.
- Volumen de narración.
- Activar o desactivar animaciones.
- Activar o desactivar confeti.

**Mouse**

- Cursor gigante activado.
- Tamaño del cursor.
- Color del cursor.
- Círculo de seguimiento.
- Efecto visual al hacer clic.

**Dificultad**

- Fácil.
- Intermedio.
- Avanzado.
- Cantidad de opciones por pregunta.
- Tiempo entre preguntas.
- Activar pistas visuales.
- Cantidad de errores antes de mostrar una pista.

**Accesibilidad**

- Reducir movimiento.
- Alto contraste.
- Botones extra grandes.
- Desactivar partículas.
- Desactivar sonidos.
- Repetir instrucciones automáticamente.

**Progreso**

- Juegos realizados.
- Estrellas obtenidas.
- Colores reconocidos.
- Animales reconocidos.
- Números reconocidos.
- Aciertos por juego.
- Reiniciar progreso con confirmación.

Guardar todas las preferencias en `localStorage`.

---

## 20. Diseño responsive

La aplicación está pensada principalmente para un computador de escritorio o portátil.

Resoluciones prioritarias:

- 1920 × 1080.
- 1366 × 768.
- 1440 × 900.

También debe adaptarse a:

- Tablets.
- Pantallas táctiles.
- Dispositivos móviles.

### Requisitos

- Utilizar CSS Grid y Flexbox.
- Evitar scroll innecesario.
- Mostrar todos los botones de una ronda dentro de la pantalla.
- Botones de mínimo 120 × 120 píxeles en escritorio.
- Espacios amplios entre botones.
- Utilizar `clamp()` para tamaños adaptables.
- Mantener una jerarquía visual clara.
- No permitir que los elementos se superpongan.
- Evitar desplazamientos inesperados durante el juego.

---

## 21. Pantalla completa

Agregar un botón visible para activar el modo pantalla completa mediante Fullscreen API.

Cuando esté activo:

- Aprovechar toda la pantalla.
- Mantener los controles principales accesibles.
- Mostrar un botón para regresar al inicio.
- Permitir salir de pantalla completa con Escape.
- Manejar navegadores que no soporten la funcionalidad.

No activar pantalla completa automáticamente sin interacción del usuario.

---

## 22. Accesibilidad y seguridad infantil

La aplicación debe ser completamente apropiada para un niño de 2 años.

### Reglas obligatorias

- Sin publicidad.
- Sin compras.
- Sin enlaces externos.
- Sin formularios de registro.
- Sin recopilación de datos personales.
- Sin cámaras ni micrófonos.
- Sin conexiones a servicios externos.
- Sin contenido violento.
- Sin sonidos fuertes o repentinos.
- Sin destellos rápidos.
- Sin animaciones agresivas.
- Sin mensajes negativos.
- Sin temporizadores de presión.
- Sin notificaciones del navegador.

Respetar `prefers-reduced-motion`.

Utilizar elementos HTML semánticos.

Todos los botones deben tener nombres accesibles mediante `aria-label`.

Permitir navegación mediante teclado para los adultos.

Evitar selecciones accidentales de texto dentro de los juegos.

No bloquear globalmente los controles esenciales del navegador.

---

## 23. Arquitectura del proyecto

Organizar el código de forma modular, mantenible y escalable.

Estructura sugerida:

```text
emiliano-juega/
│
├── index.html
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── styles.css
│   ├── animations.css
│   ├── cursor.css
│   ├── games.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── router.js
│   ├── state.js
│   ├── speech.js
│   ├── audio.js
│   ├── cursor.js
│   ├── rewards.js
│   ├── mascot.js
│   ├── settings.js
│   ├── storage.js
│   ├── fullscreen.js
│   │
│   └── games/
│       ├── colors.js
│       ├── animals.js
│       ├── numbers.js
│       ├── shapes.js
│       ├── bubbles.js
│       ├── balloons.js
│       ├── memory.js
│       ├── piano.js
│       ├── sizes.js
│       └── drawing.js
│
├── assets/
│   ├── images/
│   │   ├── mascot/
│   │   ├── animals/
│   │   ├── shapes/
│   │   └── games/
│   │
│   └── sounds/
│
└── README.md
```

### Importante

Como la aplicación debe funcionar abriendo directamente `index.html`, utilizar scripts clásicos con `defer` y una estructura global controlada mediante un namespace.

No depender de importaciones ES Modules que requieran un servidor local.

No utilizar `fetch()` para cargar archivos JSON locales.

Los datos iniciales pueden declararse en archivos JavaScript.

No requerir npm, Node.js, instalación de paquetes ni procesos de compilación.

---

## 24. Motor reutilizable de juegos

Crear un motor central que permita agregar nuevos juegos sin duplicar código.

Cada juego debe implementar una interfaz común:

```javascript
const ColorsGame = {
  id: "colors",
  name: "Colores",

  init() {},

  start() {},

  nextRound() {},

  handleAnswer(answer) {},

  showHint() {},

  pause() {},

  resume() {},

  destroy() {}
};
```

El motor debe encargarse de:

- Inicializar juegos.
- Cambiar de pantalla.
- Gestionar rondas.
- Controlar respuestas.
- Gestionar recompensas.
- Reproducir instrucciones.
- Reproducir sonidos.
- Administrar dificultad.
- Guardar progreso.
- Limpiar eventos.
- Cancelar temporizadores.
- Detener narraciones.
- Evitar múltiples respuestas simultáneas.

Al salir de un juego, destruir sus eventos, animaciones y temporizadores para evitar fugas de memoria.

---

## 25. Manejo de estado

Centralizar el estado de la aplicación.

Ejemplo:

```javascript
const AppState = {
  currentGame: null,
  difficulty: "easy",
  soundEnabled: true,
  voiceEnabled: true,
  cursorEnabled: true,
  cursorSize: 90,
  animationsEnabled: true,
  totalStars: 0,
  correctAnswers: 0,
  currentRound: 0,
  currentQuestion: null,
  isProcessingAnswer: false
};
```

Utilizar una estructura organizada para almacenar:

- Configuración.
- Juego actual.
- Progreso.
- Preguntas.
- Respuestas.
- Recompensas.
- Preferencias.

Manejar errores de `localStorage` sin impedir que la aplicación funcione.

---

## 26. Animaciones

Crear animaciones CSS reutilizables.

### Animaciones requeridas

- Bounce.
- Pulse.
- Shake suave de celebración.
- Fade in.
- Fade out.
- Confetti.
- Star sparkle.
- Elephant wave.
- Button press.
- Bubble pop.
- Balloon float.
- Mascot blink.
- Correct answer glow.

Las animaciones deben ser suaves y breves.

Priorizar `transform` y `opacity` para mejorar el rendimiento.

No utilizar animaciones que produzcan mareo, parpadeos o cambios bruscos.

---

## 27. Sistema de audio

Crear un administrador centralizado de audio.

### Sonidos requeridos

- Clic.
- Selección.
- Acierto.
- Celebración.
- Burbuja.
- Globo.
- Nota musical.
- Cambio de pantalla.

Generar efectos simples mediante Web Audio API cuando sea posible.

Utilizar sonidos suaves y cortos.

### Reglas

- No reproducir múltiples narraciones simultáneas.
- No superponer efectos excesivos.
- Permitir silenciar todo.
- Inicializar el audio después de una interacción del usuario.
- Manejar restricciones de reproducción automática.
- Detener sonidos pendientes al cambiar de juego.
- No depender de URLs externas.

---

## 28. Comportamiento de los botones

Todos los botones infantiles deben tener:

- Área de clic grande.
- Bordes redondeados.
- Estado normal.
- Estado hover.
- Estado presionado.
- Estado seleccionado.
- Estado correcto.
- Estado de pista.
- Estado deshabilitado.

Al presionar un botón:

1. Reducir ligeramente su escala.
2. Reproducir un sonido suave.
3. Mostrar una respuesta visual.
4. Ejecutar la acción correspondiente.

Evitar dobles clics accidentales que permitan avanzar varias rondas.

No bloquear la interacción más tiempo del necesario.

---

## 29. Adaptación de dificultad

Implementar dificultad progresiva y amigable.

### Fácil

- Dos opciones.
- Botones gigantes.
- Instrucciones lentas.
- Pistas visuales frecuentes.
- Sin límites de tiempo.

### Intermedio

- Tres opciones.
- Mayor variedad de elementos.
- Menos pistas automáticas.

### Avanzado

- Cuatro opciones.
- Mayor variedad de preguntas.
- Combinaciones de conceptos.

La dificultad puede sugerirse según el desempeño, pero no debe cambiar automáticamente de manera brusca.

El adulto debe poder controlarla.

---

## 30. Navegación entre pantallas

Crear una navegación tipo SPA sin recargar el navegador.

Pantallas:

1. Bienvenida.
2. Menú principal.
3. Selección de juego.
4. Juego activo.
5. Celebración.
6. Configuración.
7. Progreso.

Todos los juegos deben incluir:

- Botón Inicio.
- Botón repetir instrucción.
- Botón sonido.
- Mascota.
- Indicador visual de estrellas.

No utilizar botones pequeños ni menús escondidos para las funciones infantiles principales.

---

## 31. Rendimiento

La aplicación debe funcionar fluidamente en computadores de gama media o baja.

Objetivos:

- Carga inicial rápida.
- Animaciones fluidas.
- Sin dependencias pesadas.
- Sin fugas de memoria.
- Sin acumulación de elementos DOM.
- Sin temporizadores abandonados.
- Sin errores en consola.
- Sin peticiones de red obligatorias.

Optimizar SVG e ilustraciones.

Utilizar delegación de eventos cuando sea apropiado.

---

## 32. Pruebas funcionales

Realizar pruebas de cada funcionalidad.

### Cursor

- Sigue correctamente el mouse.
- El punto de clic coincide con la punta.
- No bloquea botones.
- Cambia de tamaño.
- Se puede desactivar.
- Funciona en pantalla completa.

### Colores

- Genera preguntas válidas.
- Siempre existe una respuesta correcta.
- Reconoce aciertos.
- Gestiona errores.
- Muestra pistas.
- No repite preguntas constantemente.

### Animales

- Las ilustraciones corresponden a los nombres.
- Los sonidos son correctos.
- Las preguntas funcionan.
- El modo libre funciona.

### Números

- El conteo es correcto.
- Los objetos coinciden con la respuesta.
- Los niveles respetan los rangos.

### Narración

- Pronuncia las instrucciones.
- No se superponen voces.
- Se puede repetir la instrucción.
- Funciona sin voces disponibles.

### Navegación

- Todos los botones funcionan.
- Se puede regresar al inicio.
- No quedan sonidos activos al salir.
- No quedan eventos duplicados.

### Persistencia

- Guarda preferencias.
- Recupera progreso.
- Permite reiniciar datos.
- Funciona si el almacenamiento no está disponible.

### Responsive

- No hay botones cortados.
- No hay elementos superpuestos.
- No hay scroll innecesario.
- Funciona con mouse y pantalla táctil.

---

## 33. Criterios de aceptación

El proyecto estará terminado cuando:

- Se pueda abrir directamente `index.html`.
- No requiera instalación.
- No necesite backend.
- No dependa de internet para los juegos.
- Todos los juegos estén implementados.
- El cursor gigante funcione correctamente.
- La mascota tenga animaciones.
- Exista narración en español cuando esté disponible.
- Los sonidos funcionen.
- Las recompensas funcionen.
- El panel de adultos funcione.
- Las preferencias se guarden.
- La interfaz sea intuitiva para un niño pequeño.
- No existan botones de demostración sin funcionalidad.
- No existan secciones pendientes.
- No existan errores en consola.

---

## 34. Orden de implementación

Desarrollar el proyecto en las siguientes fases:

### Fase 1 — Base visual

- Estructura del proyecto.
- Diseño principal.
- Mascota.
- Menú de juegos.
- Navegación.
- Cursor gigante.

### Fase 2 — Primer juego

- Juego de colores.
- Narración.
- Sonidos.
- Recompensas.
- Sistema de preguntas.
- Configuración de dificultad.

### Fase 3 — Juegos educativos

- Animales.
- Números.
- Figuras.
- Grande y pequeño.

### Fase 4 — Juegos interactivos

- Burbujas.
- Globos.
- Memoria.
- Piano.
- Dibujo.
- Modo libre.

### Fase 5 — Configuración

- Panel de adultos.
- Persistencia.
- Estadísticas.
- Accesibilidad.
- Pantalla completa.

### Fase 6 — Calidad

- Pruebas funcionales.
- Pruebas responsive.
- Optimización.
- Corrección de errores.
- Documentación.

---

## 35. Instrucciones finales para el agente

No te limites a generar una propuesta, maqueta o explicación.

Desarrolla la aplicación completa y crea todos los archivos necesarios.

No utilices pseudocódigo.

No dejes funciones vacías.

No dejes botones sin implementar.

No utilices imágenes rotas ni recursos remotos obligatorios.

No agregues dependencias innecesarias.

Prioriza la calidad visual y la experiencia infantil desde el primer momento.

Utiliza ilustraciones SVG atractivas y consistentes, no simples figuras geométricas sin personalidad para representar a los animales.

Implementa primero el juego de colores y verifica que el cursor gigante funcione perfectamente antes de continuar con los demás juegos.

Realiza una revisión completa del código y de las funcionalidades antes de entregar el resultado.

Incluye un archivo README.md que explique:

- Cómo ejecutar la aplicación.
- Cómo jugar.
- Cómo configurar el cursor.
- Cómo cambiar el nombre del niño.
- Cómo agregar nuevos juegos.
- Cómo agregar animales.
- Cómo modificar colores.
- Cómo agregar sonidos.
- Cómo configurar la narración.
- Cómo reiniciar el progreso.

El resultado final debe sentirse como un videojuego educativo infantil profesional, alegre, seguro, intuitivo y completamente funcional, desarrollado únicamente con HTML, CSS y JavaScript puro.