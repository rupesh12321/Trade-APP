// Register PWA Service Worker for APK / Installable App
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}

// Login Check
const userData = JSON.parse(localStorage.getItem('forexUser'));
if (!userData) {
  window.location.href = '/';
} else {
  const nameEl = document.getElementById('top-username');
  if (nameEl) nameEl.textContent = userData.name;
}

function logout() {
  localStorage.removeItem('forexUser');
  window.location.href = '/';
}

// Indian Number Formatter
function formatMoney(num, currency) {
  const rounded = Math.round(num * 100) / 100;
  const abs = Math.abs(rounded);
  const sign = rounded < 0 ? '-' : '';
  if (currency === 'INR') {
    return `${sign}₹${abs.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  } else {
    return `${sign}$${abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
}

// ==========================================
// DATA STORE (8 & 9 DEC = -₹47,000.35 | Balance = ₹3.75)
// ==========================================
const appData = {
  INR: {
    symbol: '₹',
    balanceNum: 3.75,
    marginNum: 0.00,
    transactions: [
      { id: '#TXN7101', rawDate: '2026-01-12', datetime: 'Mon, 12 Jan 2026 • 11:15 AM', type: 'Deposit', method: 'UPI / IMPS', amount: 15000, status: 'Completed' },
      { id: '#TXN7118', rawDate: '2026-01-24', datetime: 'Sat, 24 Jan 2026 • 04:40 PM', type: 'Withdrawal', method: 'Bank Transfer', amount: -4000, status: 'Processed' },
      { id: '#TXN7205', rawDate: '2026-02-14', datetime: 'Sat, 14 Feb 2026 • 02:10 PM', type: 'Deposit', method: 'UPI Instant', amount: 12000, status: 'Completed' },
      { id: '#TXN7310', rawDate: '2026-03-19', datetime: 'Thu, 19 Mar 2026 • 07:05 PM', type: 'Deposit', method: 'IMPS Transfer', amount: 18000, status: 'Completed' },
      { id: '#TXN7344', rawDate: '2026-04-08', datetime: 'Wed, 08 Apr 2026 • 01:30 PM', type: 'Withdrawal', method: 'Bank Transfer', amount: -6500, status: 'Processed' },
      { id: '#TXN7412', rawDate: '2026-05-16', datetime: 'Sat, 16 May 2026 • 06:20 PM', type: 'Deposit', method: 'UPI / NetBanking', amount: 20000, status: 'Completed' },
      { id: '#TXN7509', rawDate: '2026-06-22', datetime: 'Mon, 22 Jun 2026 • 09:45 AM', type: 'Withdrawal', method: 'Bank Transfer', amount: -5000, status: 'Processed' },
      { id: '#TXN7615', rawDate: '2026-07-11', datetime: 'Sat, 11 Jul 2026 • 05:15 PM', type: 'Deposit', method: 'UPI Instant', amount: 16000, status: 'Completed' },
      { id: '#TXN7720', rawDate: '2026-08-19', datetime: 'Wed, 19 Aug 2026 • 08:10 PM', type: 'Deposit', method: 'IMPS Transfer', amount: 14000, status: 'Completed' },
      { id: '#TXN7804', rawDate: '2026-09-14', datetime: 'Mon, 14 Sep 2026 • 03:50 PM', type: 'Withdrawal', method: 'Bank Transfer', amount: -3500, status: 'Processed' },
      { id: '#TXN7911', rawDate: '2026-10-12', datetime: 'Mon, 12 Oct 2026 • 07:40 PM', type: 'Deposit', method: 'UPI / IMPS', amount: 11000, status: 'Completed' },
      { id: '#TXN8750', rawDate: '2026-11-18', datetime: 'Wed, 18 Nov 2026 • 04:25 PM', type: 'Deposit', method: 'UPI Instant', amount: 19000, status: 'Completed' },
      { id: '#TXN8762', rawDate: '2026-11-22', datetime: 'Sun, 22 Nov 2026 • 12:10 PM', type: 'Withdrawal', method: 'Bank Transfer', amount: -3000, status: 'Processed' },
      { id: '#TXN8801', rawDate: '2026-12-08', datetime: 'Tue, 08 Dec 2026 • 06:15 PM', type: 'Deposit', method: 'UPI / IMPS', amount: 5000, status: 'Completed' },
      { id: '#TXN8810', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 08:30 PM', type: 'Deposit', method: 'UPI Instant', amount: 3000, status: 'Completed' },
      { id: '#TXN8811', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 08:40 PM', type: 'Deposit', method: 'UPI Instant', amount: 3000, status: 'Completed' },
      { id: '#TXN8812', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 08:50 PM', type: 'Deposit', method: 'IMPS Transfer', amount: 10000, status: 'Completed' },
      { id: '#TXN8813', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 09:00 PM', type: 'Deposit', method: 'IMPS Transfer', amount: 12000, status: 'Completed' },
      { id: '#TXN8814', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 09:10 PM', type: 'Deposit', method: 'UPI / NetBanking', amount: 14000, status: 'Completed' }
    ],

    statements: [
      { ticket: '#3104', rawDate: '2026-01-14', datetime: 'Wed, 14 Jan 2026 • 07:20 PM', symbol: 'EUR/USD', order: 'BUY', lot: '0.30', open: '1.0840', close: '1.0818', pnl: -6000.40 },
      { ticket: '#3119', rawDate: '2026-01-22', datetime: 'Thu, 22 Jan 2026 • 09:10 PM', symbol: 'GBP/USD', order: 'SELL', lot: '0.20', open: '1.2690', close: '1.2702', pnl: -1999.60 },
      { ticket: '#3208', rawDate: '2026-02-16', datetime: 'Mon, 16 Feb 2026 • 08:05 PM', symbol: 'XAU/USD', order: 'BUY', lot: '0.25', open: '2595.00', close: '2588.00', pnl: -5000.75 },
      { ticket: '#3241', rawDate: '2026-02-25', datetime: 'Wed, 25 Feb 2026 • 06:40 PM', symbol: 'USD/JPY', order: 'BUY', lot: '0.40', open: '149.80', close: '149.45', pnl: -6999.25 },
      { ticket: '#3312', rawDate: '2026-03-20', datetime: 'Fri, 20 Mar 2026 • 08:50 PM', symbol: 'XAU/USD', order: 'SELL', lot: '0.40', open: '2612.00', close: '2623.00', pnl: -12000.50 },
      { ticket: '#3405', rawDate: '2026-04-06', datetime: 'Mon, 06 Apr 2026 • 05:30 PM', symbol: 'EUR/USD', order: 'BUY', lot: '0.50', open: '1.0790', close: '1.0804', pnl: 4500.80 },
      { ticket: '#3429', rawDate: '2026-04-18', datetime: 'Sat, 18 Apr 2026 • 09:15 PM', symbol: 'GBP/USD', order: 'SELL', lot: '0.45', open: '1.2710', close: '1.2738', pnl: -9500.30 },
      { ticket: '#3511', rawDate: '2026-05-18', datetime: 'Mon, 18 May 2026 • 08:25 PM', symbol: 'XAU/USD', order: 'BUY', lot: '0.50', open: '2630.00', close: '2619.00', pnl: -14000.65 },
      { ticket: '#3608', rawDate: '2026-06-20', datetime: 'Sat, 20 Jun 2026 • 07:45 PM', symbol: 'EUR/USD', order: 'SELL', lot: '0.35', open: '1.0865', close: '1.0882', pnl: -5999.35 },
      { ticket: '#3714', rawDate: '2026-07-13', datetime: 'Mon, 13 Jul 2026 • 09:30 PM', symbol: 'USD/JPY', order: 'BUY', lot: '0.50', open: '151.20', close: '150.70', pnl: -11000.45 },
      { ticket: '#3822', rawDate: '2026-08-21', datetime: 'Fri, 21 Aug 2026 • 08:15 PM', symbol: 'GBP/USD', order: 'BUY', lot: '0.40', open: '1.2810', close: '1.2785', pnl: -7999.55 },
      { ticket: '#3910', rawDate: '2026-09-12', datetime: 'Sat, 12 Sep 2026 • 06:55 PM', symbol: 'EUR/USD', order: 'BUY', lot: '0.40', open: '1.0830', close: '1.0842', pnl: 3500.35 },
      { ticket: '#3945', rawDate: '2026-09-26', datetime: 'Sat, 26 Sep 2026 • 09:05 PM', symbol: 'XAU/USD', order: 'SELL', lot: '0.30', open: '2645.00', close: '2653.00', pnl: -6500.35 },
      { ticket: '#4018', rawDate: '2026-10-14', datetime: 'Wed, 14 Oct 2026 • 08:40 PM', symbol: 'XAU/USD', order: 'BUY', lot: '0.35', open: '2650.00', close: '2643.00', pnl: -8000.00 },
      { ticket: '#4940', rawDate: '2026-11-19', datetime: 'Thu, 19 Nov 2026 • 08:55 PM', symbol: 'XAU/USD', order: 'SELL', lot: '0.40', open: '2662.00', close: '2671.00', pnl: -10000.70 },
      { ticket: '#4955', rawDate: '2026-11-26', datetime: 'Thu, 26 Nov 2026 • 09:40 PM', symbol: 'EUR/USD', order: 'BUY', lot: '0.60', open: '1.0850', close: '1.0838', pnl: -5999.30 },
      { ticket: '#5101', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 08:46 PM', symbol: 'XAU/USD', order: 'BUY', lot: '0.50', open: '2658.40', close: '2642.40', pnl: -8000.35 },
      { ticket: '#5102', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 09:22 PM', symbol: 'EUR/USD', order: 'SELL', lot: '1.20', open: '1.0820', close: '1.0835', pnl: -15000.60 },
      { ticket: '#5103', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 10:14 PM', symbol: 'GBP/USD', order: 'BUY', lot: '1.50', open: '1.2780', close: '1.2752', pnl: -23999.40 }
    ]
  },

  USD: {
    symbol: '$',
    balanceNum: 10000.00,
    marginNum: 420.00,
    transactions: [
      { id: '#TXN9041', rawDate: '2026-12-01', datetime: 'Tue, 01 Dec 2026 • 11:20 AM', type: 'Deposit', method: 'USDT (TRC20)', amount: 5000, status: 'Completed' },
      { id: '#TXN9088', rawDate: '2026-12-05', datetime: 'Sat, 05 Dec 2026 • 04:10 PM', type: 'Deposit', method: 'Wire Transfer', amount: 6500, status: 'Completed' },
      { id: '#TXN9112', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 02:45 PM', type: 'Withdrawal', method: 'USDT (TRC20)', amount: -1500, status: 'Processed' }
    ],
    statements: [
      { ticket: '#44102', rawDate: '2026-12-08', datetime: 'Tue, 08 Dec 2026 • 03:15 PM', symbol: 'EUR/USD', order: 'BUY', lot: '1.00', open: '1.0810', close: '1.0845', pnl: 350.45 },
      { ticket: '#44109', rawDate: '2026-12-09', datetime: 'Wed, 09 Dec 2026 • 10:30 AM', symbol: 'GBP/USD', order: 'SELL', lot: '0.50', open: '1.2740', close: '1.2760', pnl: -100.35 },
      { ticket: '#44118', rawDate: '2026-12-11', datetime: 'Fri, 11 Dec 2026 • 01:50 PM', symbol: 'XAU/USD', order: 'BUY', lot: '0.20', open: '2640.00', close: '2652.00', pnl: 240.25 }
    ]
  }
};

let currentCurrency = 'INR';
let txnCounter = 8901;

function formatDateLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

// Sync Balance, Equity, Free Margin across Topbar & Profile
function updateAccountMetricsUI(floatingPnl = 0) {
  const data = appData[currentCurrency];
  const bal = data.balanceNum;
  const eq = bal + floatingPnl;
  const free = Math.max(0, eq - data.marginNum);

  document.getElementById('metric-balance').textContent = formatMoney(bal, currentCurrency);

  const equityEl = document.getElementById('metric-equity');
  equityEl.textContent = formatMoney(eq, currentCurrency);
  equityEl.className = eq >= 0 ? 'green' : 'red';

  document.getElementById('metric-margin').textContent = formatMoney(data.marginNum, currentCurrency);
  document.getElementById('metric-freemargin').textContent = formatMoney(free, currentCurrency);

  const availBalEl = document.getElementById('profile-avail-bal');
  if (availBalEl) availBalEl.textContent = formatMoney(bal, currentCurrency);

  const balBoxEl = document.getElementById('profile-bal-box');
  if (balBoxEl) balBoxEl.textContent = formatMoney(bal, currentCurrency);
}

// ==========================================
// ADD DEPOSIT & WITHDRAW FUNDS
// ==========================================
function processWallet(type) {
  const amtInput = document.getElementById('wallet-amount');
  const method = document.getElementById('wallet-method').value;
  const toast = document.getElementById('wallet-toast');
  const val = parseFloat(amtInput.value);

  if (!val || val <= 0) {
    toast.style.color = '#ef5350';
    toast.textContent = 'Please valid amount enter karein.';
    return;
  }

  const data = appData[currentCurrency];
  if (type === 'Withdrawal' && val > data.balanceNum) {
    toast.style.color = '#ef5350';
    toast.textContent = `Insufficient Balance! Available: ${formatMoney(data.balanceNum, currentCurrency)}`;
    return;
  }

  const signedAmt = type === 'Deposit' ? val : -val;
  data.balanceNum = +(data.balanceNum + signedAmt).toFixed(2);

  const now = new Date();
  const rawDate = now.toISOString().split('T')[0];
  const datetime = now.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }) +
    ' • ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  data.transactions.push({
    id: `#TXN${txnCounter++}`,
    rawDate,
    datetime,
    type,
    method,
    amount: signedAmt,
    status: type === 'Deposit' ? 'Completed' : 'Processed'
  });

  amtInput.value = '';
  updateAccountMetricsUI(0);
  resetTxnFilter();

  toast.style.color = type === 'Deposit' ? '#26a69a' : '#ef5350';
  toast.textContent = `${type} of ${formatMoney(val, currentCurrency)} via ${method} successful!`;
  setTimeout(() => { toast.textContent = ''; }, 3500);
}

// ==========================================
// RENDER TRANSACTIONS + FILTER
// ==========================================
function renderTransactions(fromDate = '', toDate = '') {
  const list = appData[currentCurrency].transactions.filter(t => {
    if (fromDate && t.rawDate < fromDate) return false;
    if (toDate && t.rawDate > toDate) return false;
    return true;
  });

  let totalDep = 0;
  let totalWd = 0;

  const tbody = document.getElementById('transactions-tbody');
  tbody.innerHTML = list.map(t => {
    if (t.amount > 0) totalDep += t.amount;
    else totalWd += t.amount;

    const isPos = t.amount >= 0;
    return `
      <tr>
        <td>${t.id}</td>
        <td>${t.datetime}</td>
        <td><span class="${isPos ? 'badge-green' : 'badge-red'}">${t.type}</span></td>
        <td>${t.method}</td>
        <td class="${isPos ? 'green' : 'red'}"><strong>${isPos ? '+' : ''}${formatMoney(t.amount, currentCurrency)}</strong></td>
        <td class="green">${t.status}</td>
      </tr>
    `;
  }).join('') || `<tr><td colspan="6" style="text-align:center;color:#868993;">Is date range mein koi transaction nahi hai.</td></tr>`;

  document.getElementById('txn-dep-badge').textContent = `Deposits: +${formatMoney(totalDep, currentCurrency)}`;
  document.getElementById('txn-wd-badge').textContent = `Withdrawals: ${formatMoney(totalWd, currentCurrency)}`;
}

function applyTxnFilter() {
  renderTransactions(document.getElementById('txn-from').value, document.getElementById('txn-to').value);
}
function resetTxnFilter() {
  document.getElementById('txn-from').value = '';
  document.getElementById('txn-to').value = '';
  renderTransactions();
}
function setTxnPreset(from, to) {
  document.getElementById('txn-from').value = from;
  document.getElementById('txn-to').value = to;
  renderTransactions(from, to);
}

// ==========================================
// RENDER STATEMENTS + FILTER
// ==========================================
function renderStatements(fromDate = '', toDate = '') {
  const list = appData[currentCurrency].statements.filter(s => {
    if (fromDate && s.rawDate < fromDate) return false;
    if (toDate && s.rawDate > toDate) return false;
    return true;
  });

  let netPnl = 0;
  const tbody = document.getElementById('statements-tbody');
  tbody.innerHTML = list.map(s => {
    netPnl += s.pnl;
    const isPos = s.pnl >= 0;
    return `
      <tr>
        <td>${s.ticket}</td>
        <td>${s.datetime}</td>
        <td><strong>${s.symbol}</strong></td>
        <td><span class="${s.order === 'BUY' ? 'badge-green' : 'badge-red'}">${s.order}</span></td>
        <td>${s.lot}</td>
        <td>${s.open}</td>
        <td>${s.close}</td>
        <td class="${isPos ? 'green' : 'red'}"><strong>${isPos ? '+' : ''}${formatMoney(s.pnl, currentCurrency)}</strong></td>
      </tr>
    `;
  }).join('') || `<tr><td colspan="8" style="text-align:center;color:#868993;">Is date range mein koi trade nahi hai.</td></tr>`;

  const badge = document.getElementById('stmt-net-badge');
  badge.textContent = `Selected Net P&L: ${netPnl > 0 ? '+' : ''}${formatMoney(netPnl, currentCurrency)}`;
  badge.className = `summary-pill ${netPnl < 0 ? 'red-pill' : ''}`;
}

function applyStmtFilter() {
  renderStatements(document.getElementById('stmt-from').value, document.getElementById('stmt-to').value);
}
function resetStmtFilter() {
  document.getElementById('stmt-from').value = '';
  document.getElementById('stmt-to').value = '';
  renderStatements();
}
function setStmtPreset(from, to) {
  document.getElementById('stmt-from').value = from;
  document.getElementById('stmt-to').value = to;
  renderStatements(from, to);
}

// ==========================================
// RENDER DATE-WISE PROFIT & LOSS + FILTER
// ==========================================
function renderPnlReport(fromDate = '', toDate = '') {
  const filteredTrades = appData[currentCurrency].statements.filter(s => {
    if (fromDate && s.rawDate < fromDate) return false;
    if (toDate && s.rawDate > toDate) return false;
    return true;
  });

  const grouped = {};
  filteredTrades.forEach(t => {
    if (!grouped[t.rawDate]) {
      grouped[t.rawDate] = { rawDate: t.rawDate, trades: 0, wins: 0, losses: 0, profit: 0, loss: 0, net: 0 };
    }
    grouped[t.rawDate].trades += 1;
    grouped[t.rawDate].net += t.pnl;
    if (t.pnl >= 0) {
      grouped[t.rawDate].wins += 1;
      grouped[t.rawDate].profit += t.pnl;
    } else {
      grouped[t.rawDate].losses += 1;
      grouped[t.rawDate].loss += t.pnl;
    }
  });

  const rows = Object.values(grouped);
  let grandTotal = 0;

  const tbody = document.getElementById('pnl-tbody');
  tbody.innerHTML = rows.map(r => {
    grandTotal += r.net;
    const isPos = r.net >= 0;
    return `
      <tr>
        <td><strong>${formatDateLabel(r.rawDate)}</strong></td>
        <td>${r.trades}</td>
        <td class="green">${r.wins}</td>
        <td class="red">${r.losses}</td>
        <td class="green">+${formatMoney(r.profit, currentCurrency)}</td>
        <td class="red">${formatMoney(r.loss, currentCurrency)}</td>
        <td class="${isPos ? 'green' : 'red'}"><strong>${isPos ? '+' : ''}${formatMoney(r.net, currentCurrency)}</strong></td>
      </tr>
    `;
  }).join('') || `<tr><td colspan="7" style="text-align:center;color:#868993;">Is date range mein koi P&L data nahi hai.</td></tr>`;

  const totalBadge = document.getElementById('pnl-grand-total');
  totalBadge.textContent = `Exact Period P&L: ${grandTotal > 0 ? '+' : ''}${formatMoney(grandTotal, currentCurrency)}`;
  totalBadge.className = `summary-pill ${grandTotal < 0 ? 'red-pill' : ''}`;
}

function applyPnlFilter() {
  renderPnlReport(document.getElementById('pnl-from').value, document.getElementById('pnl-to').value);
}
function resetPnlFilter() {
  document.getElementById('pnl-from').value = '';
  document.getElementById('pnl-to').value = '';
  renderPnlReport();
}
function setPnlPreset(from, to) {
  document.getElementById('pnl-from').value = from;
  document.getElementById('pnl-to').value = to;
  renderPnlReport(from, to);
}

// ==========================================
// CURRENCY SWITCHER
// ==========================================
function changeCurrency(currency) {
  currentCurrency = currency;
  const data = appData[currency];

  document.getElementById('profile-currency').textContent = `${currency} (${data.symbol})`;
  document.querySelectorAll('.curr-label').forEach(el => el.textContent = currency);

  updateAccountMetricsUI(0);
  resetTxnFilter();
  resetStmtFilter();
  resetPnlFilter();
  renderOpenPositions();
}

// Sidebar Tabs Switch
function openTab(tabId, btnElement) {
  document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  if (btnElement) btnElement.classList.add('active');

  if (tabId === 'tab-chart') {
    setTimeout(() => {
      chart.applyOptions({
        width: chartContainer.clientWidth,
        height: chartContainer.clientHeight,
      });
    }, 20);
  }
}

function openProfileTab() {
  openTab('tab-profile', document.getElementById('nav-profile'));
}

// ==========================================
// 3 LIVE INDICES / PAIRS + REAL-TIME TICKING
// ==========================================
const chartContainer = document.getElementById('chart-container');

const chart = LightweightCharts.createChart(chartContainer, {
  layout: {
    background: { color: '#131722' },
    textColor: '#d1d4dc',
  },
  grid: {
    vertLines: { color: '#1f2937' },
    horzLines: { color: '#1f2937' },
  },
  crosshair: {
    mode: LightweightCharts.CrosshairMode.Normal,
  },
  timeScale: {
    borderColor: '#2a2e39',
    timeVisible: true,
    secondsVisible: false,
  },
  rightPriceScale: {
    borderColor: '#2a2e39',
  },
});

function generateLongHistory(startPrice, volatility, decimals) {
  const data = [];
  let price = startPrice;
  let time = Math.floor(Date.now() / 1000) - 75 * 60;

  for (let i = 0; i < 75; i++) {
    const open = price;
    const change = (Math.random() - 0.48) * volatility;
    const close = +(open + change).toFixed(decimals);
    const high = +(Math.max(open, close) + Math.random() * (volatility * 0.6)).toFixed(decimals);
    const low = +(Math.min(open, close) - Math.random() * (volatility * 0.6)).toFixed(decimals);

    data.push({ time, open, high, low, close });
    price = close;
    time += 60;
  }
  return data;
}

const marketSymbols = {
  XAUUSD: {
    label: 'XAU/USD',
    decimals: 2,
    volatility: 2.4,
    spreadVal: 0.12,
    spreadText: '0.12',
    pipMultiplier: 100,
    data: generateLongHistory(2642.50, 2.4, 2)
  },
  EURUSD: {
    label: 'EUR/USD',
    decimals: 4,
    volatility: 0.0014,
    spreadVal: 0.0002,
    spreadText: '0.2 pips',
    pipMultiplier: 100000,
    data: generateLongHistory(1.0845, 0.0014, 4)
  },
  NAS100: {
    label: 'NAS100',
    decimals: 2,
    volatility: 28.5,
    spreadVal: 1.10,
    spreadText: '1.10',
    pipMultiplier: 20,
    data: generateLongHistory(21420.00, 28.5, 2)
  }
};

let activeSymbol = 'XAUUSD';
let activeChartType = 'candlestick';
let currentSeries = null;

function updateOrderPanelPrices() {
  const symObj = marketSymbols[activeSymbol];
  const last = symObj.data[symObj.data.length - 1];
  const ask = last.close;
  const bid = +(ask - symObj.spreadVal).toFixed(symObj.decimals);

  const sellEl = document.getElementById('sell-btn-price');
  const buyEl = document.getElementById('buy-btn-price');
  if (sellEl) sellEl.textContent = bid.toFixed(symObj.decimals);
  if (buyEl) buyEl.textContent = ask.toFixed(symObj.decimals);
}

function renderChartSeries() {
  if (currentSeries) {
    chart.removeSeries(currentSeries);
  }

  const symObj = marketSymbols[activeSymbol];
  const candles = symObj.data;

  document.getElementById('pair-title').textContent = symObj.label;
  const orderTitle = document.getElementById('order-symbol-title');
  if (orderTitle) orderTitle.textContent = symObj.label;

  document.getElementById('live-spread').textContent = symObj.spreadText;
  const lastCandle = candles[candles.length - 1];
  document.getElementById('live-price').textContent = lastCandle.close.toFixed(symObj.decimals);
  updateOrderPanelPrices();

  const priceFormat = {
    type: 'price',
    precision: symObj.decimals,
    minMove: symObj.decimals === 4 ? 0.0001 : 0.01,
  };

  if (activeChartType === 'candlestick') {
    currentSeries = chart.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
      priceFormat,
    });
    currentSeries.setData(candles);
  } 
  else if (activeChartType === 'line') {
    currentSeries = chart.addLineSeries({
      color: '#2962ff',
      lineWidth: 2,
      priceFormat,
    });
    currentSeries.setData(candles.map(c => ({ time: c.time, value: c.close })));
  } 
  else if (activeChartType === 'bar') {
    currentSeries = chart.addBarSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      priceFormat,
    });
    currentSeries.setData(candles);
  }

  chart.timeScale().fitContent();
}

function switchSymbol(symKey) {
  activeSymbol = symKey;
  document.querySelectorAll('[id^="sym-"]').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`sym-${symKey}`).classList.add('active');
  document.getElementById('order-sl').value = '';
  document.getElementById('order-tp').value = '';
  renderChartSeries();
}

function switchChart(type) {
  activeChartType = type;
  document.getElementById('btn-candle').classList.remove('active');
  document.getElementById('btn-line').classList.remove('active');
  document.getElementById('btn-bar').classList.remove('active');

  if (type === 'candlestick') document.getElementById('btn-candle').classList.add('active');
  if (type === 'line') document.getElementById('btn-line').classList.add('active');
  if (type === 'bar') document.getElementById('btn-bar').classList.add('active');

  renderChartSeries();
}

// ==========================================
// BUY / SELL ORDER EXECUTION & OPEN POSITIONS
// ==========================================
let openPositions = [];
let ticketCounter = 6201;

function adjustLot(delta) {
  const input = document.getElementById('order-lot');
  let val = parseFloat(input.value) || 0.10;
  val = Math.max(0.01, +(val + delta).toFixed(2));
  input.value = val.toFixed(2);
}

function setLot(val) {
  document.getElementById('order-lot').value = val.toFixed(2);
}

function placeOrder(side) {
  const symObj = marketSymbols[activeSymbol];
  const last = symObj.data[symObj.data.length - 1];
  const lot = parseFloat(document.getElementById('order-lot').value) || 0.10;
  const sl = document.getElementById('order-sl').value || '-';
  const tp = document.getElementById('order-tp').value || '-';

  const entryPrice = side === 'BUY'
    ? last.close
    : +(last.close - symObj.spreadVal).toFixed(symObj.decimals);

  const pos = {
    ticket: `#${ticketCounter++}`,
    symKey: activeSymbol,
    symbol: symObj.label,
    side,
    lot,
    entryPrice,
    sl,
    tp,
    livePnl: 0
  };

  openPositions.unshift(pos);
  renderOpenPositions();

  const toast = document.getElementById('order-feedback');
  toast.style.color = side === 'BUY' ? '#26a69a' : '#ef5350';
  toast.textContent = `${side} ${lot.toFixed(2)} ${symObj.label} @ ${entryPrice.toFixed(symObj.decimals)}`;
  setTimeout(() => { toast.textContent = ''; }, 3000);
}

function closePosition(ticketId) {
  const idx = openPositions.findIndex(p => p.ticket === ticketId);
  if (idx === -1) return;

  const pos = openPositions[idx];
  const symObj = marketSymbols[pos.symKey];
  const last = symObj.data[symObj.data.length - 1];
  const closePrice = last.close;

  const now = new Date();
  const rawDate = now.toISOString().split('T')[0];
  const datetime = now.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }) +
    ' • ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  appData[currentCurrency].statements.push({
    ticket: pos.ticket,
    rawDate,
    datetime,
    symbol: pos.symbol,
    order: pos.side,
    lot: pos.lot.toFixed(2),
    open: pos.entryPrice.toFixed(symObj.decimals),
    close: closePrice.toFixed(symObj.decimals),
    pnl: +(pos.livePnl.toFixed(2))
  });

  appData[currentCurrency].balanceNum = +(appData[currentCurrency].balanceNum + pos.livePnl).toFixed(2);
  openPositions.splice(idx, 1);

  updateAccountMetricsUI(0);
  renderOpenPositions();
  resetStmtFilter();
  resetPnlFilter();
}

