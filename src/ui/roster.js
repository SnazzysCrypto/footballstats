window.FS = window.FS || {};
window.FS.ui = window.FS.ui || {};

window.FS.ui.roster = (function() {
  const { POSITIONS, UNITS } = window.FS.config;
  const { createPlayer }     = window.FS.model;
  const { addPlayer, removePlayer, getPlayers } = window.FS.store;

  function renderRosterTable(container) {
    const players = getPlayers();

    container.innerHTML = players.length === 0
      ? '<p class="empty-note">No players added yet.</p>'
      : `<table class="roster-table">
          <thead>
            <tr><th>#</th><th>Name</th><th>Pos</th><th>Unit</th><th></th></tr>
          </thead>
          <tbody>
            ${players.map(p => `
              <tr data-player-id="${p.id}">
                <td>${p.number}</td>
                <td>${p.name}</td>
                <td>${p.position}</td>
                <td class="unit-${p.unit}">${p.unit}</td>
                <td><button class="btn-icon btn-delete-player" data-id="${p.id}" title="Remove">✕</button></td>
              </tr>`).join('')}
          </tbody>
        </table>`;

    container.querySelectorAll('.btn-delete-player').forEach(btn => {
      btn.addEventListener('click', () => {
        removePlayer(btn.dataset.id);
        renderRosterTable(container);
      });
    });
  }

  function initAddPlayerForm(formEl, rosterContainer) {
    formEl.querySelector('#player-position').innerHTML =
      `<option value="">— Position —</option>` +
      POSITIONS.map(p => `<option value="${p}">${p}</option>`).join('');

    formEl.querySelector('#player-unit').innerHTML =
      UNITS.map(u => `<option value="${u}">${u}</option>`).join('');

    formEl.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(formEl));

      if (!data.name.trim()) return _showError(formEl, 'Player name is required.');
      if (!data.position)    return _showError(formEl, 'Position is required.');

      addPlayer(createPlayer({
        number:   data.number.trim(),
        name:     data.name.trim(),
        position: data.position,
        unit:     data.unit,
      }));

      formEl.reset();
      // Restore default unit selection after reset clears it.
      formEl.querySelector('#player-unit').innerHTML =
        UNITS.map(u => `<option value="${u}">${u}</option>`).join('');
      _clearError(formEl);
      renderRosterTable(rosterContainer);
    });
  }

  function _showError(formEl, msg) {
    let el = formEl.querySelector('.form-error');
    if (!el) { el = document.createElement('p'); el.className = 'form-error'; formEl.prepend(el); }
    el.textContent = msg;
  }

  function _clearError(formEl) {
    formEl.querySelector('.form-error')?.remove();
  }

  return { renderRosterTable, initAddPlayerForm };
}());
