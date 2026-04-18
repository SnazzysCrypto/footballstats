window.FS = window.FS || {};
window.FS.model = window.FS.model || {};

window.FS.model.createPlay = function(fields = {}) {
  const { randomId } = window.FS.utils;
  return {
    id:             fields.id             ?? randomId('pl'),
    gameId:         fields.gameId         ?? '',
    driveId:        fields.driveId        ?? '',
    quarter:        fields.quarter        ?? 1,
    clock:          fields.clock          ?? '',    // "MM:SS"
    down:           fields.down           ?? null,  // 1–4
    distance:       fields.distance       ?? null,
    // Signed int: +35 = opp 35, -35 = own 35
    yardLine:       fields.yardLine       ?? null,
    possessionTeam: fields.possessionTeam ?? '',
    playType:       fields.playType       ?? '',
    result:         fields.result         ?? '',
    yards:          fields.yards          ?? 0,
    firstDown:      fields.firstDown      ?? false,
    touchdown:      fields.touchdown      ?? false,
    turnover:       fields.turnover       ?? false,
    fumble:         fields.fumble         ?? false,
    interception:   fields.interception   ?? false,
    sack:           fields.sack           ?? false,
    penalty:        fields.penalty        ?? false,
    penaltyYards:   fields.penaltyYards   ?? 0,
    passerId:       fields.passerId       ?? null,
    runnerId:       fields.runnerId       ?? null,
    receiverId:     fields.receiverId     ?? null,
    tacklerId:      fields.tacklerId      ?? null,
    notes:          fields.notes          ?? '',
    createdAt:      fields.createdAt      ?? new Date().toISOString(),
  };
};
