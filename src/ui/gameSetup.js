window.FS = window.FS || {};
window.FS.ui = window.FS.ui || {};

window.FS.ui.gameSetup = (function() {
  const { LOCATIONS, GAME_TYPES, MODES, QUARTER_LENGTHS } = window.FS.config;
  const { createGame }                  = window.FS.model;
  const { addGame, exportState, importState } = window.FS.store;
  const { downloadJSON, readJSONFile }  = window.FS.utils;
  const { renderRosterTable, initAddPlayerForm } = window.FS.ui.roster;

  function init() {
    const screen = document.getElementById('screen-game-setup');
    if (!screen) return;

    _populateSelects();
    _bindSaveGame();
    _bindImportExport();

    initAddPlayerForm(
      document.getElementById('form-add-player'),
      document.getElementById('roster-container'),
    );
    renderRosterTable(document.getElementById('roster-container'));
  }

  function _populateSelects() {
    _fill('game-location',        LOCATIONS,       v => v);
    _fill('game-type',            GAME_TYPES,      v => v);
    _fill('game-mode',            MODES,           v => v);
    _fill('game-quarter-length',  QUARTER_LENGTHS, v => `${v} min`);
  }

  function _fill(id, options, labelFn) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = options.map(v => `<option value="${v}">${labelFn(v)}</option>`).join('');
  }

  function _bindSaveGame() {
    const form  = document.getElementById('form-game-setup');
    const msgEl = document.getElementById('save-game-msg');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));

      if (!data.myTeam.trim())   return _msg(msgEl, 'My team name is required.',  'error');
      if (!data.opponent.trim()) return _msg(msgEl, 'Opponent name is required.', 'error');
      if (!data.date)            return _msg(msgEl, 'Game date is required.',      'error');

      const game = createGame({
        myTeam:        data.myTeam.trim(),
        opponent:      data.opponent.trim(),
        date:          data.date,
        season:        data.season.trim() || String(new Date().getFullYear()),
        location:      data.location,
        gameType:      data.gameType,
        quarterLength: Number(data.quarterLength),
        mode:          data.mode,
      });

      addGame(game);
      _msg(msgEl, `Game saved! (${game.myTeam} vs ${game.opponent})`, 'success');
      form.reset();
      _populateSelects();
    });
  }

  function _bindImportExport() {
    document.getElementById('btn-export').addEventListener('click', () => {
      const ts = new Date().toISOString().slice(0, 10);
      downloadJSON(exportState(), `football-stats-${ts}.json`);
    });

    const importInput = document.getElementById('import-file');
    const importMsg   = document.getElementById('import-msg');

    document.getElementById('btn-import').addEventListener('click', () => importInput.click());

    importInput.addEventListener('change', async () => {
      const file = importInput.files[0];
      if (!file) return;
      try {
        const data = await readJSONFile(file);
        importState(data);
        renderRosterTable(document.getElementById('roster-container'));
        _msg(importMsg,
          `Imported ${data.games?.length ?? 0} game(s), ${data.players?.length ?? 0} player(s).`,
          'success');
      } catch (err) {
        _msg(importMsg, `Import failed: ${err.message}`, 'error');
      } finally {
        importInput.value = '';
      }
    });
  }

  function _msg(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.className   = `msg msg-${type}`;
    if (type === 'success') setTimeout(() => { el.textContent = ''; el.className = ''; }, 4000);
  }

  return { init };
}());
