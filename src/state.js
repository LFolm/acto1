window.GAME_STATE_MANAGER = (function () {
  const STORAGE_KEY = "sello_rostrillo_acto1_v1";

  const defaultState = () => ({
    mode: "standard", // support | standard | challenge
    currentSceneIndex: 0,
    clues: {},        // { clueId: { title, tag, summary, sceneTitle } }
    solvedPuzzles: {},// { puzzleId: { attempts, correctFirstTry } }
    largeText: false,
    highContrast: false,
    reflectionText: "",
    started: false,
    completed: false
  });

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (err) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Modo privado sin storage: continuar en memoria
    }
  }

  function reset(newMode) {
    state = defaultState();
    if (newMode) state.mode = newMode;
    state.started = true;
    save();
    return state;
  }

  function hasSavedProgress() {
    return Boolean(state.started && (Object.keys(state.clues).length > 0 || state.currentSceneIndex > 0));
  }

  return {
    get: () => state,
    save,
    reset,
    hasSavedProgress,
    addClue(id, payload) {
      if (!state.clues[id]) {
        state.clues[id] = payload;
        save();
        return true;
      }
      return false;
    },
    markPuzzleSolved(puzzleId, attempts) {
      if (!state.solvedPuzzles[puzzleId]) {
        state.solvedPuzzles[puzzleId] = {
          attempts,
          correctFirstTry: attempts === 1
        };
        save();
      }
    }
  };
})();
