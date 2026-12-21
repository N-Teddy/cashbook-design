// Local review examples. Pickers keep the underlying module and its draft mounted in the preview state.
const tx = (() => {
  const screens = {
    txExpense: 'Expense · Optional details',
    txFilled: 'Expense · Categorized',
    txOnly: 'Transfer · Tags only',
    txIncome: 'Income',
    txIncomePicker: 'Income categories',
    txExpensePicker: 'Expense categories',
    txCreated: 'Category created during entry',
    txNoMoney: 'Account with no money',
    txDate: 'Choose a date',
    txMonth: 'Choose a month',
    txTags: 'Multiple tags',
    txQuick: 'Quick-create a tag',
    txReview: 'Review transaction',
    txDetails: 'Transaction details',
    txEdit: 'Edit details',
    txFilters: 'Category and tag filters',
    txFiltered: 'Filtered history',
    txUncategorized: 'Uncategorized entries',
    txHistory: 'Transaction history',
    txSaved: 'Transaction recorded',
  };
  group('Transaction Components');
  for (const [id, name] of Object.entries(screens)) page(id, name, '', 'app');
  // The Ledger tab: every entry of the profile by period, with money in, out and net.
  const ledgerScreens = {
    ledger: 'Ledger',
    lgEarlier: 'Earlier month',
    lgPeriod: 'Choose period',
    lgFiltered: 'Filtered entries',
    lgSearch: 'Search entries',
    lgNone: 'No matches',
    lgHidden: 'Hidden amounts',
    lgEmpty: 'No entries yet',
  };
  const periods = ['October 2026', 'November 2026', 'December 2026'];
  group('Ledger');
  for (const [id, name] of Object.entries(ledgerScreens)) page(id, name, '', 'app');
  const inLedger = (id) => Object.hasOwn(ledgerScreens, id);
  const has = (id) => Object.hasOwn(screens, id) || inLedger(id) || Object.hasOwn(places.examples, id) || Object.hasOwn(collections.examples, id);
  const { head, wrap, box, line, field, moneyInput, esc, num, blank, msg } = fundViews.ui;
  const { markItem } = organize;
  let state,
    lib,
    example,
    pick,
    actions = [],
    layers = [],
    scroll = 0;
  const libraries = new Map();
  function begin(context) {
    state = context;
    actions = [];
    if (mode === 'gallery') {
      lib = null;
      example = null;
      layers = [];
      pick = null;
    } else lib = libraries.get(state.base);
  }
  function library() {
    if (!lib) {
      const { categories, tags, records } = organize.sample('categories', state.base);
      lib = { categories, tags, records, sources: new WeakMap() };
      places.seed(lib, state.base);
      collections.seed(lib, state.base);
      if (mode === 'view') libraries.set(state.base, lib);
    }
    return lib;
  }
  function homeEntry(ico, name, account, amount, date) {
    const store = library();
    store.home ??= new Map();
    if (!store.home.has(name)) {
      const category = {
        basket: 'Groceries',
        cart: 'Groceries',
        bag: 'Freelance',
        wallet: 'Salary',
        car: 'Transportation',
        home: 'Utilities',
        user: 'Family support',
      }[ico];
      const meta = labels(category, ico === 'bag' ? 'Business' : 'Personal');
      const value = Number(amount.replace(/[+,]/g, '').replace('−', '-'));
      const r = {
        name,
        account,
        date,
        value,
        meta,
        purposeType: ico === 'swap' ? '' : value > 0 ? 'Income' : 'Expense',
      };
      store.home.set(name, r);
    }
    return store.home.get(name);
  }
  function labels(category, ...tags) {
    const data = library();
    return {
      category: data.categories.find((x) => x.name === category) || null,
      tags: data.tags.filter((x) => tags.includes(x.name)),
    };
  }
  const clone = (m) => ({ category: m?.category || null, tags: [...(m?.tags || [])], place: m?.place || null, collection: m?.collection || null });
  const action = (fn) => 'tx:' + (actions.push(fn) - 1);
  const button = (label, fn, cls) => btn(label, action(fn), cls);
  const close = () => layers.pop();
  const under = () => main.querySelector('.phone .pBody,.phone .homeScroll');
  function compose(html) {
    if (!layers.length && !pick) return html;
    const body = layers.length ? layers.at(-1)() : html;
    if (!pick) return body;
    const s = pick.session;
    return (
      '<div class="pRoot organize txPicker acRoot ogRoot">' +
      (s.screen === 'picker' ? organize.picker(s, body) : organize.surface(s)) +
      '</div>'
    );
  }
  function handle(to) {
    if (!to.startsWith('tx:') && !(pick && to.startsWith('org:'))) return false;
    const screen = () => main.querySelector('.coRoot,.tpRoot')?.dataset.screen;
    const previousScreen = screen();
    if (!pick && !layers.length) scroll = under()?.scrollTop || 0;
    if (pick && to.startsWith('org:')) {
      const { session: s, target } = pick;
      const [, cmd, arg] = to.split(':');
      if (cmd === 'entry') pick = null;
      else {
        s.screen = organize.change(s, cmd, arg);
        if (s.screen === 'entry') {
          Object.assign(target, clone(s.entry));
          if (target.category) target.noCategory = false;
          if (target.tags.length) target.noTags = false;
          pick = null;
        }
      }
    } else actions[Number(to.slice(3))]();
    render();
    if (!pick && !layers.length && under() && (!previousScreen || !screen() || previousScreen === screen())) under().scrollTop = scroll;
    return true;
  }
  function navigate(to, inside) {
    if (inside && to === 'templates' && lib) lib.templatePage = null;
    layers = [];
    pick = null;
    if (!inside) {
      libraries.clear();
      example = null;
      lib = null;
    } else if (has(to) && (!has(current) || lib?.startPlace || lib?.startCollection)) example = null;
  }
  function picker(target, kind, category, filtering = false, q = '') {
    const s = {
      ...organize.sample(category ? 'catpicker' : 'tagpicker', state.base),
      ...library(),
      q,
      filtering,
      screen: 'picker',
      category,
      selected: [...target.tags],
      entry: { ...clone(target), value: kind === 'Income' ? 1 : -1 },
    };
    pick = { session: s, target };
  }
  function tag(x, fn, remove = false) {
    const content = `<span style="--accent:${x.color}">${icon('hashtag', 14)}${esc(x.name)}${remove ? icon('close', 14) : ''}</span>`;
    return fn ? button(content, fn, 'oChip') : `<span class="oChip">${content}</span>`;
  }
  // One row of the details card that holds an input (date, note…).
  const inputRow = (ico, attrs) => `<label class="txRow"><i class="txIco">${icon(ico, 17)}</i><input ${attrs}></label>`;
  // The details card: collection, category, tags and place as uniform rows. `before` and `after`
  // let a form add its own rows (a fee, the date, a note) so everything optional sits in one card.
  function fields(m, kind = '', filtering = false, inherit = false, collectionControl, after = '', before = '') {
    if (inherit) collections.inherit(m);
    const x = m.category;
    const choose = button(
      (x
        ? markItem(x, 18) + `<span>${esc(x.name)}</span><span class="plCaption">Category</span>`
        : `<i class="txIco">${icon('grid', 17)}</i><span>${filtering ? 'All categories' : 'Choose category'}</span>`) +
        icon('next', 16),
      () => picker(m, kind, true, filtering),
      'txRow',
    );
    const chips = m.tags.map((t) => tag(t, () => (m.tags = m.tags.filter((x) => x !== t)), true)).join('');
    const add = button(
      icon('plus', 16) + (m.tags.length ? '' : filtering ? 'Choose tags' : 'Add tags'),
      () => picker(m, kind, false, filtering),
      'oMore',
    );
    return `<div class="txFields txCard">${before}${collectionControl ?? collections.field(m, filtering)}${kind ? choose : ''}
    ${x && (x.archived || x.hidden) ? '<small>This category is archived or hidden. Keep it here or choose another.</small>' : ''}
    <div class="txRow"><i class="txIco">${icon('hashtag', 17)}</i><div class="oCloud">${chips}${add}</div></div>
    ${places.field(m, filtering)}${after}</div>`;
  }
  const data = (r) => r.fundRecord || r;
  function matches(r, filter) {
    if (!filter) return true;
    const m = data(r).meta || clone();
    return (
      (!filter.category || filter.category === m.category) &&
      (!filter.place || filter.place === m.place) &&
      (!filter.collection || filter.collection === m.collection) &&
      (!filter.noCategory || (!m.category && !!data(r).purposeType)) &&
      (!filter.noTags || !m.tags.length) &&
      filter.tags.every((t) => m.tags.includes(t))
    );
  }
  function trail(r) {
    const m = data(r).meta;
    if (!m) return '';
    const rest = m.tags.length - 2;
    const chips =
      m.tags
        .slice(0, 2)
        .map((t) => tag(t))
        .join('') + (rest > 0 ? '+' + rest : '');
    return (
      (m.category ? '<small class="txCategory">' + esc(m.category.name) + '</small>' : '') +
      (m.place ? '<small class="plTrail">' + icon('place', 13) + esc(m.place.name) + '</small>' : '') +
      (m.collection ? '<small class="plTrail">' + icon('folder', 13) + esc(m.collection.name) + '</small>' : '') +
      (chips ? '<span class="txMini">' + chips + '</span>' : '')
    );
  }
  const root = (body) => '<div class="pRoot acct funds txScreen acRoot">' + body + '</div>';
  const money = (v) => (state.hidden ? '••••••' : num(v) + ' ' + state.unit);
  function summary(m, interactive = false, prefix = '') {
    if (!m) return '';
    const x = m.category;
    const category = x ? markItem(x, 16) + esc(x.name) : '';
    const open = (item) => () => {
      if (typeof interactive === 'object') indexEntry(interactive);
      related(item);
    };
    return (
      (x
        ? `<div class="pLine txSummary"><span>${prefix}Category</span>${interactive ? button(category, open(x), 'txChoice') : '<b class="txChoice">' + category + '</b>'}</div>`
        : '') +
      (m.tags.length
        ? `<div class="pLine txSummary"><span>${prefix}Tags</span><div class="txMini">${m.tags.map((t) => tag(t, interactive ? open(t) : null)).join('')}</div></div>`
        : '') +
      places.summary(m.place, interactive, prefix) + collections.summary(m.collection, interactive, prefix)
    );
  }
  function indexEntry(r) {
    if (!library().records.includes(r.meta))
      remember(r, r.account?.name || r.account || r.origin || 'Transaction', r.shared);
  }
  function edit(r, kind) {
    const m = clone(r.meta);
    m.editing = true;
    let note = r.note || '';
    layers.push(() =>
      root(
        wrap(
          head('Edit details', action(close)) +
            `<div class="aStatement">${smallIcon('ledger', 'sky')}<span class="fName">${esc(r.name || r.kind || 'Transaction')}<small>${esc(r.date || '')}</small></span><b>${money(r.value)}</b></div>` +
            fields(m, kind, false, false, undefined, inputRow('edit', `data-tx-note aria-label="Note" value="${esc(note)}" placeholder="Add a note" maxlength="100"`)) +
            msg('The amount and balances will stay the same.'),
          foot(
            button('Save changes', () => {
              Object.assign((r.meta ??= clone()), clone(m));
              r.note = note;
              indexEntry(r);
              close();
            }),
            button('Cancel', close, 'link'),
          ),
          'aForm',
        ),
      ),
    );
    layers.at(-1).onNote = (v) => (note = v);
  }
  function details(r, kind = r.purposeType, locked = false) {
    return (
      summary(r.meta, r) +
      (!locked && !r.reversed
        ? button(icon('edit', 16) + 'Edit details', () => edit(r, kind), 'link txEdit') + templates.saveLink(r,kind)
        : '')
    );
  }
  function receipt(r) {
    layers.push(() =>
      root(
        wrap(
          head('Transaction details', action(close)) +
            `<div class="fReceipt">${r.meta?.category ? markItem(r.meta.category, 26) : smallIcon('ledger', 'sky')}<h2>${esc(r.name || r.purpose || r.kind)}</h2><h1>${money(r.value)}</h1></div>` +
            box(
              line('Account', esc(r.account?.name || r.account || '—')) +
                line('Date', esc(r.date)) +
                (r.note ? line('Note', esc(r.note)) : '') +
                details(r),
            ),
        ),
      ),
    );
  }
  function related(item) {
    layers.push(() => {
      const rows = library().records.filter((r) => (item.ico ? r.category === item : r.tags.includes(item)));
      return root(
        wrap(
          head(item.ico ? 'Category history' : 'Tag history', action(close)) +
            `<div class="aStatement">${markItem(item)}<span class="fName">${esc(item.name)}<small>${rows.length} linked entries</small></span></div>` +
            (rows.length
              ? box(
                  rows
                    .map((r) =>
                      button(
                        `<span>${esc(r.label)}<small>${esc(r.date)} · ${esc(r.account)}</small></span><span class="pValue">${money(r.value)}</span>`,
                        () =>
                          receipt(
                            library().sources.get(r) || {
                              name: r.label,
                              value: r.value,
                              date: r.date,
                              account: r.account,
                              meta: r,
                              purposeType: r.purposeType ?? (r.value > 0 ? 'Income' : 'Expense'),
                            },
                          ),
                        'pRow',
                      ),
                    )
                    .join(''),
                )
              : blank('ledger', 'No other entries', 'New entries will appear here.')),
        ),
      );
    });
  }
  function remember(r, account, shared = false) {
    if (mode !== 'view' || !r.meta) return;
    const m = r.meta;
    Object.assign(m, {
      label: r.name || r.purpose || r.kind,
      account,
      date: r.date,
      value: shared && r.kind !== 'Contribution' ? -r.value : r.value,
      excludeFromTotals: shared || !r.purposeType || r.reversed,
      purposeType: r.purposeType || '',
    });
    library().sources.set(m, r);
    if (!library().records.includes(m)) library().records.unshift(m);
  }
  function filters(s) {
    const f = s.labelsFilter;
    const names = f
      ? [
          f.category?.name,
          f.place?.name,
          f.collection?.name,
          ...f.tags.map((t) => '#' + t.name),
          f.noCategory ? 'Uncategorized' : '',
          f.noTags ? 'No tags' : '',
        ].filter(Boolean)
      : [];
    return `<div class="txFilter">${button(icon('sliders', 16) + esc(names.join(' · ') || 'Collection, category, tags & place'), () => filterPage(s), 'link')}${names.length ? button('Clear', () => (s.labelsFilter = null), 'link') : ''}</div>`;
  }
  function filterPage(s) {
    const m = { ...clone(), ...s.labelsFilter };
    const toggle = (key, label, reset) =>
      button(
        label + (m[key] ? icon('check', 18) : '<i></i>'),
        () => {
          m[key] = !m[key];
          if (m[key]) reset();
        },
        'aFilterChoice',
      );
    layers.push(() =>
      root(
        wrap(
          head('Filter transactions', action(close)) +
            '<p>Narrow your history by collection, category, tags or place.</p>' +
            fields(m, 'All', true) +
            (m.tags.length > 1 ? '<small>Entries must have all selected tags.</small>' : '') +
            sectionLine('Missing details') +
            box(
              toggle('noCategory', 'Uncategorized transactions', () => (m.category = null)) +
                toggle('noTags', 'Transactions without tags', () => (m.tags = [])),
            ),
          foot(
            button('Show entries', () => {
              s.labelsFilter = m;
              close();
            }),
            button(
              'Reset filters',
              () => {
                s.labelsFilter = null;
                close();
              },
              'link',
            ),
          ),
          'aForm',
        ),
      ),
    );
  }
  function bind() {
    const phone = main.querySelector('.phone');
    if (phone.querySelector('.coRoot')) {
      collections.bind(phone);
      return true;
    }
    if (phone.querySelector('.plRoot')) {
      places.bind(phone);
      return true;
    }
    if (pick) {
      organize.bind(phone, pick.session);
      return true;
    }
    if (phone.querySelector('.tpRoot')) {
      templates.bind(phone);
      return true;
    }
    if (layers.length) {
      const input = phone.querySelector('[data-tx-note]');
      if (input) input.oninput = () => layers.at(-1).onNote(input.value);
      return true;
    }
    if (!has(current) || current === 'txOnly') return false;
    for (const input of phone.querySelectorAll('[data-f]')) {
      const key = input.dataset.f;
      if (key === 'amount') input.onfocus = () => input.select();
      input.oninput = () => {
        if (key === 'amount') {
          example.amount = Number(input.value.replace(/\D/g, '').slice(0, 13));
          input.value = example.amount ? num(example.amount) : '';
          input.style.setProperty('--valueSize', Math.floor(440 / Math.max(1, input.value.length)) + 'px');
        } else example[key] = input.value;
        if (key === 'q') phone.querySelector('.lgResults').innerHTML = ledgerList(example, current).list;
      };
    }
    return true;
  }

  function setup(id, preview) {
    const income = id.startsWith('txIncome');
    const kind = income ? 'Income' : 'Expense';
    const rows = library().records.map((m) => ({
      meta: m,
      name: m.label,
      value: m.value,
      account: m.account,
      date: m.date,
      purposeType: m.purposeType ?? (m.value > 0 ? 'Income' : 'Expense'),
    }));
    const unlabeled = {
      name: 'Fruit at the market',
      account: 'Cash',
      date: '16 Dec',
      value: -6000,
      purposeType: 'Expense',
      meta: clone(),
    };
    rows.splice(1, 0, unlabeled);
    const book = accountViews.workspace(state.base, state.large);
    const a =
      book.entryAccount ||
      book.list.find((a) => !a.archived && a.default) ||
      book.list.find((a) => !a.archived);
    const back = book.entryAccount ? 'aDetail' : goHome;
    book.entryAccount = null;
    const m = income ? labels('Freelance', 'Business') : labels('Food & Dining', 'Family', 'Weekend');
    if (id === 'txCreated') {
      m.category = { name: 'Pet care', ico: 'health', color: '#BB466A', purpose: 'Expense' };
      library().categories.unshift(m.category);
    }
    const r = {
      name: income ? 'Client payment' : id === 'txCreated' ? 'Vet visit' : 'Dinner at the beach',
      value: income ? 85000 : -25000,
      account: a,
      date: '17 Dec',
      note: '',
      purposeType: kind,
      meta: m,
    };
    if (id !== 'txExpense' && id !== 'txIncome' && !preview) rows.unshift(r);
    if ((id === 'txHistory' || inLedger(id)) && library().home) rows.unshift(...library().home.values());
    const empty = ['txExpense', 'txIncome'].includes(id);
    const s = {
      unit: state.unit,
      kind,
      rows,
      record: r,
      book,
      back,
      account: a,
      amount: empty ? 0 : Math.abs(r.value),
      note: empty ? '' : r.name,
      date: '2026-12-17',
      meta: empty ? clone() : m,
    };
    if (id === 'txFiltered' || id === 'txFilters' || id === 'lgFiltered') s.labelsFilter = labels(null, 'Family');
    if (inLedger(id)) {
      s.period = id === 'lgEarlier' ? periods[1] : periods[2];
      s.q = { lgSearch: 'market', lgNone: 'Wedding cake' }[id] || '';
      if (id === 'lgEmpty') s.rows = [];
      if (id === 'lgPeriod') choosePeriod(s);
    }
    if (id === 'txUncategorized') s.labelsFilter = { ...clone(), noCategory: true };
    if (library().startPlace && empty) {
      s.startPlace = s.meta.place = library().startPlace;
      s.back = 'places';
      library().startPlace = null;
    }
    if (empty) {
      if (library().startCollection) {
        s.startCollection = s.meta.collection = library().startCollection;
        s.back = 'collections';
        library().startCollection = null;
      } else collections.inherit(s.meta);
    }
    if (Object.hasOwn(collections.examples, preview)) collections.prepare(preview, s);
    else if (preview) places.prepare(preview, s);
    if (id === 'txFilters') filterPage(s);
    if (id === 'txEdit') edit(r, kind);
    if (id === 'txNoMoney') {
      book.list.push({ ...a, name: 'Rainy day', type: 4, icon: 'grow', tint: 'lilac', balance: 0, default: false, parts: [], rows: [] });
      chooseAccount(s);
    }
    if (id.endsWith('Picker')) picker(s.meta, kind, true);
    if (id === 'txTags' || id === 'txQuick')
      picker(s.meta, kind, false, false, id === 'txQuick' ? 'Kribi trip' : '');
    return s;
  }
  function ledgerList(s, id) {
    const hide = state.hidden || id === 'lgHidden';
    const rows = s.rows.filter(
      (r) =>
        matches(r, s.labelsFilter) &&
        (s.period === 'All time' || r.date.includes(s.period.slice(0, 3))) &&
        [r.name, r.account.name || r.account, r.meta.category?.name].join(' ').toLowerCase().includes(s.q.trim().toLowerCase()),
    );
    const cash = (n) => (hide ? '••••••' : num(n) + ' ' + state.unit);
    const list = rows.length
      ? sectionLine(rows.length === 1 ? '1 entry' : rows.length + ' entries') +
        txList(
          rows.map((r) => ({
            mark: r.meta.category ? markItem(r.meta.category) : smallIcon('ledger', 'sky'),
            label: esc(r.name),
            sub: esc(r.account.name || r.account),
            more: trail(r),
            value: r.value,
            date: esc(r.date),
            to: action(() => receipt(r)),
          })),
          cash,
          hide,
        )
      : s.rows.length
        ? blank('search', 'No matching entries', s.q ? 'Try another name, account or category.' : 'Try another period or clear the filter.')
        : `<div class="acEmpty">${spot('ledger')}<h2>Your ledger starts here</h2><p>Every income, expense and transfer you record is listed here, newest first.</p></div>` +
          btn(icon('plus', 19) + 'Record a transaction', 'quickAdd');
    return { rows, list, cash, hide };
  }
  function choosePeriod(s) {
    layers.push(() =>
      root(
        fundViews.ui.sheet(
          ledgerBody(s, 'ledger'),
          '<h2>Choose period</h2>' +
            [...periods.slice().reverse(), 'All time']
              .map((p) =>
                button(
                  p + (p === s.period ? icon('check', 18) : '<i></i>'),
                  () => {
                    s.period = p;
                    close();
                  },
                  'aFilterChoice',
                ),
              )
              .join(''),
          action(close),
        ),
      ),
    );
  }
  function ledgerBody(s, id) {
    const { rows, list, cash, hide } = ledgerList(s, id);
    if (id === 'lgSearch' || id === 'lgNone')
      return wrap(
        head('Search entries', 'ledger') +
          `<label class="pFind">${icon('search', 18)}<input type="search" data-f="q" value="${esc(s.q)}" placeholder="Name, account or category" aria-label="Search entries"></label>` +
          `<div class="lgResults">${list}</div>`,
      );
    const sum = (sign) => rows.reduce((n, r) => n + (r.value * sign > 0 && !r.meta.excludeFromTotals ? Math.abs(r.value) : 0), 0);
    const half = (label, ico, n) =>
      `<div class="pHalf"><span class="pLabel">${icon(ico, 16)}${label}</span>${amount(hide ? '••••••' : num(n), state.unit, 22, 118)}</div>`;
    const at = periods.indexOf(s.period),
      net = sum(1) - sum(-1);
    const step = (by, label) =>
      `<button class="round" aria-label="${label}" ${at < 0 || !periods[at + by] ? 'disabled' : ''} data-go="${action(() => (s.period = periods[at + by]))}">${icon(by < 0 ? 'back' : 'next', 17)}</button>`;
    return wrap(
      `<div class="pHead"><h1><em>Ledger</em></h1>${s.rows.length ? round('search', 'Search entries', 'lgSearch') : ''}</div>` +
        (s.rows.length
          ? `<div class="lgPeriod">${step(-1, 'Earlier period')}${button(s.period + icon('down', 15), () => choosePeriod(s), 'link')}${step(1, 'Later period')}</div>
            <div class="pTotals lgTotals">${half('Money in', 'incoming', sum(1))}${half('Money out', 'outgoing', sum(-1))}<div class="coNet">Net for this period <b>${hide || !net ? '' : net < 0 ? '−' : '+'}${cash(net)}</b></div></div>` +
            filters(s)
          : '') +
        `<div class="lgResults">${list}</div>`,
      tabs('Ledger'),
    );
  }
  // A credit card is spent from what is owed, so an empty one can still pay.
  const isCard = (a) => a.type === 5;
  const chooseAccount = (s) =>
    layers.push(() =>
      root(
        wrap(
          head('Choose account', action(close)) +
            box(
              s.book.list
                .filter((a) => !a.archived)
                .map((a) =>
                  s.kind === 'Expense' && a.balance <= 0 && !isCard(a)
                    ? blockedRow(accountStamp(a.icon, a.tint), esc(a.name), noMoney, money(a.balance))
                    : button(
                        accountStamp(a.icon, a.tint) +
                          `<span>${esc(a.name)}</span><b>${money(a.balance)}</b>${icon(s.account === a ? 'check' : 'next', 16)}`,
                        () => {
                          s.account = a;
                          s.error = '';
                          close();
                        },
                        'pOption',
                      ),
                )
                .join(''),
            ),
        ),
      ),
    );
  function view(id) {
    if (id === 'txOnly') return accountViews.view('aTransfer', state);
    if (inLedger(id)) return root(ledgerBody((example ??= setup(id)), id));

    const preview = Object.hasOwn(places.examples, id) || Object.hasOwn(collections.examples, id) ? id : '';
    if (preview) id = places.examples[id] || collections.examples[id];
    const s = (example ??= setup(id, preview));
    if (id === 'txFilters' || id === 'txHistory' || id === 'txFiltered' || id === 'txUncategorized') {
      const rows = s.rows.filter((r) => matches(r, s.labelsFilter));
      return root(
        wrap(
          head('Transaction history', goHome) +
            filters(s) +
            sectionLine(rows.length === 1 ? '1 entry' : rows.length + ' entries') +
            (rows.length
              ? txList(
                  rows.map((r) => ({
                    mark: r.meta.category ? markItem(r.meta.category) : smallIcon('ledger', 'sky'),
                    label: esc(r.name),
                    sub: esc(r.account.name || r.account),
                    more: trail(r),
                    value: r.value,
                    date: esc(r.date),
                    to: action(() => receipt(r)),
                  })),
                  money,
                  state.hidden,
                )
              : blank('search', 'No matching entries', 'Clear a filter to see more entries.')),
        ),
      );
    }
    const incoming = s.kind === 'Income',
      label = s.kind.toLowerCase(),
      r = s.record;
    if (id === 'txReview' || id === 'txDetails' || id === 'txEdit' || id === 'txSaved') {
      const review = id === 'txReview',
        done = id === 'txSaved';
      return root(
        wrap(
          (done
            ? ''
            : head(
                review ? 'Review ' + label : 'Transaction details',
                review ? (incoming ? 'txIncome' : 'txFilled') : 'txHistory',
              )) +
            `<div class="fReceipt">${done ? onStage(r.meta.category ? markItem(r.meta.category, 27) : smallIcon(incoming ? 'incoming' : 'outgoing', 'mint'), incoming ? 'in' : 'out') : r.meta.category ? markItem(r.meta.category, 27) : smallIcon(incoming ? 'incoming' : 'outgoing', 'mint')}<h2>${done ? s.kind + ' <em>recorded</em>' : esc(r.name)}</h2><h1>${money(r.value)}</h1></div>` +
            box(
              line('Account', esc(r.account.name)) +
                line('Date', r.date) +
                (r.note ? line('Note', esc(r.note)) : '') +
                (review || done ? summary(r.meta) : details(r)),
            ),
          review
            ? foot(
                btn('Record ' + label, 'txSaved'),
                link('Edit ' + label, incoming ? 'txIncome' : 'txFilled'),
              )
            : done
              ? foot(btn('View details', 'txDetails'), templates.saveLink(r, s.kind), s.startCollection ? link('Back to collection','collections') : s.startPlace ? link('Back to place', 'places') : link('Home', goHome))
              : '',
        ),
      );
    }
    if (!s.account)
      return root(
        wrap(
          head('Record ' + label, goHome) + msg('Add an account to record a transaction.'),
          foot(btn('Add account', 'aType')),
        ),
      );
    const slip = `<section class="txSlip"><div class="txSlipTop"><i class="entryFlow ${incoming ? 'in' : ''}">${icon(incoming ? 'incoming' : 'outgoing', 12)}</i>${incoming ? 'Money in' : 'Money out'}<span>${state.unit}</span></div>
      <input class="txAmount" aria-label="Amount" data-f="amount" inputmode="numeric" placeholder="0" value="${s.amount ? num(s.amount) : ''}">
      ${button(accountStamp(s.account.icon, s.account.tint) + `<span><small>${incoming ? 'Receive in' : 'Pay from'}</small>${esc(s.account.name)}</span><b>${money(s.account.balance)}</b>` + icon('down', 16), () => chooseAccount(s), 'txFrom')}</section>`;
    return root(
      wrap(
        head('Record ' + label, s.back, templates.useLink(s)) +
          slip +
          (s.error ? msg(s.error, true) : '') +
          fields(
            s.meta,
            s.kind,
            false,
            false,
            undefined,
            dateRow('data-f="date"', s.date) +
              inputRow('edit', `data-f="note" aria-label="Note" placeholder="Add a note" maxlength="70" value="${esc(s.note)}"`),
          ),
        foot(btn('Review ' + label, 'txReview')),
        'aForm',
      ),
    );
  }
  function next(to) {
    if (!has(current) || !example) return to;
    const s = example;
    if (to === 'txReview') {
      if (!s.amount || !s.date) {
        s.error = 'Enter an amount and date.';
        return current;
      }
      if (s.kind === 'Expense' && s.amount > s.account.balance && !isCard(s.account)) {
        s.error = `${esc(s.account.name)} has only ${money(s.account.balance)}. Lower the amount or choose another account.`;
        return current;
      }
      s.error = '';
      s.record = {
        name: s.note.trim() || s.meta.category?.name || s.kind,
        value: s.amount * (s.kind === 'Income' ? 1 : -1),
        purposeType: s.kind,
        meta: s.meta,
        date: new Date(s.date + 'T12:00').toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        account: s.account,
      };
    }
    if (to === 'txSaved') {
      const r = s.record;
      Object.assign(r, { ico: r.meta.category?.ico || 'wallet', type: s.kind });
      r.account.rows.unshift(r);
      r.account.balance += r.value;
      if (!s.rows.includes(r)) s.rows.unshift(r);
      remember(r, r.account.name);
    }
    return to;
  }
  return {
    has,
    view,
    library,
    homeEntry,
    begin,
    render: compose,
    handle,
    bind,
    navigate,
    next,
    labels,
    clone,
    fields,
    inputRow,
    summary,
    details,
    filters,
    matches,
    trail,
    remember,
    action,
    receipt,
    picker,
    open: (layer) => layers.push(layer),
    close,
    context: () => state,
  };
})();
