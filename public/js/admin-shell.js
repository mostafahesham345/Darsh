/* Every admin page: the Menu button on small screens, and two small
   accessibility helpers. Forms, uploads and repeaters are in admin.js. */
(() => {
  const side = document.getElementById('sidebar');
  const toggle = side && side.querySelector('.menu-toggle');
  if (toggle) {
    const set = (open) => {
      side.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', () => set(!side.classList.contains('open')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && side.classList.contains('open')) { set(false); toggle.focus(); }
    });
  }

  // Most form rows are written as <div class="field"><label>…</label><input></div>.
  // Tie each label to its input, so clicking the label works and screen readers name the box.
  let n = 0;
  const tie = () => {
    document.querySelectorAll('.field > label:not([for])').forEach((label) => {
      if (label.querySelector('input, select, textarea')) return;
      const input = label.parentElement.querySelector('input:not([type="hidden"]):not([type="file"]), select, textarea');
      if (!input) return;
      input.id = input.id || `f-${++n}`;
      label.htmlFor = input.id;
    });
  };
  tie();
  const main = document.querySelector('.main');
  if (main) new MutationObserver(tie).observe(main, { childList: true, subtree: true });

  // On small screens a table is shown as one card per row: give each cell its column name.
  document.querySelectorAll('.data-table table').forEach((table) => {
    const names = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    table.querySelectorAll('tbody tr').forEach((row) => [...row.cells].forEach((cell, i) => {
      if (names[i] && names[i] !== 'Actions') cell.dataset.label = names[i];
    }));
  });

  // A table that still does not fit scrolls sideways: let the keyboard scroll it too.
  const reach = () => document.querySelectorAll('.data-table').forEach((t) => {
    if (t.scrollWidth > t.clientWidth + 1) { t.tabIndex = 0; t.setAttribute('role', 'group'); t.setAttribute('aria-label', 'Table, scrolls sideways'); }
    else t.removeAttribute('tabindex');
  });
  reach();
  addEventListener('resize', reach);
})();
