window.FS = window.FS || {};
window.FS.model = window.FS.model || {};

window.FS.model.createPlayer = function(fields = {}) {
  const { randomId } = window.FS.utils;
  return {
    id:       fields.id       ?? randomId('p'),
    number:   fields.number   ?? '',
    name:     fields.name     ?? '',
    position: fields.position ?? '',
    unit:     fields.unit     ?? 'offense',
  };
};
