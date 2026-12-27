// ============================================================
// events.js — «Сибирский кликер»: новогодний ивент (25 дек – 7 янв)
// Всё внутри одного файла: логика, стили, разметка.
// Подключение: <script src="events.js"></script> перед </body> в game.html
// ============================================================
(function () {
  'use strict';

  // ---------- Проверка даты ----------
  function isNewYearPeriod() {
    var d = new Date();
    var m = d.getMonth(); // 0 = январь, 11 = декабрь
    var day = d.getDate();
    // 25–31 декабря
    if (m === 11 && day >= 25) return true;
    // 1–7 января
    if (m === 0 && day <= 7) return true;
    return false;
  }

  if (!isNewYearPeriod()) return;

  // ---------- Утилиты ----------
  var KEY_GIFT_DATE = 'newYearGiftDate';

  function getClicks() {
    return (typeof window.clicks === 'number') ? window.clicks : 0;
  }
  function setClicks(v) {
    window.clicks = Math.max(0, v);
    try { if (typeof window.saveGame === 'function') window.saveGame(); } catch (e) {}
    try { if (typeof window.scheduleUIUpdate === 'function') window.scheduleUIUpdate(); } catch (e) {}
  }

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return y + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }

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
    t.style.fontFamily = 'sans-serif';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3000);
  }

  // ---------- Стили ----------
  function injectStyles() {
    if (document.getElementById('newYearStyles')) return;
    var style = document.createElement('style');
    style.id = 'newYearStyles';
    style.textContent = [
      'body.new-year-mode {',
      '  background:',
      '    radial-gradient(circle at 20% 0%, rgba(120,180,255,0.10) 0%, transparent 40%),',
      '    radial-gradient(circle at 80% 100%, rgba(255,120,180,0.10) 0%, transparent 40%),',
      '    #0e1420;',
      '}',
      'body.new-year-mode #menu {',
      '  background: #121a2a;',
      '  border-bottom: 1px solid #2a3a5a;',
      '}',
      'body.new-year-mode .side-panel,',
      'body.new-year-mode #shopPanel {',
      '  background: #141c2e;',
      '  border-color: #2a3a5a;',
      '}',
      'body.new-year-mode .panelHeader {',
      '  background: #141c2e;',
      '  color: #ffd54f;',
      '}',
      'body.new-year-mode #counter {',
      '  color: #e0f0ff;',
      '  text-shadow: 0 2px 8px rgba(120,180,255,0.5);',
      '}',
      'body.new-year-mode #clickBtn {',
      '  box-shadow: 0 0 18px rgba(255,213,79,0.35);',
      '}',
      /* Гирлянда вверху */
      '.ny-garland {',
      '  position: fixed; top: 0; left: 0; right: 0; height: 6px; z-index: 9998;',
      '  pointer-events: none;',
      '  background: linear-gradient(90deg,',
      '    #ff3b3b 0%, #ff3b3b 12.5%,',
      '    #ffd54f 12.5%, #ffd54f 25%,',
      '    #4caf50 25%, #4caf50 37.5%,',
      '    #2196f3 37.5%, #2196f3 50%,',
      '    #e91e63 50%, #e91e63 62.5%,',
      '    #ff3b3b 62.5%, #ff3b3b 75%,',
      '    #ffd54f 75%, #ffd54f 87.5%,',
      '    #4caf50 87.5%, #4caf50 100%);',
      '  animation: nyGarland 2.5s linear infinite;',
      '  background-size: 200% 100%;',
      '}',
      '@keyframes nyGarland {',
      '  from { background-position: 0 0; }',
      '  to   { background-position: 200% 0; }',
      '}',
      /* Снежинки */
      '.ny-snowflake {',
      '  position: fixed;',
      '  top: -20px;',
      '  pointer-events: none;',
      '  color: #e0f7ff;',
      '  z-index: 1;',
      '  font-size: 14px;',
      '  text-shadow: 0 0 6px rgba(200,230,255,0.8);',
      '  animation: nyFall linear forwards;',
      '}',
      '@keyframes nyFall {',
      '  0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }',
      '  100% { transform: translateY(110vh) rotate(360deg); opacity: 0.1; }',
      '}',
      /* Кнопка подарка */
      '#nyGiftBtn {',
      '  position: fixed;',
      '  right: 20px;',
      '  bottom: 20px;',
      '  z-index: 9997;',
      '  font-size: 16px;',
      '  font-weight: bold;',
      '  padding: 12px 18px;',
      '  cursor: pointer;',
      '  background: #2e5c2e;',
      '  color: #e0ffe0;',
      '  border: 2px solid #4caf50;',
      '  border-radius: 10px;',
      '  box-shadow: 0 0 20px rgba(76,175,80,0.6);',
      '  font-family: sans-serif;',
      '  animation: nyGiftPulse 1.8s ease-in-out infinite;',
      '}',
      '#nyGiftBtn:hover { background: #3a6e3a; }',
      '#nyGiftBtn:active { transform: scale(0.97); }',
      '#nyGiftBtn:disabled { cursor: not-allowed; opacity: 0.55; animation: none; }',
      '@keyframes nyGiftPulse {',
      '  0%, 100% { box-shadow: 0 0 12px rgba(76,175,80,0.5); }',
      '  50%      { box-shadow: 0 0 26px rgba(76,175,80,0.9); }',
      '}',
      /* Снежинки при клике */
      '.ny-click-flake {',
      '  position: fixed;',
      '  pointer-events: none;',
      '  z-index: 1500;',
      '  font-size: 14px;',
      '  color: #e0f7ff;',
      '  text-shadow: 0 0 6px rgba(200,230,255,0.8);',
      '  animation: nyClickFlake 0.9s ease-out forwards;',
      '}',
      '@keyframes nyClickFlake {',
      '  0%   { transform: translate(0, 0) rotate(0deg); opacity: 1; }',
      '  100% { transform: translate(var(--dx), var(--dy)) rotate(180deg); opacity: 0; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ---------- Включение режима ----------
  function enableNewYearMode() {
    injectStyles();
    document.body.classList.add('new-year-mode');

    // Гирлянда
    if (!document.querySelector('.ny-garland')) {
      var garland = document.createElement('div');
      garland.className = 'ny-garland';
      document.body.appendChild(garland);
    }

    // Приветствие
    setTimeout(function () {
      showToast('🎄 С Новым годом! 🎁');
    }, 700);

    // Подарок
    addGiftButton();

    // Снежинки при клике
    var clickBtn = document.getElementById('clickBtn');
    if (clickBtn) {
      clickBtn.addEventListener('click', function (e) {
        spawnClickFlakes(e);
      });
    }

    // Фоновые снежинки
    startBackgroundSnow();
  }

  // ---------- Снежинки при клике ----------
  var FLAKE_CHARS = ['❄', '❅', '❆', '✻', '✼'];

  function spawnClickFlakes(e) {
    var count = 4 + Math.floor(Math.random() * 3);
    for (var i = 0; i < count; i++) {
      var flake = document.createElement('div');
      flake.className = 'ny-click-flake';
      flake.textContent = FLAKE_CHARS[Math.floor(Math.random() * FLAKE_CHARS.length)];
      var x = (e && typeof e.clientX === 'number') ? e.clientX : (window.innerWidth / 2);
      var y = (e && typeof e.clientY === 'number') ? e.clientY : (window.innerHeight / 2);
      flake.style.left = (x - 8) + 'px';
      flake.style.top = (y - 8) + 'px';
      var dx = (Math.random() * 2 - 1) * 80;
      var dy = 40 + Math.random() * 80;
      flake.style.setProperty('--dx', dx + 'px');
      flake.style.setProperty('--dy', dy + 'px');
      flake.style.animationDuration = (600 + Math.random() * 500) + 'ms';
      document.body.appendChild(flake);
      setTimeout(function (f) { return function () { f.remove(); }; }(flake), 1200);
    }
  }

  // ---------- Фоновые снежинки ----------
  var snowInterval = null;
  function startBackgroundSnow() {
    if (snowInterval) clearInterval(snowInterval);
    snowInterval = setInterval(function () {
      if (document.hidden) return;
      var flake = document.createElement('div');
      flake.className = 'ny-snowflake';
      flake.textContent = FLAKE_CHARS[Math.floor(Math.random() * FLAKE_CHARS.length)];
      flake.style.left = Math.random() * window.innerWidth + 'px';
      flake.style.fontSize = (10 + Math.random() * 10) + 'px';
      var dur = 6 + Math.random() * 6;
      flake.style.animationDuration = dur + 's';
      document.body.appendChild(flake);
      setTimeout(function () { flake.remove(); }, (dur + 1) * 1000);
    }, 800);
  }

  // ---------- Подарок ----------
  function addGiftButton() {
    if (document.getElementById('nyGiftBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'nyGiftBtn';
    btn.textContent = '🎁 Забрать подарок';
    btn.addEventListener('click', claimGift);
    document.body.appendChild(btn);
    updateGiftButtonState();
  }

  function updateGiftButtonState() {
    var btn = document.getElementById('nyGiftBtn');
    if (!btn) return;
    var today = todayStr();
    var last = localStorage.getItem(KEY_GIFT_DATE) || '';
    if (last === today) {
      btn.disabled = true;
      btn.textContent = '🎁 Подарок уже получен';
    } else {
      btn.disabled = false;
      btn.textContent = '🎁 Забрать подарок';
    }
  }

  function claimGift() {
    var today = todayStr();
    var last = localStorage.getItem(KEY_GIFT_DATE) || '';
    if (last === today) {
      showToast('Подарок уже получен сегодня');
      updateGiftButtonState();
      return;
    }
    var bonus = 1000;
    setClicks(getClicks() + bonus);
    localStorage.setItem(KEY_GIFT_DATE, today);
    showToast('🎁 Подарок получен: +' + bonus + ' ₽');
    updateGiftButtonState();
  }

  // ---------- Запуск ----------
  function start() {
    enableNewYearMode();
    // Обновляем состояние кнопки раз в минуту (если наступил новый день)
    setInterval(updateGiftButtonState, 60000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // Экспорт для отладки
  window.newYearEvent = {
    isActive: isNewYearPeriod,
    claimGift: claimGift
  };
})();