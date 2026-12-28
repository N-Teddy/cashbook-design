// Loading states. Each screen here is the real prototype screen with the part the app is still
// waiting for drawn as bars, so an outline cannot drift from the screen it stands in for.
(() => {
  // On the phone before any answer: titles, tabs, labels, actions, and what the tapped row already showed.
  const KNOWN = [
    '.pHead, .greeting, nav, footer, .bar, .flowHead, .sidehead, .pPickerHead, h1, p, .panel > h3, .choices > h2',
    '.aTabs, .oSegment, .pChips, .txFilter, .lgPeriod, .plSearch, .pFind, .search, .shortcuts, .aActions, .pAdd',
    '.sectionLine, .oGroup > h2, .link, .rpInvite, .pLabel, .totalHead, .acEye, .aExpand, .aLegend span, .month',
    '.coNet, .oSummary span, .tpStats small, .pLine > span:first-child, :is(section, .pHalf, .oSummary) strong > small',
    '.acWho, .pBio, .fReceipt, .coHero > .coPicture, .coHero > small, .plHero, .tpHero, .oBio, .aStatement',
    '.profileCard:not(.other), .choices > .option',
  ].join(',');
  // Awaited although it sits inside a known label.
  const AWAITED = '.month b, h2 small, .coNet b, .rpIntro p, .coHero p';
  // Only exists once the data does, or would be pushed down when it lands.
  const EXTRA =
    '.entryFlow, :not(.pLine) > .txMini, .txCategory, .plTrail, .aDefault, .pStack, .sfFaces, .tpStar, .tpSlip > .round, .newCard, .profile > i, .profile.new, .option > i:not(.flag), .pBody > .link, .panel > .outline, .panel > .link';
  // A row's icon or picture: a plain shape of the same size.
  const DISC = '.token, .oIcon, .acStub, .rpRing, .plMark, svg:is(.pFace, .face, .coArt, .plArt)';
  // A list keeps its first three rows, fading: a list is coming, its length is not known yet.
  const ROW =
    '.entry, .aCard, .pRow, .rpRow, .rpNote, .mini, .coCard, .tpCard, .tpSlip, .plCard, .pOption, .oChip, .option, .profile, .profileCard';

  function outline(root) {
    for (const el of root.querySelectorAll(EXTRA)) el.remove();
    for (const el of root.querySelectorAll('.day ~ .day')) el.remove();
    for (const row of root.querySelectorAll(ROW)) {
      if (row.closest(KNOWN)) continue;
      const i = [...row.parentElement.children].filter((el) => el.matches(ROW) && !el.matches(KNOWN)).indexOf(row);
      if (i > 2) row.remove();
      else row.style.setProperty('--i', i);
      row.removeAttribute('aria-pressed'); // nothing is chosen in a list that is not there yet
    }
    for (const el of root.querySelectorAll(DISC)) if (!el.closest(KNOWN)) el.classList.add('ldDisc');
    // Chevrons and status marks describe a row that is not there yet.
    for (const el of root.querySelectorAll('svg')) if (!el.closest(KNOWN + ', .ldDisc, .totalArt')) el.classList.add('ldGone');
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const text of texts) {
      const length = text.data.trim().length;
      const known = !text.parentElement.closest(AWAITED) && text.parentElement.closest(KNOWN);
      // A count in a section title ("13 entries") is awaited like the rows it counts.
      if (!length || (known && !(known.matches('.sectionLine') && /\d/.test(text.data)))) continue;
      const bar = document.createElement('span');
      bar.className = 'ldBar';
      bar.style.setProperty('--w', Math.min(18, Math.max(3, Math.ceil(length / 3) * 3)));
      text.replaceWith(bar);
    }
  }

  const box = document.createElement('div');
  function loading(id, name, from, change = outline) {
    page(id, name, '', pages[from].cls + ' ld');
    Object.defineProperty(pages[id], 'html', {
      get() {
        // Always the gallery scene: in Preview the running demo belongs to whichever screen is open.
        const was = mode;
        mode = 'gallery';
        try {
          box.innerHTML = device(from);
        } finally {
          mode = was;
        }
        const body = box.querySelector('.body');
        change(body);
        // In Preview a tap anywhere shows the loaded screen, to check that nothing moves.
        for (const el of body.querySelectorAll('[data-go]')) el.removeAttribute('data-go');
        for (const el of body.children) el.dataset.go = from;
        return body.innerHTML;
      },
    });
  }

  const spin = '<i class="ldSpin" role="progressbar" aria-label="Loading"></i>';
  group('Loading');
  // What the app does today, for comparison.
  // Hidden, not removed: the preview's own scripts still look for the rail and the lists.
  loading('ldNowSpin', 'Today · Spinner only', 'daily', (body) => {
    body.querySelector('.greeting').classList.add('ldCut');
    body.querySelector('.greeting').insertAdjacentHTML('afterend', spin);
  });
  loading('ldNowBlank', 'Today · Blank page', 'aDetail', (body) => body.querySelector('.pHead').classList.add('ldCut'));
  loading('ldNowStale', 'Today · Old month still listed', 'ledger', (body) => {
    const period = body.querySelector('.lgPeriod');
    period.innerHTML = period.innerHTML.replace('December', 'November');
    for (const el of body.querySelectorAll('.lgTotals :is(strong, b)')) el.textContent = '—';
  });
  // The proposal: what happens around the outline.
  loading('ldSaved', 'Saved copy, updating', 'daily', (body) =>
    body.querySelector('.homeScroll').insertAdjacentHTML('beforebegin', '<i class="ldSync" role="progressbar" aria-label="Updating"></i>'),
  );
  loading('ldSlow', 'Slow connection', 'ledger', (body) => {
    outline(body);
    body
      .querySelector('.day')
      .insertAdjacentHTML(
        'afterend',
        '<div class="ldNote"><b>Still loading</b><span>This is taking longer than usual. Check your connection.</span><button class="link">Try again</button></div>',
      );
  });
  loading('ldMonth', 'Changing month', 'lgEarlier');
  loading('ldMore', 'Loading more', 'txHistory', (body) => {
    const days = [...body.querySelectorAll('.day')];
    for (const day of days.slice(2)) day.remove();
    const next = days[1].cloneNode(true);
    outline(next);
    days[1].after(next);
  });
  loading('ldSaving', 'Saving', 'txReview', (body) => {
    const footer = body.querySelector('footer');
    footer.classList.add('ldLocked');
    footer.querySelector('.primary').innerHTML = spin + 'Recording…';
  });
  loading('ldPicker', 'Picker', 'pAccounts', (body) => outline(body.querySelector('.tray')));

  group('Loading screens');
  const screens = {
    Home: 'daily',
    Ledger: 'ledger',
    Accounts: 'accounts',
    Funds: 'funds',
    'Shared funds': 'sfOverview',
    People: 'people',
    Reports: 'reports',
    Categories: 'categories',
    Tags: 'tags',
    Collections: 'collections',
    Templates: 'templates',
    Places: 'places',
    'Account details': 'aDetail',
    'Fund details': 'fDetail',
    'Shared fund details': 'sfDetail',
    Person: 'pOwed',
    'Transaction details': 'txDetails',
    'Collection details': 'coDetail',
    'Place details': 'plDetail',
    'Template details': 'tpDetail',
    'Category details': 'catdetail',
    'Tag details': 'tagdetail',
    'Account statement': 'aHistory',
    'Month in review': 'rpReview',
    'Archived people': 'pArchived',
    'Choose contacts': 'pContacts',
    'Country selection': 'country',
    'Choose a profile': 'picker',
  };
  for (const [name, from] of Object.entries(screens)) loading('ld_' + from, name, from);
  // Under a drawer only the drawer waits: the screen behind it is already there.
  loading('ld_switch', 'Switch profile', 'switch', (body) => outline(body.querySelector('.drawer')));
})();
