// Dates: one control and one calendar sheet for every date in the app, in place of the browser's picker.
// The control keeps a hidden input (YYYY-MM-DD) that fires `input`, so each form binds it like any field.
const TODAY = '2026-12-17';
const parseDay = (value) => new Date(value + 'T12:00');
const isoDay = (d) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
function shiftDay(value, days, months = 0) {
  const d = parseDay(value);
  if (months) {
    // Clamp to the target month, so 31 January plus one month is 28 February.
    const day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  }
  d.setDate(d.getDate() + days);
  return isoDay(d);
}
const dateText = (value) => {
  if (!value) return 'Choose a date';
  const text = parseDay(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return value === TODAY ? 'Today · ' + text : text;
};
// kind: 'entry' offers today and yesterday, 'future' offers later dates and blocks past ones.
const dateControl = (cls, mark, attrs, value, { title = 'Transaction date', kind = 'entry', optional = false } = {}) =>
  `<button type="button" class="${cls}" data-date="${kind}" data-title="${title}" ${optional ? 'data-optional' : ''} aria-haspopup="dialog" aria-label="${title}: ${dateText(value)}"><input type="hidden" ${attrs} value="${value || ''}">${mark}<span>${dateText(value)}</span>${icon('down', 16)}</button>`;
const dateRow = (attrs, value, options) =>
  dateControl('txRow', `<i class="txIco">${icon('calendar', 17)}</i>`, attrs, value, options);
const dateField = (label, attrs, value, options = {}) =>
  `<div class="field">${label}${dateControl('box dateBox', icon('calendar', 19), attrs, value, { title: label.split(' · ')[0], ...options })}</div>`;

const dateShortcuts = {
  entry: [
    ['Today', TODAY],
    ['Yesterday', shiftDay(TODAY, -1)],
  ],
  future: [
    ['In a week', shiftDay(TODAY, 7)],
    ['In a month', shiftDay(TODAY, 0, 1)],
    ['In 3 months', shiftDay(TODAY, 0, 3)],
    ['In a year', shiftDay(TODAY, 0, 12)],
  ],
};
// Covers the whole phone; close() removes it and hands focus back. live is false in the gallery, where it is only shown.
function phoneLayer(phone, html, { cls, live = true, from = document.activeElement }) {
  const behind = [...phone.children].filter((el) => !el.inert);
  const layer = document.createElement('div');
  layer.className = 'pRoot phoneLayer ' + cls;
  layer.innerHTML = html;
  for (const el of behind) el.inert = true;
  phone.append(layer);
  const close = () => {
    layer.remove();
    for (const el of behind) el.inert = false;
    if (live) from?.focus({ preventScroll: true });
  };
  return { layer, close };
}
function openDate(button, { months = false, live = true } = {}) {
  const phone = button.closest('.phone'),
    input = button.querySelector('input'),
    { date: kind, title } = button.dataset,
    first = kind === 'future' ? TODAY : '';
  let at = input.value || TODAY;
  const { layer, close } = phoneLayer(
    phone,
    `<button class="scrim" aria-label="Dismiss" data-go=""></button><div class="tray pTray" role="dialog" aria-modal="true" aria-label="${title}"><i></i><div class="cal"></div></div>`,
    { cls: 'dateLayer', live, from: button },
  );
  const sheet = layer.querySelector('.cal');
  const choose = (value) => {
    input.value = value;
    button.querySelector('span').textContent = dateText(value);
    button.setAttribute('aria-label', `${title}: ${dateText(value)}`);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    close();
  };
  function draw() {
    const [year, month] = at.split('-').map(Number);
    const name = (m, style) => new Date(year, m, 1).toLocaleDateString('en-GB', { month: style });
    const nav = (by, label, off) =>
      `<button class="round" aria-label="${label}" data-turn="${by}" ${off ? 'disabled' : ''}>${icon(by < 0 ? 'back' : 'next', 17)}</button>`;
    const span = months ? 'year' : 'month';
    const start = months ? `${year}-01` : at.slice(0, 7);
    const day = (n) => {
      const value = `${at.slice(0, 7)}-${String(n).padStart(2, '0')}`;
      return `<button class="calDay ${value === TODAY ? 'today' : ''}" data-day="${value}" aria-label="${parseDay(value).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}" aria-pressed="${value === input.value}" tabindex="${value === at ? 0 : -1}" ${value < first ? 'disabled' : ''}>${n}</button>`;
    };
    const blanks = (new Date(year, month - 1, 1).getDay() + 6) % 7;
    sheet.innerHTML =
      `<h2>${title}</h2>` +
      (dateShortcuts[kind]
        ? `<div class="pChips">${dateShortcuts[kind].map(([label, value]) => `<button data-day="${value}" class="${value === input.value ? 'picked' : ''}">${label}</button>`).join('')}</div>`
        : '') +
      `<div class="calNav">${nav(-1, `Previous ${span}`, first && start <= first.slice(0, months ? 4 : 7) + (months ? '-01' : ''))}<button class="link" data-months aria-expanded="${months}">${months ? year : `${name(month - 1, 'long')} ${year}`}${icon('down', 15)}</button>${nav(1, `Next ${span}`)}</div>` +
      (months
        ? `<div class="calMonths">${Array.from({ length: 12 }, (_, m) => {
            const value = `${year}-${String(m + 1).padStart(2, '0')}`;
            return `<button data-month="${value}" aria-pressed="${value === input.value.slice(0, 7)}" ${value < first.slice(0, 7) ? 'disabled' : ''}>${name(m, 'short')}</button>`;
          }).join('')}</div>`
        : `<div class="calGrid"><div aria-hidden="true">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<small>${d}</small>`).join('')}</div>${'<span></span>'.repeat(blanks)}${Array.from({ length: new Date(year, month, 0).getDate() }, (_, i) => day(i + 1)).join('')}</div>`) +
      ('optional' in button.dataset && input.value ? '<button class="link" data-day="">Clear date</button>' : '');
  }
  const move = (days, by = 0) => {
    const next = shiftDay(at, days, by);
    at = next < first ? first : next;
    draw();
    sheet.querySelector('.calDay[tabindex="0"]')?.focus({ preventScroll: true });
  };
  layer.onclick = (e) => {
    const el = e.target.closest('button');
    if (!el) return;
    if (el.classList.contains('scrim')) return close();
    if ('day' in el.dataset) return choose(el.dataset.day);
    if ('month' in el.dataset) at = shiftDay(el.dataset.month + '-01', 0);
    if ('turn' in el.dataset) at = shiftDay(at, 0, Number(el.dataset.turn) * (months ? 12 : 1));
    if (at < first) at = first;
    const turn = el.dataset.turn;
    if ('month' in el.dataset || 'months' in el.dataset) months = !months;
    draw();
    // Redrawing drops focus; put it back so the keyboard stays inside the sheet.
    const again = turn && sheet.querySelector(`[data-turn="${turn}"]:not(:disabled)`);
    (again || sheet.querySelector('[data-months]')).focus({ preventScroll: true });
  };
  // Handled here, so the preview's own arrow and Escape shortcuts do not also run.
  layer.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Escape') return close();
    const step = { ArrowLeft: [-1], ArrowRight: [1], ArrowUp: [-7], ArrowDown: [7], PageUp: [0, -1], PageDown: [0, 1] }[e.key];
    if (!step || !e.target.matches('.calDay')) return;
    e.preventDefault();
    move(...step);
  };
  draw();
  if (!live) return;
  bindDrag(layer);
  (sheet.querySelector('.calDay[tabindex="0"]') || sheet.querySelector('[data-months]')).focus({ preventScroll: true });
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-date]');
  if (button) openDate(button);
});
