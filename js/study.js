(function () {
    const STORAGE_KEY = 'em_study_decks_v1';

    const DEFAULT_DECKS = [
        {
            id: 'deck-1',
            title: '1. Kvalitet & Arkitektur',
            cards: [
                { id: 'c1-1', front: 'Acceptability vs. Maintainability', back: 'Acceptability: User satisfaction, usability, and compatibility with other systems.\nMaintainability: Ease of modifying software to meet changing requirements without breaking it.', known: false },
                { id: 'c1-2', front: 'Dependability & Security vs. Efficiency', back: 'Dependability & Security: Trusting the software to do what it should (and nothing else), safely and reliably.\nEfficiency: Running fast and using system resources (memory, CPU, energy) wisely.', known: false },
                { id: 'c1-3', front: 'Software Design vs. Software Construction', back: 'Design: Analyzing requirements to define external characteristics, interfaces, and internal architecture.\nConstruction: Detailed creation via coding, verification, unit/integration testing, and debugging.', known: false },
                { id: 'c1-4', front: 'Component-Based Design Principles & Interfaces', back: 'Principles: Components are mutually independent, implementations are hidden, and communication uses well-defined interfaces.\nProvides interface (lollipop): Services offered by a component.\nRequires interface (socket): External services needed by a component.', known: false },
                { id: 'c1-5', front: 'Software Product Line (SPL)', back: 'Creating a family of related software systems by reusing shared core assets while systematically managing variability.', known: false },
                { id: 'c1-6', front: '4+1 View Model of Software Architecture', back: 'Logical: Functionality and classes.\nProcess: Runtime processes and concurrency.\nDevelopment: Modules and source code organization.\nPhysical: Hardware and deployment.\n+1 Scenarios: Use cases tying all views together.', known: false },
                { id: 'c1-7', front: 'Architectural Patterns (Layered, Client-Server, Repository, Pipe-and-Filter, Pub-Sub)', back: 'Layered: Hierarchical layers (separation of concerns).\nClient-Server: Separates clients requesting services from servers providing them.\nRepository: Central shared data store (e.g., IDE).\nPipe-and-Filter: Sequential transformation stages.\nPublish-Subscribe: Asynchronous events via broker (loose coupling, ideal for IoT).', known: false },
                { id: 'c1-8', front: 'N-Version Programming vs. Ordinary Redundancy', back: 'Ordinary Redundancy: Identical copies protecting against hardware failure (shares software bugs).\nN-Version: Independently developed implementations voting on output to tolerate software design/code bugs.', known: false },
                { id: 'c1-9', front: 'HTTP Verb Guarantees: Safe vs. Idempotent', back: 'Safe (GET, HEAD, OPTIONS, TRACE): Does not change server state.\nIdempotent (PUT, DELETE + Safe verbs): Multiple identical requests produce the same result as one. (POST is neither).', known: false }
            ]
        },
        {
            id: 'deck-2',
            title: '2. Kravhantering (RE)',
            cards: [
                { id: 'c2-1', front: 'Functional vs. Non-Functional Requirements (FR vs. NFR)', back: 'FR: Services, behaviors, or functions the system must provide ("What").\nNFR: Quality attributes (performance, usability) and constraints ("How well").', known: false },
                { id: 'c2-2', front: 'Domain Assumptions vs. Constraints', back: 'Domain Assumptions: Environmental conditions assumed to be true (e.g., 24/7 power/network).\nConstraints: Global restrictions shaping the system (budget, deadlines, laws, standards).', known: false },
                { id: 'c2-3', front: 'Characteristics of a Good SRS Requirement', back: 'Necessary, Implementation-free ("What" not "How"), Unambiguous, Consistent, Complete, Singular, Feasible, Traceable, and Verifiable.', known: false },
                { id: 'c2-4', front: 'INVEST (User Story Quality)', back: 'Independent, Negotiable, Valuable, Estimatable, Small, Testable.', known: false },
                { id: 'c2-5', front: 'Requirements Elicitation Challenges', back: 'Thin spread of domain knowledge: Knowledge is scattered and rarely written down.\nTacit knowledge ("say-do" problem): Users struggle to describe routine knowledge they use unconsciously.\nBias: Stakeholders may withhold info or have hidden agendas.', known: false }
            ]
        },
        {
            id: 'deck-3',
            title: '3. Testning, Git & Build',
            cards: [
                { id: 'c3-1', front: 'Fault vs. Error vs. Failure', back: 'Fault: A static defect/bug in the code.\nError: An incorrect internal state caused by executing a fault.\nFailure: An observable external malfunction where behavior deviates from specifications.', known: false },
                { id: 'c3-2', front: 'Verification vs. Validation (V&V)', back: 'Verification: "Are we building the software right?" (Checks if product meets design specifications).\nValidation: "Are we building the right software?" (Ensures product meets user/customer needs).', known: false },
                { id: 'c3-3', front: 'Black-box vs. White-box vs. Grey-box Testing', back: 'Black-box: Tests based on specifications (input-output) without code access.\nWhite-box: Tests based on internal source code (loops, branches).\nGrey-box: Middle ground with partial knowledge of internal structure/types.', known: false },
                { id: 'c3-4', front: 'Test Pyramid (Bottom to Top)', back: 'Unit tests (many, fast, isolated) → Integration tests (component interaction) → System tests (whole system & environment) → Acceptance tests (few, realistic, user needs).', known: false },
                { id: 'c3-5', front: 'Test Scaffolding: Driver, Stub/Mock & Oracle', back: 'Driver: Starts/controls the unit under test.\nStub/Mock: Replaces an untested dependency (Mocks also verify behavior).\nOracle: Determines whether the test output is correct.', known: false },
                { id: 'c3-6', front: 'Test Anti-patterns (Test Smells)', back: 'Constrained test order: Tests depend on running in a specific sequence.\nHidden test calls: Test methods calling other test methods.\nShared-state corruption: Failing to clean up shared databases/objects between tests.', known: false },
                { id: 'c3-7', front: 'Technical Debt & Refactoring', back: 'Technical Debt: Long-term cost ("interest") of taking quick shortcuts now.\nRefactoring: Improving internal code structure and readability without changing external behavior.', known: false },
                { id: 'c3-8', front: 'Git: Merge vs. Rebase vs. Squash', back: 'Merge: Combines branches and keeps full commit history via a merge commit.\nRebase: Replays commits onto a new base branch for a linear history.\nSquash: Compresses all branch commits into one single commit.', known: false },
                { id: 'c3-9', front: 'Build Lifecycle (Maven)', back: 'Validate → Compile → Test (unit) → Package (e.g., JAR) → Verify (system/integration checks) → Install (local repo) → Deploy (production).', known: false }
            ]
        },
        {
            id: 'deck-4',
            title: '4. Cybersecurity',
            cards: [
                { id: 'c4-1', front: 'Information Security vs. Software Security', back: 'Information Security: Preserving the CIA triad (Confidentiality, Integrity, Availability) of data.\nSoftware Security: Engineering software to be secure and resilient from the ground up.', known: false },
                { id: 'c4-2', front: 'McCumber Cube (Threat Vectors)', back: 'Classifies security risks across 3 dimensions: State of the asset (transmission, storage, processing), Assurance goal (CIA), and Safeguards/Vulnerabilities.', known: false },
                { id: 'c4-3', front: 'IT vs. OT (Operational Technology)', back: 'IT: Digital systems processing data (servers, corporate networks).\nOT: Hardware/software controlling physical devices and industrial processes (SCADA, PLCs).', known: false },
                { id: 'c4-4', front: 'DMZ (Demilitarized Zone)', back: 'A perimeter subnetwork separating public-facing servers (web, DNS, email) from the internal corporate network to limit exposure.', known: false },
                { id: 'c4-5', front: 'Passive vs. Active Reconnaissance', back: 'Passive: Gathering public information without direct contact with target systems (OSINT, WHOIS).\nActive: Directly querying network services to audit open ports and configurations.', known: false },
                { id: 'c4-6', front: 'Common Web & Network Vulnerabilities (SQLi, XSS, Evil Twin)', back: 'SQL Injection (SQLi): Database vulnerability caused by unvalidated user input in queries.\nCross-Site Scripting (XSS): Web vulnerability caused by unescaped client-side script output.\nEvil Twin: Rogue wireless access point mimicking a legitimate network name (SSID).', known: false }
            ]
        },
        {
            id: 'deck-5',
            title: '5. Specialised Systems & SDLC',
            cards: [
                { id: 'c5-1', front: 'Sociotechnical Systems (Emergent Properties & Non-determinism)', back: 'Emergent Properties: System-wide traits (safety, security) arising from component interactions.\nNon-determinism: Unpredictable behavior driven by human interactions and environment.', known: false },
                { id: 'c5-2', front: 'Hard vs. Soft Real-Time Systems', back: 'Hard: Missing a timing deadline means total system failure/incorrect operation (e.g., airbag).\nSoft: Missing a deadline degrades performance, but the system remains usable (e.g., video stream).', known: false },
                { id: 'c5-3', front: 'Periodic vs. Aperiodic Stimuli', back: 'Periodic: Occur at predictable time intervals (e.g., polling a sensor 10 times/sec).\nAperiodic: Occur at unpredictable times (e.g., power failure interrupt).', known: false },
                { id: 'c5-4', front: 'AI Systems (Adaptivity, Autonomy, Testing & Data Cleaning)', back: 'Adaptivity: Adjusting behavior/role to context.\nAutonomy: Performing tasks without human intervention.\nTesting difficulty: Lack of well-defined specifications and infinite input states.\nData Cleaning: Removing noise/errors to improve quality and reduce bias.', known: false },
                { id: 'c5-5', front: 'Agile vs. Waterfall (SDLC)', back: 'Waterfall: Sequential, plan-driven phases with fixed baselines; late feedback and costly rework.\nAgile: Iterative-incremental sprints delivering working software early and embracing changing requirements.', known: false },
                { id: 'c5-6', front: 'Scrum, Kanban & Lean', back: 'Scrum: Product Owner (maximizes value/backlog), Scrum Master (facilitates), Development Team (self-organizing).\nKanban: Visualizes workflow and limits WIP for just-in-time delivery.\nLean: Eliminates waste (muda) and builds quality in.', known: false }
            ]
        },
        {
            id: 'deck-6',
            title: '6. Tentafrågor (Del 2)',
            cards: [
                { id: 'c6-1', front: 'Q1: McCumber Cube dimensions in a cloud health record app (transmission & storage)', back: 'Transmission: Unencrypted network traffic over public Wi-Fi exposes data in transit, compromising Confidentiality.\nStorage: Unvalidated database queries allow unauthorized modification of stored records, compromising Integrity.', known: false },
                { id: 'c6-2', front: 'Q2: Real-world AI sociotechnical failure & unforeseen inter-relationship', back: 'Microsoft Tay chatbot: Designed to learn from Twitter users. Unforeseen inter-relationship between automated online learning and coordinated users flooding it with offensive tweets, causing it to reproduce hate speech.', known: false },
                { id: 'c6-3', front: 'Q3: Automated emergency braking — why continuous + hard real-time?', back: 'Continuous: Obstacles can appear at any millisecond; stopping monitoring risks collision. Physical constraints: extreme temperatures/vibrations & strict size/weight/power limits.\nHard real-time: Missing a braking deadline causes a crash. Periodic: radar polling every 10ms. Aperiodic: pedestrian stepping onto road.', known: false },
                { id: 'c6-4', front: 'Q6: Why is "The portal must be user-friendly and use MySQL" poorly written?', back: '1) "User-friendly" is vague and unverifiable.\n2) Specifying "MySQL" dictates implementation ("How") instead of requirement ("What").\nRewrite: "At least 90% of first-time users shall complete registration within 3 minutes without assistance."', known: false },
                { id: 'c6-5', front: 'Q7: Repository vs. Pipe-and-Filter + REST GET/PUT/POST', back: 'Repository: Central shared data store (e.g., IDE); bottleneck/single point of failure.\nPipe-and-Filter: Sequential independent filters (e.g., compilers); parsing overhead.\nREST: GET = Safe & Idempotent. PUT = Not safe, Idempotent. POST = Neither.', known: false }
            ]
        }
    ];
    let decks = loadDecks();
    let activeDeckId = decks[0]?.id || null;
    let currentCardIndex = 0;
    let activeMode = 'flashcards';
    let writeDirection = 'back-to-front';
    let currentWriteCard = null;
    let currentQuizCard = null;
    let memoryTimerInterval = null;

    const MODE_LABELS = {
        flashcards: 'CARDS',
        write: 'WRITE',
        quiz: 'QUIZ',
        memory: 'MATCH',
        manage: 'CARDS'
    };

    const deckListEl = document.getElementById('deckList');
    const activeDeckTitleEl = document.getElementById('activeDeckTitle');
    const deckCountBadgeEl = document.getElementById('deckCountBadge');
    const newDeckBtn = document.getElementById('newDeckBtn');
    const resetDecksBtn = document.getElementById('resetDecksBtn');
    const modeTabs = document.querySelectorAll('.mode-tab');
    const studyViews = document.querySelectorAll('.study-view');

    const progressModeLabel = document.getElementById('progressModeLabel');
    const progressPctText = document.getElementById('progressPctText');
    const verticalProgressFill = document.getElementById('verticalProgressFill');
    const progressFractionText = document.getElementById('progressFractionText');
    const resetProgressBtn = document.getElementById('resetProgressBtn');

    const flashcardScene = document.getElementById('flashcardScene');
    const cardFrontText = document.getElementById('cardFrontText');
    const cardBackText = document.getElementById('cardBackText');
    const prevCardBtn = document.getElementById('prevCardBtn');
    const nextCardBtn = document.getElementById('nextCardBtn');
    const shuffleCardsBtn = document.getElementById('shuffleCardsBtn');
    const markKnownBtn = document.getElementById('markKnownBtn');
    const markLearningBtn = document.getElementById('markLearningBtn');

    const writePromptText = document.getElementById('writePromptText');
    const writeSwapDirectionBtn = document.getElementById('writeSwapDirectionBtn');
    const writeForm = document.getElementById('writeForm');
    const writeAnswerInput = document.getElementById('writeAnswerInput');
    const writeSkipBtn = document.getElementById('writeSkipBtn');
    const writeFeedback = document.getElementById('writeFeedback');
    const writeFeedbackStatus = document.getElementById('writeFeedbackStatus');
    const writeExpectedText = document.getElementById('writeExpectedText');
    const writeOverrideBtn = document.getElementById('writeOverrideBtn');

    const quizPromptText = document.getElementById('quizPromptText');
    const quizOptionsGrid = document.getElementById('quizOptionsGrid');
    const quizFeedbackMsg = document.getElementById('quizFeedbackMsg');
    const quizNextBtn = document.getElementById('quizNextBtn');

    const memoryGrid = document.getElementById('memoryGrid');
    const memoryPairsCount = document.getElementById('memoryPairsCount');
    const memoryMovesCount = document.getElementById('memoryMovesCount');
    const memoryTimer = document.getElementById('memoryTimer');
    const memoryRestartBtn = document.getElementById('memoryRestartBtn');

    const addCardForm = document.getElementById('addCardForm');
    const newCardFront = document.getElementById('newCardFront');
    const newCardBack = document.getElementById('newCardBack');
    const manageCardsList = document.getElementById('manageCardsList');

    function ensureCardProgress(card) {
        if (!card.progress || typeof card.progress !== 'object') {
            card.progress = {
                flashcards: Boolean(card.known),
                write: false,
                quiz: false,
                memory: false
            };
        }
        return card.progress;
    }

    function isCardDoneInMode(card, mode) {
        const key = mode === 'manage' ? 'flashcards' : mode;
        return Boolean(ensureCardProgress(card)[key]);
    }

    function setCardDoneInMode(card, mode, value) {
        const key = mode === 'manage' ? 'flashcards' : mode;
        ensureCardProgress(card)[key] = Boolean(value);
    }

    function loadDecks() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    parsed.forEach(d => d.cards.forEach(ensureCardProgress));
                    return parsed;
                }
            } catch (e) {}
        }
        const fresh = JSON.parse(JSON.stringify(DEFAULT_DECKS));
        fresh.forEach(d => d.cards.forEach(ensureCardProgress));
        return fresh;
    }

    function saveDecks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    }

    function getActiveDeck() {
        return decks.find(d => d.id === activeDeckId) || decks[0];
    }

    function renderDeckSidebar() {
        deckListEl.innerHTML = '';
        decks.forEach(deck => {
            const row = document.createElement('div');
            row.className = 'file-row' + (deck.id === activeDeckId ? ' active' : '');

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'file-item';
            btn.textContent = deck.title;
            btn.addEventListener('click', () => {
                activeDeckId = deck.id;
                currentCardIndex = 0;
                refreshAll();
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'delete-file-btn';
            delBtn.textContent = '×';
            delBtn.title = 'Delete deck';
            delBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (decks.length <= 1) {
                    alert('You must keep at least one deck.');
                    return;
                }
                if (confirm(`Delete deck "${deck.title}"?`)) {
                    decks = decks.filter(d => d.id !== deck.id);
                    if (activeDeckId === deck.id) {
                        activeDeckId = decks[0].id;
                        currentCardIndex = 0;
                    }
                    saveDecks();
                    refreshAll();
                }
            });

            row.appendChild(btn);
            row.appendChild(delBtn);
            deckListEl.appendChild(row);
        });
    }

    newDeckBtn.addEventListener('click', () => {
        const name = prompt('Name of new deck / tab:', 'New Study Deck');
        if (!name || !name.trim()) return;
        const newDeck = { id: 'deck-' + Date.now(), title: name.trim(), cards: [] };
        decks.push(newDeck);
        activeDeckId = newDeck.id;
        currentCardIndex = 0;
        saveDecks();
        switchMode('manage');
        refreshAll();
    });

    resetDecksBtn.addEventListener('click', () => {
        if (confirm('Restore all default DAT670/DIT592 decks? (Your custom decks will be replaced)')) {
            decks = JSON.parse(JSON.stringify(DEFAULT_DECKS));
            decks.forEach(d => d.cards.forEach(ensureCardProgress));
            activeDeckId = decks[0].id;
            currentCardIndex = 0;
            saveDecks();
            refreshAll();
        }
    });

    activeDeckTitleEl.addEventListener('input', () => {
        const deck = getActiveDeck();
        if (!deck) return;
        deck.title = activeDeckTitleEl.value.trim() || 'Untitled Deck';
        saveDecks();
        renderDeckSidebar();
    });

    function updateProgressBar() {
        const deck = getActiveDeck();
        const modeKey = activeMode === 'manage' ? 'flashcards' : activeMode;
        const total = deck ? deck.cards.length : 0;
        const done = deck ? deck.cards.filter(c => isCardDoneInMode(c, modeKey)).length : 0;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);

        progressModeLabel?.textContent = MODE_LABELS[modeKey] || 'CARDS';
        progressPctText.textContent = `${pct}%`;
        verticalProgressFill.style.height = `${pct}%`;
        progressFractionText.textContent = `${done}/${total}`;
        deckCountBadgeEl.textContent = `${total} card${total === 1 ? '' : 's'}`;
    }

    function updateProgressBar() {
        const deck = getActiveDeck();
        const modeKey = activeMode === 'manage' ? 'flashcards' : activeMode;
        const total = deck ? deck.cards.length : 0;
        const done = deck ? deck.cards.filter(c => isCardDoneInMode(c, modeKey)).length : 0;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);

        if (progressModeLabel) progressModeLabel.textContent = MODE_LABELS[modeKey] || 'CARDS';
        progressPctText.textContent = `${pct}%`;
        verticalProgressFill.style.height = `${pct}%`;
        progressFractionText.textContent = `${done}/${total}`;
        deckCountBadgeEl.textContent = `${total} card${total === 1 ? '' : 's'}`;
    }

    if (resetProgressBtn) {
        resetProgressBtn.addEventListener('click', () => {
            const deck = getActiveDeck();
            if (!deck || deck.cards.length === 0) return;
            const modeKey = activeMode === 'manage' ? 'flashcards' : activeMode;
            const label = MODE_LABELS[modeKey] || modeKey;

            if (confirm(`Reset progress for "${deck.title}" in ${label} mode?`)) {
                deck.cards.forEach(c => setCardDoneInMode(c, modeKey, false));
                currentCardIndex = 0;
                saveDecks();
                updateProgressBar();
                switchMode(activeMode);
            }
        });
    }

    function switchMode(mode) {
        activeMode = mode;
        modeTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.mode === mode));
        studyViews.forEach(view => view.classList.toggle('active', view.id === `view-${mode}`));

        if (mode !== 'memory' && memoryTimerInterval) clearInterval(memoryTimerInterval);
        updateProgressBar();

        if (mode === 'flashcards') renderFlashcard();
        if (mode === 'write') loadNextWriteQuestion();
        if (mode === 'quiz') loadNextQuizQuestion();
        if (mode === 'memory') initMemoryGame();
        if (mode === 'manage') renderManageList();
    }

    modeTabs.forEach(tab => tab.addEventListener('click', () => switchMode(tab.dataset.mode)));

    function renderFlashcard() {
        const deck = getActiveDeck();
        flashcardScene.classList.remove('is-flipped');

        if (!deck || deck.cards.length === 0) {
            cardFrontText.textContent = 'No cards in this deck yet.';
            cardBackText.textContent = 'Click "Edit Cards" above to add your first card!';
            return;
        }

        if (currentCardIndex >= deck.cards.length) currentCardIndex = 0;
        if (currentCardIndex < 0) currentCardIndex = deck.cards.length - 1;

        const card = deck.cards[currentCardIndex];
        cardFrontText.textContent = card.front;
        cardBackText.textContent = card.back;
    }

    flashcardScene.addEventListener('click', () => flashcardScene.classList.toggle('is-flipped'));
    prevCardBtn.addEventListener('click', () => { currentCardIndex--; renderFlashcard(); });
    nextCardBtn.addEventListener('click', () => { currentCardIndex++; renderFlashcard(); });

    shuffleCardsBtn.addEventListener('click', () => {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length < 2) return;
        for (let i = deck.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck.cards[i], deck.cards[j]] = [deck.cards[j], deck.cards[i]];
        }
        currentCardIndex = 0;
        saveDecks();
        renderFlashcard();
    });

    markKnownBtn.addEventListener('click', () => {
        const deck = getActiveDeck();
        if (!deck || !deck.cards[currentCardIndex]) return;
        setCardDoneInMode(deck.cards[currentCardIndex], 'flashcards', true);
        saveDecks();
        updateProgressBar();
        currentCardIndex++;
        renderFlashcard();
    });

    markLearningBtn.addEventListener('click', () => {
        const deck = getActiveDeck();
        if (!deck || !deck.cards[currentCardIndex]) return;
        setCardDoneInMode(deck.cards[currentCardIndex], 'flashcards', false);
        saveDecks();
        updateProgressBar();
        currentCardIndex++;
        renderFlashcard();
    });

    document.addEventListener('keydown', (e) => {
        if (activeMode !== 'flashcards') return;
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
        if (e.code === 'Space') { e.preventDefault(); flashcardScene.classList.toggle('is-flipped'); }
        else if (e.code === 'ArrowRight') { currentCardIndex++; renderFlashcard(); }
        else if (e.code === 'ArrowLeft') { currentCardIndex--; renderFlashcard(); }
    });

    function loadNextWriteQuestion() {
        const deck = getActiveDeck();
        writeFeedback.classList.add('hidden');
        writeAnswerInput.value = '';

        if (!deck || deck.cards.length === 0) {
            writePromptText.textContent = 'Add cards first to practice writing.';
            return;
        }

        const pool = deck.cards.filter(c => !isCardDoneInMode(c, 'write'));
        const source = pool.length > 0 ? pool : deck.cards;
        currentWriteCard = source[Math.floor(Math.random() * source.length)];

        writePromptText.textContent = writeDirection === 'back-to-front' ? currentWriteCard.back : currentWriteCard.front;
    }

    writeSwapDirectionBtn.addEventListener('click', () => {
        writeDirection = writeDirection === 'back-to-front' ? 'front-to-back' : 'back-to-front';
        writeSwapDirectionBtn.textContent = writeDirection === 'back-to-front'
            ? 'Switch: Show Term → Write Explanation'
            : 'Switch: Show Explanation → Write Term';
        loadNextWriteQuestion();
    });

    writeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentWriteCard) return;

        const expected = writeDirection === 'back-to-front' ? currentWriteCard.front : currentWriteCard.back;
        const userVal = writeAnswerInput.value.trim().toLowerCase();
        const targetVal = expected.trim().toLowerCase();

        const keywords = targetVal.split(/[\s,.:;()/-]+/).filter(w => w.length > 3);
        const matchedWords = keywords.filter(w => userVal.includes(w));
        const ratio = keywords.length > 0 ? matchedWords.length / keywords.length : 0;
        const isCorrect = userVal.length > 1 && (targetVal.includes(userVal) || ratio >= 0.45);

        writeFeedback.classList.remove('hidden');
        writeExpectedText.textContent = expected;

        if (isCorrect) {
            writeFeedbackStatus.textContent = 'Correct! Marked as known ✓';
            writeFeedbackStatus.className = 'feedback-status correct';
            setCardDoneInMode(currentWriteCard, 'write', true);
            saveDecks();
            updateProgressBar();
        } else {
            writeFeedbackStatus.textContent = 'Not quite — compare your answer below:';
            writeFeedbackStatus.className = 'feedback-status wrong';
        }
    });

    writeOverrideBtn.addEventListener('click', () => {
        if (!currentWriteCard) return;
        setCardDoneInMode(currentWriteCard, 'write', true);
        saveDecks();
        updateProgressBar();
        writeFeedbackStatus.textContent = 'Marked as known ✓';
        writeFeedbackStatus.className = 'feedback-status correct';
    });

    writeSkipBtn.addEventListener('click', loadNextWriteQuestion);

    function loadNextQuizQuestion() {
        const deck = getActiveDeck();
        quizOptionsGrid.innerHTML = '';
        quizFeedbackMsg.textContent = '';
        quizNextBtn.classList.add('hidden');

        if (!deck || deck.cards.length < 2) {
            quizPromptText.textContent = 'You need at least 2 cards in this deck for Multiple Choice.';
            return;
        }

        const pool = deck.cards.filter(c => !isCardDoneInMode(c, 'quiz'));
        const source = pool.length > 0 ? pool : deck.cards;
        currentQuizCard = source[Math.floor(Math.random() * source.length)];
        quizPromptText.textContent = currentQuizCard.front;

        const distractors = deck.cards.filter(c => c.id !== currentQuizCard.id).sort(() => Math.random() - 0.5).slice(0, 3);
        const options = [currentQuizCard, ...distractors].sort(() => Math.random() - 0.5);

        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quiz-option-btn';
            btn.textContent = opt.back;
            btn.addEventListener('click', () => {
                const allBtns = quizOptionsGrid.querySelectorAll('.quiz-option-btn');
                allBtns.forEach(b => b.disabled = true);

                if (opt.id === currentQuizCard.id) {
                    btn.classList.add('correct');
                    quizFeedbackMsg.textContent = 'Correct! ✓';
                    setCardDoneInMode(currentQuizCard, 'quiz', true);
                    saveDecks();
                    updateProgressBar();
                } else {
                    btn.classList.add('wrong');
                    quizFeedbackMsg.textContent = 'Wrong answer — see the green highlight.';
                    allBtns.forEach(b => { if (b.textContent === currentQuizCard.back) b.classList.add('correct'); });
                }
                quizNextBtn.classList.remove('hidden');
            });
            quizOptionsGrid.appendChild(btn);
        });
    }

    quizNextBtn.addEventListener('click', loadNextQuizQuestion);
    function initMemoryGame() {
        if (memoryTimerInterval) clearInterval(memoryTimerInterval);
        const deck = getActiveDeck();
        memoryGrid.innerHTML = '';

        if (!deck || deck.cards.length < 2) {
            memoryGrid.innerHTML = 'Add at least 2 cards to play Memory.';
            return;
        }

        const pairCount = Math.min(6, deck.cards.length);
        const unmatched = deck.cards.filter(c => !isCardDoneInMode(c, 'memory'));
        const pool = unmatched.length >= pairCount
            ? unmatched
            : [...unmatched, ...deck.cards.filter(c => isCardDoneInMode(c, 'memory'))];
        const chosen = pool.slice(0, pairCount).sort(() => Math.random() - 0.5);

        let tiles = [];
        chosen.forEach(card => {
            tiles.push({ card, pairId: card.id, text: card.front });
            tiles.push({ card, pairId: card.id, text: card.back.length > 95 ? card.back.slice(0, 92) + '...' : card.back });
        });
        tiles.sort(() => Math.random() - 0.5);

        let selected = [];
        let matchedPairs = 0;
        let moves = 0;
        let seconds = 0;

        memoryPairsCount.textContent = `0/${pairCount}`;
        memoryMovesCount.textContent = '0';
        memoryTimer.textContent = '0s';

        memoryTimerInterval = setInterval(() => {
            seconds++;
            memoryTimer.textContent = `${seconds}s`;
        }, 1000);

        tiles.forEach(tileData => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'memory-tile';
            btn.textContent = tileData.text;

            btn.addEventListener('click', () => {
                if (btn.classList.contains('matched') || btn.classList.contains('selected') || selected.length >= 2) return;

                btn.classList.add('selected');
                selected.push({ btn, pairId: tileData.pairId, card: tileData.card });

                if (selected.length === 2) {
                    moves++;
                    memoryMovesCount.textContent = String(moves);

                    const [first, second] = selected;
                    if (first.pairId === second.pairId) {
                        first.btn.classList.remove('selected');
                        second.btn.classList.remove('selected');
                        first.btn.classList.add('matched');
                        second.btn.classList.add('matched');
                        setCardDoneInMode(first.card, 'memory', true);
                        saveDecks();
                        updateProgressBar();
                        selected = [];
                        matchedPairs++;
                        memoryPairsCount.textContent = `${matchedPairs}/${pairCount}`;
                        if (matchedPairs === pairCount) clearInterval(memoryTimerInterval);
                    } else {
                        setTimeout(() => {
                            first.btn.classList.remove('selected');
                            second.btn.classList.remove('selected');
                            selected = [];
                        }, 700);
                    }
                }
            });

            memoryGrid.appendChild(btn);
        });
    }

    memoryRestartBtn.addEventListener('click', initMemoryGame);

    function renderManageList() {
        const deck = getActiveDeck();
        manageCardsList.innerHTML = '';
        if (!deck) return;

        deck.cards.forEach((card, idx) => {
            const item = document.createElement('div');
            item.className = 'manage-card-item';

            const content = document.createElement('div');
            content.className = 'manage-card-content';
            const strong = document.createElement('strong');
            strong.textContent = `${idx + 1}. ${card.front}`;
            const desc = document.createElement('span');
            desc.textContent = card.back;
            content.appendChild(strong);
            content.appendChild(desc);

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'delete-file-btn';
            delBtn.textContent = '×';
            delBtn.title = 'Remove card';
            delBtn.addEventListener('click', () => {
                deck.cards.splice(idx, 1);
                saveDecks();
                updateProgressBar();
                renderManageList();
            });

            item.appendChild(content);
            item.appendChild(delBtn);
            manageCardsList.appendChild(item);
        });
    }

    addCardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const deck = getActiveDeck();
        if (!deck) return;

        const front = newCardFront.value.trim();
        const back = newCardBack.value.trim();
        if (!front || !back) return;

        deck.cards.push({
            id: 'card-' + Date.now(),
            front,
            back,
            progress: { flashcards: false, write: false, quiz: false, memory: false }
        });

        newCardFront.value = '';
        newCardBack.value = '';
        saveDecks();
        updateProgressBar();
        renderManageList();
    });

    function refreshAll() {
        const deck = getActiveDeck();
        if (deck) activeDeckTitleEl.value = deck.title;
        renderDeckSidebar();
        updateProgressBar();
        switchMode(activeMode);
    }

    refreshAll();
})();


