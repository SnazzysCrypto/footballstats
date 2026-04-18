window.FS = window.FS || {};

(function() {
  const _state = {
    games:   [],
    players: [],
    drives:  [],
    plays:   [],
  };

  const _listeners = new Set();

  function _notify() {
    _listeners.forEach(fn => fn(getState()));
  }

  function _findIndex(arr, id) {
    const idx = arr.findIndex(r => r.id === id);
    if (idx === -1) throw new Error(`Record not found: ${id}`);
    return idx;
  }

  function getState()   { return { ..._state }; }
  function getGames()   { return _state.games; }
  function getPlayers() { return _state.players; }
  function getDrives()  { return _state.drives; }
  function getPlays()   { return _state.plays; }

  function addGame(game)         { _state.games.push(game); _notify(); }
  function updateGame(id, patch) { const i = _findIndex(_state.games, id); _state.games[i] = { ..._state.games[i], ...patch }; _notify(); }
  function removeGame(id) {
    _state.games   = _state.games.filter(g => g.id !== id);
    _state.drives  = _state.drives.filter(d => d.gameId !== id);
    _state.plays   = _state.plays.filter(p => p.gameId  !== id);
    _notify();
  }

  function addPlayer(player)         { _state.players.push(player); _notify(); }
  function updatePlayer(id, patch)   { const i = _findIndex(_state.players, id); _state.players[i] = { ..._state.players[i], ...patch }; _notify(); }
  function removePlayer(id)          { _state.players = _state.players.filter(p => p.id !== id); _notify(); }

  function addDrive(drive)           { _state.drives.push(drive); _notify(); }
  function updateDrive(id, patch)    { const i = _findIndex(_state.drives, id); _state.drives[i] = { ..._state.drives[i], ...patch }; _notify(); }
  function removeDrive(id) {
    _state.drives = _state.drives.filter(d => d.id !== id);
    _state.plays  = _state.plays.filter(p => p.driveId !== id);
    _notify();
  }

  function addPlay(play)             { _state.plays.push(play); _notify(); }
  function updatePlay(id, patch)     { const i = _findIndex(_state.plays, id); _state.plays[i] = { ..._state.plays[i], ...patch }; _notify(); }
  function removePlay(id)            { _state.plays = _state.plays.filter(p => p.id !== id); _notify(); }

  function exportState() { return JSON.parse(JSON.stringify(_state)); }
  function importState(data) {
    if (!data || typeof data !== 'object') throw new Error('Invalid state object');
    _state.games   = Array.isArray(data.games)   ? data.games   : [];
    _state.players = Array.isArray(data.players) ? data.players : [];
    _state.drives  = Array.isArray(data.drives)  ? data.drives  : [];
    _state.plays   = Array.isArray(data.plays)   ? data.plays   : [];
    _notify();
  }

  // Lightweight pub/sub so UI modules can react without the store knowing about the UI.
  function onStateChange(fn) {
    _listeners.add(fn);
    return () => _listeners.delete(fn);
  }

  window.FS.store = {
    getState, getGames, getPlayers, getDrives, getPlays,
    addGame, updateGame, removeGame,
    addPlayer, updatePlayer, removePlayer,
    addDrive, updateDrive, removeDrive,
    addPlay, updatePlay, removePlay,
    exportState, importState, onStateChange,
  };
}());
