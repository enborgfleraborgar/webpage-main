async function sha256(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const loginToggle = document.getElementById('loginToggle');
const loginForm = document.getElementById('loginForm');
const footerText = document.getElementById('footerText');

if (loginToggle && loginForm) {
    loginToggle.addEventListener('click', () => {
        loginForm.classList.toggle('hidden');
        if (footerText) {
            footerText.style.visibility = loginForm.classList.contains('hidden') ? 'visible' : 'hidden';
        }
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userInput = document.getElementById('username').value.trim();
        const passInput = document.getElementById('password').value;

        const userHash = await sha256(userInput);
        const passHash = await sha256(passInput);

        const validUserHash = 'ab56faecef2669c4c9751f01369fad75d2c03c53172d7df071273b1a74b8e823';
        const validPassHash = '5313e5bf17148de844ff74be3663d47c6e361ca469b30a36337701233c89a15e';

        if (userHash === validUserHash && passHash === validPassHash) {
            window.location.href = 'main.html';
        } else {
            document.getElementById('errorMsg').textContent = 'Wrong username or password';
        }
    });
}


// --- KALENDER-RUTNÄT ---
const calendarGrid = document.getElementById('calendarGrid');
if (calendarGrid) {
    for (let i = 0; i < 35; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cal-cell');
        calendarGrid.appendChild(cell);
    }
}

// --- AUTOMATISK SPARNING FÖR VISION BOARD ---
const saveBoxes = document.querySelectorAll('.save-box');

saveBoxes.forEach(box => {
    // 1. Ladda in eventuell sparad text när sidan öppnas
    const savedText = localStorage.getItem(box.id);
    if (savedText !== null) {
        box.innerHTML = savedText;
    }

    // 2. Spara direkt varje gång du skriver eller ändrar något
    box.addEventListener('input', () => {
        localStorage.setItem(box.id, box.innerHTML);
    });
});


// --- QUICK LINKS SWOOSH POP-UP ---
const pillTrigger = document.getElementById('pillTrigger');
const quickLinksPopup = document.getElementById('quickLinksPopup');
const popupClose = document.getElementById('popupClose');

if (pillTrigger && quickLinksPopup) {
    // Öppna med swoosh-effekt vid klick på "..."
    pillTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        quickLinksPopup.classList.add('open');
        pillTrigger.classList.add('is-hidden');
    });

    // Stäng vid klick på rubriken "Quick links"
    if (popupClose) {
        popupClose.addEventListener('click', () => {
            quickLinksPopup.classList.remove('open');
            pillTrigger.classList.remove('is-hidden');
        });
    }

    // Stäng om man klickar utanför rutan
    document.addEventListener('click', (e) => {
        if (!quickLinksPopup.contains(e.target) && e.target !== pillTrigger) {
            quickLinksPopup.classList.remove('open');
            pillTrigger.classList.remove('is-hidden');
        }
    });
}

// --- NOTES & PROJECTS FILE MANAGEMENT (WITH DELETE) ---
function setupWorkspace(storageKey, titleId, bodyId, listId, saveBtnId, saveAsBtnId) {
    const titleInput = document.getElementById(titleId);
    const bodyInput = document.getElementById(bodyId);
    const fileList = document.getElementById(listId);
    const saveBtn = document.getElementById(saveBtnId);
    const saveAsBtn = document.getElementById(saveAsBtnId);

    if (!titleInput || !bodyInput || !fileList) return;

    let files = JSON.parse(localStorage.getItem(storageKey)) || {};
    let currentFile = null;

    function renderList() {
        fileList.innerHTML = '';
        Object.keys(files).forEach(name => {
            const row = document.createElement('div');
            row.className = 'file-row' + (name === currentFile ? ' active' : '');

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'file-item';
            btn.textContent = name;
            btn.addEventListener('click', () => {
                currentFile = name;
                titleInput.value = name;
                bodyInput.value = files[name];
                renderList();
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'delete-file-btn';
            delBtn.textContent = '×';
            delBtn.title = 'Delete ' + name;
            delBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm(`Delete "${name}"?`)) {
                    delete files[name];
                    localStorage.setItem(storageKey, JSON.stringify(files));
                    if (currentFile === name) {
                        currentFile = null;
                        titleInput.value = '';
                        bodyInput.value = '';
                    }
                    renderList();
                }
            });

            row.appendChild(btn);
            row.appendChild(delBtn);
            fileList.appendChild(row);
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const name = titleInput.value.trim() || 'Untitled';
            files[name] = bodyInput.value;
            currentFile = name;
            localStorage.setItem(storageKey, JSON.stringify(files));
            renderList();
        });
    }

    if (saveAsBtn) {
        saveAsBtn.addEventListener('click', () => {
            const newName = prompt('Save file as:', titleInput.value || 'New file');
            if (newName && newName.trim() !== '') {
                const cleanName = newName.trim();
                titleInput.value = cleanName;
                files[cleanName] = bodyInput.value;
                currentFile = cleanName;
                localStorage.setItem(storageKey, JSON.stringify(files));
                renderList();
            }
        });
    }

    renderList();
}

setupWorkspace('em_notes_files', 'noteTitle', 'noteBody', 'notesFileList', 'saveNoteBtn', 'saveAsNoteBtn');
setupWorkspace('em_projects_files', 'projectTitle', 'projectBody', 'projectsFileList', 'saveProjectBtn', 'newProjectBtn');
