// ============================================================
// investments.js — «Сибирский кликер»: механика инвестиций
// Всё внутри одного файла: логика, разметка, стили.
// Подключение: <script src="investments.js"></script> перед </body> в game.html
// ============================================================
(function () {
  'use strict';

  // ---------- Ключи localStorage ----------
  var KEY_COMPANIES = 'investCompanies';   // объект состояний всех компаний
  var KEY_OWNED = 'investOwned';           // массив id выкупленных 100% компаний
  var KEY_ADS = 'investAds';               // { companyId: { own: N, blogers: N } }
  var KEY_TRENDS = 'investTrends';         // { active: { companyId: { until } } }
  var KEY_UPG = 'investUpgrades';          // { companyId: { upgradeId: level } }
  var KEY_STATS = 'investStats';           // { totalEarned, totalAdsSpent, trendsSeen }

  // ---------- Базовые определения компаний ----------
var BASE_COMPANIES = [
  // --- МЕЛКИЕ (100–1000 ₽) ---
  { id: 'elektronik_gt', name: 'Электроник GT', tier: 'small', basePrice: 120, volatility: 0.06, baseProfit: 14,  color: '#5b8def' },
  { id: 'grusha',        name: 'Груша',         tier: 'small', basePrice: 80,  volatility: 0.10, baseProfit: 9,   color: '#a5d6a7' },
  { id: 'megaset',       name: 'МегаСеть',      tier: 'small', basePrice: 200, volatility: 0.05, baseProfit: 24,  color: '#ffb74d' },
  { id: 'severtrans',    name: 'СеверТранс',    tier: 'small', basePrice: 150, volatility: 0.07, baseProfit: 18,  color: '#90a4ae' },
  { id: 'zarya',         name: 'Заря',          tier: 'small', basePrice: 100, volatility: 0.09, baseProfit: 12,  color: '#ef5350' },
  { id: 'kofeynya',      name: 'Кофейня',       tier: 'small', basePrice: 150, volatility: 0.08, baseProfit: 18,  color: '#bcaaa4' },
  { id: 'bystroed',      name: 'Быстроед',      tier: 'small', basePrice: 220, volatility: 0.12, baseProfit: 26,  color: '#ffcc80' },
  { id: 'kinolenta',     name: 'КиноЛента',     tier: 'small', basePrice: 350, volatility: 0.20, baseProfit: 42,  color: '#e57373' },
  { id: 'poiskovik',     name: 'Поисковик',     tier: 'small', basePrice: 900, volatility: 0.22, baseProfit: 108, color: '#81c784' },

  // --- КРУПНЫЕ (10 000–500 000 ₽) ---
  { id: 'iskra',         name: 'Искра',         tier: 'large', basePrice: 12000,  volatility: 0.35, baseProfit: 1440,  color: '#4dd0e1' },
  { id: 'megamarket',    name: 'МегаМаркет',    tier: 'large', basePrice: 45000,  volatility: 0.28, baseProfit: 5400,  color: '#ffb300' },
  { id: 'sung',          name: 'Сунг',          tier: 'large', basePrice: 90000,  volatility: 0.22, baseProfit: 10800, color: '#7986cb' },
  { id: 'videokart',     name: 'Видеокарт',     tier: 'large', basePrice: 180000, volatility: 0.30, baseProfit: 21600, color: '#a1887f' },

  // --- МЕГА (10 000 000–1 000 000 000 ₽) ---
  { id: 'gazoneft',      name: 'ГазоНефть',     tier: 'mega', basePrice: 25000000,   volatility: 0.08, baseProfit: 3000000,   color: '#ff8a65' },
  { id: 'rosteh',        name: 'РосТех',        tier: 'mega', basePrice: 60000000,   volatility: 0.20, baseProfit: 7200000,   color: '#64b5f6' },
  { id: 'aeroflot',      name: 'АэроФлот',      tier: 'mega', basePrice: 120000000,  volatility: 0.25, baseProfit: 14400000,  color: '#4fc3f7' },
  { id: 'severstal',     name: 'СеверСталь',    tier: 'mega', basePrice: 300000000,  volatility: 0.16, baseProfit: 36000000,  color: '#90a4ae' }
];

  // ---------- Улучшения компании (после выкупа 100%) ----------
  var UPGRADES = [
    { id: 'productivity', name: 'Производительность', baseCost: 200, costMult: 1.7, maxLevel: 10, desc: 'Прибыль компании +15% за уровень' },
    { id: 'efficiency',   name: 'Эффективность',      baseCost: 300, costMult: 1.8, maxLevel: 10, desc: 'Прибыль компании +20% за уровень' },
    { id: 'automation',   name: 'Автоматизация',      baseCost: 500, costMult: 2.0, maxLevel: 10, desc: 'Прибыль компании +30% за уровень' },
    { id: 'marketing',    name: 'Маркетинг',          baseCost: 400, costMult: 1.9, maxLevel: 10, desc: 'Цена доли и прибыль +10% за уровень' }
  ];

  // ---------- Утилиты localStorage ----------
  function lsGet(key, def) {
    try {
      var raw = localStorage.getItem(key);
      if (raw === null) return def;
      return JSON.parse(raw);
    } catch (e) { return def; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
function getBalance() {
  return Number(localStorage.getItem('clicks')) || 0;
}
function setBalance(v) {
  try { localStorage.setItem('clicks', String(v)); } catch (e) {}
  if (typeof window.clicks === 'number') window.clicks = v;
  try { if (typeof window.scheduleUIUpdate === 'function') window.scheduleUIUpdate(); } catch (e) {}
}
  // ---------- Вспомогательные ----------
  function now() { return Date.now(); }
  function round2(x) { return Math.round(x * 100) / 100; }
  function formatMoney(n) {
    if (n === null || n === undefined || !isFinite(n)) return '0 ₽';
    if (n < 1000) return Math.floor(n) + ' ₽';
    var suffixes = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
    var v = n, i = -1;
    while (v >= 1000 && i < suffixes.length - 1) { v /= 1000; i++; }
    return (Math.round(v * 10) / 10) + suffixes[i] + ' ₽';
  }
  // ---------- Состояние компаний ----------
  function loadCompanies() {
    var saved = lsGet(KEY_COMPANIES, null);
    if (!saved || typeof saved !== 'object') saved = {};
    var result = {};
    BASE_COMPANIES.forEach(function (base) {
      var s = saved[base.id] || {};
      result[base.id] = {
        id: base.id,
        name: base.name,
        price: (typeof s.price === 'number' && s.price > 0) ? s.price : base.basePrice,
        volatility: base.volatility,
        baseProfit: base.baseProfit,
        profit: (typeof s.profit === 'number') ? s.profit : base.baseProfit,
        color: base.color,
        // доля игрока 0..100
        sharePercent: (typeof s.sharePercent === 'number') ? s.sharePercent : 0,
        // сколько игрок вложил всего (для инфо)
        invested: (typeof s.invested === 'number') ? s.invested : 0
      };
    });
    return result;
  }

  function saveCompanies(companies) {
    lsSet(KEY_COMPANIES, companies);
  }

  function loadOwned() {
    var o = lsGet(KEY_OWNED, []);
    if (!Array.isArray(o)) o = [];
    return o;
  }
  function saveOwned(o) { lsSet(KEY_OWNED, o); }

  function loadAds() {
    var a = lsGet(KEY_ADS, {});
    if (typeof a !== 'object' || a === null) a = {};
    return a;
  }
  function saveAds(a) { lsSet(KEY_ADS, a); }

  function loadTrends() {
    var t = lsGet(KEY_TRENDS, { active: {} });
    if (!t || typeof t !== 'object') t = { active: {} };
    if (!t.active || typeof t.active !== 'object') t.active = {};
    return t;
  }
  function saveTrends(t) { lsSet(KEY_TRENDS, t); }

  function loadUpgrades() {
    var u = lsGet(KEY_UPG, {});
    if (typeof u !== 'object' || u === null) u = {};
    return u;
  }
  function saveUpgrades(u) { lsSet(KEY_UPG, u); }

  function loadStats() {
    var s = lsGet(KEY_STATS, { totalEarned: 0, totalAdsSpent: 0, trendsSeen: 0 });
    if (typeof s !== 'object' || s === null) s = { totalEarned: 0, totalAdsSpent: 0, trendsSeen: 0 };
    return s;
  }
  function saveStats(s) { lsSet(KEY_STATS, s); }

  var state = {
    companies: loadCompanies(),
    owned: loadOwned(),
    ads: loadAds(),
    trends: loadTrends(),
    upgrades: loadUpgrades(),
    stats: loadStats(),
    panelOpen: false,
    activeTab: 'companies',
    lastTick: now()
  };

  // ---------- Эффективные множители ----------
  function getUpgradeLevel(companyId, upgradeId) {
    if (!state.upgrades[companyId]) return 0;
    return state.upgrades[companyId][upgradeId] || 0;
  }

  function getUpgradeCost(companyId, upg) {
    var lvl = getUpgradeLevel(companyId, upg.id);
    return Math.round(upg.baseCost * Math.pow(upg.costMult, lvl));
  }

  function getCompanyProfitMultiplier(companyId) {
    var mult = 1;
    UPGRADES.forEach(function (u) {
      var lvl = getUpgradeLevel(companyId, u.id);
      if (u.id === 'productivity') mult *= Math.pow(1.15, lvl);
      if (u.id === 'efficiency')   mult *= Math.pow(1.20, lvl);
      if (u.id === 'automation')   mult *= Math.pow(1.30, lvl);
      if (u.id === 'marketing')    mult *= Math.pow(1.10, lvl);
    });
    return mult;
  }

  function getCompanyPriceMultiplier(companyId) {
    var lvl = getUpgradeLevel(companyId, 'marketing');
    return Math.pow(1.10, lvl);
  }

  // ---------- Тренды ----------
  function isTrendActive(companyId) {
    var t = state.trends.active[companyId];
    return !!(t && t.until > now());
  }

  function applyTrend(companyId) {
    var comp = state.companies[companyId];
    if (!comp) return;
    var duration = (2 + Math.random() * 3) * 60 * 1000; // 2–5 минут
    state.trends.active[companyId] = { until: now() + duration };
    // Эффект тренда: цена +30%, прибыль +30% на время
    comp.price = round2(comp.price * 1.3);
    comp.profit = round2(comp.profit * 1.3);
    state.stats.trendsSeen = (state.stats.trendsSeen || 0) + 1;
    saveCompanies(state.companies);
    saveTrends(state.trends);
    saveStats(state.stats);
    showToast('Тренд: ' + comp.name + ' взлетела!');
    renderPanel();
  }

  function endTrend(companyId) {
    delete state.trends.active[companyId];
    saveTrends(state.trends);
    renderPanel();
  }

  // ---------- Тик раз в 4 секунды: рынок ----------
  var marketInterval = null;
  function marketTick() {
    Object.keys(state.companies).forEach(function (id) {
      var comp = state.companies[id];
      // Небольшая случайная волатильность
      var change = (Math.random() * 2 - 1) * comp.volatility;
      comp.price = round2(Math.max(1, comp.price * (1 + change)));
      // Прибыль немного следует за ценой
      comp.profit = round2(Math.max(0.1, comp.baseProfit * (comp.price / (BASE_COMPANIES.find(function (b) { return b.id === id; }).basePrice || 1)) * getCompanyProfitMultiplier(id)));
    });
    // Окончание трендов
    Object.keys(state.trends.active).forEach(function (id) {
      if (state.trends.active[id].until <= now()) endTrend(id);
    });
    saveCompanies(state.companies);
    renderPanel();
  }

  // ---------- Случайный тренд раз в 3–6 минут ----------
  var trendInterval = null;
  function scheduleTrend() {
    if (trendInterval) clearTimeout(trendInterval);
    var delay = (3 + Math.random() * 3) * 60 * 1000;
    trendInterval = setTimeout(function () {
      var ids = Object.keys(state.companies);
      if (ids.length === 0) { scheduleTrend(); return; }
      // Шанс, что тренд выпадет на выкупленную компанию, выше,
      // если в неё вложено много рекламы.
      var weighted = [];
      ids.forEach(function (id) {
        var ads = state.ads[id] || { own: 0, blogers: 0 };
        var w = 1 + (ads.own || 0) + (ads.blogers || 0) * 3;
        if (state.owned.indexOf(id) !== -1) w *= 1.5;
        weighted.push({ id: id, w: w });
      });
      var totalW = weighted.reduce(function (s, x) { return s + x.w; }, 0);
      var r = Math.random() * totalW;
      var acc = 0;
      var chosen = weighted[0].id;
      for (var i = 0; i < weighted.length; i++) {
        acc += weighted[i].w;
        if (r < acc) { chosen = weighted[i].id; break; }
      }
      applyTrend(chosen);
      scheduleTrend();
    }, delay);
  }

  // ---------- Реклама ----------
  function buyOwnAd(companyId) {
    var cost = Math.round(200 + (state.ads[companyId] && state.ads[companyId].own ? state.ads[companyId].own : 0) * 150);
    if (getBalance() < cost) { showToast('Не хватает рублей на рекламу (' + formatMoney(cost) + ')'); return; }
    setBalance(getBalance() - cost);
    if (!state.ads[companyId]) state.ads[companyId] = { own: 0, blogers: 0 };
    state.ads[companyId].own = (state.ads[companyId].own || 0) + 1;
    state.stats.totalAdsSpent = (state.stats.totalAdsSpent || 0) + cost;
    // Эффект: прибыль +10% за рекламу (постоянно, до конца)
    var comp = state.companies[companyId];
    comp.profit = round2(comp.profit * 1.10);
    saveCompanies(state.companies);
    saveAds(state.ads);
    saveStats(state.stats);
    showToast('Реклама «' + comp.name + '» куплена. Прибыль +10%.');
    renderPanel();
  }

  function buyBlogersAd(companyId) {
    var cost = Math.round(1000 + (state.ads[companyId] && state.ads[companyId].blogers ? state.ads[companyId].blogers : 0) * 800);
    if (getBalance() < cost) { showToast('Не хватает рублей на рекламу у блогеров (' + formatMoney(cost) + ')'); return; }
    setBalance(getBalance() - cost);
    if (!state.ads[companyId]) state.ads[companyId] = { own: 0, blogers: 0 };
    state.ads[companyId].blogers = (state.ads[companyId].blogers || 0) + 1;
    state.stats.totalAdsSpent = (state.stats.totalAdsSpent || 0) + cost;
    // Эффект: прибыль +25%
    var comp = state.companies[companyId];
    comp.profit = round2(comp.profit * 1.25);
    saveCompanies(state.companies);
    saveAds(state.ads);
    saveStats(state.stats);
    showToast('Реклама у блогеров «' + comp.name + '» куплена. Прибыль +25%.');
    renderPanel();
  }

  // ---------- Инвестиции ----------
  function invest(companyId, amount) {
    amount = Math.floor(Number(amount));
    if (!isFinite(amount) || amount < 1) { showToast('Минимальная сумма — 1 ₽'); return; }
    if (getBalance() < amount) { showToast('Недостаточно рублей'); return; }
    var comp = state.companies[companyId];
    if (!comp) return;
    if (comp.sharePercent >= 100) { showToast('Компания уже полностью ваша'); return; }

    // Цена одной доли (100% = цена компании). Если уже есть доля — докупаем недостающее.
    var fullCost = comp.price * getCompanyPriceMultiplier(companyId);
    var remainingValue = fullCost * (1 - comp.sharePercent / 100);
    var spent = Math.min(amount, remainingValue);
    if (spent < 1) { showToast('Недостаточно для покупки доли'); return; }

    setBalance(getBalance() - spent);
    comp.invested = (comp.invested || 0) + spent;
    var deltaPercent = (spent / fullCost) * 100;
    comp.sharePercent = Math.min(100, round2(comp.sharePercent + deltaPercent));

    saveCompanies(state.companies);
    showToast('Инвестировано ' + formatMoney(spent) + ' в «' + comp.name + '». Ваша доля: ' + comp.sharePercent.toFixed(1) + '%');
    renderPanel();
  }

  function buyFullControl(companyId) {
    var comp = state.companies[companyId];
    if (!comp) return;
    if (comp.sharePercent >= 100) { showToast('Компания уже ваша'); return; }
    var fullCost = comp.price * getCompanyPriceMultiplier(companyId);
    var remainingValue = fullCost * (1 - comp.sharePercent / 100);
    if (getBalance() < remainingValue) { showToast('Не хватает ' + formatMoney(remainingValue - getBalance())); return; }
    setBalance(getBalance() - remainingValue);
    comp.sharePercent = 100;
    comp.invested = (comp.invested || 0) + remainingValue;
    if (state.owned.indexOf(companyId) === -1) state.owned.push(companyId);
    saveCompanies(state.companies);
    saveOwned(state.owned);
    showToast('Компания «' + comp.name + '» полностью выкуплена!');
    renderPanel();
  }

  // ---------- Доход от компаний ----------
  var incomeInterval = null;
  function incomeTick() {
    var owned = state.owned;
    if (owned.length === 0) return;
    var total = 0;
    owned.forEach(function (id) {
      var comp = state.companies[id];
      if (!comp) return;
      // 25% от прибыли компании
      total += comp.profit * 0.25;
    });
    if (total > 0) {
      setBalance(getBalance() + total);
      state.stats.totalEarned = (state.stats.totalEarned || 0) + total;
      saveStats(state.stats);
    }
  }

  // ---------- Тост ----------
  function showToast(msg) {
    if (typeof window.showToast === 'function') {
      try { window.showToast(msg); return; } catch (e) {}
    }
    // fallback — простой тост
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.position = 'fixed';
    t.style.left = '50%';
    t.style.bottom = '40px';
    t.style.transform = 'translateX(-50%)';
    t.style.background = '#1f3a1f';
    t.style.color = '#e0ffe0';
    t.style.border = '2px solid #4caf50';
    t.style.padding = '10px 18px';
    t.style.borderRadius = '8px';
    t.style.zIndex = '9999';
    t.style.fontSize = '14px';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2500);
  }

  // ---------- Стили ----------
  function injectStyles() {
    if (document.getElementById('investStyles')) return;
    var style = document.createElement('style');
    style.id = 'investStyles';
    style.textContent = [
      '#investPanel {',
      '  right: 10px; top: 70px; width: 380px; max-height: 75vh;',
      '}',
      '#investPanel .panelHeader { color: #ffd54f; }',
      '.investTabs { display: flex; gap: 4px; margin-bottom: 10px; }',
      '.investTab { flex: 1; font-size: 12px; padding: 6px 4px; cursor: pointer; background: #2a2a2a; color: #e0e0e0; border: 1px solid #444; border-radius: 4px; }',
      '.investTab.active { background: #2e5c2e; border-color: #4caf50; color: #e0ffe0; font-weight: bold; }',
      '.investCompany { background: #252525; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin: 8px 0; }',
      '.investCompany.owned { border-color: #4caf50; background: #1f3a1f; }',
      '.investCompany.trending { border-color: #ffd54f; box-shadow: 0 0 12px rgba(255,213,79,0.4); }',
      '.investCompanyTitle { font-size: 15px; font-weight: bold; color: #e0e0e0; margin-bottom: 4px; }',
      '.investCompanyInfo { font-size: 12px; color: #b0b0b0; margin: 2px 0; }',
      '.investCompanyInfo b { color: #ffd54f; }',
      '.investBarWrap { height: 8px; background: #151515; border: 1px solid #333; border-radius: 4px; margin: 6px 0; overflow: hidden; }',
      '.investBar { height: 100%; background: #4caf50; transition: width 0.3s ease; }',
      '.investButtons { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }',
      '.investButtons button { flex: 1; min-width: 70px; font-size: 12px; padding: 5px 6px; cursor: pointer; background: #2a2a2a; color: #e0e0e0; border: 1px solid #444; border-radius: 4px; }',
      '.investButtons button:hover:not(:disabled) { background: #3a3a3a; }',
      '.investButtons button:disabled { cursor: not-allowed; opacity: 0.45; }',
      '.investButtons button.buy { background: #1f3a1f; border-color: #4caf50; color: #e0ffe0; }',
      '.investButtons button.own { background: #2e5c2e; border-color: #4caf50; color: #e0ffe0; font-weight: bold; }',
      '.investButtons button.ad { background: #3a1f1f; border-color: #b04a4a; color: #ffd0d0; }',
      '.investInput { width: 100%; box-sizing: border-box; font-size: 13px; padding: 4px 6px; margin-top: 4px; background: #2a2a2a; color: #e0e0e0; border: 1px solid #444; border-radius: 4px; }',
      '.investUpgradeRow { display: flex; justify-content: space-between; align-items: center; padding: 4px 0; font-size: 12px; color: #b0b0b0; }',
      '.investUpgradeRow b { color: #e0e0e0; }',
      '.investHint { font-size: 11px; color: #a8a8a8; margin-top: 6px; }',
      '.investStatsRow { display: flex; justify-content: space-between; font-size: 12px; color: #b0b0b0; padding: 3px 0; border-bottom: 1px solid #333; }',
      '.investStatsRow b { color: #ffd54f; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ---------- Разметка панели ----------
  var panel = null;

  function buildPanel() {
    if (panel) return panel;
    injectStyles();

    panel = document.createElement('div');
    panel.id = 'investPanel';
    panel.className = 'side-panel';
    panel.style.display = 'none';

    var header = document.createElement('div');
    header.className = 'panelHeader';
    header.innerHTML = 'Инвестиции <button class="panelClose" data-close="investPanel">×</button>';
    panel.appendChild(header);

    var tabs = document.createElement('div');
    tabs.className = 'investTabs';
    tabs.innerHTML =
      '<button class="investTab active" data-itab="companies">Компании</button>' +
      '<button class="investTab" data-itab="owned">Мои</button>' +
      '<button class="investTab" data-itab="stats">Статистика</button>';
    panel.appendChild(tabs);

    var content = document.createElement('div');
    content.id = 'investContent';
    panel.appendChild(content);

    document.body.appendChild(panel);

    // Обработчики вкладок
    tabs.querySelectorAll('.investTab').forEach(function (t) {
      t.addEventListener('click', function () {
        state.activeTab = t.getAttribute('data-itab');
        tabs.querySelectorAll('.investTab').forEach(function (x) { x.classList.toggle('active', x === t); });
        renderPanel();
      });
    });

    // Закрытие
    var closeBtn = header.querySelector('.panelClose');
    if (closeBtn) closeBtn.addEventListener('click', function () { closePanel(); });
    return panel;
  }

  function openPanel() {
    var p = buildPanel();
    p.style.display = 'block';
    state.panelOpen = true;
    renderPanel();
  }
  function closePanel() {
    if (panel) panel.style.display = 'none';
    state.panelOpen = false;
  }
  function togglePanel() {
    if (state.panelOpen) closePanel(); else openPanel();
  }

  // ---------- Кнопка «Инвестиции» в меню ----------
  function addMenuButton() {
    var menu = document.getElementById('menu');
    if (!menu) return;
    if (document.getElementById('investBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'investBtn';
    btn.className = 'menuButton';
    btn.textContent = 'Инвестиции';
    btn.addEventListener('click', function () { togglePanel(); });
    menu.appendChild(btn);
  }

  // ---------- Вкладка «Инвестиции» в магазине ----------
  function addShopTab() {
    var shopTabs = document.getElementById('shopTabs');
    if (!shopTabs) return;
    if (document.querySelector('.shopTab[data-tab="tabInvest"]')) return;
    var tab = document.createElement('button');
    tab.className = 'shopTab';
    tab.setAttribute('data-tab', 'tabInvest');
    tab.textContent = 'Инвестиции';
    tab.addEventListener('click', function () {
      document.querySelectorAll('.shopTab').forEach(function (x) { x.classList.remove('active'); });
      document.querySelectorAll('.shopTabContent').forEach(function (c) { c.classList.remove('active'); });
      tab.classList.add('active');
      var content = document.getElementById('tabInvest');
      if (content) content.classList.add('active');
      renderShopInvestTab();
    });
    shopTabs.appendChild(tab);

    var shopPanel = document.getElementById('shopPanel');
    if (!shopPanel) return;
    var tabContent = document.createElement('div');
    tabContent.id = 'tabInvest';
    tabContent.className = 'shopTabContent';
    shopPanel.appendChild(tabContent);
    renderShopInvestTab();
  }

  function renderShopInvestTab() {
    var content = document.getElementById('tabInvest');
    if (!content) return;
    if (state.owned.length === 0) {
      content.innerHTML = '<div class="investHint" style="padding:10px;text-align:center;">Купите 100% доли хотя бы одной компании, чтобы открыть инвестиции.</div>';
      return;
    }
    var html = '';
    state.owned.forEach(function (id) {
      var comp = state.companies[id];
      if (!comp) return;
      html += '<div class="investCompany owned">';
      html += '<div class="investCompanyTitle">' + comp.name + ' — под контролем</div>';
      html += '<div class="investCompanyInfo">Прибыль: <b>' + formatMoney(comp.profit) + '</b> • Цена доли: <b>' + formatMoney(comp.price) + '</b></div>';
      html += '<div class="investCompanyInfo">Ваша прибыль (25%): <b>' + formatMoney(comp.profit * 0.25) + '</b></div>';
      html += '<div class="investButtons">';
      html += '<button data-act="ownAd" data-cid="' + id + '" class="ad">Реклама своя</button>';
      html += '<button data-act="blogersAd" data-cid="' + id + '" class="ad">Реклама у блогеров</button>';
      html += '</div>';
      // Улучшения
      html += '<div style="margin-top:8px;font-size:12px;color:#ffd54f;">Улучшения:</div>';
      UPGRADES.forEach(function (u) {
        var lvl = getUpgradeLevel(id, u.id);
        var cost = getUpgradeCost(id, u);
        var maxed = lvl >= u.maxLevel;
        html += '<div class="investUpgradeRow">';
        html += '<span>' + u.name + ' (ур. ' + lvl + '/' + u.maxLevel + ') — ' + u.desc + '</span>';
        html += '<button data-act="upg" data-cid="' + id + '" data-uid="' + u.id + '" ' + (maxed ? 'disabled' : '') + '>' + (maxed ? 'Макс' : formatMoney(cost)) + '</button>';
        html += '</div>';
      });
      html += '</div>';
    });
    content.innerHTML = html;
    content.querySelectorAll('button[data-act]').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-act');
        var cid = b.getAttribute('data-cid');
        if (act === 'ownAd') buyOwnAd(cid);
        else if (act === 'blogersAd') buyBlogersAd(cid);
        else if (act === 'upg') {
          var uid = b.getAttribute('data-uid');
          var upg = UPGRADES.find(function (u) { return u.id === uid; });
          if (upg) buyUpgrade(cid, upg);
        }
      });
    });
  }

  function buyUpgrade(companyId, upg) {
    var lvl = getUpgradeLevel(companyId, upg.id);
    if (lvl >= upg.maxLevel) return;
    var cost = getUpgradeCost(companyId, upg);
    if (getBalance() < cost) { showToast('Не хватает рублей на улучшение'); return; }
    setBalance(getBalance() - cost);
    if (!state.upgrades[companyId]) state.upgrades[companyId] = {};
    state.upgrades[companyId][upg.id] = lvl + 1;
    // Прибыль пересчитывается с учётом множителей при следующем тике
    saveUpgrades(state.upgrades);
    showToast('Улучшение «' + upg.name + '» куплено');
    renderPanel();
    renderShopInvestTab();
  }

  // ---------- Рендер панели ----------
  function renderPanel() {
    if (!state.panelOpen || !panel) return;
    var content = document.getElementById('investContent');
    if (!content) return;

    if (state.activeTab === 'companies') {
      var html = '';
      BASE_COMPANIES.forEach(function (base) {
        var comp = state.companies[base.id];
        if (!comp) return;
        var owned = state.owned.indexOf(base.id) !== -1;
        var trending = isTrendActive(base.id);
        var ads = state.ads[base.id] || { own: 0, blogers: 0 };
        html += '<div class="investCompany' + (owned ? ' owned' : '') + (trending ? ' trending' : '') + '">';
        html += '<div class="investCompanyTitle">' + comp.name + (owned ? ' — ваш контроль' : '') + (trending ? ' 🔥 Тренд' : '') + '</div>';
        html += '<div class="investCompanyInfo">Цена доли: <b>' + formatMoney(comp.price) + '</b> • Прибыль: <b>' + formatMoney(comp.profit) + '</b></div>';
        html += '<div class="investCompanyInfo">Ваша доля: <b>' + comp.sharePercent.toFixed(1) + '%</b></div>';
        html += '<div class="investBarWrap"><div class="investBar" style="width:' + comp.sharePercent + '%"></div></div>';
        html += '<div class="investCompanyInfo">Реклама: своя ' + (ads.own || 0) + ', блогеры ' + (ads.blogers || 0) + '</div>';
        html += '<input class="investInput" type="number" min="1" step="1" placeholder="Сумма, ₽" data-cid="' + base.id + '">';
        html += '<div class="investButtons">';
        html += '<button data-act="invest" data-cid="' + base.id + '" class="buy">Вложить</button>';
        html += '<button data-act="full" data-cid="' + base.id + '" class="own">Выкупить 100%</button>';
        html += '</div>';
        html += '</div>';
      });
      content.innerHTML = html;
      content.querySelectorAll('button[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var cid = b.getAttribute('data-cid');
          var act = b.getAttribute('data-act');
          if (act === 'invest') {
            var input = content.querySelector('input[data-cid="' + cid + '"]');
            if (input) invest(cid, input.value);
          } else if (act === 'full') {
            buyFullControl(cid);
          }
        });
      });
    } else if (state.activeTab === 'owned') {
      if (state.owned.length === 0) {
        content.innerHTML = '<div class="investHint">Вы ещё не выкупили ни одну компанию. Купите 100% доли в разделе «Компании».</div>';
      } else {
        var html2 = '';
        state.owned.forEach(function (id) {
          var comp = state.companies[id];
          if (!comp) return;
          html2 += '<div class="investCompany owned">';
          html2 += '<div class="investCompanyTitle">' + comp.name + '</div>';
          html2 += '<div class="investCompanyInfo">Прибыль: <b>' + formatMoney(comp.profit) + '</b></div>';
          html2 += '<div class="investCompanyInfo">Ваша прибыль (25%): <b>' + formatMoney(comp.profit * 0.25) + '</b></div>';
          html2 += '<div class="investButtons">';
          html2 += '<button data-act="ownAd" data-cid="' + id + '" class="ad">Реклама своя</button>';
          html2 += '<button data-act="blogersAd" data-cid="' + id + '" class="ad">Реклама у блогеров</button>';
          html2 += '</div>';
          html2 += '</div>';
        });
        content.innerHTML = html2;
        content.querySelectorAll('button[data-act]').forEach(function (b) {
          b.addEventListener('click', function () {
            var act = b.getAttribute('data-act');
            var cid = b.getAttribute('data-cid');
            if (act === 'ownAd') buyOwnAd(cid);
            else if (act === 'blogersAd') buyBlogersAd(cid);
          });
        });
      }
    } else if (state.activeTab === 'stats') {
      var s = state.stats;
      content.innerHTML =
        '<div class="investStatsRow">Всего заработано с компаний: <b>' + formatMoney(s.totalEarned || 0) + '</b></div>' +
        '<div class="investStatsRow">Потрачено на рекламу: <b>' + formatMoney(s.totalAdsSpent || 0) + '</b></div>' +
        '<div class="investStatsRow">Трендов увидено: <b>' + (s.trendsSeen || 0) + '</b></div>' +
        '<div class="investHint">Тренды случаются раз в 3–6 минут. Если тренд на вашей компании — прибыль растёт.</div>';
    }
  }

  // ---------- Запуск ----------
  function start() {
    addMenuButton();
    addShopTab();

    // Рынок — раз в 4 секунды
    if (marketInterval) clearInterval(marketInterval);
    marketInterval = setInterval(marketTick, 4000);

    // Доход от компаний — раз в секунду
    if (incomeInterval) clearInterval(incomeInterval);
    incomeInterval = setInterval(incomeTick, 1000);

    // Тренды — раз в 3–6 минут
    scheduleTrend();

    // Первичный рендер вкладки магазина
    renderShopInvestTab();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // Экспорт для отладки / возможного использования извне
  window.investments = {
    open: openPanel,
    close: closePanel,
    toggle: togglePanel,
    state: state,
    invest: invest,
    buyFullControl: buyFullControl,
    buyOwnAd: buyOwnAd,
    buyBlogersAd: buyBlogersAd,
    buyUpgrade: buyUpgrade
  };
})();