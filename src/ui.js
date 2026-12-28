window.GAME_UI = (function () {
  const modalOverlay = () => document.getElementById("modal-overlay");
  const modalTitle = () => document.getElementById("modal-title");
  const modalBody = () => document.getElementById("modal-body");

  function tagClass(tag) {
    const map = {
      "HISTORIA": "tag-historia",
      "EVANGELIO": "tag-evangelio",
      "TRADICIÓN": "tag-tradicion",
      "NARRATIVA": "tag-narrativa"
    };
    return map[tag] || "tag-historia";
  }

  function renderTag(tag) {
    return `<span class="tag ${tagClass(tag)}">${tag}</span>`;
  }

  /* Convierte [[Término]] en botones accesibles del glosario */
  function enrichWithGlossary(text) {
    if (!text) return "";
    return text.replace(/\[\[([^\]]+)\]\]/g, (_, termKey) => {
      const entry = window.GAME_GLOSSARY[termKey];
      if (!entry) return termKey;
      return `<button type="button" class="glossary-term" data-term="${termKey}" title="Ver definición de ${entry.term}">${termKey}</button>`;
    });
  }

  function openModal(title, htmlContent) {
    modalTitle().textContent = title;
    modalBody().innerHTML = htmlContent;
    modalOverlay().classList.remove("hidden");
    document.getElementById("btn-close-modal").focus();
  }

  function closeModal() {
    modalOverlay().classList.add("hidden");
  }

  function showGlossaryTerm(termKey) {
    const item = window.GAME_GLOSSARY[termKey];
    if (!item) return;
    openModal(
      `Glosario · ${item.term}`,
      `
        <div class="entry-card">
          <h4>${item.term} ${renderTag(item.tag)}</h4>
          <p>${item.definition}</p>
        </div>
        <button type="button" class="btn btn-secondary" id="btn-open-full-glossary">Ver glosario completo</button>
      `
    );
    const fullBtn = document.getElementById("btn-open-full-glossary");
    if (fullBtn) fullBtn.addEventListener("click", openFullGlossary);
  }

  function openFullGlossary() {
    const items = Object.values(window.GAME_GLOSSARY)
      .map(
        (g) => `
          <article class="entry-card">
            <h4>${g.term} ${renderTag(g.tag)}</h4>
            <p>${g.definition}</p>
          </article>
        `
      )
      .join("");
    openModal("Glosario histórico y de Puente Genil", items);
  }

  function openNotebook() {
    const state = window.GAME_STATE_MANAGER.get();
    const entries = Object.values(state.clues);
    if (entries.length === 0) {
      openModal(
        "Códice del Escriba",
        `<p>Aún no has registrado evidencias. Toca los puntos iluminados sobre el escenario para investigar.</p>`
      );
      return;
    }

    const html = entries
      .map(
        (c) => `
          <article class="entry-card">
            <h4>${c.title} ${renderTag(c.tag)}</h4>
            <p><strong>${c.sceneTitle}:</strong> ${c.summary}</p>
          </article>
        `
      )
      .join("");
    openModal(`Códice del Escriba (${entries.length} pistas)`, html);
  }

  function openChallengeSources() {
    const html = window.CHALLENGE_SOURCES.map(
      (s) => `
        <article class="entry-card">
          <h4>${s.title} ${renderTag(s.tag)}</h4>
          <p style="color: var(--text-main); margin-bottom: 8px;"><em>${s.excerpt}</em></p>
          <p><strong>Clave de análisis:</strong> ${s.note}</p>
        </article>
      `
    ).join("");
    openModal("Anexo de Fuentes Primarias (Modo Desafío)", html);
  }

  function openHeritageModal(scene) {
    const h = scene.heritageNote;
    openModal(
      h.title,
      `
        <article class="entry-card">
          <h4>Plano Patrimonial / Histórico ${renderTag("HISTORIA")}</h4>
          <p>${h.historical}</p>
        </article>
        <article class="entry-card">
          <h4>Plano Evangélico ${renderTag("EVANGELIO")}</h4>
          <p>${h.evangelical}</p>
        </article>
        <article class="entry-card">
          <h4>Licencia Narrativa del Juego ${renderTag("NARRATIVA")}</h4>
          <p>${h.creative}</p>
        </article>
      `
    );
  }

  function openSettingsModal(onModeChange) {
    const state = window.GAME_STATE_MANAGER.get();
    openModal(
      "Accesibilidad e Itinerario",
      `
        <div class="setting-row">
          <div>
            <strong>Texto ampliado</strong>
            <div style="font-size:0.8rem;color:var(--text-muted)">Aumenta el tamaño de lectura en móvil</div>
          </div>
          <button type="button" id="toggle-large-text" class="btn btn-secondary">
            ${state.largeText ? "Activado" : "Desactivado"}
          </button>
        </div>
        <div class="setting-row">
          <div>
            <strong>Alto contraste</strong>
            <div style="font-size:0.8rem;color:var(--text-muted)">Refuerza bordes y legibilidad nocturna</div>
          </div>
          <button type="button" id="toggle-contrast" class="btn btn-secondary">
            ${state.highContrast ? "Activado" : "Desactivado"}
          </button>
        </div>
        <div class="setting-row" style="flex-direction:column;align-items:stretch;">
          <strong>Cambiar modo pedagógico en vivo</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="btn ${state.mode === "support" ? "btn-primary" : "btn-secondary"}" data-switch-mode="support">Apoyo</button>
            <button type="button" class="btn ${state.mode === "standard" ? "btn-primary" : "btn-secondary"}" data-switch-mode="standard">Estándar</button>
            <button type="button" class="btn ${state.mode === "challenge" ? "btn-primary" : "btn-secondary"}" data-switch-mode="challenge">Desafío</button>
          </div>
        </div>
      `
    );

    document.getElementById("toggle-large-text").addEventListener("click", () => {
      state.largeText = !state.largeText;
      applyAccessibility();
      window.GAME_STATE_MANAGER.save();
      openSettingsModal(onModeChange);
    });

    document.getElementById("toggle-contrast").addEventListener("click", () => {
      state.highContrast = !state.highContrast;
      applyAccessibility();
      window.GAME_STATE_MANAGER.save();
      openSettingsModal(onModeChange);
    });

    modalBody().querySelectorAll("[data-switch-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.switchMode;
        window.GAME_STATE_MANAGER.save();
        if (onModeChange) onModeChange();
        closeModal();
      });
    });
  }

  function applyAccessibility() {
    const state = window.GAME_STATE_MANAGER.get();
    document.body.classList.toggle("large-text", Boolean(state.largeText));
    document.body.classList.toggle("high-contrast", Boolean(state.highContrast));
  }

  function showToast(msg) {
    const el = document.getElementById("stage-toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  function speakText(plainText) {
    if (!("speechSynthesis" in window)) {
      showToast("Tu navegador no admite lectura en voz alta.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(plainText);
    utter.lang = "es-ES";
    utter.rate = 0.98;
    window.speechSynthesis.speak(utter);
  }

  return {
    renderTag,
    enrichWithGlossary,
    openModal,
    closeModal,
    showGlossaryTerm,
    openFullGlossary,
    openNotebook,
    openChallengeSources,
    openHeritageModal,
    openSettingsModal,
    applyAccessibility,
    showToast,
    speakText
  };
})();
