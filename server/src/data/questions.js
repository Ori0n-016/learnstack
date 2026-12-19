export const questions = [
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
    explanation: 'add schiebt Änderungen in die Staging Area. commit friert sie als Snapshot in der Historie ein.'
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