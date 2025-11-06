# Cosmic Science Challenge

Cosmic Science Challenge is a browser-based quiz that blends playful sci-fi vibes with real science trivia. Players tackle ten curated questions across physics, biology, and space while tracking progress, streaks, and score in a sleek Tailwind-powered interface. Stay sharp—there is even a hidden “Google Gravity” inspired easter egg waiting to be discovered.

## Features
- Immersive UI built with Tailwind CDN, featuring animated gradients and responsive layouts.
- Ten-question multiple-choice quiz with instant feedback and end-of-mission debrief.
- Dynamic progress bar, score tracker, and contextual field insights to reinforce learning.
- Secret gravity mode that lets you hurl UI elements around once you uncover the trigger.
- Modular question bank stored in plain JavaScript—easy to customize or expand.

## Getting Started

### Prerequisites
- Any modern desktop or mobile browser (Chrome, Firefox, Edge, Safari).
- Optional: a simple static file server for local development (`npx serve`, `python -m http.server`, etc.).

### Run Locally
1. Clone or download this repository.
2. Open `index.html` directly in your browser for a quick look, **or** serve the folder:
   ```bash
   npx serve .
   # or
   python -m http.server 8080
   ```
3. Visit the reported URL (for example `http://localhost:3000` or `http://localhost:8080`) to play.

## Gameplay
1. Read the prompt and pick the answer you trust most—each option is labeled A–D.
2. Immediate feedback reveals the correct answer with a short insight.
3. Watch your score climb and the progress bar fill as you advance.
4. Finish all ten questions to receive a mission debrief with performance grading.
5. Hit “Restart Mission” to try again or chase perfection.

## Customizing the Quiz
- Edit `index.js` to adjust the `quizData` array. Each entry includes `field`, `question`, `options`, `answer` (zero-based index), and `insight`.
- Update the copy in `index.html` to change the theme or messaging.
- Tailwind is loaded via CDN, so you can tweak utility classes right inside the markup without a build step.

## Easter Egg: Gravity Mode
- The underlined “questions” text in the hero copy is more than decoration.
- Click it ten times to trigger a gravity anomaly: quiz elements gain physics, tumble down, and can be dragged around the viewport.
- Gravity mode times out automatically and restores the original interface so players can continue the mission.

## Project Structure
```
.
├── index.html   # Layout, theming, and Tailwind setup
└── index.js     # Quiz logic, scoreboard, gravity easter egg
```

## Tech Stack
- HTML5 + Tailwind CSS (CDN build)
- Vanilla JavaScript (ES modules not required, but `type="module"` enables clean imports)
- No external build tooling or dependencies

## Roadmap Ideas
- Add categories or difficulty levels for replayability.
- Track attempts and streaks using localStorage.
- Record high scores or invite friends via shareable links.

## License
No license has been provided. If you plan to share or commercialize the project, consider adding a license that fits your needs (MIT, Apache-2.0, etc.).
