// ============================================================
// bundles.js — «Сибирский кликер»: бесплатные наборы (комплекты)
// Всё внутри одного файла: логика, разметка, стили.
// Подключение: <script src="bundles.js"></script> перед </body>
//              в game.html и settings.html.
// ============================================================
(function () {
  'use strict';

  // ---------- Определения наборов ----------
  // Все наборы бесплатные. Доступ: unlockedBundles в localStorage.
  // Каждый набор применяет: тему (theme), рамку (frameStyle + frameColor),
  // эффект клика (clickEffect), скин шахтёра (minerCustomization).

  var BUNDLES = [
    {
      id: 'snow',
      name: 'Снежный',
      desc: 'Зимняя сказка: белая рамка, снежинки и лёгкая стужа.',
      theme: 'light',
      frameStyle: 'color',
      frameColor: '#e3f2fd',
      clickEffect: 'snow',
      minerCustomization: { clothes: '#e3f2fd', pick: 'diamond', cosmetic: 'helmet' },
      unlock: { type: 'free' } // доступен сразу
    },
    {
      id: 'fire',
      name: 'Огненный',
      desc: 'Пламя и лава: горящая рамка, искры и шахтёр-кузнец.',
      theme: 'red',
      frameStyle: 'lava',
      frameColor: '#ff5722',
      clickEffect: 'lava',
      minerCustomization: { clothes: '#8b3a3a', pick: 'gold', cosmetic: 'helmet' },
      unlock: { type: 'free' }
    },
    {
      id: 'cosmos',
      name: 'Космический',
      desc: 'Звёзды и тёмная материя: синяя рамка, звёздный эффект и шахтёр-космонавт.',
      theme: 'cosmos',
      frameStyle: 'electric',
      frameColor: '#7c4dff',
      clickEffect: 'stars',
      minerCustomization: { clothes: '#12122a', pick: 'diamond', cosmetic: 'helmet' },
      unlock: { type: 'free' }
    },
    {
      id: 'retro',
      name: 'Ретро',
      desc: 'Ностальгия по пикселям: сепия, ретро-рамка и пиксельный шахтёр.',
      theme: 'retro',
      frameStyle: 'color',
      frameColor: '#d4a017',
      clickEffect: 'pixels',
      minerCustomization: { clothes: '#5a4a30', pick: 'wood', cosmetic: 'hat' },
      unlock: { type: 'free' }
    },
    {
      id: 'gold',
      name: 'Золотой',
      desc: 'Богатство и блеск: золотая рамка, монетки и шахтёр-золотоискатель.',
      theme: 'gold',
      frameStyle: 'sparks',
      frameColor: '#ffd700',
      clickEffect: 'coins',
      minerCustomization: { clothes: '#b8860b', pick: 'gold', cosmetic: 'hat' },
      unlock: { type: 'free' }
    }
  ];

  // ---------- Ключи localStorage ----------
  var KEY_UNLOCKED = 'unlockedBundles';
  var KEY_SELECTED = 'selectedBundle';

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

  // ---------- Состояние ----------
  var state = {
    unlocked: loadUnlocked(),
    selected: localStorage.getItem(KEY_SELECTED) || '',
    panelOpen: false
  };

  function loadUnlocked() {
    var arr = lsGet(KEY_UNLOCKED, null);
    if (!Array.isArray(arr)) arr = [];
    // Все наборы бесплатные — открываем все автоматически.
    BUNDLES.forEach(function (b) {
      if (arr.indexOf(b.id) === -1) arr.push(b.id);
    });
    lsSet(KEY_UNLOCKED, arr);
    return arr;
  }

  function saveUnlocked(arr) { lsSet(KEY_UNLOCKED, arr); }

  function isUnlocked(id) {
    return state.unlocked.indexOf(id) !== -1;
  }

  // ---------- Утилиты ----------
  function showToast(msg) {
    if (typeof window.showToast === 'function') {
      try { window.showToast(msg); return; } catch (e) {}
    }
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
    t.style.fontFamily = 'sans-serif';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3000);
  }

  // ---------- Применение набора ----------
  // Набор меняет theme, frameStyle, frameColor, clickEffect и minerCustomization.
  // После изменения — перезаписываем соответствующие ключи localStorage и
  // вызываем функции ядра, если они доступны.
  function applyBundle(bundleId) {
    var b = BUNDLES.find(function (x) { return x.id === bundleId; });
    if (!b) return;
    if (!isUnlocked(b.id)) { showToast('Набор заблокирован'); return; }

    // Тема
    localStorage.setItem('theme', b.theme);
    try { if (typeof window.applyTheme === 'function') window.applyTheme(b.theme); } catch (e) {}

    // Рамка
    localStorage.setItem('frameStyle', b.frameStyle);
    localStorage.setItem('frameColor', b.frameColor);
    try { if (typeof window.applyFrame === 'function') window.applyFrame(); } catch (e) {}

    // Эффект клика
    localStorage.setItem('clickEffect', b.clickEffect);

    // Кастомизация шахтёра
    try {
      localStorage.setItem('minerCustomization', JSON.stringify(b.minerCustomization));
    } catch (e) {}

    // Обновляем UI-контролы, если они есть на странице
    try {
      var themeSelect = document.getElementById('themeSelect');
      if (themeSelect) themeSelect.value = b.theme;
      var frameStyleSelect = document.getElementById('frameStyleSelect');
      if (frameStyleSelect) frameStyleSelect.value = b.frameStyle;
      var frameColorInput = document.getElementById('frameColorInput');
      if (frameColorInput) frameColorInput.value = b.frameColor;
      var clickEffectSelect = document.getElementById('clickEffectSelect');
      if (clickEffectSelect) clickEffectSelect.value = b.clickEffect;
      var minerClothesInput = document.getElementById('minerClothesInput');
      if (minerClothesInput) minerClothesInput.value = b.minerCustomization.clothes;
      var minerPickSelect = document.getElementById('minerPickSelect');
      if (minerPickSelect) minerPickSelect.value = b.minerCustomization.pick;
      var minerCosmeticSelect = document.getElementById('minerCosmeticSelect');
      if (minerCosmeticSelect) minerCosmeticSelect.value = b.minerCustomization.cosmetic;
    } catch (e) {}

    // Обновляем шахтёров
    try { if (typeof window.startMiners === 'function') window.startMiners(); } catch (e) {}

    // Сохраняем выбранный набор и перерисовываем панель
    state.selected = b.id;
    localStorage.setItem(KEY_SELECTED, b.id);
    try { if (typeof window.saveGame === 'function') window.saveGame(); } catch (e) {}
    try { if (typeof window.scheduleUIUpdate === 'function') window.scheduleUIUpdate(); } catch (e) {}

    showToast('Набор «' + b.name + '» применён');
    renderPanel();
  }

  // ---------- Стили ----------
  function injectStyles() {
    if (document.getElementById('bundlesStyles')) return;
    var style = document.createElement('style');
    style.id = 'bundlesStyles';
    style.textContent = [
      '.bndBlock {',
      '  margin-top: 12px;',
      '  padding-top: 10px;',
      '  border-top: 1px solid var(--border-soft, #333);',
      '}',
      '.bndTitle {',
      '  font-size: 14px;',
      '  color: var(--text-dim, #b0b0b0);',
      '  margin-bottom: 6px;',
      '}',
      '.bndList {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 6px;',
      '}',
      '.bndCard {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  padding: 8px 10px;',
      '  background: var(--panel-alt, #2a2a2a);',
      '  border: 1px solid var(--border, #444);',
      '  border-radius: 6px;',
      '}',
      '.bndCard.selected {',
      '  border-color: var(--success-border, #4caf50);',
      '  background: #1f3a1f;',
      '}',
      '.bndCard.disabled { opacity: 0.5; }',
      '.bndEmoji { font-size: 22px; width: 30px; text-align: center; }',
      '.bndInfo { flex: 1; min-width: 0; }',
      '.bndName { font-size: 14px; font-weight: bold; color: var(--text, #e0e0e0); }',
      '.bndDesc { font-size: 11px; color: var(--text-muted, #a8a8a8); margin-top: 2px; }',
      '.bndApply {',
      '  font-size: 12px;',
      '  padding: 6px 10px;',
      '  cursor: pointer;',
      '  background: var(--panel-alt, #2a2a2a);',
      '  color: var(--text, #e0e0e0);',
      '  border: 1px solid var(--border, #444);',
      '  border-radius: 4px;',
      '}',
      '.bndApply:hover:not(:disabled) { background: var(--panel-hover, #3a3a3a); }',
      '.bndApply:disabled { cursor: not-allowed; opacity: 0.45; }',
      '.bndApply.active {',
      '  background: var(--success-bg, #2e5c2e);',
      '  border-color: var(--success-border, #4caf50);',
      '  color: var(--success-text, #e0ffe0);',
      '  font-weight: bold;',
      '}',
      '.bndHint { font-size: 11px; color: var(--text-muted, #a8a8a8); margin-top: 6px; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ---------- Разметка блока «Наборы» ----------
  var block = null;

  function getTargetPanel() {
  return document.getElementById('bundlesPanel');
}
  function buildUI() {
    var target = getTargetPanel();
    if (!target) return;
    injectStyles();
    if (document.getElementById('bndBlock')) return;

    block = document.createElement('div');
    block.id = 'bndBlock';
    block.className = 'bndBlock';

    var title = document.createElement('div');
    title.className = 'bndTitle';
    title.textContent = 'Наборы (бесплатные)';
    block.appendChild(title);

    var list = document.createElement('div');
    list.id = 'bndList';
    list.className = 'bndList';
    block.appendChild(list);

    var hint = document.createElement('div');
    hint.className = 'bndHint';
    hint.textContent = 'Набор применяет тему, рамку, эффект клика и скин шахтёра сразу. Все наборы бесплатные.';
    block.appendChild(hint);

    var hint = document.createElement('div');
    hint.className = 'bndHint';
    hint.textContent = 'если идёт ивент то вид игры может выглядить плохо.';
    block.appendChild(hint);

    target.appendChild(block);
    renderPanel();
  }

  function renderPanel() {
    var list = document.getElementById('bndList');
    if (!list) return;
    list.innerHTML = '';
    BUNDLES.forEach(function (b) {
      var unlocked = isUnlocked(b.id);
      var selected = state.selected === b.id;

      var card = document.createElement('div');
      card.className = 'bndCard' + (selected ? ' selected' : '') + (unlocked ? '' : ' disabled');

      var emoji = document.createElement('div');
      emoji.className = 'bndEmoji';
      emoji.textContent = getEmoji(b.id);

      var info = document.createElement('div');
      info.className = 'bndInfo';
      var name = document.createElement('div');
      name.className = 'bndName';
      name.textContent = b.name;
      var desc = document.createElement('div');
      desc.className = 'bndDesc';
      desc.textContent = b.desc;
      info.appendChild(name);
      info.appendChild(desc);

      var btn = document.createElement('button');
      btn.className = 'bndApply' + (selected ? ' active' : '');
      btn.textContent = selected ? 'Выбран' : (unlocked ? 'Применить' : 'Недоступно');
      btn.disabled = !unlocked;
      btn.addEventListener('click', function () {
        applyBundle(b.id);
      });

      card.appendChild(emoji);
      card.appendChild(info);
      card.appendChild(btn);
      list.appendChild(card);
    });
  }

  function getEmoji(id) {
    switch (id) {
      case 'snow': return '❄️';
      case 'fire': return '🔥';
      case 'cosmos': return '🌌';
      case 'retro': return '🕹️';
      case 'gold': return '💰';
      default: return '🎨';
    }
  }

  // ---------- Подсветка выбранного набора при загрузке ----------
  function markSelectedOnLoad() {
    // Если selectedBundle есть и он валиден — он уже применён.
    // Если нет — просто ничего не делаем.
  }

  // ---------- Применение выбранного набора при загрузке ----------
  // Чтобы при загрузке game.html/settings.html выбранный набор визуально
  // соответствовал теме/рамке/эффекту, которые уже сохранены.
  function syncSelectedOnLoad() {
    if (state.selected) {
      var b = BUNDLES.find(function (x) { return x.id === state.selected; });
      if (b) {
        // Просто выставляем значения UI-контролов, если они есть,
        // чтобы они соответствовали сохранённым настройкам.
        try {
          var themeSelect = document.getElementById('themeSelect');
          if (themeSelect) themeSelect.value = b.theme;
          var frameStyleSelect = document.getElementById('frameStyleSelect');
          if (frameStyleSelect) frameStyleSelect.value = b.frameStyle;
          var frameColorInput = document.getElementById('frameColorInput');
          if (frameColorInput) frameColorInput.value = b.frameColor;
          var clickEffectSelect = document.getElementById('clickEffectSelect');
          if (clickEffectSelect) clickEffectSelect.value = b.clickEffect;
        } catch (e) {}
      }
    }
  }

  // ---------- Запуск ----------
  function start() {
    // Все наборы бесплатные — открываем все сразу. 
    BUNDLES.forEach(function (b) {
      if (state.unlocked.indexOf(b.id) === -1) state.unlocked.push(b.id);
    });
    saveUnlocked(state.unlocked);

    // Строим UI, если есть панель
    buildUI();

    // Синхронизируем выбранный набор с UI
    syncSelectedOnLoad();
    markSelectedOnLoad();
    renderPanel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // Экспорт для отладки
  window.bundles = {
    list: BUNDLES,
    apply: applyBundle,
    isUnlocked: isUnlocked,
    state: state
  };
})();