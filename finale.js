// ============================================================
// finale.js — финальное событие «Сибирского кликера»
// Порог: 7 квинтиллионов рублей (7e18).
// Всё внутри одного файла: логика, стили, разметка модального окна.
// ============================================================
(function () {
  'use strict';

  var THRESHOLD = 7e18;               // 7 квинтиллионов рублей
  var STORAGE_CLICK_KEY = 'clicks';   // ключ, куда script.js сохраняет рубли
  var STORAGE_FLAG_KEY = 'finaleShown';

  var finaleAlreadyShown = false;
  var modal = null;

  // ---------- Стили (встраиваются один раз) ----------
  function injectStyles() {
    if (document.getElementById('finaleStyles')) return;
    var style = document.createElement('style');
    style.id = 'finaleStyles';
    style.textContent = [
      '#finaleBackdrop {',
      '  position: fixed; inset: 0;',
      '  background: rgba(0,0,0,0.6);',
      '  display: none;',
      '  align-items: center;',
      '  justify-content: center;',
      '  z-index: 5000;',
      '  padding: 20px;',
      '  box-sizing: border-box;',
      '}',
      '#finaleBackdrop.show { display: flex; }',
      '#finaleModal {',
      '  background: #1e1e1e;',
      '  color: #e0e0e0;',
      '  border: 2px solid #555;',
      '  border-radius: 12px;',
      '  max-width: 560px;',
      '  width: 100%;',
      '  padding: 28px 26px 22px 26px;',
      '  box-shadow: 0 12px 48px rgba(0,0,0,0.9);',
      '  text-align: left;',
      '  font-family: sans-serif;',
      '  animation: finaleIn 0.45s ease-out;',
      '}',
      '@keyframes finaleIn {',
      '  from { opacity: 0; transform: translateY(18px) scale(0.97); }',
      '  to   { opacity: 1; transform: translateY(0) scale(1); }',
      '}',
      '#finaleTitle {',
      '  font-size: 22px;',
      '  font-weight: bold;',
      '  color: #ffd54f;',
      '  margin: 0 0 14px 0;',
      '  text-align: center;',
      '}',
      '#finaleText {',
      '  font-size: 16px;',
      '  line-height: 1.6;',
      '  margin: 0 0 18px 0;',
      '}',
      '#finaleText p { margin: 0 0 10px 0; }',
      '#finaleBtn {',
      '  display: block;',
      '  width: 100%;',
      '  font-size: 17px;',
      '  font-weight: bold;',
      '  padding: 12px 18px;',
      '  cursor: pointer;',
      '  background: #2e5c2e;',
      '  color: #e0ffe0;',
      '  border: 2px solid #4caf50;',
      '  border-radius: 6px;',
      '  transition: background 0.15s ease;',
      '}',
      '#finaleBtn:hover { background: #3a6e3a; }',
      '#finaleBtn:active { transform: scale(0.98); }',
      '#finaleHint {',
      '  font-size: 12px;',
      '  color: #a8a8a8;',
      '  text-align: center;',
      '  margin-top: 10px;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ---------- Разметка модального окна ----------
  function buildModal() {
    if (modal) return modal;

    injectStyles();

    var backdrop = document.createElement('div');
    backdrop.id = 'finaleBackdrop';

    var box = document.createElement('div');
    box.id = 'finaleModal';

    var title = document.createElement('div');
    title.id = 'finaleTitle';
    title.textContent = 'Финал';

    var text = document.createElement('div');
    text.id = 'finaleText';
    text.innerHTML = [
      '<p>Ты заработал всё, что мог. Ты заработал многое.</p>',
      '<p>Но одна загадка осталась нерешённой. Откуда эта кнопка? Зачем она? Почему она оказалась именно здесь?</p>',
      '<p>И почему нашёл её именно ты, а не кто-то другой?</p>',
      '<p>Вопросов много, ответов мало. Но всё будет.</p>'
    ].join('');

    var btn = document.createElement('button');
    btn.id = 'finaleBtn';
    btn.textContent = 'Продолжить';
    btn.addEventListener('click', function () {
      backdrop.classList.remove('show');
    });

    var hint = document.createElement('div');
    hint.id = 'finaleHint';
    hint.textContent = 'Игра продолжается — но история этого городка уже изменилась.';

    box.appendChild(title);
    box.appendChild(text);
    box.appendChild(btn);
    box.appendChild(hint);
    backdrop.appendChild(box);

    // Закрытие по клику вне окна
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) backdrop.classList.remove('show');
    });
    // Закрытие по Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('show')) {
        backdrop.classList.remove('show');
      }
    });

    document.body.appendChild(backdrop);
    modal = backdrop;
    return modal;
  }

  // ---------- Озвучка ----------
  function playFinalVoice() {
    try {
      var audio = new Audio('final_voice.mp3');
      audio.volume = 0.7;
      var p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () { /* файла нет или автоплей запрещён — молча */ });
      }
    } catch (e) { /* игнорируем */ }
  }

  // ---------- Показ финала ----------
  function showFinale() {
    if (finaleAlreadyShown) return;
    if (localStorage.getItem(STORAGE_FLAG_KEY) === '1') {
      finaleAlreadyShown = true;
      return;
    }
    finaleAlreadyShown = true;
    try { localStorage.setItem(STORAGE_FLAG_KEY, '1'); } catch (e) {}

    var m = buildModal();
    m.classList.add('show');
    playFinalVoice();

    // На всякий случай: если script.js в момент финала ещё не сохранил
    // clicks в localStorage, но держит их в переменной — синхронизируем.
    try {
      if (typeof window.clicks === 'number') {
        localStorage.setItem(STORAGE_CLICK_KEY, String(Math.floor(window.clicks)));
      }
    } catch (e) {}
  }

  // ---------- Проверка порога ----------
  function checkBalance() {
    var raw = localStorage.getItem(STORAGE_CLICK_KEY);
    var balance = Number(raw);
    if (isFinite(balance) && balance >= THRESHOLD) {
      showFinale();
    }
  }

  // ---------- Запуск ----------
  function start() {
    // Если флаг уже стоит — ничего не делаем
    if (localStorage.getItem(STORAGE_FLAG_KEY) === '1') {
      finaleAlreadyShown = true;
      return;
    }
    checkBalance();
    // Проверяем раз в секунду
    setInterval(checkBalance, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();