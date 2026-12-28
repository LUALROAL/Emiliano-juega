/* =============================================================
   settings.js — Panel de configuración para adultos
   Protegido por pulsación prolongada desde app.js.
   ============================================================= */
(function () {
  "use strict";

  var EJ = (window.EJ = window.EJ || {});

  var activeTab = "general";
  var tabsEl = null;
  var bodyEl = null;
  var nameInput = null;

  // Gestión de perfiles (pestaña General).
  var profileBlockEl = null;
  var editingProfileId = null;
  var creatingProfile = false;
  var deleteArmedId = null;
  var deleteTimer = null;

  var COLOR_NAMES = {
    rojo: "Rojo", azul: "Azul", amarillo: "Amarillo", verde: "Verde",
    naranja: "Naranja", morado: "Morado", rosa: "Rosa", blanco: "Blanco", negro: "Negro"
  };

  var SHAPE_NAMES = {
    circulo: "Círculo", cuadrado: "Cuadrado", triangulo: "Triángulo",
    rectangulo: "Rectángulo", estrella: "Estrella", corazon: "Corazón"
  };

  var SIZE_NAMES = {
    grande: "Grande", pequeno: "Pequeño", arriba: "Arriba", abajo: "Abajo",
    dentro: "Dentro", fuera: "Fuera", largo: "Largo", corto: "Corto",
    "size-big": "Grande", "size-small": "Pequeño",
    "position-top": "Arriba", "position-bottom": "Abajo",
    "inside-in": "Dentro", "inside-out": "Fuera",
    "length-long": "Largo", "length-short": "Corto"
  };

  function make(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function field(labelText, hintText, control) {
    var row = make("div", "ej-field");
    var label = make("div", "ej-field__label");
    var strong = make("span", "", labelText);
    label.appendChild(strong);
    if (hintText) {
      var hint = make("small", "ej-field__hint", hintText);
      label.appendChild(hint);
    }
    var controlWrap = make("div", "ej-field__control");
    if (Array.isArray(control)) {
      control.forEach(function (node) {
        controlWrap.appendChild(node);
      });
    } else {
      controlWrap.appendChild(control);
    }
    row.appendChild(label);
    row.appendChild(controlWrap);
    return row;
  }

  function panel(title, children) {
    var section = make("section", "ej-panel");
    if (title) section.appendChild(make("h3", "ej-panel__title", title));
    children.forEach(function (child) {
      section.appendChild(child);
    });
    return section;
  }

  // El parámetro options es opcional y no cambia ninguna llamada existente.
  //   options.master: marca la fila como interruptor maestro.
  //   options.onText: texto de aviso que aparece sólo cuando el switch está activo.
  function toggle(key, labelText, hintText, onChange, options) {
    var opts = options || {};
    var btn = make("button", "ej-switch");
    btn.type = "button";
    btn.setAttribute("role", "switch");
    btn.setAttribute("aria-checked", EJ.State.settings[key] ? "true" : "false");
    btn.setAttribute("aria-label", labelText);

    var row = field(labelText, hintText, btn);
    if (opts.master) row.classList.add("ej-toggle--master");

    var notice = null;
    if (opts.onText) {
      notice = make("p", "ej-toggle__notice", opts.onText);
      notice.hidden = !EJ.State.settings[key];
      var labelBox = row.querySelector(".ej-field__label");
      if (labelBox) labelBox.appendChild(notice);
    }

    btn.addEventListener("click", function () {
      var next = btn.getAttribute("aria-checked") !== "true";
      btn.setAttribute("aria-checked", next ? "true" : "false");
      if (notice) notice.hidden = !next;
      EJ.Audio.click();
      var patch = {};
      patch[key] = next;
      EJ.State.updateSettings(patch);
      if (onChange) onChange(next);
    });
    return row;
  }

  /**
   * Motivo real por el que un sonido no va a sonar, o null si está todo bien.
   * El orden manda: Accesibilidad > mute general > interruptor del efecto
   * > volumen en cero.
   * kind: "voice" | "sfx".
   */
  function audioBlockReason(kind) {
    var cfg = EJ.State.settings;
    if (cfg.disableSounds) return "El sonido está desactivado en Accesibilidad.";
    if (cfg.masterMuted) return "El sonido general está silenciado.";
    if (kind === "sfx" && !cfg.sfxEnabled) return "Los efectos de sonido están desactivados.";
    if (kind === "voice" && !cfg.voiceEnabled) return "La narración por voz está desactivada.";
    if (kind === "sfx" && Number(cfg.sfxVolume) <= 0) return "El volumen de efectos está en 0%.";
    if (kind === "voice" && Number(cfg.voiceVolume) <= 0) return "El volumen de la narración está en 0%.";
    return null; // todo en orden
  }

  function range(key, labelText, min, max, step, format, hintText, onChange) {
    var input = make("input", "ej-range");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(EJ.State.settings[key]);
    input.setAttribute("aria-label", labelText);
    var value = make("span", "ej-range-value", format(EJ.State.settings[key]));
    input.addEventListener("input", function () {
      var next = Number(input.value);
      value.textContent = format(next);
      var patch = {};
      patch[key] = next;
      EJ.State.updateSettings(patch);
      if (onChange) onChange(next);
    });
    return field(labelText, hintText, [input, value]);
  }

  function select(key, labelText, hintText, options) {
    var sel = make("select", "ej-select");
    sel.setAttribute("aria-label", labelText);
    options.forEach(function (opt) {
      var option = document.createElement("option");
      option.value = String(opt.value);
      option.textContent = opt.label;
      if (String(EJ.State.settings[key]) === String(opt.value)) option.selected = true;
      sel.appendChild(option);
    });
    sel.addEventListener("change", function () {
      var patch = {};
      patch[key] = sel.value === "auto" ? "auto" : Number(sel.value);
      if (key === "difficulty") patch[key] = sel.value;
      EJ.State.updateSettings(patch);
      EJ.Audio.click();
    });
    return field(labelText, hintText, sel);
  }

  function button(labelText, className, onClick) {
    var btn = make("button", className || "ej-mini-btn", labelText);
    btn.type = "button";
    btn.addEventListener("click", onClick);
    return btn;
  }

  /* --------------------------------------------------------------- Perfiles */

  function profilesAvailable() {
    return !!(EJ.Store && EJ.Store.profiles && EJ.State.profiles);
  }

  function rowButton(labelText, action, extraClass, ariaLabel) {
    var btn = make("button", "ej-mini-btn" + (extraClass ? " " + extraClass : ""));
    btn.type = "button";
    btn.textContent = labelText;
    btn.dataset.profileAction = action;
    if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);
    return btn;
  }

  function clearDeleteArm() {
    if (deleteTimer) window.clearTimeout(deleteTimer);
    deleteTimer = null;
    deleteArmedId = null;
  }

  function profileRowName(text) {
    var span = make("span", "ej-profile-row__name");
    span.textContent = text;
    return span;
  }

  function buildProfileRow(profile, isActive, canDelete) {
    var row = make("div", "ej-profile-row");
    row.dataset.profileId = profile.id;
    if (isActive) row.classList.add("is-active");

    if (editingProfileId === profile.id) {
      var input = make("input", "ej-input ej-profile-row__input");
      input.type = "text";
      input.maxLength = 24;
      input.value = profile.name;
      input.dataset.profileAction = "rename-input";
      input.setAttribute("aria-label", "Nuevo nombre para el perfil " + profile.name);
      row.appendChild(input);
    } else {
      row.appendChild(profileRowName(profile.name));
    }

    var actions = make("div", "ej-profile-row__actions");

    var useBtn = rowButton(
      isActive ? "En uso" : "Usar",
      "use",
      isActive ? "ej-profile-row__current" : "",
      isActive
        ? profile.name + " ya es el perfil en uso"
        : "Usar el perfil " + profile.name
    );
    if (isActive) useBtn.disabled = true;
    actions.appendChild(useBtn);

    if (editingProfileId === profile.id) {
      actions.appendChild(
        rowButton("Guardar", "save", "", "Guardar el nombre del perfil " + profile.name)
      );
    } else {
      actions.appendChild(rowButton("Renombrar", "rename", "", "Renombrar el perfil " + profile.name));
    }

    var deleteBtn = rowButton(
      deleteArmedId === profile.id ? "¿Seguro?" : "Borrar",
      "delete",
      "ej-profile-row__danger" + (deleteArmedId === profile.id ? " is-armed" : ""),
      canDelete
        ? "Borrar el perfil " + profile.name
        : "No se puede borrar el único perfil"
    );
    if (!canDelete) deleteBtn.disabled = true;
    actions.appendChild(deleteBtn);

    row.appendChild(actions);
    return row;
  }

  function buildCreateRow() {
    var row = make("div", "ej-profile-row ej-profile-row--new");

    var input = make("input", "ej-input ej-profile-row__input");
    input.type = "text";
    input.maxLength = 24;
    input.value = "";
    input.placeholder = "Nombre del nuevo perfil";
    input.dataset.profileAction = "new-input";
    input.setAttribute("aria-label", "Nombre del nuevo perfil");
    row.appendChild(input);

    var actions = make("div", "ej-profile-row__actions");
    actions.appendChild(rowButton("Crear", "create", "", "Crear el perfil"));
    actions.appendChild(rowButton("Cancelar", "cancel-create", "", "Cancelar la creación del perfil"));
    row.appendChild(actions);

    return row;
  }

  // Redibuja sólo el bloque de perfiles, así no se pierde el foco del
  // campo de nombre cuando se toca cualquier botón.
  function fillProfiles() {
    if (!profileBlockEl) return;
    profileBlockEl.innerHTML = "";

    var list = EJ.State.profiles();
    var active = EJ.State.activeProfile();
    var activeId = active ? active.id : "";
    var canDelete = list.length > 1;

    list.forEach(function (profile) {
      profileBlockEl.appendChild(buildProfileRow(profile, profile.id === activeId, canDelete));
    });

    if (creatingProfile) {
      profileBlockEl.appendChild(buildCreateRow());
    } else {
      profileBlockEl.appendChild(
        rowButton("＋ Nuevo perfil", "new", "ej-profiles__add", "Crear un nuevo perfil")
      );
    }

    var pending = profileBlockEl.querySelector(".ej-profile-row__input");
    if (pending) pending.focus();
  }

  function syncNameField() {
    if (!nameInput) return;
    nameInput.value = EJ.State.settings.childName || "";
  }

  // Guarda el nombre que se estaba tipeando, si había una fila en edición.
  function commitPendingRename() {
    if (!editingProfileId || !profileBlockEl) return;
    var input = profileBlockEl.querySelector('[data-profile-action="rename-input"]');
    var id = editingProfileId;
    editingProfileId = null;
    if (!input) return;
    var clean = (input.value || "").replace(/[<>]/g, "").trim().slice(0, 24);
    if (clean) EJ.State.renameProfile(id, clean);
  }

  function afterProfileChange(message) {
    fillProfiles();
    syncNameField();
    if (EJ.App && EJ.App.refreshTexts) EJ.App.refreshTexts();
    if (message) EJ.Rewards.toast(message, 1900);
  }

  function onProfileClick(event) {
    var button = event.target.closest ? event.target.closest("[data-profile-action]") : null;
    if (!button || button.tagName !== "BUTTON") return;
    if (!profileBlockEl || !profileBlockEl.contains(button)) return;

    var action = button.dataset.profileAction;
    var row = button.closest(".ej-profile-row");
    var id = (row && row.dataset.profileId) || "";

    if (action !== "delete") clearDeleteArm();

    if (action === "new") {
      EJ.Audio.click();
      commitPendingRename();
      creatingProfile = true;
      fillProfiles();
      return;
    }

    if (action === "cancel-create") {
      EJ.Audio.click();
      creatingProfile = false;
      fillProfiles();
      return;
    }

    if (action === "create") {
      var createInput = profileBlockEl.querySelector('[data-profile-action="new-input"]');
      var newName = createInput ? (createInput.value || "").replace(/[<>]/g, "").trim() : "";
      if (!newName) {
        if (createInput) createInput.focus();
        return;
      }
      var created = EJ.State.createProfile(newName);
      creatingProfile = false;
      EJ.Audio.select();
      afterProfileChange(created ? "Perfil creado: " + created.name : "No se pudo crear el perfil");
      return;
    }

    if (!id) return;

    if (action === "rename") {
      EJ.Audio.click();
      commitPendingRename();
      editingProfileId = id;
      fillProfiles();
      return;
    }

    if (action === "save") {
      EJ.Audio.click();
      commitPendingRename();
      afterProfileChange(null);
      return;
    }

    if (action === "use") {
      EJ.Audio.select();
      commitPendingRename();
      if (EJ.State.setActiveProfile(id)) {
        var now = EJ.State.activeProfile();
        afterProfileChange("Ahora juega " + (now ? now.name : "otro perfil"));
      } else {
        fillProfiles();
      }
      return;
    }

    if (action === "delete") {
      // Primer clic: arma. Segundo clic sobre el mismo perfil: borra.
      if (deleteArmedId !== id) {
        commitPendingRename();
        clearDeleteArm();
        deleteArmedId = id;
        button.textContent = "¿Seguro?";
        button.classList.add("is-armed");
        button.setAttribute("aria-label", "Confirmar el borrado del perfil");
        deleteTimer = window.setTimeout(function () {
          deleteTimer = null;
          deleteArmedId = null;
          fillProfiles();
        }, 4000);
        EJ.Audio.click();
        return;
      }

      clearDeleteArm();

      var removedName = "";
      EJ.State.profiles().forEach(function (profile) {
        if (profile.id === id) removedName = profile.name;
      });

      if (!EJ.State.deleteProfile(id)) {
        EJ.Rewards.toast("Tiene que quedar al menos un perfil", 2200);
        fillProfiles();
        return;
      }

      EJ.Audio.swoosh();
      afterProfileChange(removedName ? "Perfil borrado: " + removedName : "Perfil borrado");
    }
  }

  function onProfileKeydown(event) {
    var input = event.target;
    if (!input || input.tagName !== "INPUT") return;

    var action = input.dataset.profileAction;
    if (action !== "rename-input" && action !== "new-input") return;

    if (event.key === "Enter") {
      event.preventDefault();
      if (action === "rename-input") {
        commitPendingRename();
        afterProfileChange(null);
      } else {
        var createBtn = profileBlockEl && profileBlockEl.querySelector('[data-profile-action="create"]');
        if (createBtn) createBtn.click();
      }
      return;
    }

    if (event.key === "Escape") {
      // Escape cancela la edición y NO cierra el panel.
      event.preventDefault();
      event.stopPropagation();
      editingProfileId = null;
      creatingProfile = false;
      fillProfiles();
    }
  }

  function profilesSection() {
    if (!profilesAvailable()) return null;

    var wrap = make("div", "ej-profiles");
    profileBlockEl = wrap;
    wrap.addEventListener("click", onProfileClick);
    wrap.addEventListener("keydown", onProfileKeydown);

    var section = panel("Perfil del niño o la niña", [wrap]);
    section.appendChild(
      make(
        "p",
        "ej-note",
        "Cada perfil guarda su propio progreso (estrellas, aciertos y lo que ya reconoce). Los ajustes de sonido, mouse y dificultad son del dispositivo y valen para todos los perfiles. Para confirmar un nombre nuevo: Enter o Guardar."
      )
    );

    fillProfiles();
    return section;
  }

  /* ------------------------------------------------------------------- Tabs */

  function renderGeneral() {
    var nameField = make("input", "ej-input");
    nameField.type = "text";
    nameField.maxLength = 24;
    nameField.value = EJ.State.settings.childName || "";
    nameField.setAttribute("aria-label", "Nombre del niño");
    nameField.addEventListener("input", function () {
      var clean = nameField.value.replace(/[<>]/g, "").slice(0, 24);
      EJ.State.updateSettings({ childName: clean });
      // La fila del perfil activo muestra el nombre mientras se tipea,
      // sin re-renderizar (así no se pierde el cursor del campo).
      var active = EJ.State.activeProfile();
      var label =
        profileBlockEl &&
        profileBlockEl.querySelector(".ej-profile-row.is-active .ej-profile-row__name");
      if (active && label) label.textContent = active.name;
      if (EJ.App && EJ.App.refreshTexts) EJ.App.refreshTexts();
    });
    nameInput = nameField;

    var voiceButton = button("Probar narración", "ej-mini-btn", function () {
      var reason = audioBlockReason("voice");
      if (reason) {
        EJ.Rewards.toast(reason);
        return;
      }
      var cfg = EJ.State.settings;
      EJ.Speech.say("¡Hola " + (cfg.childName || "Emiliano") + "! ¡Vamos a jugar!", { interrupt: true });
    });

    var soundButton = button("Probar sonido", "ej-mini-btn", function () {
      var reason = audioBlockReason("sfx");
      if (reason) {
        EJ.Rewards.toast(reason);
        return;
      }
      EJ.Audio.chime();
    });

    var voiceInfo = make(
      "p",
      "ej-note",
      "Voz: " + EJ.Speech.getVoiceLabel() + ". Se elige automáticamente la mejor voz en español disponible en el dispositivo."
    );

    // El interruptor maestro es el mismo mute que el parlantito de la barra:
    // si se silencia, callamos la voz que esté hablando. La música la corta
    // audio.js solo, al escuchar el cambio de ajustes.
    var onMasterMuted = function (muted) {
      if (muted && EJ.Speech) EJ.Speech.stop();
    };

    var sections = [];
    var profileSection = profilesSection();
    if (profileSection) sections.push(profileSection);

    sections.push(
      panel("Datos del niño", [field("Nombre", "Aparece en el saludo y en el menú", nameField)]),
      panel("Sonido y voz", [
        toggle(
          "masterMuted",
          "Sonido general",
          "Silencia todo por un rato. Es el mismo interruptor que el botón del parlantito.",
          onMasterMuted,
          { master: true, onText: "Todo el audio está silenciado." }
        ),
        toggle("voiceEnabled", "Narración por voz", "Lee las instrucciones en voz alta"),
        toggle("musicEnabled", "Música de fondo", "Melodía suave y opcional"),
        toggle("sfxEnabled", "Efectos de sonido", "Clics, aciertos y burbujas"),
        range("sfxVolume", "Volumen de efectos", 0, 1, 0.05, function (value) {
          return Math.round(value * 100) + "%";
        }),
        range("voiceVolume", "Volumen de la narración", 0, 1, 0.05, function (value) {
          return Math.round(value * 100) + "%";
        }),
        field("Probar", "Así se escuchará en los juegos", [voiceButton, soundButton]),
        voiceInfo
      ]),
      panel("Animaciones", [
        toggle("animationsEnabled", "Animaciones", "Movimientos suaves de la mascota y los botones"),
        toggle("confettiEnabled", "Confeti", "Celebraciones con papelitos de colores")
      ])
    );

    if (!EJ.Storage.available) {
      sections.push(
        panel("Aviso", [
          make(
            "p",
            "ej-note",
            "Este navegador no permite guardar datos. La configuración y el progreso funcionarán sólo durante esta sesión."
          )
        ])
      );
    }
    return sections;
  }

  function renderMouse() {
    var colors = (EJ.Cursor && EJ.Cursor.colors) || {};
    var swatches = make("div", "ej-swatch-row");
    Object.keys(colors).forEach(function (key) {
      var color = colors[key];
      var swatch = make("button", "ej-swatch");
      swatch.type = "button";
      swatch.style.background = color.fill;
      swatch.setAttribute("aria-label", "Color del cursor: " + color.label);
      swatch.title = color.label;
      if (EJ.State.settings.cursorColor === key) swatch.classList.add("is-active");
      swatch.addEventListener("click", function () {
        EJ.State.updateSettings({ cursorColor: key });
        swatches.querySelectorAll(".ej-swatch").forEach(function (node) {
          node.classList.remove("is-active");
        });
        swatch.classList.add("is-active");
        EJ.Audio.select();
      });
      swatches.appendChild(swatch);
    });

    return [
      panel("Cursor gigante", [
        toggle("cursorEnabled", "Cursor gigante", "Una flecha grande que sigue el mouse", function (enabled) {
          EJ.Rewards.toast(enabled ? "Cursor gigante activado" : "Cursor normal del sistema");
        }),
        range("cursorSize", "Tamaño del cursor", 60, 160, 10, function (value) {
          return value + " px";
        }),
        field("Color del cursor", "Relleno de la flecha", swatches),
        toggle("cursorRing", "Círculo de seguimiento", "Un halo suave alrededor del puntero"),
        toggle("cursorParticles", "Partículas al hacer clic", "Estrellitas al presionar")
      ]),
      panel("Cómo probarlo", [
        make(
          "p",
          "ej-note",
          "Mueve el mouse por la pantalla para ver el cursor. La punta de la flecha coincide exactamente con el punto del clic. En pantallas táctiles el cursor flotante no se muestra, y se puede jugar normalmente con el dedo."
        )
      ])
    ];
  }

  function renderDifficulty() {
    return [
      panel("Dificultad", [
        select("difficulty", "Nivel", "La dificultad nunca cambia sola", [
          { value: "easy", label: "Fácil" },
          { value: "medium", label: "Intermedio" },
          { value: "advanced", label: "Avanzado" }
        ]),
        select("optionsPerRound", "Opciones por pregunta", "Automático usa 2, 3 o 4 según el nivel", [
          { value: "auto", label: "Automático" },
          { value: 2, label: "2 opciones" },
          { value: 3, label: "3 opciones" },
          { value: 4, label: "4 opciones" }
        ]),
        range("answerDelay", "Tiempo entre preguntas", 700, 3000, 100, function (value) {
          return (value / 1000).toFixed(1).replace(".", ",") + " s";
        }, "Pausa para celebrar antes de la siguiente pregunta"),
        toggle("visualHints", "Pistas visuales", "Resalta la respuesta correcta después de varios intentos"),
        range("errorsBeforeHint", "Intentos antes de la pista", 1, 4, 1, function (value) {
          return value + " intento" + (value === 1 ? "" : "s");
        })
      ]),
      panel("Nota para adultos", [
        make(
          "p",
          "ej-note",
          "Los juegos no tienen tiempo límite, vidas ni penalizaciones. La dificultad se puede ajustar en cualquier momento; el progreso del niño nunca se pierde."
        )
      ])
    ];
  }

  function renderAccessibility() {
    return [
      panel("Movimiento y contraste", [
        toggle("reduceMotion", "Reducir movimiento", "Menos animaciones y transiciones"),
        toggle("highContrast", "Alto contraste", "Textos y bordes más marcados"),
        toggle("bigButtons", "Botones extra grandes", "Áreas de toque todavía más amplias"),
        toggle("disableParticles", "Desactivar partículas", "Sin estrellitas ni confeti")
      ]),
      panel("Audio", [
        toggle("disableSounds", "Desactivar todos los sonidos", "Silencia efectos, música y narración"),
        toggle("autoRepeat", "Repetir instrucciones automáticamente", "Repite la pregunta si el niño no responde: a los 8 segundos, y después cada vez más espaciado. En «El sonido» vuelve a sonar el animal.")
      ]),
      panel("Teclado y lectores de pantalla", [
        make(
          "p",
          "ej-note",
          "Todos los botones tienen nombres accesibles. Con Tab se recorre la interfaz y con Enter o Espacio se activa el elemento enfocado. La configuración se abre manteniendo presionado el engranaje durante 3 segundos."
        )
      ])
    ];
  }

  function learnedChips(category, labels) {
    var list = (EJ.State.progress.learned[category] || []).slice();
    if (!list.length) {
      return make("p", "ej-note", "Todavía no hay elementos reconocidos en esta categoría.");
    }
    var wrap = make("div", "ej-swatch-row");
    list.forEach(function (id) {
      var chip = make("span", "ej-chip", labels[id] || id);
      wrap.appendChild(chip);
    });
    return wrap;
  }

  function renderProgress() {
    var p = EJ.State.progress;
    var stats = make("div", "ej-stats-grid");

    function stat(value, labelText) {
      var box = make("div", "ej-stat");
      box.appendChild(make("span", "ej-stat__value", String(value)));
      box.appendChild(make("span", "ej-stat__label", labelText));
      stats.appendChild(box);
    }

    stat(p.totalStars || 0, "Estrellas ganadas");
    stat(p.correctAnswers || 0, "Aciertos totales");
    stat(p.gamesStarted || 0, "Juegos iniciados");
    stat((p.learned.colors || []).length, "Colores reconocidos");
    stat((p.learned.animals || []).length, "Animales reconocidos");
    stat((p.learned.numbers || []).length, "Números reconocidos");

    var byGame = make("div", "ej-stat-rows");
    var keys = Object.keys(p.byGame || {});
    if (!keys.length) {
      byGame.appendChild(make("p", "ej-note", "Aún no hay partidas registradas."));
    } else {
      keys.forEach(function (id) {
        var game = EJ.Games[id];
        var row = make("div", "ej-stat-row");
        row.appendChild(make("span", "", (game && game.name) || id));
        row.appendChild(
          make(
            "span",
            "",
            (p.byGame[id].correct || 0) + " aciertos · " + (p.byGame[id].stars || 0) + " ★"
          )
        );
        byGame.appendChild(row);
      });
    }

    var resetBtn = make("button", "ej-danger-btn", "Reiniciar progreso");
    resetBtn.type = "button";
    var resetTimer = null;
    var armed = false;
    resetBtn.addEventListener("click", function () {
      if (!armed) {
        armed = true;
        resetBtn.textContent = "¿Seguro? Toca otra vez para borrar";
        resetBtn.style.background = "#FFDAD6";
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          armed = false;
          resetBtn.textContent = "Reiniciar progreso";
          resetBtn.style.background = "";
        }, 5000);
        return;
      }
      if (resetTimer) window.clearTimeout(resetTimer);
      EJ.State.resetProgress();
      EJ.Rewards.renderStars(false);
      EJ.Rewards.toast("Progreso reiniciado");
      render();
    });

    var sections = [
      panel("Resumen", [stats]),
      panel("Aciertos por juego", [byGame]),
      panel("Lo que ya reconoce", [
        make("h4", "ej-panel__title", "Colores"),
        learnedChips("colors", COLOR_NAMES),
        make("h4", "ej-panel__title", "Animales"),
        learnedChips("animals", buildAnimalLabels()),
        make("h4", "ej-panel__title", "Números"),
        learnedChips("numbers", {}),
        make("h4", "ej-panel__title", "Figuras"),
        learnedChips("shapes", SHAPE_NAMES),
        make("h4", "ej-panel__title", "Conceptos de tamaño"),
        learnedChips("sizes", SIZE_NAMES)
      ]),
      panel("Datos", [
        make(
          "p",
          "ej-note",
          "El progreso se guarda sólo en este navegador (localStorage). No se envía a internet ni se comparte con nadie."
        ),
        field("Reiniciar", "Borra estrellas, aciertos y elementos reconocidos", resetBtn)
      ])
    ];
    return sections;
  }

  function buildAnimalLabels() {
    var map = {};
    (EJ.ANIMALS || []).forEach(function (animal) {
      map[animal.id] = animal.name;
    });
    return map;
  }

  /* ----------------------------------------------------------------- Render */

  function render() {
    if (!bodyEl) return;
    bodyEl.innerHTML = "";
    var sections = [];
    if (activeTab === "general") sections = renderGeneral();
    else if (activeTab === "mouse") sections = renderMouse();
    else if (activeTab === "difficulty") sections = renderDifficulty();
    else if (activeTab === "accessibility") sections = renderAccessibility();
    else sections = renderProgress();

    sections.forEach(function (section) {
      bodyEl.appendChild(section);
    });
    bodyEl.scrollTop = 0;
  }

  function activateTab(tab) {
    activeTab = tab;
    if (tabsEl) {
      tabsEl.querySelectorAll(".ej-tab").forEach(function (button) {
        var isActive = button.dataset.tab === tab;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    }
    render();
  }

  function open(tab) {
    tabsEl = document.getElementById("settingsTabs");
    bodyEl = document.getElementById("settingsBody");
    activateTab(tab || activeTab || "general");
  }

  function flush() {
    // Si quedó una fila en edición, la confirmamos al cerrar el panel.
    commitPendingRename();
    if (!nameInput) return;
    var clean = (nameInput.value || "").replace(/[<>]/g, "").trim().slice(0, 24);
    if (!clean) clean = "Emiliano";
    if (clean !== EJ.State.settings.childName) {
      EJ.State.updateSettings({ childName: clean });
    }
    if (EJ.App && EJ.App.refreshTexts) EJ.App.refreshTexts();
  }

  function init() {
    tabsEl = document.getElementById("settingsTabs");
    if (tabsEl) {
      tabsEl.addEventListener("click", function (event) {
        var tab = event.target.closest(".ej-tab");
        if (!tab) return;
        EJ.Audio.click();
        activateTab(tab.dataset.tab);
      });
    }
  }

  EJ.Settings = {
    init: init,
    open: open,
    render: render,
    flush: flush,
    getTab: function () {
      return activeTab;
    }
  };
})();
