// mobile.js — адаптив «Сибирского кликера» под мобильные устройства.
// Внедряет <style id="mobileStyles"> и вешает класс mobile-mode на body.

(function () {
    'use strict';

    const BREAKPOINT = 768;

    function isMobileDevice() {
        const ua = navigator.userAgent || '';
        const byUA = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
        const byWidth = window.innerWidth <= BREAKPOINT;
        return byUA || byWidth;
    }

    function injectStyles() {
        if (document.getElementById('mobileStyles')) return;

        const style = document.createElement('style');
        style.id = 'mobileStyles';
        style.textContent = `
/* ===== Сибирский кликер: мобильный режим ===== */
body.mobile-mode {
    -webkit-text-size-adjust: 100%;
    overflow-x: hidden;
}

body.mobile-mode * {
    box-sizing: border-box;
}

/* Отступы и шрифты */
body.mobile-mode h1 { font-size: 1.4rem; margin: 8px 0; }
body.mobile-mode h2 { font-size: 1.2rem; margin: 6px 0; }
body.mobile-mode h3 { font-size: 1.05rem; margin: 6px 0; }
body.mobile-mode p, body.mobile-mode label { font-size: 0.95rem; }

/* Кнопки и поля — удобные для пальца */
body.mobile-mode button,
body.mobile-mode .btn,
body.mobile-mode input[type="button"],
body.mobile-mode input[type="submit"],
body.mobile-mode select,
body.mobile-mode input[type="text"],
body.mobile-mode input[type="number"],
body.mobile-mode input[type="password"],
body.mobile-mode input[type="file"],
body.mobile-mode textarea {
    min-height: 44px;
    min-width: 44px;
    font-size: 16px; /* чтобы iOS не зумил при фокусе */
    padding: 10px 12px;
}

/* Магазин и панели — на всю ширину, вертикальная прокрутка */
body.mobile-mode .shop,
body.mobile-mode .shop-panel,
body.mobile-mode .panel,
body.mobile-mode .tabs,
body.mobile-mode .tab-content,
body.mobile-mode #shop,
body.mobile-mode #shopPanel,
body.mobile-mode [class*="panel"],
body.mobile-mode [class*="shop"] {
    width: 100% !important;
    max-width: 100% !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
}

/* Перетаскиваемые панели не вылезают за экран */
body.mobile-mode [draggable="true"],
body.mobile-mode .draggable,
body.mobile-mode .draggable-panel,
body.mobile-mode .floating-panel {
    position: static !important;
    left: auto !important;
    top: auto !important;
    right: auto !important;
    bottom: auto !important;
    transform: none !important;
    width: 100% !important;
    max-width: 100% !important;
    margin: 8px 0 !important;
}

/* Кнопка клика — крупная, по центру, не перекрывается */
body.mobile-mode #clickButton,
body.mobile-mode #clickBtn,
body.mobile-mode .click-button,
body.mobile-mode .click-btn,
body.mobile-mode [class*="click"][class*="button"],
body.mobile-mode [class*="click"][class*="btn"] {
    display: block;
    width: 80vw !important;
    height: 80vw !important;
    max-width: 320px;
    max-height: 320px;
    min-width: 180px;
    min-height: 180px;
    margin: 16px auto !important;
    border-radius: 50% !important;
    font-size: 1.2rem !important;
    position: relative !important;
    z-index: 5;
}

/* Вкладки магазина — горизонтальный скролл */
body.mobile-mode .shop-tabs,
body.mobile-mode .tabs,
body.mobile-mode .tab-buttons,
body.mobile-mode [class*="tab"][class*="list"] {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    -webkit-overflow-scrolling: touch;
    white-space: nowrap;
    gap: 8px;
    padding-bottom: 4px;
}

body.mobile-mode .shop-tabs > *,
body.mobile-mode .tabs > *,
body.mobile-mode .tab-buttons > *,
body.mobile-mode [class*="tab"][class*="list"] > * {
    flex: 0 0 auto;
    white-space: nowrap;
}

/* Модальные окна — на весь экран с отступами */
body.mobile-mode .modal,
body.mobile-mode .popup,
body.mobile-mode .dialog,
body.mobile-mode [class*="modal"],
body.mobile-mode [class*="popup"],
body.mobile-mode [class*="dialog"] {
    position: fixed !important;
    inset: 0 !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100vw !important;
    max-width: 100vw !important;
    height: 100vh !important;
    max-height: 100vh !important;
    margin: 0 !important;
    padding: 16px !important;
    border-radius: 0 !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch;
    z-index: 9999;
}

/* Отключаем hover-эффекты, чтобы не залипали на тач-экранах */
body.mobile-mode *:hover {
    transition: none !important;
    transform: none !important;
    box-shadow: inherit;
}

/* Убираем возможные фиксированные перекрытия */
body.mobile-mode .fixed,
body.mobile-mode [style*="position: fixed"] {
    position: static !important;
}

/* Общий контейнер */
body.mobile-mode .container,
body.mobile-mode .main,
body.mobile-mode #app,
body.mobile-mode #game {
    width: 100% !important;
    max-width: 100% !important;
    padding: 8px !important;
    margin: 0 !important;
}

/* Меню (index.html) — кнопки на всю ширину */
body.mobile-mode .menu button,
body.mobile-mode .menu .btn,
body.mobile-mode .main-menu button,
body.mobile-mode .main-menu .btn {
    width: 100% !important;
    display: block;
    margin: 8px 0 !important;
}

/* Скроллбары потоньше */
body.mobile-mode ::-webkit-scrollbar { width: 6px; height: 6px; }
body.mobile-mode ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.25); border-radius: 3px; }
        `;
        document.head.appendChild(style);
    }

    function applyMode() {
        const mobile = isMobileDevice();
        document.body.classList.toggle('mobile-mode', mobile);
    }

    function init() {
        injectStyles();
        applyMode();

        let resizeTimer = null;
        function onResize() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(applyMode, 100);
        }

        window.addEventListener('resize', onResize);
        window.addEventListener('orientationchange', onResize);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();