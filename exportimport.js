// exportimport.js — экспорт/импорт сохранения «Сибирского кликера»
// Формат: Base64 от UTF-8 JSON вида { "__meta": {...}, "data": { ключ: значение, ... } }

(function () {
    'use strict';

    // ---------- Утилиты кодирования (UTF-8-safe Base64) ----------
    function utf8ToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        let binary = '';
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
        }
        return btoa(binary);
    }

    function base64ToUtf8(b64) {
        const binary = atob(b64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return new TextDecoder().decode(bytes);
    }

    // ---------- Сбор и применение данных ----------
    function collectSave() {
        const data = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            data[key] = localStorage.getItem(key);
        }
        return data;
    }

    function buildExportString() {
        const payload = {
            __meta: {
                app: 'siberian-clicker',
                version: 1,
                exportedAt: new Date().toISOString()
            },
            data: collectSave()
        };
        return utf8ToBase64(JSON.stringify(payload));
    }

    function clearGameStorage() {
        // Удаляем все ключи localStorage (игра хранит всё в нём).
        // Если нужно сохранить что-то ещё — можно отфильтровать по префиксу.
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            keys.push(localStorage.key(i));
        }
        keys.forEach(k => localStorage.removeItem(k));
    }

    function applyImportString(b64) {
        let parsed;
        try {
            const json = base64ToUtf8(b64.trim());
            parsed = JSON.parse(json);
        } catch (e) {
            throw new Error('Не удалось декодировать строку. Проверьте, что скопировано полностью.');
        }
        if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
            throw new Error('Неверный формат сохранения.');
        }

        clearGameStorage();
        Object.keys(parsed.data).forEach(key => {
            const val = parsed.data[key];
            if (typeof val === 'string') {
                localStorage.setItem(key, val);
            }
        });
        return true;
    }

    // ---------- UI ----------
    function init() {
        // Ищем контейнер, куда вставим блок (id="exportImportBlock" в settings.html)
        const container = document.getElementById('exportImportBlock');
        if (!container) return;

        container.innerHTML = `
            <div class="ei-row">
                <button id="eiExportBtn" class="btn">Экспорт сохранения</button>
                <button id="eiImportBtn" class="btn">Импорт сохранения</button>
            </div>
            <textarea id="eiTextarea" placeholder="Здесь появится строка экспорта. Или вставьте сюда строку для импорта." rows="4" style="width:100%;margin-top:8px;box-sizing:border-box;"></textarea>
            <div class="ei-row" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
                <button id="eiCopyBtn" class="btn">Скопировать</button>
                <button id="eiDownloadBtn" class="btn">Скачать .txt</button>
                <input id="eiFileInput" type="file" accept=".txt,text/plain" style="display:none;">
                <button id="eiLoadFileBtn" class="btn">Загрузить из файла</button>
            </div>
            <div id="eiStatus" style="margin-top:8px;opacity:0.85;"></div>
        `;

        const ta = document.getElementById('eiTextarea');
        const status = document.getElementById('eiStatus');

        document.getElementById('eiExportBtn').addEventListener('click', () => {
            try {
                const str = buildExportString();
                ta.value = str;
                status.textContent = 'Сохранение сформировано. Скопируйте строку или скачайте файл.';
            } catch (e) {
                status.textContent = 'Ошибка экспорта: ' + e.message;
            }
        });

        document.getElementById('eiCopyBtn').addEventListener('click', () => {
            if (!ta.value) { status.textContent = 'Нечего копировать — сначала нажмите «Экспорт».'; return; }
            ta.select();
            ta.setSelectionRange(0, ta.value.length);
            try {
                document.execCommand('copy');
                status.textContent = 'Строка скопирована в буфер обмена.';
            } catch (e) {
                status.textContent = 'Не удалось скопировать автоматически — выделите и скопируйте вручную.';
            }
        });

        document.getElementById('eiDownloadBtn').addEventListener('click', () => {
            if (!ta.value) { status.textContent = 'Нечего скачивать — сначала нажмите «Экспорт».'; return; }
            const blob = new Blob([ta.value], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'siberian-clicker-save.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            status.textContent = 'Файл сохранения скачан.';
        });

        document.getElementById('eiLoadFileBtn').addEventListener('click', () => {
            document.getElementById('eiFileInput').click();
        });

        document.getElementById('eiFileInput').addEventListener('change', (ev) => {
            const file = ev.target.files && ev.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                ta.value = String(reader.result || '').trim();
                status.textContent = 'Файл загружен в поле. Теперь нажмите «Импорт».';
            };
            reader.onerror = () => { status.textContent = 'Не удалось прочитать файл.'; };
            reader.readAsText(file, 'utf-8');
            ev.target.value = ''; // чтобы можно было выбрать тот же файл снова
        });

        document.getElementById('eiImportBtn').addEventListener('click', () => {
            const raw = ta.value.trim();
            if (!raw) { status.textContent = 'Вставьте строку экспорта в поле или загрузите файл.'; return; }
            if (!confirm('Импорт заменит текущее сохранение. Продолжить?')) return;
            try {
                applyImportString(raw);
                status.textContent = 'Импорт выполнен. Перезагрузка…';
                setTimeout(() => location.reload(), 400);
            } catch (e) {
                status.textContent = 'Ошибка импорта: ' + e.message;
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();