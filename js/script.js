// --- LOGIN LOGIK ---
const loginToggle = document.getElementById('loginToggle');
const loginForm = document.getElementById('loginForm');
const footerText = document.getElementById('footerText');

if (loginToggle) {
    // Öppna formuläret när man klickar på "Log in here!"
    loginToggle.addEventListener('click', () => {
        loginForm.classList.toggle('hidden');
        footerText.style.visibility = loginForm.classList.contains('hidden') ? 'visible' : 'hidden';
    });

    // Kontrollera inloggning
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === 'Em' && pass === '2027') {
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
