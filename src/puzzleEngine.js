window.PUZZLE_ENGINE = (function () {
  function render(puzzle, onComplete, onCancel) {
    const container = document.getElementById("puzzle-view");
    const dialogueView = document.getElementById("dialogue-view");
    const state = window.GAME_STATE_MANAGER.get();

    dialogueView.classList.add("hidden");
    container.classList.remove("hidden");

    let attempts = 0;

    if (puzzle.type === "analysis_choice") {
      renderAnalysisChoice();
    } else if (puzzle.type === "contrast_table") {
      renderContrastTable();
    }

    function renderAnalysisChoice() {
      const hintHtml =
        state.mode === "support"
          ? `<div class="hint-box">${puzzle.hint}</div>`
          : "";

      const optionsHtml = puzzle.options
        .map(
          (opt, idx) => `
            <button type="button" class="choice-btn" data-opt-id="${opt.id}">
              <strong>${idx + 1}.</strong> ${opt.text}
            </button>
          `
        )
        .join("");

      container.innerHTML = `
        <div class="puzzle-header">
          <span class="speaker-tag">${puzzle.title}</span>
          <button type="button" class="mini-btn" id="btn-puzzle-back">← Volver al escenario</button>
        </div>
        <div class="puzzle-card">
          <p class="puzzle-prompt">${puzzle.prompt}</p>
          ${hintHtml}
        </div>
        <div class="choices-container" id="puzzle-options">${optionsHtml}</div>
        <div id="puzzle-feedback" class="hidden"></div>
      `;

      document.getElementById("btn-puzzle-back").addEventListener("click", () => {
        container.classList.add("hidden");
        dialogueView.classList.remove("hidden");
        if (onCancel) onCancel();
      });

      container.querySelectorAll("[data-opt-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          attempts += 1;
          const opt = puzzle.options.find((o) => o.id === btn.dataset.optId);
          const fb = document.getElementById("puzzle-feedback");
          fb.className = `feedback-box ${opt.isCorrect ? "is-correct" : "is-warning"}`;
          fb.classList.remove("hidden");

          if (opt.isCorrect) {
            window.GAME_STATE_MANAGER.markPuzzleSolved(puzzle.id, attempts);
            fb.innerHTML = `
              <p style="margin:0 0 10px"><strong>✓ Evaluación rigurosa:</strong> ${opt.feedback}</p>
              <button type="button" class="btn btn-primary" id="btn-advance-scene">Continuar a la siguiente escena →</button>
            `;
            document.getElementById("puzzle-options").classList.add("hidden");
            document.getElementById("btn-advance-scene").addEventListener("click", () => {
              container.classList.add("hidden");
              dialogueView.classList.remove("hidden");
              onComplete(puzzle.nextSceneId);
            });
          } else {
            const extraHint =
              state.mode !== "challenge"
                ? `<div class="hint-box">${puzzle.hint}</div>`
                : "";
            fb.innerHTML = `<p style="margin:0"><strong>Revisa el argumento:</strong> ${opt.feedback}</p>${extraHint}`;
          }
        });
      });
    }

    function renderContrastTable() {
      const hintHtml =
        state.mode === "support"
          ? `<div class="hint-box">${puzzle.hint}</div>`
          : "";

      const rowsHtml = puzzle.rows
        .map(
          (row) => `
            <div class="match-row">
              <label for="sel-${row.id}">${row.statement}</label>
              <select id="sel-${row.id}" data-row-id="${row.id}">
                ${row.options.map((o) => `<option value="${o.value}">${o.label}</option>`).join("")}
              </select>
            </div>
          `
        )
        .join("");

      container.innerHTML = `
        <div class="puzzle-header">
          <span class="speaker-tag">${puzzle.title}</span>
          <button type="button" class="mini-btn" id="btn-puzzle-back">← Volver al escenario</button>
        </div>
        <div class="puzzle-card">
          <p class="puzzle-prompt">${puzzle.prompt}</p>
          ${hintHtml}
        </div>
        <div id="contrast-rows">${rowsHtml}</div>
        <div class="choices-container" style="margin-top:10px">
          <button type="button" class="btn btn-primary" id="btn-verify-contrast">Comprobar análisis</button>
        </div>
        <div id="puzzle-feedback" class="hidden"></div>
      `;

      document.getElementById("btn-puzzle-back").addEventListener("click", () => {
        container.classList.add("hidden");
        dialogueView.classList.remove("hidden");
        if (onCancel) onCancel();
      });

      document.getElementById("btn-verify-contrast").addEventListener("click", () => {
        attempts += 1;
        const selects = Array.from(container.querySelectorAll("select[data-row-id]"));
        const unanswered = selects.some((s) => !s.value);
        const fb = document.getElementById("puzzle-feedback");

        if (unanswered) {
          fb.className = "feedback-box is-warning";
          fb.classList.remove("hidden");
          fb.textContent = "Completa todas las correspondencias antes de verificar tu análisis.";
          return;
        }

        let correctCount = 0;
        selects.forEach((s) => {
          const row = puzzle.rows.find((r) => r.id === s.dataset.rowId);
          if (s.value === row.correct) {
            correctCount += 1;
            s.style.borderColor = "var(--success)";
          } else {
            s.style.borderColor = "var(--danger)";
          }
        });

        fb.classList.remove("hidden");
        if (correctCount === puzzle.rows.length) {
          window.GAME_STATE_MANAGER.markPuzzleSolved(puzzle.id, attempts);
          fb.className = "feedback-box is-correct";
          const ctaLabel =
            puzzle.nextSceneId === "FINISH_ACT_1"
              ? "Compilar Acta Final del Acto I →"
              : "Avanzar a la siguiente escena →";
          fb.innerHTML = `
            <p style="margin:0 0 10px"><strong>✓ Contraste validado (${correctCount}/${puzzle.rows.length}):</strong> ${puzzle.successFeedback}</p>
            <button type="button" class="btn btn-primary" id="btn-advance-scene">${ctaLabel}</button>
          `;
          document.getElementById("btn-verify-contrast").classList.add("hidden");
          document.getElementById("btn-advance-scene").addEventListener("click", () => {
            container.classList.add("hidden");
            dialogueView.classList.remove("hidden");
            onComplete(puzzle.nextSceneId);
          });
        } else {
          fb.className = "feedback-box is-warning";
          const extraHint =
            state.mode !== "challenge"
              ? `<div class="hint-box">${puzzle.hint}</div>`
              : "";
          fb.innerHTML = `
            <p style="margin:0"><strong>Has acertado ${correctCount} de ${puzzle.rows.length}.</strong> Revisa las casillas marcadas en rojo y vuelve a comprobar tus fuentes en el Códice.</p>
            ${extraHint}
          `;
        }
      });
    }
  }

  return { render };
})();
