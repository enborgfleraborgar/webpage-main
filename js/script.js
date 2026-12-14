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

        //Ändra till ditt eget användarnamn och lösenord här:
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

