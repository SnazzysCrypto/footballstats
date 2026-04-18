window.FS = window.FS || {};

window.FS.seedData = function() {
  const { createGame, createPlayer } = window.FS.model;
  const { addGame, addPlayer }       = window.FS.store;
  const { renderRosterTable }        = window.FS.ui.roster;

  const game = createGame({
    myTeam: 'Eagles', opponent: 'Falcons',
    date: '2025-09-06', season: '2025',
    location: 'Home', gameType: 'Regular',
    quarterLength: 12, mode: 'film',
  });
  addGame(game);

  const roster = [
    { number: '1',  name: 'Jake Monroe',   position: 'QB', unit: 'offense' },
    { number: '22', name: 'Deon Carter',   position: 'RB', unit: 'offense' },
    { number: '84', name: 'Malik Torres',  position: 'WR', unit: 'offense' },
    { number: '88', name: 'Chris Holt',    position: 'TE', unit: 'offense' },
    { number: '72', name: 'Sam Okafor',    position: 'OL', unit: 'offense' },
    { number: '55', name: 'Ray Nguyen',    position: 'LB', unit: 'defense' },
    { number: '91', name: 'Tyrese Banks',  position: 'DL', unit: 'defense' },
    { number: '24', name: 'Devon Shaw',    position: 'DB', unit: 'defense' },
    { number: '3',  name: 'Pat Gallagher', position: 'K',  unit: 'special' },
  ];
  roster.forEach(r => addPlayer(createPlayer(r)));

  const rosterContainer = document.getElementById('roster-container');
  if (rosterContainer) renderRosterTable(rosterContainer);

  console.info(`[seed] "${game.myTeam} vs ${game.opponent}" (${game.id}) added.`);
  console.info(`[seed] ${roster.length} players added.`);
  console.info('[seed] Inspect state: window.FS.store.getState()');
};
