// Settings. One screen for what belongs to this profile, to this phone and to the account, each row
// showing its current value. Built from the cards, sheets and forms the other modules already use.
(() => {
  Object.assign(paths, {
    bell: 'M6 17v-6a6 6 0 0 1 12 0v6l2 2H4ZM10 22h4',
    download: 'M12 3v12m-5-5 5 5 5-5M4 20h16',
    page: 'M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h4',
    outside: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
    timer: 'M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 10v4l2.5 1.5M9 2h6',
  });
  const { head, wrap, sheet, opt, msg } = fundViews.ui;
  const names = {
    stHub: 'Settings',
    stHubEnd: 'Settings · Further down',
    stHubBare: 'Settings · Profile not locked',
    stProfile: 'Name and photo',
    stLock: 'Profile lock',
    stRelock: 'Lock again',
    stLockOff: 'Profile lock · No PIN yet',
    stLanguage: 'Language',
    stAppearance: 'Appearance',
    stReminder: 'Daily reminder',
    stProfiles: 'Profiles',
    stProfileMenu: 'Profile options',
    stProfileDelete: 'Delete a profile',
    stPassword: 'Change password',
    stSignOutAll: 'Sign out everywhere',
    stExport: 'Export entries',
    stDelete: 'Delete account',
    stSignOut: 'Sign out',
  };
  // What Preview remembers while you tap around.
  const st = {
    lang: 'Phone language',
    theme: 'Phone setting',
    hidden: false,
    finger: true,
    relock: 'Right away',
    remind: true,
    skip: true,
    period: 'This month',
    format: 'Spreadsheet',
    notes: true,
  };
  const entries = { 'This month': 13, 'Last month': 41, 'This year': 148, 'All time': 148 };

  const row = (ico, tint, title, sub, tail, to) =>
    `<button class="toolRow" data-go="${to}"><i class="token ${tint}">${icon(ico)}</i><span>${title}${sub ? `<small>${sub}</small>` : ''}</span>${tail}</button>`;
  const next = (value = '') => (value ? `<b class="stValue">${value}</b>` : '') + icon('next', 17);
  // A switch: the row is redrawn on the same screen with the other value.
  const flip = (ico, tint, title, sub, key, to) =>
    row(ico, tint, title, sub, `<i class="toggle ${st[key] ? 'on' : ''}"></i>`, to).replace(
      '<button',
      `<button role="switch" aria-checked="${st[key]}" data-st="${key}"`,
    );
  // One of several: the chosen one carries the check.
  const pick = (key, value, to, sub = '') =>
    `<button class="aFilterChoice" data-st="${key}:${value}" data-go="${to}" aria-pressed="${st[key] === value}"><span>${value}${sub ? `<small>${sub}</small>` : ''}</span>${st[key] === value ? icon('check', 18) : '<i></i>'}</button>`;
  const card = (...rows) => `<div class="toolCard">${rows.join('')}</div>`;
  const label = (title, hint = '') => `<div class="stLabel"><h3>${title}</h3>${hint ? `<small>${hint}</small>` : ''}</div>`;
  const person = (kind, name, sub, tail = '', to = '') =>
    `<${to ? `button data-go="${to}"` : 'div'} class="toolRow">${face(kind)}<span>${name}<small>${sub}</small></span>${tail}</${to ? 'button' : 'div'}>`;
  const secret = (name) => `<label class="field">${name}<input class="box" type="password" value="abcdefgh12"></label>`;

  // The green card is the profile's own corner: who these settings are for, and its two settings.
  const hub = (pin = true) =>
    wrap(
      head('Settings', 'drawer') +
        `<section class="toolHome stWho"><div>${face('home')}<span><b>Personal</b><small>Cameroon · XAF · Default profile</small></span></div><div class="stPair">` +
        `<button data-go="stProfile">${icon('edit', 18)}<span>Name and photo<small>Change</small></span></button>` +
        `<button data-go="${pin ? 'stLock' : 'stLockOff'}" class="${pin ? '' : 'stAlert'}">${icon(pin ? 'shield' : 'open', 18)}<span>Profile lock<small>${pin ? (st.finger ? 'PIN and fingerprint' : 'PIN') : 'Not locked'}</small></span></button>` +
        '</div></section>' +
        label('This phone', 'Not shared with your other phones') +
        card(
          row('globe', 'sky', 'Language', '', next(st.lang), 'stLanguage'),
          row('theme', 'sky', 'Appearance', '', next(st.theme), 'stAppearance'),
          flip('hide', 'sky', 'Hide balances', 'Amounts show as dots', 'hidden', 'stHub'),
          row('grid', 'sky', 'Home shortcuts', '', next('5 chosen'), 'customize'),
          row('bell', 'sky', 'Daily reminder', '', next(st.remind ? '8:00 pm' : 'Off'), 'stReminder'),
        ) +
        label('Your account', mail) +
        card(
          row('people', 'gold', 'Profiles', '', next('3'), 'stProfiles'),
          row('key', 'gold', 'Password', '', next('Change'), 'stPassword'),
          row('out', 'gold', 'Sign out everywhere', 'On every phone, this one included', next(), 'stSignOutAll'),
        ) +
        label('Your data') +
        card(row('download', 'lilac', 'Export entries', 'A spreadsheet or a PDF to keep or send', next(), 'stExport')) +
        label('Help and about') +
        card(
          row('help', 'stone', 'Help & support', '', next(), 'help'),
          row('idea', 'stone', 'Suggestions & improvements', '', next(), 'feedback'),
          row('page', 'stone', 'Privacy policy', '', icon('outside', 17), 'stHub'),
          row('page', 'stone', 'Terms of use', '', icon('outside', 17), 'stHub'),
        ) +
        `<div class="stEnd"><div class="exit"><button class="choice" data-go="stSignOut">${icon('out')}<span>Sign out</span></button></div>${link('Delete account', 'stDelete')}<small>CashBook 1.0.0</small></div>`,
    );

  const lock = () =>
    wrap(
      head('Profile lock', 'stHub') +
        msg('Personal asks for its PIN each time it opens.') +
        card(
          row('lock', 'mint', 'Change PIN', '4 digits', next(), 'oldpin'),
          flip('finger', 'mint', 'Fingerprint unlock', 'Instead of typing the PIN', 'finger', 'stLock'),
          row('timer', 'mint', 'Lock again', 'After you leave CashBook', next(st.relock), 'stRelock'),
        ) +
        card(row('open', 'rose', 'Remove lock', 'Personal will open without a PIN', next(), 'remove')) +
        `<p class="stHint">Forgot the PIN? ${link('Reset it by email', 'pinhelp')}</p>`,
    );

  const profiles = () =>
    wrap(
      head('Profiles', 'stHub') +
        `<p class="stLead">Each profile keeps its own accounts, entries and lock. All three belong to ${mail}.</p>` +
        card(
          person('home', 'Personal', 'PIN and fingerprint', '<i class="toolPin">Default</i>' + icon('dotsMore', 19), 'stProfileMenu'),
          person('shop', 'My shop', 'PIN and fingerprint', icon('dotsMore', 19), 'stProfileMenu'),
          person('family', 'Family', 'No lock', icon('dotsMore', 19), 'stProfileMenu'),
        ),
      foot(btn(icon('plus', 20) + 'Create a profile', 'profile', 'secondary')),
    );

  const views = {
    stHub: hub,
    stHubEnd: hub,
    stHubBare: () => hub(false),
    stProfile: () =>
      wrap(
        head('Name and photo', 'stHub') +
          `<div class="pForm"><button class="pPhoto" aria-label="Change photo">${face('home')}<i class="token mint">${icon('camera')}</i></button>` +
          '<label class="field">Profile name<input class="box" type="text" value="Personal" maxlength="40"></label>' +
          `<div class="field">Country and currency<div class="box stFixed">Cameroon · XAF${icon('lock', 17)}</div></div>` +
          '<small class="stHint">Chosen when the profile was created. What you already recorded stays in XAF, so this cannot change.</small></div>',
        foot(btn('Save changes', 'stHub')),
      ),
    stLock: lock,
    stRelock: () =>
      sheet(
        lock(),
        '<h2>Lock Personal again</h2>' +
          pick('relock', 'Right away', 'stLock', 'Each time you leave CashBook') +
          pick('relock', 'After 1 minute', 'stLock') +
          pick('relock', 'After 5 minutes', 'stLock') +
          pick('relock', 'Only when I lock it', 'stLock', 'From the menu, or when CashBook is closed'),
        'stLock',
      ),
    stLockOff: () =>
      wrap(
        head('Profile lock', 'stHubBare') +
          `<div class="acEmpty">${spot('unlocked')}<h2>Personal opens without a PIN</h2><p>Anyone holding this phone can see its balances. A PIN takes a minute to set.</p></div>` +
          msg('With a PIN you can also unlock with your fingerprint.'),
        foot(btn('Set a PIN', 'set')),
      ),
    stLanguage: () =>
      sheet(
        hub(),
        '<h2>Language</h2>' +
          pick('lang', 'Phone language', 'stHub', 'English on this phone') +
          pick('lang', 'English', 'stHub') +
          pick('lang', 'Français', 'stHub'),
        'stHub',
      ),
    stAppearance: () =>
      sheet(
        hub(),
        '<h2>Appearance</h2>' +
          pick('theme', 'Phone setting', 'stHub', 'Light or dark, as your phone is') +
          pick('theme', 'Light', 'stHub') +
          pick('theme', 'Dark', 'stHub'),
        'stHub',
      ),
    stReminder: () =>
      wrap(
        head('Daily reminder', 'stHub') +
          `<div class="stPreview"><div>${mark}<span><small>CashBook · now</small><b>Anything to record today?</b>A minute now keeps your book right.</span></div></div>` +
          card(
            flip('bell', 'sky', 'Remind me every day', '', 'remind', 'stReminder'),
            row('clock', 'sky', 'Time', '', next('8:00 pm'), 'stReminder'),
            flip('check', 'sky', 'Skip days I already recorded', '', 'skip', 'stReminder'),
          ) +
          msg('The first time, your phone asks if CashBook may send notifications.'),
      ),
    stProfiles: profiles,
    stProfileMenu: () =>
      sheet(
        profiles(),
        '<h2>My shop</h2>' +
          opt('swap', 'Switch to My shop', 'Asks for its PIN or fingerprint', 'switchScan', 'sky') +
          opt('star', 'Make default', 'Shown first when you sign in', 'stProfiles', 'gold') +
          opt('bin', 'Delete profile', 'Erases its accounts and entries', 'stProfileDelete', 'rose') +
          link('Cancel', 'stProfiles'),
        'stProfiles',
      ),
    stProfileDelete: () =>
      sheet(
        profiles(),
        smallIcon('bin', 'rose') +
          '<h2>Delete My shop?</h2><p>Its 2 accounts and 96 entries are erased for good. Personal and Family are not touched. You confirm with its PIN.</p>' +
          foot(btn('Delete My shop', 'stProfiles', 'primary pDanger'), link('Cancel', 'stProfiles')),
        'stProfiles',
      ),
    stPassword: () =>
      wrap(
        head('Change password', 'stHub') +
          `<div class="pForm">${secret('Current password')}${secret('New password')}<small class="stHint">At least 8 characters, with a letter and a number.</small></div>` +
          msg('Every phone signed in to your account will ask for the new password.'),
        foot(btn('Change password', 'login')),
      ),
    stSignOutAll: () =>
      sheet(
        hub(),
        smallIcon('out', 'gold') +
          `<h2>Sign out everywhere?</h2><p>Every phone signed in as ${mail}, this one included, will need to sign in again.</p>` +
          foot(btn('Sign out everywhere', 'welcome', 'primary pDanger'), link('Cancel', 'stHub')),
        'stHub',
      ),
    stExport: () =>
      wrap(
        head('Export entries', 'stHub') +
          '<p class="stLead">A copy of what you recorded in Personal, to keep or to send to someone.</p>' +
          `<div class="field">Period</div><div class="pChips">${Object.keys(entries)
            .map((p) => `<button class="${st.period === p ? 'picked' : ''}" data-st="period:${p}" data-go="stExport">${p}</button>`)
            .join('')}</div>` +
          '<div class="field">Format</div>' +
          `<div class="stFormats">${pick('format', 'Spreadsheet', 'stExport', 'A CSV file for Excel or Google Sheets')}${pick('format', 'PDF', 'stExport', 'Ready to print or send on WhatsApp')}</div>` +
          card(flip('tag', 'lilac', 'Include notes and tags', '', 'notes', 'stExport')),
        foot(btn(icon('download', 20) + `Export ${entries[st.period]} entries`, 'stExport')),
      ),
    stDelete: () =>
      wrap(
        head('Delete account', 'stHub') +
          msg('This erases your account and everything in it, for good. It cannot be undone.', true) +
          label('What will be erased') +
          card(
            person('home', 'Personal', '3 accounts · 148 entries'),
            person('shop', 'My shop', '2 accounts · 96 entries'),
            person('family', 'Family', '1 account · 12 entries'),
          ) +
          `<p class="stHint">Want to keep a copy? ${link('Export your entries first', 'stExport')}</p>` +
          `<div class="pForm">${secret('Your password')}</div>`,
        foot(btn('Delete my account', 'welcome', 'primary pDanger')),
      ),
    stSignOut: () =>
      sheet(
        hub(),
        '<h2>Sign out of CashBook?</h2><p>You’ll need to sign in again to open your profiles on this phone.</p>' +
          foot(btn('Sign out', 'welcome', 'primary pDanger'), link('Cancel', 'stHub')),
        'stHub',
      ),
  };

  group('Settings');
  for (const [id, name] of Object.entries(names)) {
    page(id, name, '', 'app st');
    Object.defineProperty(pages[id], 'html', {
      get: () => `<div class="pRoot acct acRoot stRoot">${views[id]()}</div>`,
    });
  }

  // A tap on a switch or a choice changes the value before the preview redraws the screen.
  let keep = 0;
  document.addEventListener(
    'click',
    (e) => {
      const el = e.target.closest('[data-st]');
      if (!el) return;
      const [key, value] = el.dataset.st.split(':');
      st[key] = value ?? !st[key];
      keep = el.closest('.pBody')?.scrollTop || 0;
    },
    true,
  );
  // After a redraw: stay where the tap was, and show the end of the long screen on its own tile.
  new MutationObserver(() => {
    const open = document.querySelector('.preview .st .pBody');
    if (open && keep) open.scrollTop = keep;
    keep = 0;
    for (const el of document.querySelectorAll('[data-id="stHubEnd"] .pBody')) el.scrollTop = 9999;
  }).observe(document.querySelector('main'), { childList: true });
})();
