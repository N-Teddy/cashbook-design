// The PDF that "Export entries" makes, drawn as A4 sheets (1px = 1pt) so its layout can be agreed before the app builds it.
(() => {
  // day of December 2026, title, category, account, amount, why it is not counted, tags
  const ENTRIES = [
    [29, 'Taxi to Akwa', 'Transport', 'Cash on hand', -1500, '', ''],
    [29, 'Lunch at Chez Wou', 'Food', 'MTN MoMo', -3500, '', ''],
    [28, 'Website for Boulangerie Saker', 'Freelance', 'UBA Bank', 75000, '', 'client'],
    [28, '', 'Phone and internet', 'MTN MoMo', -2000, '', ''],
    [27, 'Market at Mokolo', 'Food', 'Cash on hand', -18400, '', 'family'],
    [26, 'Aline Mbarga paid back', '', 'MTN MoMo', 20000, 'Loan', ''],
    [24, 'Christmas gifts', 'Gifts', 'UBA Bank', -45000, '', 'family'],
    [24, 'From UBA Bank', '', 'Cash on hand', 50000, 'Transfer', ''],
    [24, 'To Cash on hand', '', 'UBA Bank', -50000, 'Transfer', ''],
    [23, 'Fuel', 'Transport', 'Cash on hand', -10000, '', ''],
    [22, 'Electricity, December', 'Bills', 'MTN MoMo', -14300, '', 'home'],
    [21, 'Logo for Mama Njoh', 'Freelance', 'MTN MoMo', 60000, '', 'client'],
    [20, 'Pharmacy', 'Health', 'Cash on hand', -6200, '', ''],
    [19, 'Dinner with friends', 'Going out', 'MTN MoMo', -12500, '', ''],
    [18, 'Water, December', 'Bills', 'MTN MoMo', -5800, '', 'home'],
    [17, 'Counted the cash again', '', 'Cash on hand', -700, 'Balance adjustment', ''],
    [16, 'Internet for the month', 'Phone and internet', 'MTN MoMo', -10000, '', ''],
    [15, 'Lent to Aline Mbarga', '', 'MTN MoMo', -20000, 'Loan', ''],
    [14, 'School fees, second term', 'Education', 'UBA Bank', -65000, '', 'family'],
    [12, 'Groceries at Santa Lucia', 'Food', 'UBA Bank', -22750, '', 'family'],
    [11, '', 'Transport', 'Cash on hand', -1200, '', ''],
    [10, 'Haircut', 'Personal care', 'Cash on hand', -2500, '', ''],
    [8, 'Rent, December', 'Housing', 'UBA Bank', -80000, '', 'home'],
    [6, 'Shoes, taken back to the shop', 'Shopping', 'MTN MoMo', 15000, 'Reversal', ''],
    [6, 'Shoes', 'Shopping', 'MTN MoMo', -15000, 'Reversed', ''],
    [3, '', 'Food', 'Cash on hand', -4300, '', ''],
    [1, 'Salary, November', 'Salary', 'UBA Bank', 250000, '', ''],
  ];
  const FEW = [ENTRIES[1], ENTRIES[2], ENTRIES[4]];
  const NOTE =
    'Money in and money out count income and expenses only. Transfers, loans, balance adjustments and reversed entries are listed in grey and are not counted.';

  const num = (n) => Math.abs(n).toLocaleString('en-US');
  const signed = (n) => (n > 0 ? '+' : '−') + num(n);
  const sum = (list, sign) =>
    list.reduce((all, e) => (!e[5] && Math.sign(e[4]) === sign ? all + Math.abs(e[4]) : all), 0);

  function row([day, title, category, account, amount, off, tags], detail) {
    const main = (detail && title) || category || off;
    const under = [off || category, detail && tags ? '#' + tags : ''].filter((x) => x && x !== main).join(', ');
    return `<tr class="${off ? 'pfOff' : amount > 0 ? 'pfIn' : ''}"><td>${day} Dec 2026</td><td>${main}${under ? `<span>${under}</span>` : ''}</td><td>${account}</td><td>${signed(amount)}</td></tr>`;
  }

  // One printed page. `from` and `to` choose the entries on it; the totals always cover the whole list.
  function sheet({ list = ENTRIES, from = 0, to = list.length, pageNo = 1, pages = 1, detail = true, cls = '' }) {
    const moneyIn = sum(list, 1),
      moneyOut = sum(list, -1),
      when = list === FEW ? '27 to 29 December 2026' : '1 to 29 December 2026';
    const top =
      pageNo > 1
        ? ''
        : `<div class="pfBrand">${mark}<span>Cashbook</span><i>Made on 29 December 2026</i></div>
           <div class="pfTitle">Personal</div>
           <div class="pfWhen">${when}</div>
           <div class="pfLead">${list.length} entries, amounts in XAF</div>
           <div class="pfSum">
             <div><span>Money in</span><b>${num(moneyIn)}</b></div>
             <div><span>Money out</span><b>${num(moneyOut)}</b></div>
             <div><span>Net amount</span><b>${signed(moneyIn - moneyOut)}</b></div>
           </div>`;
    return `<div class="pf ${cls}">${top}
      <table><thead><tr><th>Date</th><th>${detail ? 'Details' : 'Category'}</th><th>Account</th><th>Amount (XAF)</th></tr></thead>
      <tbody>${list.slice(from, to).map((e) => row(e, detail)).join('')}</tbody></table>
      ${pageNo === pages ? `<div class="pfNote">${NOTE}</div>` : ''}
      <div class="pfFoot"><span>Personal, ${when}</span><span>Page ${pageNo} of ${pages}</span></div>
    </div>`;
  }

  // What the app prints today, kept beside the proposal to compare.
  const kind = (e) => e[5] || (e[4] > 0 ? 'Income' : 'Expense');
  const today = `<div class="pfOld"><div class="pfOldTitle">Personal</div><div class="pfOldLead">This month</div>
    <table><tr>${['Date', 'Type', 'Category', 'Account', 'Amount', 'Note', 'Tags'].map((h) => `<th>${h}</th>`).join('')}</tr>
    ${ENTRIES.map((e) => `<tr><td>2026-12-${String(e[0]).padStart(2, '0')}</td><td>${kind(e)}</td><td>${e[2]}</td><td>${e[3]}</td><td class="n">${e[4] > 0 ? '+' : '-'}${num(e[4])} XAF</td><td>${e[1]}</td><td>${e[6]}</td></tr>`).join('')}
    </table></div>`;

  const FIRST = 14; // Entries that fit under the heading on page one.
  group('Exported PDF', 'pdf');
  page('pfFirst', 'First page', sheet({ to: FIRST, pages: 2 }));
  page('pfLast', 'Last page', sheet({ from: FIRST, pageNo: 2, pages: 2 }));
  page('pfPlain', 'Without notes and tags', sheet({ detail: false, to: 19, pages: 2 }));
  page('pfFew', 'A few entries', sheet({ list: FEW }));
  page('pfJakarta', "With the app's own font", sheet({ to: FIRST, pages: 2, cls: 'pfJakarta' }));
  page('pfToday', "Before: today's export", today);
})();
