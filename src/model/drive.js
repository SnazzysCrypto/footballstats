window.FS = window.FS || {};
window.FS.model = window.FS.model || {};

window.FS.model.createDrive = function(fields = {}) {
  const { randomId } = window.FS.utils;
  return {
    id:             fields.id             ?? randomId('d'),
    gameId:         fields.gameId         ?? '',
    quarter:        fields.quarter        ?? 1,
    startClock:     fields.startClock     ?? '',   // "MM:SS"
    endClock:       fields.endClock       ?? '',
    // Split: number (1–50) + side ("own" | "opp" | "mid")
    startYardLine:  fields.startYardLine  ?? null,
    startSide:      fields.startSide      ?? null,
    possessionTeam: fields.possessionTeam ?? '',
    plays:          fields.plays          ?? [],   // array of Play ids
    result:         fields.result         ?? '',
    topSeconds:     fields.topSeconds     ?? 0,
  };
};