function renderOpenPositions() {
  const countEl = document.getElementById('open-pos-count');
  if (countEl) countEl.textContent = openPositions.length;
  const tbody = document.getElementById('open-positions-tbody');
  if (!tbody) return;

  if (openPositions.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#868993;">Koi active trade nahi hai. Buy/Sell order lagayein.</td></tr>`;
    document.getElementById('floating-pnl-text').textContent = `Floating P&L: ${formatMoney(0, currentCurrency)}`;
    document.getElementById('floating-pnl-text').className = '';
    updateAccountMetricsUI(0);
    return;
  }

  let totalFloating = 0;

  tbody.innerHTML = openPositions.map(p => {
    const symObj = marketSymbols[p.symKey];
    const currentPrice = symObj.data[symObj.data.length - 1].close;
    const diff = p.side === 'BUY' ? (currentPrice - p.entryPrice) : (p.entryPrice - currentPrice);
    const usdPnl = diff * p.lot * symObj.pipMultiplier;
    p.livePnl = currentCurrency === 'INR' ? usdPnl * 84.85 : usdPnl;
    totalFloating += p.livePnl;

    const isPos = p.livePnl >= 0;
    return `
      <tr>
        <td>${p.ticket}</td>
        <td><strong>${p.symbol}</strong></td>
        <td><span class="${p.side === 'BUY' ? 'badge-green' : 'badge-red'}">${p.side}</span></td>
        <td>${p.lot.toFixed(2)}</td>
        <td>${p.entryPrice.toFixed(symObj.decimals)}</td>
        <td>${currentPrice.toFixed(symObj.decimals)}</td>
        <td>${p.sl} / ${p.tp}</td>
        <td class="${isPos ? 'green' : 'red'}"><strong>${isPos ? '+' : ''}${formatMoney(p.livePnl, currentCurrency)}</strong></td>
        <td><button class="btn-close-pos" onclick="closePosition('${p.ticket}')">Close</button></td>
      </tr>
    `;
  }).join('');

  const floatEl = document.getElementById('floating-pnl-text');
  floatEl.textContent = `Floating P&L: ${totalFloating > 0 ? '+' : ''}${formatMoney(totalFloating, currentCurrency)}`;
  floatEl.className = totalFloating >= 0 ? 'green' : 'red';
  updateAccountMetricsUI(totalFloating);
}

