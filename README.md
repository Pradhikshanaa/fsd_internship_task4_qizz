# Three-Question Quiz

A clean, responsive three-question quiz built with vanilla HTML, CSS, and JavaScript for Full Stack Web Development Internship Task 4.

## Features
- Displays one question at a time with a question counter and progress bar.
- Validates answers immediately with `"Correct! Well done."` or `"Incorrect! Try the next question."` feedback.
- Locks answer buttons after selection so each question is counted only once.
- Displays the final score (`Your Score: X/3`) only after all three questions are completed, with a restart option.

## Project Files
- `index.html` — Quiz structure and semantic markup
- `style.css` — Responsive card layout and feedback styling
- `app.js` — Question rendering, answer validation, and score calculation

## Run Locally
Open `index.html` directly in your browser, or start a local static server:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500/`.
