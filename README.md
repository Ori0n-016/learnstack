# LearnStack

> Meine Full-Stack-Lernplattform. Ich baue sie, während ich lerne.

## Live-Demo
🔗 https://ori0n-016.github.io/learnstack/

## Features
- Landing Page (Hero, Features, Curriculum)
- Interaktive Wissensprüfung mit 8 Fragen
- Persistenter Score (localStorage)

## Tech-Stack
- HTML, CSS (Custom Properties, Grid, Flexbox)
- Vanilla JS (Event Delegation, State-Objekt)
- Git, GitHub

## Setup lokal
```bash
git clone https://github.com/Ori0n-016/learnstack.git
cd learnstack
# Live Server in VS Code öffnen
```
## Roadmap 
- [x] Phase 0: Setup
- [x] Phase 1: HTML + CSS
- [x] Phase 2: JavaScript
- [x] Phase 3: Git & GitHub
- [x] Phase 4: Node.js + Express
- [ ] Phase 5: Datenbanken
- [ ] Phase 6: Auth
- [ ] Phase 7: React
- [ ] Phase 8: Deployment
- [ ] Phase 9: Tests, CI, Sicherheit



---

## 6. Erstes Deployment: GitHub Pages

Für **statische** Seiten (HTML/CSS/JS) völlig ausreichend. Für den Full-Stack kommt später Render/Vercel.

**In GitHub:** Repository → Settings → Pages → Source: `main` → `/ (root)` → Save.

Aber: deine Seite liegt in `frontend/`, nicht im Root. Zwei Optionen:

**Option A (sauber):** `.github/workflows/pages.yml` — GitHub Action, die `frontend/` als Pages-Artifact deployt.

**Option B (schnell):** Unter Settings → Pages → Source: `main` → `/docs` — und einen `docs`-Ordner anlegen. Umständlich.

**Option C (empfohlen für dich):** Repo umstrukturieren — `index.html` + `css/` + `js/` ins **Root** verschieben. Backend kommt später in einen Unterordner `server/`. Das ist der übliche Layout für simple Full-Stack-Projekte:
                              
learnstack/                                                                    
├── index.html ← GitHub Pages serviert das                                                           
├── css/style.css                                                
├── js/app.js                                                                            
├── server/ ← Phase 4                                                   
├── .gitignore                                                     
└── README.md                                                       


Dann in Settings → Pages → **Source: main / (root)** → Save. Nach ~1 Min ist die Seite live unter `https://<username>.github.io/learnstack/`.

Wenn du die Struktur umbaust:
```bash
git switch main
git pull
git switch -c chore/restructure-for-pages
git mv frontend/index.html index.html
git mv frontend/css css
git mv frontend/js js
git rm -r frontend       # falls leer übrig
git commit -m "chore: move frontend to root for GitHub Pages"
git push -u origin chore/restructure-for-pages
# PR öffnen, mergen
```
