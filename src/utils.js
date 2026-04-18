window.FS = window.FS || {};

window.FS.utils = {
  randomId(prefix = 'id') {
    const uid = (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 14).padEnd(12, '0');
    return `${prefix}_${uid}`;
  },

  // +35 → "OPP 35", -35 → "OWN 35", ±50 → "50"
  formatYardLine(yardLine) {
    if (yardLine === null || yardLine === undefined) return '—';
    const abs = Math.abs(yardLine);
    if (abs === 50) return '50';
    return yardLine > 0 ? `OPP ${abs}` : `OWN ${abs}`;
  },

  downloadJSON(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

  readJSONFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload  = e => {
        try { resolve(JSON.parse(e.target.result)); }
        catch { reject(new Error('Invalid JSON file')); }
      };
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.readAsText(file);
    });
  },
};
