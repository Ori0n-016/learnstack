const FALLBACK_QUESTIONS = [
  {
    id: 'q1',
    question: 'Was ist der Unterschied zwischen `git add` und `git commit`?',
    options: [
      'add erstellt ein Backup, commit lädt zu GitHub hoch',
      'add bereitet Änderungen vor (Staging Area), commit schreibt sie in die Historie',
      'Beide machen dasselbe, commit ist nur der Kurzbefehl',
      'add committet automatisch, commit pusht'
    ],
    correct: 1,
    explanation: 'add schiebt Änderungen in die Staging Area – die "Vorbereitungszone". commit friert sie als Snapshot in der Git-Historie ein.'
  },
  {
    id: 'q2',
    question: 'Warum gehört `node_modules/` in `.gitignore`?',
    options: [
      'Weil der Ordner zu groß ist und aus package.json jederzeit neu erzeugt werden kann',
      'Weil Git keine Ordner mit mehr als 100 Dateien versionieren kann',
      'Weil node_modules nur lokal auf dem eigenen Rechner existiert',
      'Weil der Ordner sonst die Repository-Größe sprengt – sonst nichts'
    ],
    correct: 0,
    explanation: 'Abhängigkeiten sind reproduzierbar aus package.json. Nur die Liste gehört ins Repo, nicht die installierten Pakete.'
  },
  {
    id: 'q3',
    question: 'Was macht `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`?',
    options: [
      'Erstellt immer genau 3 Spalten mit 240px Breite',
      'Erstellt so viele Spalten wie reinpassen, jede mindestens 240px, alle gleich breit',
      'Erstellt eine horizontale Scroll-Leiste mit 240px-Karten',
      'Erstellt Spalten, die zwischen 240px und 1fr zufällig wechseln'
    ],
    correct: 1,
    explanation: 'auto-fit berechnet die Anzahl Spalten. Leere Spalten kollabieren. minmax(240px, 1fr) = Mindestbreite 240px, Rest gleichmäßig verteilt.'
  },
  {
    id: 'q4',
    question: 'Wann nutzt man `article` statt `section`?',
    options: [
      'article für Text, section für Bilder',
      'article für selbständige Inhalte (z. B. Blogpost), section für thematische Gruppierungen',
      'article für den Hauptbereich, section für die Sidebar',
      'Kein Unterschied – reine Konvention'
    ],
    correct: 1,
    explanation: 'Ein article könnte allein (z. B. in einem RSS-Feed) existieren. Eine section gruppiert thematisch zusammengehörende Inhalte innerhalb eines Dokuments.'
  },
  {
    id: 'q5',
    question: 'Warum ist `transition: all` eine schlechte Praxis?',
    options: [
      'Es ist langsamer zu tippen als die Einzeleigenschaft',
      'Es animiert auch nicht-animierbare Eigenschaften und unbeabsichtigte zukünftige Properties',
      'Browser ignorieren `transition: all` komplett',
      'Es funktioniert nur in Chrome'
    ],
    correct: 1,
    explanation: 'all animiert alles – auch Eigenschaften, die das nicht können (display, position) → Rechenleistung verschwendet. Neue Properties werden später automatisch mitanimiert. Deshalb: explizit nennen.'
  },
  {
    id: 'q6',
    question: 'Was ist der Hauptvorteil von CSS Custom Properties (`--accent`) in `:root`?',
    options: [
      'Sie sind schneller als normale Farbwerte',
      'Single Source of Truth – einmal ändern, überall wirksam, plus Wiederverwendbarkeit',
      'Sie funktionieren auch in Internet Explorer',
      'Sie sind Pflicht für Dark Mode'
    ],
    correct: 1,
    explanation: 'Design-Tokens zentralisieren. Ein Wert ändern → gesamtes Theme ändert sich. Wartbarkeit statt Suchen-und-Ersetzen.'
  },
  {
    id: 'q7',
    question: 'Was passiert, wenn ein Browser `backdrop-filter` nicht unterstützt?',
    options: [
        'Der Header wird trotzdem verschwommen dargestellt',
        'Der Header wird transparent – der rgba-Hintergrund dient als Fallback',
        'Die Seite lädt nicht',
        'Der Header erhält automatisch eine schwarze Farbe'
    ],
    correct: 1,
    explanation: 'Ohne backdrop-filter greift nur der normale Hintergrund. Deshalb `background: rgba(15, 23, 42, 0.85)` – sichtbar, auch ohne Blur.'
   },
   {
    id: 'q8',
    question: 'Warum Event-Delegation (ein Listener auf dem Container) statt eines Listeners pro Button?',
    options: [
      'Weil einzelne Listener in modernen Browsern nicht mehr funktionieren',
      'Weil ein Listener auf dem Container auch für später dynamisch eingefügte Elemente funktioniert und weniger Speicher kostet',
      'Weil Event-Delegation automatisch Events löscht',
      'Weil sonst der Browser abstürzt'
    ],
    correct: 1,
    explanation: 'Ein Listener am stabilen Elternteil bleibt bestehen, auch wenn innerHTML neu geschrieben wird. Dynamische Kinder werden automatisch erfasst.'
  }
];

