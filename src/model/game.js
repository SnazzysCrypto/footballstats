window.FS = window.FS || {};
window.FS.model = window.FS.model || {};

window.FS.model.createGame = function(fields = {}) {
  const { randomId } = window.FS.utils;
  return {
    id:            fields.id            ?? randomId('g'),
    myTeam:        fields.myTeam        ?? '',
    opponent:      fields.opponent      ?? '',
    date:          fields.date          ?? '',
    season:        fields.season        ?? String(new Date().getFullYear()),
    location:      fields.location      ?? 'Home',
    gameType:      fields.gameType      ?? 'Regular',
    quarterLength: fields.quarterLength ?? 12,
    mode:          fields.mode          ?? 'film',
    createdAt:     fields.createdAt     ?? new Date().toISOString(),
  };
};
