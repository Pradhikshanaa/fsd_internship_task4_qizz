const questions=[{text:'Which tag is a heading?',choices:['h1','p','div'],answer:0},{text:'Which language styles a page?',choices:['CSS','SQL','C++'],answer:0},{text:'How many days in a week?',choices:['5','7','9'],answer:1}];
let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const questionNumberEl = document.getElementById('question-number');
const progressBarEl = document.getElementById('progress-bar');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const quizCard = document.getElementById('quiz-card');
const scoreSection = document.getElementById('score-section');
const scoreEl = document.getElementById('score');
const scoreSummaryEl = document.getElementById('score-summary');
const restartBtn = document.getElementById('restart');

/**
 * Validates that the supplied question list is non-empty and well-formed.
 */
function isValidQuestionList(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return false;
  }

  return list.every((item) => (
    item !== null &&
    typeof item === 'object' &&
    typeof item.text === 'string' &&
    item.text.trim().length > 0 &&
    Array.isArray(item.choices) &&
    item.choices.length > 0 &&
    Number.isInteger(item.answer) &&
    item.answer >= 0 &&
    item.answer < item.choices.length
  ));
}

function showUnavailableState() {
  questionNumberEl.textContent = 'Quiz unavailable';
  progressBarEl.style.width = '0%';
  questionEl.textContent = 'No valid quiz questions were found.';
  answersEl.innerHTML = '';
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  nextBtn.hidden = true;
  scoreSection.hidden = true;
  scoreEl.textContent = '';
}

function render() {
  if (!isValidQuestionList(questions)) {
    showUnavailableState();
    return;
  }

  const currentQuestion = questions[index];
  answered = false;

  quizCard.hidden = false;
  scoreSection.hidden = true;
  scoreEl.textContent = '';
  nextBtn.hidden = false;
  nextBtn.disabled = true;
  nextBtn.textContent = index === questions.length - 1 ? 'Show Score' : 'Next';

  questionNumberEl.textContent = `Question ${index + 1} of ${questions.length}`;
  progressBarEl.style.width = `${(index / questions.length) * 100}%`;
  questionEl.textContent = currentQuestion.text;
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  answersEl.innerHTML = '';

  currentQuestion.choices.forEach((choiceText, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.textContent = choiceText;
    button.addEventListener('click', () => handleAnswer(choiceIndex, button));
    answersEl.appendChild(button);
  });
}

function handleAnswer(selectedIndex, selectedButton) {
  if (answered) {
    return;
  }

  answered = true;
  const currentQuestion = questions[index];
  const correctIndex = currentQuestion.answer;
  const answerButtons = answersEl.querySelectorAll('button');

  answerButtons.forEach((btn) => {
    btn.disabled = true;
  });

  if (selectedIndex === correctIndex) {
    score += 1;
    selectedButton.classList.add('correct');
    feedbackEl.textContent = 'Correct! Well done.';
    feedbackEl.className = 'feedback correct';
  } else {
    selectedButton.classList.add('incorrect');
    if (answerButtons[correctIndex]) {
      answerButtons[correctIndex].classList.add('correct');
    }
    feedbackEl.textContent = 'Incorrect! Try the next question.';
    feedbackEl.className = 'feedback incorrect';
  }

  progressBarEl.style.width = `${((index + 1) / questions.length) * 100}%`;
  nextBtn.disabled = false;
}

function showFinalScore() {
  quizCard.hidden = true;
  scoreSection.hidden = false;
  questionNumberEl.textContent = 'Quiz Complete';
  progressBarEl.style.width = '100%';
  scoreEl.textContent = `Your Score: ${score}/${questions.length}`;
  scoreSummaryEl.textContent = score === questions.length
    ? 'Great job! You answered every question correctly.'
    : 'Quiz complete. You can restart to try again.';
}

nextBtn.onclick = () => {
  if (!answered) {
    return;
  }

  index += 1;

  if (index < questions.length) {
    render();
  } else {
    showFinalScore();
  }
};

restartBtn.onclick = () => {
  index = 0;
  score = 0;
  answered = false;
  render();
};

render();