const API_BASE =
  location.hostname === 'localhost' || location.hostname === '127.0.0.1'
  ? 'http://localhost:3000'
  : null;

const state = {
    questions: [],
    current: 0,
    score: 0,
    answered: false
};

const quizRoot = document.querySelector('#quiz-root');

async function loadQuestions() {
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/quiz/questions`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('Backend nicht erreichbar, nutze lokale Fallback-Fragen.', err);
    }
  }
  return FALLBACK_QUESTIONS;
}

function renderQuestion() {
    const q = state.questions[state.current];
    state.answered = false;

    quizRoot.innerHTML = `
        <div class="quiz-card">
            <div class="quiz-progress">Frage ${state.current + 1} von ${state.questions.length}</div>
            <h3 class="quiz-question">${q.question}</h3>
            <ul class="quiz-options">
                ${q.options.map((opt, i) =>
                    `<li><button class="quiz-option" data-index="${i}">${opt}</button></li>`
                ).join('')}
            </ul>
            <div class="quiz-feedback" hidden></div>
            <button class="btn btn-primary quiz-next" hidden>Weiter</button>
        </div>
    `;
}

async function handleAnswer(selectedIndex) {
    state.answered = true;
    const q = state.questions[state.current];
    
    quizRoot.querySelectorAll('.quiz-option').forEach(btn => (btn.disabled = true));

    let result;

    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/quiz/answer`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId: q.id, answer: selectedIndex })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        result = await res.json();
      } catch (err) {
        console.warn('Backend-Fehler, werte lokal aus.', err);
      }
    }

      if (!result) {
    result = {
      correct: selectedIndex === q.correct,
      correctIndex: q.correct,
      explanation: q.explanation
    };
  }

  if (result.correct) state.score++;

  quizRoot.querySelectorAll('.quiz-option').forEach((btn, i) => {
    if (i === result.correctIndex) btn.classList.add('correct');
    if (i === selectedIndex && !result.correct) btn.classList.add('wrong');
  });

  const feedback = quizRoot.querySelector('.quiz-feedback');
  feedback.hidden = false;
  feedback.textContent = (result.correct ? '✅ Richtig. ' : '❌ Falsch. ') + result.explanation;

  const nextBtn = quizRoot.querySelector('.quiz-next');
  nextBtn.hidden = false;
  nextBtn.textContent =
    state.current === state.questions.length - 1 ? 'Ergebnis anzeigen' : 'Weiter';
}

function renderResult() {
  const percent = Math.round((state.score / state.questions.length) * 100);
  const passed = percent >= 80;

  quizRoot.innerHTML = `
    <div class="quiz-card quiz-result">
      <h3>Ergebnis</h3>
      <p class="quiz-score">${state.score} / ${state.questions.length}</p>
      <p>${percent}% – ${passed ? 'Bestanden! 🎉' : 'Noch nicht ganz.'}</p>
      <button class="btn btn-primary" id="restart-quiz">Nochmal versuchen</button>
    </div>
  `;

  localStorage.setItem('learnstack.quiz.lastScore', JSON.stringify({
    score: state.score, total: state.questions.length, percent, date: new Date().toISOString()
  }));
}

quizRoot.addEventListener('click', (event) => {
  const option = event.target.closest('.quiz-option');
  if (option) {
    if (!state.answered) handleAnswer(Number(option.dataset.index));
    return;
  }
  if (event.target.closest('.quiz-next')) {
    state.current++;
    if (state.current >= state.questions.length) renderResult();
    else renderQuestion();
    return;
  }
  if (event.target.closest('#restart-quiz')) {
    state.current = 0;
    state.score = 0;
    renderQuestion();
  }
});

(async function init() {
  state.questions = await loadQuestions();
  renderQuestion();
})();

/* updater 1.1 */