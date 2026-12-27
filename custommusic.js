// ============================================================
// custommusic.js — «Сибирский кликер»: свой трек (MP3) с сохранением в IndexedDB
// Всё внутри одного файла: логика, разметка, стили.
// Подключение: <script src="custommusic.js"></script> перед </body> в game.html
// ============================================================
(function () {
  'use strict';

  // ---------- Константы IndexedDB ----------
  var DB_NAME = 'siberianClickerDB';
  var DB_VERSION = 1;
  var STORE_NAME = 'customMusic';
  var RECORD_KEY = 'track';

   // ---------- Ссылки на панель музыки (не обязательны для воспроизведения) ----------
  var musicPanel = document.getElementById('musicPanel') || document.getElementById('customPanel') || null;

  // ---------- Состояние ----------
  var customAudio = null;
  var customUrl = null;
  var customFileName = '';
  var customIsPlaying = false;
  var customFileType = 'audio/mpeg';
  var customBlob = null;

  // ---------- Утилиты ----------
  function getVolume() {
    if (typeof window.musicVolume === 'number') return window.musicVolume;
    var vs = document.getElementById('volumeSlider');
    if (vs) return Number(vs.value) || 0.5;
    return 0.5;
  }

  function isMusicEnabled() {
    // Если в проекте есть musicEnabled в localStorage — учитываем
    try {
      var raw = localStorage.getItem('musicEnabled');
      if (raw === null) return true;
      return raw !== 'false';
    } catch (e) { return true; }
  }

  function isSoundEnabled() {
    if (typeof window.soundEnabled === 'boolean') return window.soundEnabled;
    try {
      var raw = localStorage.getItem('soundEnabled');
      return raw !== 'false';
    } catch (e) { return true; }
  }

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

  // ---------- IndexedDB ----------
  function openDB() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB не поддерживается'));
        return;
      }
      var req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = function (e) { resolve(e.target.result); };
      req.onerror = function (e) { reject(e.target.error || new Error('Ошибка открытия IndexedDB')); };
    });
  }

  function dbSaveTrack(blob, fileName, fileType) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        var store = tx.objectStore(STORE_NAME);
        store.put({ blob: blob, name: fileName, type: fileType }, RECORD_KEY);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error || new Error('Ошибка записи')); };
        tx.onabort = function () { db.close(); reject(tx.error || new Error('Транзакция прервана')); };
      });
    });
  }

  function dbLoadTrack() {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var store = tx.objectStore(STORE_NAME);
        var req = store.get(RECORD_KEY);
        req.onsuccess = function () {
          db.close();
          resolve(req.result || null);
        };
        req.onerror = function () {
          db.close();
          reject(req.error || new Error('Ошибка чтения'));
        };
      });
    });
  }

  function dbRemoveTrack() {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        var store = tx.objectStore(STORE_NAME);
        store.delete(RECORD_KEY);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error || new Error('Ошибка удаления')); };
      });
    });
  }

  // ---------- Стили ----------
  function injectStyles() {
    if (document.getElementById('customMusicStyles')) return;
    var style = document.createElement('style');
    style.id = 'customMusicStyles';
    style.textContent = [
      '.cmBlock {',
      '  margin-top: 12px;',
      '  padding-top: 10px;',
      '  border-top: 1px solid var(--border-soft, #333);',
      '}',
      '.cmTitle {',
      '  font-size: 14px;',
      '  color: var(--text-dim, #b0b0b0);',
      '  margin-bottom: 6px;',
      '}',
      '.cmRow {',
      '  display: flex;',
      '  gap: 6px;',
      '  align-items: center;',
      '  flex-wrap: wrap;',
      '  margin: 6px 0;',
      '}',
      '.cmBtn {',
      '  font-size: 13px;',
      '  padding: 6px 10px;',
      '  cursor: pointer;',
      '  background: var(--panel-alt, #2a2a2a);',
      '  color: var(--text, #e0e0e0);',
      '  border: 1px solid var(--border, #444);',
      '  border-radius: 4px;',
      '}',
      '.cmBtn:hover:not(:disabled) { background: var(--panel-hover, #3a3a3a); }',
      '.cmBtn:disabled { cursor: not-allowed; opacity: 0.45; }',
      '.cmBtn.cmDanger {',
      '  background: #4a1f1f;',
      '  border-color: #8b3a3a;',
      '  color: #ffd0d0;',
      '}',
      '.cmBtn.cmDanger:hover:not(:disabled) { background: #6a2a2a; }',
      '.cmFileInfo {',
      '  font-size: 12px;',
      '  color: var(--text-muted, #a8a8a8);',
      '  margin: 4px 0;',
      '  word-break: break-all;',
      '}',
      '.cmHiddenFile { display: none; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ---------- Разметка блока «Свой трек» ----------
 function buildUI() {
    if (!musicPanel) return;           // нет панели — UI не строим, но музыка работает
    injectStyles();
    if (document.getElementById('cmBlock')) return;

    var block = document.createElement('div');
    block.id = 'cmBlock';
    block.className = 'cmBlock';

    var title = document.createElement('div');
    title.className = 'cmTitle';
    title.textContent = 'Свой трек (MP3)';
    block.appendChild(title);

    var fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.id = 'cmFileInput';
    fileInput.accept = 'audio/*';
    fileInput.className = 'cmHiddenFile';
    fileInput.addEventListener('change', onFileChosen);

    var uploadBtn = document.createElement('button');
    uploadBtn.id = 'cmUploadBtn';
    uploadBtn.className = 'cmBtn';
    uploadBtn.textContent = 'Загрузить свой трек';
    uploadBtn.addEventListener('click', function () { fileInput.click(); });

    var removeBtn = document.createElement('button');
    removeBtn.id = 'cmRemoveBtn';
    removeBtn.className = 'cmBtn cmDanger';
    removeBtn.textContent = 'Убрать свой трек';
    removeBtn.disabled = true;
    removeBtn.addEventListener('click', removeCustomTrack);

    var playBtn = document.createElement('button');
    playBtn.id = 'cmPlayBtn';
    playBtn.className = 'cmBtn';
    playBtn.textContent = 'Играть свой трек';
    playBtn.disabled = true;
    playBtn.addEventListener('click', togglePlay);

    var info = document.createElement('div');
    info.id = 'cmFileInfo';
    info.className = 'cmFileInfo';
    info.textContent = 'Файл не выбран';

    var row1 = document.createElement('div');
    row1.className = 'cmRow';
    row1.appendChild(uploadBtn);
    row1.appendChild(removeBtn);

    var row2 = document.createElement('div');
    row2.className = 'cmRow';
    row2.appendChild(playBtn);

    block.appendChild(fileInput);
    block.appendChild(row1);
    block.appendChild(row2);
    block.appendChild(info);

    musicPanel.appendChild(block);
  }

  // ---------- Выбор файла ----------
  function onFileChosen(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!/^audio\//.test(file.type) && !/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(file.name || '')) {
      showToast('Выберите аудиофайл');
      return;
    }
    loadCustomTrackFromFile(file, true);
  }

  // Загрузка трека из файла (с сохранением в IndexedDB)
  function loadCustomTrackFromFile(file, saveToDB) {
    try { if (typeof window.stopMusic === 'function') window.stopMusic(); } catch (e) {}

    // Освобождаем старый URL и аудио
    if (customUrl) {
      try { URL.revokeObjectURL(customUrl); } catch (e) {}
      customUrl = null;
    }
    if (customAudio) {
      try { customAudio.pause(); } catch (e) {}
      customAudio = null;
    }

    customFileName = file.name || 'свой трек';
    customFileType = file.type || 'audio/mpeg';
    customBlob = file;
    customUrl = URL.createObjectURL(file);
    customAudio = new Audio(customUrl);
    customAudio.loop = true;
    customAudio.volume = Math.max(0, Math.min(1, getVolume()));
    customIsPlaying = false;

    customAudio.addEventListener('ended', function () {
      customIsPlaying = false;
      updateUI();
    });

    updateUI();

    // Автовоспроизведение, если музыка включена
    if (isMusicEnabled() && isSoundEnabled()) {
      try {
        var p = customAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () { /* браузер может запретить автоплей без жеста */ });
        }
        customIsPlaying = true;
        updateUI();
      } catch (e) {}
    }

    if (saveToDB) {
      dbSaveTrack(file, customFileName, customFileType)
        .then(function () {
          showToast('Трек сохранён: ' + customFileName);
        })
        .catch(function () {
          showToast('Трек загружен, но не сохранён в память браузера');
        });
    }
  }

  // Загрузка трека из IndexedDB (при старте страницы)
  function loadCustomTrackFromDB() {
    return dbLoadTrack()
      .then(function (record) {
        if (!record || !record.blob) return;
        // Восстанавливаем File/Blob с именем и типом
        var blob = record.blob;
        if (blob instanceof Blob && record.name) {
          try {
            blob = new File([blob], record.name, { type: record.type || 'audio/mpeg' });
          } catch (e) {
            // File может быть недоступен в старых браузерах — используем Blob как есть
          }
        }
        customFileName = record.name || 'свой трек';
        customFileType = record.type || 'audio/mpeg';
        customBlob = blob;

        if (customUrl) {
          try { URL.revokeObjectURL(customUrl); } catch (e) {}
          customUrl = null;
        }
        if (customAudio) {
          try { customAudio.pause(); } catch (e) {}
          customAudio = null;
        }

        customUrl = URL.createObjectURL(blob);
        customAudio = new Audio(customUrl);
        customAudio.loop = true;
        customAudio.volume = Math.max(0, Math.min(1, getVolume()));
        customIsPlaying = false;

        customAudio.addEventListener('ended', function () {
          customIsPlaying = false;
          updateUI();
        });

        updateUI();

        // Если музыка включена — попробуем сразу запустить
        if (isMusicEnabled() && isSoundEnabled()) {
          try {
            var p = customAudio.play();
            if (p && typeof p.catch === 'function') {
              p.catch(function () { /* автоплей может быть заблокирован до жеста пользователя */ });
            }
            customIsPlaying = true;
            updateUI();
          } catch (e) {}
        }
      })
      .catch(function () { /* нет записи или IndexedDB недоступна — молча */ });
  }

  // ---------- Управление воспроизведением ----------
  function togglePlay() {
    if (!customAudio) return;
    if (customIsPlaying) {
      customAudio.pause();
      customIsPlaying = false;
    } else {
      try { if (typeof window.stopMusic === 'function') window.stopMusic(); } catch (e) {}
      customAudio.volume = Math.max(0, Math.min(1, getVolume()));
      var p = customAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          showToast('Не удалось воспроизвести трек');
        });
      }
      customIsPlaying = true;
    }
    updateUI();
  }

  function removeCustomTrack() {
    if (customAudio) {
      try { customAudio.pause(); } catch (e) {}
      customAudio = null;
    }
    if (customUrl) {
      try { URL.revokeObjectURL(customUrl); } catch (e) {}
      customUrl = null;
    }
    customFileName = '';
    customFileType = 'audio/mpeg';
    customBlob = null;
    customIsPlaying = false;

    var fi = document.getElementById('cmFileInput');
    if (fi) fi.value = '';

    updateUI();

    dbRemoveTrack()
      .then(function () {
        showToast('Свой трек убран из памяти браузера.');
      })
      .catch(function () {
        showToast('Свой трек убран (из памяти браузера не удалось удалить).');
      });
  }

  // ---------- Обновление UI ----------
  function updateUI() {
    var removeBtn = document.getElementById('cmRemoveBtn');
    var playBtn = document.getElementById('cmPlayBtn');
    var info = document.getElementById('cmFileInfo');

    if (removeBtn) removeBtn.disabled = !customAudio;
    if (playBtn) {
      playBtn.disabled = !customAudio;
      playBtn.textContent = customIsPlaying ? 'Пауза (свой трек)' : 'Играть свой трек';
    }
    if (info) {
      info.textContent = customAudio
        ? ('Трек: ' + customFileName + (customIsPlaying ? ' — играет' : ' — на паузе'))
        : 'Файл не выбран';
    }
  }

  // ---------- Синхронизация громкости ----------
  function hookVolume() {
    var vs = document.getElementById('volumeSlider');
    if (!vs) return;
    vs.addEventListener('input', function () {
      if (customAudio) {
        customAudio.volume = Math.max(0, Math.min(1, Number(vs.value) || 0.5));
      }
    });
  }

  // ---------- Пауза своего трека при выключении звука/старте встроенной музыки ----------
  function hookOtherMusic() {
    var playPauseBtn = document.getElementById('playPauseBtn');
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', function () {
        if (customIsPlaying && customAudio) {
          customAudio.pause();
          customIsPlaying = false;
          updateUI();
        }
      });
    }
    var soundBtn = document.getElementById('soundBtn');
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        if (!isSoundEnabled() && customAudio && customIsPlaying) {
          customAudio.pause();
          customIsPlaying = false;
          updateUI();
        }
      });
    }
  }

  // ---------- Запуск ----------
    function start() {
    // UI строим только если есть панель, но трек восстанавливаем всегда
    buildUI();
    hookVolume();
    hookOtherMusic();
    updateUI();
    loadCustomTrackFromDB();
    
        // Если браузер запретил автоплей до жеста — запустим при первом клике/касании
    function tryResumeOnFirstGesture() {
      if (!customAudio || customIsPlaying) return;
      if (!isMusicEnabled() || !isSoundEnabled()) return;
      try {
        var p = customAudio.play();
        if (p && typeof p.then === 'function') {
          p.then(function () {
            customIsPlaying = true;
            updateUI();
            document.removeEventListener('pointerdown', tryResumeOnFirstGesture);
            document.removeEventListener('keydown', tryResumeOnFirstGesture);
          }).catch(function () { /* всё ещё нельзя — ждём следующий жест */ });
        } else {
          customIsPlaying = true;
          updateUI();
        }
      } catch (e) {}
    }
    document.addEventListener('pointerdown', tryResumeOnFirstGesture, { once: false });
    document.addEventListener('keydown', tryResumeOnFirstGesture, { once: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // Экспорт для отладки
  window.customMusic = {
    load: function (file) { loadCustomTrackFromFile(file, true); },
    toggle: togglePlay,
    remove: removeCustomTrack,
    loadFromDB: loadCustomTrackFromDB
  };
})();