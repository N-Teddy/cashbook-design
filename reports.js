// Reports and review: what came in, what went out and where, for a period. Local examples only.
const reportViews = (() => {
  const screens = {
    reports: 'Reports',
    rpDeficit: 'Spent more than received',
    rpPeriod: 'Choose period',
    rpCategories: 'Spending by category',
    rpAccounts: 'By account',
    rpPlaces: 'By place',
    rpTags: 'By tag',
    rpReview: 'Month in review',
    rpHidden: 'Hidden amounts',
    rpEmpty: 'Nothing recorded',
  };
  group('Reports');
  for (const [id, name] of Object.entries(screens)) page(id, name, '', 'app');
  const has = (id) => Object.hasOwn(screens, id);
  const periods = ['October 2026', 'November 2026', 'December 2026'];
  const { head, wrap, box, sheet, esc, num } = fundViews.ui;
  let live, hide, unit, book;
  const fresh = (id) => ({ period: { rpDeficit: periods[1], rpEmpty: periods[0] }[id] || periods[2] });
  const cash = (n) => (hide ? '••••••' : num(n) + ' ' + unit);
  const month = (s) => s.period.split(' ')[0];
  const plural = (n, word) => n + ' ' + (n === 1 ? word : word === 'entry' ? 'entries' : word + 's');

  // Mirrors the API summary: cash flow, then spending by category, account, place and tag.
  function report(period) {
    const lib = tx.library();
    // shortcut: the sample profile has no salary entry, so one is added here to show a month with money kept.
    const salary = {
      label: 'Salary',
      value: 250000,
      account: 'Main bank',
      date: '01 Dec',
      category: lib.categories.find((c) => c.name === 'Salary') || null,
      tags: [],
      place: null,
    };
    const rows = [...lib.records, salary].filter(
      (m) => !m.excludeFromTotals && (period === 'All time' || m.date.includes(period.slice(0, 3))),
    );
    const tally = (keysOf, spendingOnly) => {
      const map = new Map();
      for (const m of rows)
        for (const key of [keysOf(m)].flat()) {
          if (!key || (spendingOnly && m.value > 0)) continue;
          const x = map.get(key) || map.set(key, { key, amount: 0, count: 0, in: 0, out: 0 }).get(key);
          x.amount += Math.abs(m.value);
          x.count++;
          x[m.value > 0 ? 'in' : 'out'] += Math.abs(m.value);
        }
      return [...map.values()].sort((a, b) => b.amount - a.amount);
    };
    const total = (sign) => rows.reduce((n, m) => n + (m.value * sign > 0 ? Math.abs(m.value) : 0), 0);
    const income = total(1),
      expense = total(-1);
    return {
      rows,
      income,
      expense,
      net: income - expense,
      rate: income ? Math.round(((income - expense) / income) * 100) : 0,
      categories: tally((m) => m.category, true),
      accounts: tally((m) => m.account),
      places: tally((m) => m.place, true),
      tags: tally((m) => m.tags, true),
    };
  }

  // One labelled bar: the value is always written out, the bar only compares.
  const bar = (part, whole) =>
    `<i class="rpBar"><i style="width:${whole ? (100 * part) / whole : 0}%"></i></i>`;
  const row = (mark, name, value, bars, note) =>
    `<div class="rpRow">${mark}<span class="rpMain"><span><b>${name}</b><b>${value}</b></span>${bars}<small>${note}</small></span></div>`;
  const share = (x, whole) => plural(x.count, 'entry') + ' · ' + (whole ? Math.round((100 * x.amount) / whole) : 0) + '%';
  const tinted = (color, ico) =>
    `<i class="token" style="background:color-mix(in srgb,${color} 16%,var(--paper));color:${color}">${icon(ico, 20)}</i>`;
  const categoryRow = (r) => (x) =>
    row(organize.markItem(x.key, 20), esc(x.key.name), cash(x.amount), bar(x.amount, r.categories[0].amount), share(x, r.expense));
  // Money in and money out as two arcs of one ring, starting at the top. A small side keeps a visible sliver.
  function ring(mark, into, out) {
    const both = into && out;
    const share = both ? Math.max(5, Math.min(95, (100 * into) / (into + out))) : into ? 100 : 0;
    const gap = both ? 2 : 0;
    const arc = (cls, from, size) =>
      size ? `<circle class="${cls}" cx="32" cy="32" r="28" pathLength="100" stroke-dasharray="${size - gap} 100" stroke-dashoffset="${-from - gap / 2}"/>` : '';
    return `<span class="rpRing"><svg viewBox="0 0 64 64" aria-hidden="true">${arc('in', 0, share)}${arc('out', share, 100 - share)}</svg>${mark}</span>`;
  }
  const accountRow = (x) => {
    const a = book.list.find((a) => a.name === x.key);
    return row(
      ring(a ? accountStamp(a.icon, a.tint) : smallIcon('wallet', 'sky'), x.in, x.out),
      esc(x.key),
      (hide || x.in === x.out ? '' : x.in > x.out ? '+' : '−') + cash(Math.abs(x.in - x.out)),
      '',
      `<i class="rpDot"></i>In ${cash(x.in)}<i class="rpDot out"></i>Out ${cash(x.out)}`,
    );
  };
  const placeRow = (r) => (x) =>
    row(tinted(x.key.color, 'place'), esc(x.key.name), cash(x.amount), bar(x.amount, r.places[0].amount), share(x, r.expense));
  const tagRow = (r) => (x) =>
    row(tinted(x.key.color, 'hashtag'), '#' + esc(x.key.name), cash(x.amount), bar(x.amount, r.tags[0].amount), plural(x.count, 'entry'));
  const stepper = (s) => {
    const at = periods.indexOf(s.period);
    const step = (by, label) =>
      `<button class="round" aria-label="${label}" ${at < 0 || !periods[at + by] ? 'disabled' : ''} data-go="rp:step:${by}">${icon(by < 0 ? 'back' : 'next', 17)}</button>`;
    return `<div class="lgPeriod">${step(-1, 'Earlier period')}${btn(s.period + icon('down', 15), 'rpPeriod', 'link')}${step(1, 'Later period')}</div>`;
  };

  function overview(s, r) {
    const kept = r.net >= 0;
    const legend = (name, value, color) =>
      `<div><span><i style="background:${color}"></i>${name}</span>${amount(hide ? '••••••' : num(value), unit, 16, 97)}</div>`;
    const part = (title, to, list, each, n = 3) =>
      list.length
        ? sectionLine(title, list.length > n ? 'See all' + icon('next', 15) : '', to) + box(list.slice(0, n).map(each).join(''))
        : '';
    const top = head('Reports', goHome, round('calendar', 'Choose period', 'rpPeriod')) + stepper(s);
    if (!r.rows.length)
      return wrap(
        top +
          `<div class="acEmpty">${spot('calendar')}<h2>Nothing recorded in ${month(s)}</h2><p>Pick another period, or record a transaction to start this report.</p></div>`,
      );
    return wrap(
      top +
        `<section class="aBalance fHero"><div class="aTop"><button class="acEye" aria-label="${hide ? 'Show' : 'Hide'} amounts" data-go="rp:hide">${kept ? 'Kept this period' : 'Spent more than received'}${icon(hide ? 'hide' : 'eye', 17)}</button><span>${plural(r.rows.length, 'entry')}</span></div>
        ${amount(hide ? '••••••' : (kept ? '' : '−') + num(r.net), unit, 34, 255)}
        ${hide ? '' : `<div class="fProgress"><div><span style="width:${Math.max(0, Math.min(100, r.rate))}%"></span></div><small>${kept ? r.rate + '% of what came in' : 'Nothing kept'}</small></div>`}
        <div class="aLegend">${legend('Money in', r.income, '#86e2b5')}${legend('Money out', r.expense, '#ffcb75')}</div></section>` +
        (s.period === 'All time'
          ? ''
          : btn(
              smallIcon('star', 'gold') +
                `<div>${month(s)} in review<small>The highlights of your month, in a minute</small></div>` +
                icon('next', 17),
              'rpReview',
              'oIntro rpInvite',
            )) +
        part('Where it went', 'rpCategories', r.categories, categoryRow(r), 4) +
        part('By account', 'rpAccounts', r.accounts, accountRow) +
        part('By place', 'rpPlaces', r.places, placeRow(r)) +
        part('By tag', 'rpTags', r.tags, tagRow(r)),
    );
  }
  function breakdown(s, r, id) {
    const [title, list, each, lead] = {
      rpCategories: ['Spending by category', r.categories, categoryRow(r), cash(r.expense) + ' spent'],
      rpAccounts: ['By account', r.accounts, accountRow, plural(r.accounts.length, 'account') + ' used'],
      rpPlaces: ['By place', r.places, placeRow(r), plural(r.places.length, 'place') + ' visited'],
      rpTags: ['By tag', r.tags, tagRow(r), plural(r.tags.length, 'tag') + ' used'],
    }[id];
    return wrap(
      head(title, 'reports') +
        `<p class="rpWhen">${s.period} · ${lead}</p>` +
        (list.length
          ? box(list.map(each).join(''))
          : `<div class="acEmpty">${spot('calendar')}<h2>Nothing to show</h2><p>No entries match this period.</p></div>`),
    );
  }
  // The review: the same numbers as the report, told as a few plain statements.
  function review(s, r) {
    const before = report(periods[periods.indexOf(s.period) - 1] || '');
    const biggest = r.rows.filter((m) => m.value < 0).sort((a, b) => a.value - b.value)[0];
    const days = new Map();
    for (const m of r.rows) days.set(m.date, (days.get(m.date) || 0) + 1);
    const busiest = [...days].sort((a, b) => b[1] - a[1])[0];
    const place = r.places.slice().sort((a, b) => b.count - a.count)[0];
    const change = r.expense - before.expense;
    const note = (ico, tint, label, text) =>
      text ? `<div class="rpNote">${smallIcon(ico, tint)}<span><small>${label}</small>${text}</span></div>` : '';
    return wrap(
      head('', 'reports') +
        `<div class="rpIntro">${spot('review')}<h1>${month(s)} in <em>review</em></h1><p>${r.net >= 0 ? `You kept ${hide ? 'part' : r.rate + '%'} of what came in.` : 'You spent more than you received.'}</p></div>` +
        note(r.net >= 0 ? 'grow' : 'warn', r.net >= 0 ? 'mint' : 'rose', r.net >= 0 ? 'Kept' : 'Over by', cash(Math.abs(r.net))) +
        note('outgoing', 'gold', 'Biggest expense', biggest && `${esc(biggest.label)} · ${cash(biggest.value)}`) +
        note(
          'grid',
          'lilac',
          'Most went to',
          r.categories[0] && `${esc(r.categories[0].key.name)} · ${Math.round((100 * r.categories[0].amount) / r.expense)}% of spending`,
        ) +
        note('place', 'sky', 'Most visited', place && `${esc(place.key.name)} · ${plural(place.count, 'visit')}`) +
        note('calendar', 'stone', 'Busiest day', busiest && `${busiest[0]} · ${plural(busiest[1], 'entry')}`) +
        note(
          change > 0 ? 'outgoing' : 'incoming',
          change > 0 ? 'rose' : 'mint',
          'Compared with the month before',
          before.rows.length && (change ? `${cash(Math.abs(change))} ${change > 0 ? 'more' : 'less'} spent` : 'Spent the same'),
        ),
      foot(btn('See the full report', 'reports')),
    );
  }
  function screen(s, r, id) {
    if (id === 'rpPeriod')
      return sheet(
        overview(s, r),
        '<h2>Choose period</h2>' +
          [...periods.slice().reverse(), 'All time']
            .map((p) => btn(p + (p === s.period ? icon('check', 18) : '<i></i>'), 'rp:period:' + p, 'aFilterChoice'))
            .join('') +
          link('Cancel', 'reports'),
        'reports',
      );
    if (id === 'rpReview') return review(s, r);
    if (['rpCategories', 'rpAccounts', 'rpPlaces', 'rpTags'].includes(id)) return breakdown(s, r, id);
    return overview(s, r);
  }
  function view(id, state) {
    const s = mode === 'gallery' ? fresh(id) : (live ??= fresh(id));
    hide = state.hidden || id === 'rpHidden';
    unit = state.unit;
    book = accountViews.workspace(state.base, state.large);
    return `<div class="pRoot acct acRoot rpRoot">${screen(s, report(s.period), id)}</div>`;
  }
  function route(to, inside) {
    if (!inside) live = null;
    if (!inside || !to.startsWith('rp:') || !live) return to;
    const [, key, value] = to.split(':');
    if (key === 'period') live.period = value;
    if (key === 'step') live.period = periods[periods.indexOf(live.period) + Number(value)] || live.period;
    if (key === 'hide') demo.hidden = !demo.hidden;
    return current === 'rpPeriod' ? 'reports' : current;
  }
  return { has, view, route, row, bar };
})();
