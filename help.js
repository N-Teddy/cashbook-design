// Help: a Help centre, a "?" beside unusual concepts, a first tour of Home and one tip per feature.
const helpDot = (topic) =>
  `<button class="helpDot" data-help="${topic}" aria-label="Help: ${helpViews.name(topic)}">${icon('help', 17)}</button>`;
const helpViews = (() => {
  const support = { email: 'teddy.webdev@gmail.com', whatsapp: '+237 688 016 714' };
  const screens = {
    help: 'Help centre',
    hpGroup: 'Topics in a group',
    hpTopic: 'Help topic',
    hpCompare: 'Topic with a comparison',
    hpSearch: 'Search help',
    hpTypo: 'Search with a spelling mistake',
    hpNone: 'No matching topic',
    hpContact: 'Contact support',
    feedback: 'Suggestions & improvements',
    fbEmpty: 'Feedback · Nothing written',
    fbOffline: 'Feedback · Not sent',
    fbSent: 'Feedback sent',
    hpSheet: 'Help on a screen',
    tour1: 'First tour · Balance',
    tour2: 'First tour · Accounts',
    tour3: 'First tour · Record',
    tour4: 'First tour · Menu and help',
    tipFunds: 'First visit · Funds',
    tipShared: 'First visit · Shared funds',
    tipCollections: 'First visit · Collections',
    tipTemplates: 'First visit · Templates',
  };
  group('Help');
  for (const [id, name] of Object.entries(screens)) page(id, name, '', 'app');
  const has = (id) => Object.hasOwn(screens, id);
  const { head, wrap, search, msg, esc } = fundViews.ui;

  const groups = {
    money: ['Your money', 'Accounts, balances and entries', () => accountArt('wallet')],
    aside: ['Setting money aside', 'Funds and what is free to use', () => fundPic('shield')],
    people: ['With other people', 'Loans, debts and shared funds', () => face('family')],
    order: ['Staying organised', 'Labels, templates and profiles', () => fundPic('folder')],
  };
  // show: a picture of the idea. points: [icon, tint, title, text]. open: [button, screen].
  const topics = {
    accounts: {
      group: 'money',
      title: 'What is an account?',
      lead: 'An account is any place you keep money: your pocket, a mobile wallet, a bank or a savings box.',
      art: 'safe',
      points: [
        ['wallet', 'mint', 'One for each place', 'Keep a separate account for each place, so its balance matches what is really there.'],
        ['shield', 'sky', 'No bank connection', 'Cashbook never connects to your bank or mobile wallet. You record what happened.'],
        ['star', 'gold', 'Your default', 'The default account is chosen for you when you record something new.'],
      ],
      open: ['Open my accounts', 'accounts'],
      related: ['transfer', 'reconcile'],
      words: 'bank cash mobile money wallet default',
    },
    record: {
      group: 'money',
      title: 'Recording money in and out',
      lead: 'Tap the + button whenever money moves. An amount and an account are all you need.',
      art: 'ledger',
      points: [
        ['outgoing', 'gold', 'Expense', 'Money that left you. The account balance goes down.'],
        ['incoming', 'mint', 'Income', 'Money you received. The account balance goes up.'],
        ['list', 'lilac', 'Details are optional', 'Add a category, tags or a place now, or come back to them later.'],
      ],
      open: ['Record an expense', 'txExpense'],
      related: ['labels', 'templates'],
      words: 'transaction entry add expense income',
    },
    transfer: {
      group: 'money',
      title: 'Moving money between your accounts',
      lead: 'Use a transfer when you withdraw cash or top up a wallet. You still own the money, so it is not spending.',
      art: 'swap',
      points: [
        ['swap', 'sky', 'Both balances change', 'One account goes down, the other goes up by the same amount.'],
        ['chart', 'mint', 'Your reports stay right', 'A transfer never counts as income or as an expense.'],
        ['coin', 'gold', 'Add the fee', 'If the transfer cost something, add the fee. That part is an expense.'],
      ],
      open: ['Make a transfer', 'aTransfer'],
      related: ['accounts', 'reconcile'],
      words: 'withdraw deposit atm fee',
    },
    reconcile: {
      group: 'money',
      title: 'When a balance looks wrong',
      lead: 'Reconciling means comparing Cashbook with what you really have, then correcting the difference.',
      art: 'scale',
      points: [
        ['eye', 'sky', 'Check the real amount', 'Count your cash, or look at the balance your provider shows.'],
        ['edit', 'gold', 'Enter it', 'Open the account, choose Reconcile balance and type what you have.'],
        ['ledger', 'mint', 'Cashbook adjusts', 'The difference is added to the statement as a balance adjustment.'],
      ],
      open: ['Open my accounts', 'accounts'],
      related: ['accounts', 'record'],
      words: 'fix adjust difference mistake wrong incorrect missing',
    },
    funds: {
      group: 'aside',
      title: 'What is a fund?',
      lead: 'A fund gives money a purpose, like rent or emergencies. The money stays in your accounts; only its label changes.',
      art: 'envelopes',
      show: 'split',
      points: [
        ['coin', 'gold', 'Set money aside', 'Choose how much of an account belongs to the fund. Your total stays the same.'],
        ['outgoing', 'rose', 'Spend from it', 'When you pay from a fund, both the fund and the account go down.'],
        ['grow', 'mint', 'Give it a target', 'Set an amount and a date to follow your progress.'],
      ],
      open: ['Open my funds', 'funds'],
      related: ['unallocated', 'shared', 'split'],
      words: 'savings envelope budget emergency rent goal target',
    },
    unallocated: {
      group: 'aside',
      title: 'Allocated and unallocated money',
      lead: 'Allocated money already belongs to a fund. Unallocated money has no purpose yet, so it is free to use.',
      art: 'sprout',
      show: 'split',
      points: [
        ['shield', 'mint', 'Allocated', 'Kept for a fund. Spend it by paying from that fund.'],
        ['wallet', 'stone', 'Unallocated', 'What is left in your accounts after every fund is counted.'],
        ['open', 'gold', 'Change your mind', 'Release money from a fund and it becomes unallocated again.'],
      ],
      open: ['Open my funds', 'funds'],
      related: ['funds', 'split'],
      words: 'free available release',
    },
    split: {
      group: 'aside',
      title: 'Paying from several accounts',
      lead: 'If a fund’s money sits in more than one account, one payment can be split between them.',
      art: 'abacus',
      points: [
        ['outgoing', 'gold', 'Start with the fund', 'Choose Spend, enter the amount, then Split between accounts.'],
        ['plus', 'mint', 'Add accounts', 'Choose how much each account paid. The bar shows what is left to assign.'],
        ['lock', 'stone', 'Why one is locked', 'An account that holds none of the fund’s money cannot pay for it.'],
      ],
      open: ['Open my funds', 'funds'],
      related: ['funds', 'unallocated'],
      words: 'divide share payment multiple',
    },
    lending: {
      group: 'people',
      title: 'Lending and borrowing',
      lead: 'Record a loan with a person, and Cashbook keeps track of who owes whom.',
      art: 'loan',
      points: [
        ['outgoing', 'gold', 'You lend', 'The money leaves your account and the person owes you.'],
        ['incoming', 'mint', 'You borrow', 'The money enters your account and you owe the person.'],
        ['swap', 'sky', 'Repayments', 'Record what is paid back, even in parts, until you are settled.'],
        ['chart', 'lilac', 'Not income or spending', 'Loans stay out of your reports. A gift does count.'],
      ],
      open: ['Open People', 'people'],
      related: ['writeoff', 'shared'],
      words: 'debt loan lent borrowed owe repay reimburse gift friend',
    },
    writeoff: {
      group: 'people',
      title: 'Writing off a debt',
      lead: 'Write off a debt when it will not be paid back, or when you decide to forgive it.',
      art: 'check',
      points: [
        ['edit', 'stone', 'Only the debt changes', 'It goes down by the amount you enter. No money moves in any account.'],
        ['swap', 'sky', 'Money did come back?', 'Then record a repayment instead, so your account goes up too.'],
        ['clock', 'mint', 'It stays in the history', 'You can always see when it was written off, and why.'],
      ],
      open: ['Open People', 'people'],
      related: ['lending'],
      words: 'forgive cancel debt unpaid',
    },
    shared: {
      group: 'people',
      title: 'Shared funds',
      lead: 'A shared fund tracks money collected from several people for one goal, like a trip or a gift.',
      art: 'pot',
      points: [
        ['incoming', 'mint', 'Contributions', 'Record who gave, how much, and which account received it.'],
        ['outgoing', 'gold', 'Withdrawals', 'Record what the money was used for, or who it was given to.'],
        ['refund', 'lilac', 'Refunds', 'Give back all or part of what someone put in, if the fund allows it.'],
        ['shield', 'sky', 'Not the same as a fund', 'A fund is your own money. A shared fund belongs to the group.'],
      ],
      open: ['Open shared funds', 'sfOverview'],
      related: ['funds', 'lending'],
      words: 'group collect contribute njangi tontine refund',
    },
    labels: {
      group: 'order',
      title: 'Category, tag or collection?',
      lead: 'All three organise your entries, and each answers a different question.',
      art: 'label',
      show: 'labels',
      points: [
        ['grid', 'sky', 'One category', 'An entry has a single category. Reports use it to show where money goes.'],
        ['hashtag', 'gold', 'Many tags', 'Add as many as you like, in your own words.'],
        ['folder', 'mint', 'One collection', 'For something with a beginning and an end, like a trip or a building project.'],
      ],
      open: ['Open my categories', 'categories'],
      related: ['collections', 'record'],
      words: 'categories tags difference organise',
    },
    collections: {
      group: 'order',
      title: 'Collections',
      lead: 'A collection gathers every entry about one event or project, whichever account paid for it.',
      art: 'album',
      points: [
        ['plus', 'mint', 'Add entries', 'Choose the collection when you record, or bring in entries you already have.'],
        ['chart', 'sky', 'See the total', 'Know what a wedding or a trip cost, by category and by account.'],
        ['check', 'gold', 'Close it', 'When the project is over, close it. Its history stays available.'],
      ],
      open: ['Open my collections', 'collections'],
      related: ['focus', 'labels'],
      words: 'trip project event wedding',
    },
    focus: {
      group: 'order',
      title: 'Focus Mode',
      lead: 'While you travel or work on a project, Focus Mode adds new entries to its collection for you.',
      art: 'target',
      points: [
        ['focus', 'gold', 'Choose a collection', 'New income and expenses join it automatically.'],
        ['clock', 'sky', 'Decide when it ends', 'Stop it yourself, or choose a date.'],
        ['close', 'stone', 'Leave one out', 'Remove the collection from any entry that does not belong.'],
      ],
      open: ['Open Focus Mode', 'focusMode'],
      related: ['collections'],
      words: 'automatic preselect trip',
    },
    templates: {
      group: 'order',
      title: 'Templates',
      lead: 'A template is an entry filled in once and used again: transport, airtime, rent.',
      art: 'slips',
      points: [
        ['list', 'lilac', 'Fill it in once', 'Choose the amount, account, category and tags. Leave the amount or account empty to be asked each time.'],
        ['check', 'mint', 'You confirm every time', 'Nothing is recorded until you review it.'],
        ['star', 'gold', 'Favourites first', 'Star the ones you use most to keep them at the top.'],
      ],
      open: ['Open my templates', 'templates'],
      related: ['record'],
      words: 'repeat recurring shortcut favourite',
    },
    profiles: {
      group: 'order',
      title: 'Using more than one profile',
      lead: 'A profile is a separate cashbook, for example one for you and one for your shop.',
      art: 'devices',
      points: [
        ['user', 'mint', 'Nothing is mixed', 'Each profile has its own accounts, funds, people and reports.'],
        ['swap', 'sky', 'Switch at any time', 'Tap the profile name on Home, or open the menu.'],
        ['lock', 'gold', 'Lock the private ones', 'Protect a profile with a PIN or your fingerprint in Settings.'],
      ],
      open: ['Switch profile', 'switch'],
      related: ['archive'],
      words: 'business shop personal family pin lock switch',
    },
    archive: {
      group: 'order',
      title: 'Why can’t I delete this?',
      lead: 'Anything used in past entries must stay, or your history would no longer add up. Archive it instead.',
      art: 'crate',
      points: [
        ['archive', 'gold', 'Archive', 'It leaves your lists and new entries. Its history stays available.'],
        ['open', 'mint', 'Restore', 'Bring it back whenever you need it.'],
        ['bin', 'rose', 'Delete', 'Possible only when something was never used.'],
      ],
      related: ['accounts', 'profiles'],
      words: 'remove delete hide locked',
    },
  };
  const popular = ['unallocated', 'reconcile', 'labels', 'archive'];
  const stops = [
    ['.total', 'Everything you have', 'The total of all your accounts. Tap the eye to hide the amounts.'],
    ['.rail', 'Your accounts', 'One card for each place you keep money. Tap a card to see its entries, or add another.'],
    ['.compose', 'Record it here', 'Income, expenses, transfers and loans all start with this button.'],
    ['.greeting .round', 'Your menu, and help', 'Tap here, or swipe from the left edge, for profiles and settings. Help is in here too.'],
  ];
  // One tip the first time a feature is opened: what it points at, and the topic behind "Learn more".
  const tips = {
    funds: ['.aBalance', 'Money with a purpose', 'A fund sets money aside without moving it. It stays in your accounts.', 'funds'],
    sfOverview: ['.aBalance', 'Collect as a group', 'Follow what everyone puts in, what is spent and who gets money back.', 'shared'],
    collections: ['.coCard', 'Everything about one event', 'Keep a trip or a project together, whichever account paid.', 'collections'],
    templates: ['.tpRail', 'Fill it in once', 'Save an entry you repeat, then use it again in two taps.', 'templates'],
  };
  const tipScreens = { tipFunds: 'funds', tipShared: 'sfOverview', tipCollections: 'collections', tipTemplates: 'templates' };
  const seen = (key) => {
    try {
      return !!localStorage.getItem('cashbook-' + key);
    } catch {
      return true;
    }
  };
  const markSeen = (key) => {
    try {
      localStorage.setItem('cashbook-' + key, '1');
    } catch {}
  };

  const pictures = {
    // The same 250,000 seen as one balance, then by purpose.
    split: () => {
      const unit = tx.context().unit;
      const part = (name, n, color) =>
        `<span><i style="background:${color}"></i>${name}<b>${n.toLocaleString('en-US')} ${unit}</b></span>`;
      return `<figure class="hpShow"><figcaption>250,000 ${unit} in MTN MoMo</figcaption><div class="hpSplit" aria-hidden="true"><i style="flex:50;background:#398468"></i><i style="flex:25;background:#f4a83f"></i><i class="free" style="flex:175"></i></div>
      ${part('Emergency fund', 50000, '#398468')}${part('Vacation fund', 25000, '#f4a83f')}${part('Unallocated', 175000, '#b9c6bd')}</figure>`;
    },
    labels: () =>
      `<figure class="hpShow hpAsks"><figcaption>Dinner at the beach · 25,000 ${tx.context().unit}</figcaption>
      <span>Category<small>What was it?</small><b>Food &amp; Dining</b></span><span>Tags<small>What else is true about it?</small><b>#Weekend #Family</b></span><span>Collection<small>What was it part of?</small><b>Trip to Kribi</b></span></figure>`,
  };
  // The title sits under the picture on these pages.
  const bar = (back) => `<div class="pHead">${round('back', 'Back', back)}</div>`;
  const point = ([ico, tint, name, text]) =>
    `<div class="hpPoint">${smallIcon(ico, tint)}<span>${name}<small>${text}</small></span></div>`;
  const topicRow = (id) =>
    btn(smallIcon(...topics[id].points[0]) + `<span>${topics[id].title}</span>` + icon('next', 17), 'hp:topic:' + id, 'toolRow');
  const list = (ids) => `<div class="toolCard">${ids.map(topicRow).join('')}</div>`;
  const contactRow = () =>
    `<div class="toolCard">${btn(smallIcon('mail', 'sky') + '<span>Contact support<small>Write to us when you cannot find an answer</small></span>' + icon('next', 17), 'hpContact', 'toolRow')}</div>`;

  function centre() {
    return wrap(
      head('<em>Help</em>', 'drawer') +
        `<section class="hpHero"><h2>What do you need help with?</h2>${btn(icon('search', 18) + 'Search help', 'hpSearch', 'hpFind')}</section>` +
        `<div class="fTypes">${Object.entries(groups)
          .map(([id, [name, sub, art]]) => btn(`${art()}<b>${name}</b><small>${sub}</small>`, 'hp:group:' + id, 'fType'))
          .join('')}</div>` +
        btn(smallIcon('star', 'gold') + '<div>Take the tour again<small>Four quick stops around Home</small></div>' + icon('next', 17), 'tour1', 'oIntro hpInvite') +
        sectionLine('People often ask') +
        list(popular) +
        sectionLine('Still stuck?') +
        contactRow(),
    );
  }
  function groupPage(id) {
    const [name, sub] = groups[id];
    return wrap(
      head(name, 'hp:back') +
        `<p class="hpLead">${sub}</p>` +
        list(Object.keys(topics).filter((t) => topics[t].group === id)),
    );
  }
  // Opened over another screen it has no button to leave by, so a form in progress is kept.
  function topicPage(id, over) {
    const t = topics[id];
    return wrap(
      bar('hp:back') +
        `<div class="hpIntro">${spot(t.art)}<h1>${t.title}</h1><p>${t.lead}</p></div>` +
        (t.show ? pictures[t.show]() : '') +
        `<div class="toolCard hpPoints">${t.points.map(point).join('')}</div>` +
        (t.related ? sectionLine('Related') + list(t.related) : ''),
      t.open && !over ? foot(btn(t.open[0], t.open[1])) : '',
    );
  }
  const split = (text) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').split(/[^a-z0-9]+/).filter(Boolean);
  // Words that say nothing about the topic, so a whole question can be typed.
  const filler = new Set(split('an the my me you your is are was do does did how what why when where which to of in on for from and or with can cant could it this that have'));
  const plain = (text) => split(text).filter((w) => w.length > 1 && !filler.has(w));
  // Letters added, missing, changed or swapped between two words.
  function typos(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    return d[a.length][b.length];
  }
  const same = (w, token) => token.includes(w) || (token.length > 3 && w.startsWith(token));
  // Short words must be exact; the start of a longer word counts, so results hold while typing.
  const distance = (w, token) =>
    w.length < 4 || token.length < 4 ? 9 : Math.min(typos(w, token), w.length > 4 ? typos(w, token.slice(0, w.length)) : 9);
  const index = Object.entries(topics).map(([id, t]) => ({
    id,
    title: plain(t.title),
    text: plain([t.lead, t.words, ...t.points.map((p) => p[2] + ' ' + p[3])].join(' ')),
  }));
  function find(q) {
    const words = plain(q);
    let exact = true;
    const hits = new Map();
    for (const w of words) {
      const look = (test) =>
        index
          .map((t) => [t.id, t.title.some((x) => test(w, x)) ? 3 : t.text.some((x) => test(w, x)) ? 1 : 0])
          .filter(([, score]) => score);
      let found = look(same);
      if (!found.length) {
        // Only the nearest spelling, or "ammount" would also bring up "account".
        const nearest = Math.min(...index.flatMap((t) => [...t.title, ...t.text]).map((x) => distance(w, x)));
        if (nearest <= (w.length < 7 ? 1 : 2)) found = look((a, b) => distance(a, b) === nearest);
        exact = false;
      }
      for (const [id, score] of found) {
        const [count, sum] = hits.get(id) || [0, 0];
        hits.set(id, [count + 1, sum + score]);
      }
    }
    // Topics that match the most words, titles first.
    const best = Math.max(0, ...[...hits.values()].map(([count]) => count));
    const ids = [...hits].filter(([, [count]]) => count === best).sort((a, b) => b[1][1] - a[1][1]).map(([id]) => id);
    return { words, ids, exact: exact && best === words.length };
  }
  function results(q) {
    const { words, ids, exact } = find(q);
    if (!words.length) return sectionLine('People often ask') + list(popular);
    if (ids.length) return (exact ? '' : sectionLine('Closest topics')) + list(ids);
    return `<div class="acEmpty">${spot('lens')}<h2>No topic found</h2><p>Try another word, or write to us.</p></div>` + contactRow();
  }
  function contact() {
    const way = (ico, tint, name, text, href) =>
      `<a class="toolRow" href="${href}" target="_blank" rel="noopener">${smallIcon(ico, tint)}<span>${name}<small>${text}</small></span>${icon('next', 17)}</a>`;
    return wrap(
      bar('hp:back') +
        `<div class="hpIntro">${spot('chat')}<h1>Contact <em>support</em></h1><p>Tell us what you were doing and what happened. A screenshot helps.</p></div>` +
        `<div class="toolCard">${way('mail', 'sky', 'Email', support.email, 'mailto:' + support.email)}${way('mobile', 'mint', 'WhatsApp', support.whatsapp, 'https://wa.me/' + support.whatsapp.replace(/\D/g, ''))}</div>` +
        `<div class="pNotice">${icon('shield', 18)}<span>We never ask for your password or PIN.</span></div>`,
    );
  }

  const asks = {
    idea: ['New idea', 'What would you like Cashbook to do?', 'I would like to…'],
    better: ['Improvement', 'What could work better?', 'It would be easier if…'],
  };
  const problems = {
    empty: 'Write a few words before sending.',
    offline: 'Your feedback was not sent. Check your internet connection and try again. Your text is still here.',
  };
  function feedback(n) {
    const [, label, hint] = asks[n.kind];
    return wrap(
      bar('drawer') +
        `<div class="hpIntro">${spot('idea')}<h1>Help us <em>improve</em></h1><p>Share an idea, or tell us what could work better.</p></div>
        <div class="pToggle">${Object.entries(asks)
          .map(([kind, [name]]) => `<button data-go="hp:kind:${kind}" class="${n.kind === kind ? 'picked' : ''}" aria-pressed="${n.kind === kind}">${name}</button>`)
          .join('')}</div>
        <label class="field">${label}<textarea class="box" maxlength="1000" placeholder="${hint}" ${n.problem === 'empty' ? 'aria-invalid="true"' : ''}>${esc(n.text)}</textarea></label>` +
        (n.problem ? `<div role="alert">${msg(problems[n.problem], true)}</div>` : '') +
        `<div class="toolCard"><button class="toolRow" role="switch" aria-checked="${n.reply}" data-go="hp:reply">${smallIcon('mail', 'sky')}<span>You can reply to me<small>${mail}</small></span><i class="toggle ${n.reply ? 'on' : ''}"></i></button></div>
        <p class="fbAside">Something not working? ${link('Contact support', 'hpContact')}</p>`,
      foot(btn(n.problem === 'offline' ? 'Try again' : 'Send feedback', 'hp:send')),
    );
  }
  const sent = (n) =>
    wrap(
      `<div class="hpIntro fbDone">${spot('mailbox')}<h1>Thank <em>you</em></h1><p>We received your ${n.kind === 'idea' ? 'idea' : 'suggestion'} and will read it carefully.${n.reply ? ` If we have a question, we will write to ${mail}.` : ''}</p></div>`,
      foot(btn('Back to Home', goHome), link('Send another', 'feedback')),
    );
  const newNote = (id) => ({
    kind: 'idea',
    text: id === 'fbOffline' ? 'I would like to export my reports as a PDF, to share them with my accountant.' : '',
    reply: true,
    problem: { fbEmpty: 'empty', fbOffline: 'offline' }[id],
  });
  // Kept until it is sent, so leaving the page does not lose what was written.
  let note;

  const fresh = (id) => ({
    trail: [],
    group: 'aside',
    topic: id === 'hpCompare' ? 'labels' : 'unallocated',
    q: { hpSearch: 'debt', hpTypo: 'unalocated', hpNone: 'passport' }[id] || '',
  });
  let live;
  function view(id, state) {
    // The tour and the tips sit on real screens; after() draws them on top.
    if (id.startsWith('tour')) return appView(state.base, state);
    if (id === 'hpSheet') return appView('funds', state);
    if (tipScreens[id]) return appView(tipScreens[id], state);
    const s = mode === 'gallery' ? fresh(id) : (live ??= fresh(id));
    const n = mode === 'gallery' ? newNote(id) : (note ??= newNote(id));
    const body =
      id === 'hpGroup'
        ? groupPage(s.group)
        : id === 'hpTopic' || id === 'hpCompare'
          ? topicPage(s.topic)
          : ['hpSearch', 'hpTypo', 'hpNone'].includes(id)
            ? wrap(head('Search help', 'help') + search('What are you looking for?', s.q) + `<div class="hpResults">${results(s.q)}</div>`)
            : id === 'hpContact'
              ? contact()
              : id === 'fbSent'
                ? sent(n)
                : id === 'feedback' || id.startsWith('fb')
                  ? feedback(n)
                  : centre();
    return `<div class="pRoot acRoot hpRoot">${body}</div>`;
  }
  function route(to, inside) {
    if (!inside) {
      live = note = null;
      return to;
    }
    if (current === 'fbSent') note = null;
    if (to === 'help' || (to === 'hpSearch' && current === 'help')) live = fresh('');
    if (!to.startsWith('hp:') && to !== 'hpContact') return to;
    const s = (live ??= fresh(''));
    const [, cmd, value] = to.split(':');
    if (cmd === 'kind') note.kind = value;
    if (cmd === 'reply') note.reply = !note.reply;
    if (cmd === 'send') {
      note.problem = note.text.trim() ? '' : 'empty';
      return note.problem ? current : 'fbSent';
    }
    if (cmd === 'kind' || cmd === 'reply') return current;
    if (cmd === 'back') {
      const last = s.trail.pop();
      if (!last) return 'help';
      Object.assign(s, last.s);
      return last.id;
    }
    s.trail.push({ id: current, s: { group: s.group, topic: s.topic } });
    if (to === 'hpContact') return to;
    s[cmd] = value;
    return cmd === 'group' ? 'hpGroup' : 'hpTopic';
  }
  function bind(phone) {
    const input = phone.querySelector('.hpRoot input[type=search]');
    if (input)
      input.oninput = () => {
        live.q = input.value;
        phone.querySelector('.hpResults').innerHTML = results(input.value);
      };
    const area = phone.querySelector('.hpRoot textarea');
    if (!area) return;
    area.oninput = () => (note.text = area.value);
    if (note.problem === 'empty') area.focus({ preventScroll: true });
  }

  // Escape closes a layer, and keys never reach the preview's own shortcuts.
  const closeKeys = (layer, close) =>
    (layer.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') close();
    });
  // A topic opened from a "?" covers the screen instead of leaving it.
  function openTopic(phone, id) {
    const trail = [];
    const { layer, close } = phoneLayer(phone, '', { cls: 'hpRoot hpPage' });
    const show = (topic) => {
      id = topic;
      layer.innerHTML = topicPage(topic, true);
      layer.querySelector('.round').focus({ preventScroll: true });
    };
    layer.onclick = (e) => {
      const to = e.target.closest('[data-go]')?.dataset.go;
      if (!to?.startsWith('hp:')) return;
      e.stopPropagation();
      if (to === 'hp:back') return trail.length ? show(trail.pop()) : close();
      trail.push(id);
      show(to.split(':')[2]);
    };
    closeKeys(layer, close);
    show(id);
  }
  function openSheet(phone, id, live = true, from) {
    const t = topics[id];
    const { layer, close } = phoneLayer(
      phone,
      `<button class="scrim" aria-label="Dismiss" data-go=""></button><div class="tray pTray" role="dialog" aria-modal="true" aria-label="${t.title}"><i></i><h2>${t.title}</h2><p>${t.lead}</p>${t.show ? pictures[t.show]() : `<div class="toolCard hpPoints">${t.points.slice(0, 2).map(point).join('')}</div>`}<footer><button class="primary" data-more>Read more</button><button class="link" data-close>Got it</button></footer></div>`,
      { cls: 'hpRoot sheetLayer', live, from },
    );
    layer.onclick = (e) => {
      const more = e.target.closest('[data-more]');
      if (more || e.target.closest('.scrim, [data-close]')) close();
      if (more) openTopic(phone, id);
    };
    closeKeys(layer, close);
    if (!live) return;
    bindDrag(layer);
    layer.querySelector('[data-more]').focus({ preventScroll: true });
  }

  // Lights up one part of the screen at a time and explains it. Each stop: [selector, title, text, topic].
  function guide(phone, list, { at = 0, live = true, done } = {}) {
    const alone = !!list[0][3];
    // Entrance animations would shift what is being measured.
    phone.classList.remove('enter');
    const { layer, close } = phoneLayer(
      phone,
      '<i class="tourHole"></i><div class="tourTip" role="dialog" aria-modal="true"></div>',
      { cls: 'tourLayer', live },
    );
    const hole = layer.querySelector('.tourHole'),
      tip = layer.querySelector('.tourTip');
    const finish = () => {
      close();
      done?.();
    };
    function place() {
      const el = phone.querySelector(list[at][0]);
      if (!el) return finish();
      const frame = phone.getBoundingClientRect(),
        box = el.getBoundingClientRect(),
        scale = frame.width / 390,
        pad = 6;
      const left = Math.max(8, (box.left - frame.left) / scale - pad),
        top = (box.top - frame.top) / scale - pad,
        width = Math.min(382 - left, box.width / scale + pad * 2),
        height = box.height / scale + pad * 2;
      hole.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${height}px;border-radius:${width < 90 ? 45 : 28}px`;
      const below = top + height + tip.offsetHeight + 24 < 800;
      const x = Math.max(16, Math.min(374 - tip.offsetWidth, left + width / 2 - tip.offsetWidth / 2));
      tip.className = 'tourTip ' + (below ? 'below' : 'above');
      tip.style.cssText = `left:${x}px;top:${below ? top + height + 14 : top - tip.offsetHeight - 14}px;--x:${left + width / 2 - x}px`;
    }
    function show() {
      const [, name, text] = list[at],
        last = at === list.length - 1;
      tip.setAttribute('aria-label', name);
      tip.innerHTML = `<h2>${name}</h2><p>${text}</p><div>${
        alone
          ? '<button class="link" data-more>Learn more</button>'
          : `<span class="tourDots" role="img" aria-label="Stop ${at + 1} of ${list.length}">${list.map((_, i) => `<i class="${i === at ? 'on' : ''}"></i>`).join('')}</span>${last ? '' : '<button class="link" data-skip>Skip</button>'}`
      }<button class="primary" data-next>${alone ? 'Got it' : last ? 'Done' : 'Next'}</button></div>`;
      place();
      if (live) tip.querySelector('[data-next]').focus({ preventScroll: true });
    }
    layer.onclick = (e) => {
      const topic = e.target.closest('[data-more]') && list[at][3];
      if (topic || e.target.closest('[data-skip]')) {
        finish();
        if (topic) openTopic(main.querySelector('.preview .phone'), topic);
      } else if (e.target.closest('[data-next]')) {
        if (at === list.length - 1) return finish();
        at++;
        show();
      }
    };
    closeKeys(layer, finish);
    phone.querySelector('.homeScroll')?.scrollTo(0, 0);
    show();
    // Text can still reflow while the font loads.
    document.fonts.ready.then(() => layer.isConnected && place());
  }
  // Called after each render: opens the tour, the tips and the sample sheet on their screens.
  function after(arrived, inside) {
    const live = mode === 'view';
    for (const id of live ? [current] : Object.keys(screens)) {
      const phone = main.querySelector(`.phone[data-id="${id}"]`);
      if (!phone) continue;
      if (id.startsWith('tour')) {
        if (live) markSeen('tour');
        guide(phone, stops, { at: Number(id.slice(4)) - 1, live, done: () => go(goHome, true) });
      } else if (tipScreens[id]) {
        if (live) markSeen('tip-' + tipScreens[id]);
        guide(phone, [tips[tipScreens[id]]], { live, done: () => go(tipScreens[id], true) });
      } else if (id === 'hpSheet' && arrived) openSheet(phone, 'unallocated', live);
    }
    if (!live || !arrived || !inside || !tips[current] || seen('tip-' + current)) return;
    const phone = main.querySelector('.preview .phone');
    if (!phone.querySelector(tips[current][0]) || phone.querySelector('.scrim')) return;
    markSeen('tip-' + current);
    guide(phone, [tips[current]]);
  }
  document.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-help]');
    if (dot) openSheet(dot.closest('.phone'), dot.dataset.help, true, dot);
  });
  return { has, view, route, bind, after, name: (id) => topics[id].title, wantsTour: () => !seen('tour') };
})();
