(function () {
  const screens = {
    title: document.getElementById("title-screen"),
    game: document.getElementById("game-screen"),
    summary: document.getElementById("summary-screen")
  };

  let selectedStartMode = window.GAME_STATE_MANAGER.get().mode || "standard";

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("screen-active"));
    screens[name].classList.add("screen-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function currentScene() {
    const idx = window.GAME_STATE_MANAGER.get().currentSceneIndex;
    return window.ACT1_SCENES[idx] || window.ACT1_SCENES[0];
  }

  function updateHud() {
    const state = window.GAME_STATE_MANAGER.get();
    const scene = currentScene();

    document.getElementById("hud-act-badge").textContent = `Acto I · ${scene.number}/${window.ACT1_SCENES.length}`;
    document.getElementById("hud-scene-title").textContent = scene.title;
    document.getElementById("hud-pg-place").textContent = scene.pgPlace;
    document.getElementById("clue-count").textContent = Object.keys(state.clues).length;

    const btnSources = document.getElementById("btn-sources");
    btnSources.classList.toggle("hidden", state.mode !== "challenge");

    const foundInScene = scene.requiredClues.filter((id) => Boolean(state.clues[id])).length;
    const totalInScene = scene.requiredClues.length;
    const objEl = document.getElementById("scene-objective");

    if (foundInScene < totalInScene) {
      objEl.textContent = `Investiga el escenario (${foundInScene}/${totalInScene} pistas recogidas)`;
    } else {
      objEl.textContent = `✓ Pistas listas (${foundInScene}/${totalInScene}). Toca el icono ⚖️ para resolver el reto.`;
    }

    const dotsEl = document.getElementById("scene-dots");
    dotsEl.innerHTML = window.ACT1_SCENES.map((sc, i) => {
      const cls =
        i < state.currentSceneIndex
          ? "is-done"
          : i === state.currentSceneIndex
          ? "is-active"
          : "";
      return `<span class="scene-dot ${cls}"></span>`;
    }).join("");
  }

  function renderDialogue(speaker, text, epistemicHtml, actions) {
    const dialogueView = document.getElementById("dialogue-view");
    const puzzleView = document.getElementById("puzzle-view");
    puzzleView.classList.add("hidden");
    dialogueView.classList.remove("hidden");

    document.getElementById("speaker-name").textContent = speaker;
    const textEl = document.getElementById("dialogue-text");
    textEl.innerHTML = `<p>${window.GAME_UI.enrichWithGlossary(text)}</p>`;

    textEl.querySelectorAll(".glossary-term").forEach((btn) => {
      btn.addEventListener("click", () => window.GAME_UI.showGlossaryTerm(btn.dataset.term));
    });

    const banner = document.getElementById("epistemic-banner");
    if (epistemicHtml) {
      banner.innerHTML = epistemicHtml;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }

    const choicesEl = document.getElementById("choices-container");
    choicesEl.innerHTML = "";
    (actions || []).forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `choice-btn ${act.primary ? "is-primary-action" : ""}`;
      btn.textContent = act.label;
      btn.addEventListener("click", act.onClick);
      choicesEl.appendChild(btn);
    });
  }

  function renderScene() {
    const scene = currentScene();
    const state = window.GAME_STATE_MANAGER.get();

    document.getElementById("scene-artwork").innerHTML = window.SCENE_ARTWORK[scene.artworkId] || "";
    renderHotspots();
    updateHud();

    const introText = state.mode === "support" ? scene.intro.support : scene.intro.standard;
    const foundAll = scene.requiredClues.every((id) => Boolean(state.clues[id]));
    const actions = foundAll
      ? [
          {
            label: `⚖️ Abrir reto de análisis: ${scene.puzzle.title}`,
            primary: true,
            onClick: () => openScenePuzzle(scene)
          }
        ]
      : [
          {
            label: `🏛 Ver ficha: Puente Genil ↔ Siglo I (${scene.pgPlace})`,
            primary: false,
            onClick: () => window.GAME_UI.openHeritageModal(scene)
          }
        ];

    renderDialogue(scene.intro.speaker, introText, null, actions);
  }

  function renderHotspots() {
    const scene = currentScene();
    const state = window.GAME_STATE_MANAGER.get();
    const layer = document.getElementById("hotspots-layer");
    const foundAll = scene.requiredClues.every((id) => Boolean(state.clues[id]));

    layer.innerHTML = "";
    scene.hotspots.forEach((hs) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot-btn";
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.setAttribute("aria-label", hs.label);

      if (hs.isPuzzle) {
        btn.classList.add(foundAll ? "is-puzzle" : "is-locked");
      } else if (hs.clueId && state.clues[hs.clueId]) {
        btn.classList.add("is-visited");
      }

      btn.innerHTML = `<span aria-hidden="true">${hs.icon}</span><span class="hotspot-label">${hs.label}</span>`;
      btn.addEventListener("click", () => handleHotspotClick(hs));
      layer.appendChild(btn);
    });
  }

  function handleHotspotClick(hs) {
    const scene = currentScene();
    const state = window.GAME_STATE_MANAGER.get();

    if (hs.isPuzzle) {
      const missing = scene.requiredClues.filter((id) => !state.clues[id]).length;
      if (missing > 0) {
        window.GAME_UI.showToast(`Te faltan ${missing} pista(s) por examinar antes del reto.`);
        return;
      }
      openScenePuzzle(scene);
      return;
    }

    const isNew = window.GAME_STATE_MANAGER.addClue(hs.clueId, {
      title: hs.clueTitle,
      tag: hs.clueTag,
      summary: hs.clueSummary,
      sceneTitle: `${scene.title} (${scene.pgPlace})`
    });

    if (isNew) {
      window.GAME_UI.showToast(`+ Nueva evidencia en el Códice: ${hs.clueTitle}`);
    }

    renderHotspots();
    updateHud();

    const text = state.mode === "support" ? hs.support : hs.standard;
    const tagChip =
      state.mode === "support" || state.mode === "standard"
        ? `${window.GAME_UI.renderTag(hs.clueTag)} `
        : "";
    const epistemicHtml = `${tagChip}<strong>${hs.clueTitle}:</strong> ${hs.epistemicNote}`;

    const foundAll = scene.requiredClues.every((id) => Boolean(state.clues[id]));
    const actions = [];
    if (foundAll) {
      actions.push({
        label: `⚖️ Ya tienes todas las pistas · Resolver: ${scene.puzzle.title}`,
        primary: true,
        onClick: () => openScenePuzzle(scene)
      });
    }
    actions.push({
      label: "Seguir observando el escenario",
      primary: false,
      onClick: () => renderScene()
    });

    renderDialogue(hs.speaker, text, epistemicHtml, actions);
  }

  function openScenePuzzle(scene) {
    window.PUZZLE_ENGINE.render(
      scene.puzzle,
      (nextSceneId) => {
        if (nextSceneId === "FINISH_ACT_1") {
          const state = window.GAME_STATE_MANAGER.get();
          state.completed = true;
          window.GAME_STATE_MANAGER.save();
          renderSummary();
          showScreen("summary");
          return;
        }
        const nextIdx = window.ACT1_SCENES.findIndex((s) => s.id === nextSceneId);
        if (nextIdx >= 0) {
          const state = window.GAME_STATE_MANAGER.get();
          state.currentSceneIndex = nextIdx;
          window.GAME_STATE_MANAGER.save();
          renderScene();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      () => renderScene()
    );
  }

  function renderSummary() {
    const state = window.GAME_STATE_MANAGER.get();
    const clues = Object.values(state.clues);
    const solved = Object.values(state.solvedPuzzles);
    const firstTry = solved.filter((p) => p.correctFirstTry).length;

    const modeLabels = { support: "Apoyo", standard: "Estándar", challenge: "Desafío" };
    document.getElementById("summary-lead").textContent =
      `Yonatán cierra su tablilla mientras la luz del alba asoma sobre los arcos del Puente de Miragenil. Has completado el Acto I en modo ${modeLabels[state.mode]}.`;

    document.getElementById("summary-stats").innerHTML = `
      <div class="stat-tile"><strong>${clues.length}/9</strong><span>Pistas recogidas</span></div>
      <div class="stat-tile"><strong>${solved.length}/3</strong><span>Retos DOK 3</span></div>
      <div class="stat-tile"><strong>${firstTry}/3</strong><span>A la primera</span></div>
    `;

    const refBox = document.getElementById("challenge-reflection-box");
    const refInput = document.getElementById("reflection-input");
    refBox.classList.toggle("hidden", state.mode !== "challenge");
    refInput.value = state.reflectionText || "";

    document.getElementById("summary-clue-list").innerHTML = clues
      .map(
        (c) => `
          <li>
            ${window.GAME_UI.renderTag(c.tag)} <strong>${c.title}</strong> — ${c.summary}
          </li>
        `
      )
      .join("");
  }

  function buildReportText() {
    const state = window.GAME_STATE_MANAGER.get();
    const refInput = document.getElementById("reflection-input");
    if (refInput) {
      state.reflectionText = refInput.value.trim();
      window.GAME_STATE_MANAGER.save();
    }

    const lines = [
      "============================================================",
      "EL SELLO Y EL ROSTRILLO · ACTA DEL ESCRIBA (ACTO I)",
      "Escenarios de Puente Genil en clave del siglo I",
      "============================================================",
      `Modo pedagógico: ${state.mode.toUpperCase()}`,
      `Fecha de emisión: ${new Date().toLocaleString("es-ES")}`,
      `Pistas documentadas: ${Object.keys(state.clues).length} / 9`,
      `Retos DOK 3 superados: ${Object.keys(state.solvedPuzzles).length} / 3`,
      "",
      "--- EVIDENCIAS REGISTRADAS ---"
    ];

    Object.values(state.clues).forEach((c, i) => {
      lines.push(`${i + 1}. [${c.tag}] ${c.title} (${c.sceneTitle})`);
      lines.push(`   ${c.summary}`);
    });

    if (state.reflectionText) {
      lines.push("", "--- SÍNTESIS CRÍTICA (MODO DESAFÍO) ---", state.reflectionText);
    }

    return lines.join("\n");
  }

  function init() {
    window.GAME_UI.applyAccessibility();
    document.getElementById("title-artwork").innerHTML = window.SCENE_ARTWORK.title_cover;

    // Botones de selección de modo en portada
    const modeBtns = document.querySelectorAll(".mode-btn");
    modeBtns.forEach((btn) => {
      if (btn.dataset.mode === selectedStartMode) {
        btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.classList.remove("is-selected");
        btn.setAttribute("aria-pressed", "false");
      }

      btn.addEventListener("click", () => {
        selectedStartMode = btn.dataset.mode;
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-selected", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });

    const btnContinue = document.getElementById("btn-continue");
    if (window.GAME_STATE_MANAGER.hasSavedProgress()) {
      btnContinue.classList.remove("hidden");
    }

    document.getElementById("btn-start").addEventListener("click", () => {
      window.GAME_STATE_MANAGER.reset(selectedStartMode);
      showScreen("game");
      renderScene();
    });

    btnContinue.addEventListener("click", () => {
      const state = window.GAME_STATE_MANAGER.get();
      if (state.completed) {
        renderSummary();
        showScreen("summary");
      } else {
        showScreen("game");
        renderScene();
      }
    });

    // HUD buttons
    document.getElementById("btn-notebook").addEventListener("click", () => window.GAME_UI.openNotebook());
    document.getElementById("btn-glossary").addEventListener("click", () => window.GAME_UI.openFullGlossary());
    document.getElementById("btn-sources").addEventListener("click", () => window.GAME_UI.openChallengeSources());
    document.getElementById("btn-heritage").addEventListener("click", () => window.GAME_UI.openHeritageModal(currentScene()));
    document.getElementById("btn-settings").addEventListener("click", () =>
      window.GAME_UI.openSettingsModal(() => renderScene())
    );
    document.getElementById("btn-speak").addEventListener("click", () => {
      const plain = document.getElementById("dialogue-text").textContent;
      window.GAME_UI.speakText(plain);
    });

    // Cierre de modal
    document.getElementById("btn-close-modal").addEventListener("click", window.GAME_UI.closeModal);
    document.getElementById("modal-overlay").addEventListener("click", (e) => {
      if (e.target.id === "modal-overlay") window.GAME_UI.closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") window.GAME_UI.closeModal();
    });

    // Acciones del informe final
    document.getElementById("btn-download-report").addEventListener("click", () => {
      const report = buildReportText();
      const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "acta-escriba-acto1.txt";
      a.click();
      URL.revokeObjectURL(url);
      document.getElementById("report-status").textContent = "Acta descargada correctamente (acta-escriba-acto1.txt).";
    });

    document.getElementById("btn-copy-report").addEventListener("click", async () => {
      const report = buildReportText();
      try {
        await navigator.clipboard.writeText(report);
        document.getElementById("report-status").textContent = "Acta copiada al portapapeles. Ya puedes pegarla en Classroom o Moodle.";
      } catch (err) {
        document.getElementById("report-status").textContent = "No se pudo copiar automáticamente; utiliza el botón de descarga (.txt).";
      }
    });

    document.getElementById("btn-replay").addEventListener("click", () => {
      showScreen("title");
      if (window.GAME_STATE_MANAGER.hasSavedProgress()) {
        btnContinue.classList.remove("hidden");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