// ==========================================
// REAL-TIME LIVE TICK ENGINE
// ==========================================
let tickCounter = 0;
setInterval(() => {
  tickCounter++;

  Object.keys(marketSymbols).forEach(key => {
    const sym = marketSymbols[key];
    const candles = sym.data;
    const last = candles[candles.length - 1];

    if (tickCounter % 12 === 0) {
      const newOpen = last.close;
      candles.push({
        time: last.time + 60,
        open: newOpen,
        high: newOpen,
        low: newOpen,
        close: newOpen
      });
    } else {
      const move = (Math.random() - 0.5) * (sym.volatility * 0.45);
      const nextClose = +(last.close + move).toFixed(sym.decimals);
      last.close = nextClose;
      if (nextClose > last.high) last.high = nextClose;
      if (nextClose < last.low) last.low = nextClose;
    }
  });

  if (currentSeries) {
    const activeSymObj = marketSymbols[activeSymbol];
    const latest = activeSymObj.data[activeSymObj.data.length - 1];

    if (activeChartType === 'line') {
      currentSeries.update({ time: latest.time, value: latest.close });
    } else {
      currentSeries.update(latest);
    }

    const priceBadge = document.getElementById('live-price');
    priceBadge.textContent = latest.close.toFixed(activeSymObj.decimals);
    if (latest.close >= latest.open) {
      priceBadge.style.background = 'rgba(38, 166, 154, 0.2)';
      priceBadge.style.color = '#26a69a';
    } else {
      priceBadge.style.background = 'rgba(239, 83, 80, 0.2)';
      priceBadge.style.color = '#ef5350';
    }

    updateOrderPanelPrices();
    if (openPositions.length > 0) {
      renderOpenPositions();
    }
  }
}, 900);

// Initial Load
changeCurrency('INR');
renderChartSeries();

window.addEventListener('resize', () => {
  chart.applyOptions({
    width: chartContainer.clientWidth,
    height: chartContainer.clientHeight,
  });
});