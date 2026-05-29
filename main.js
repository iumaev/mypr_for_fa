const questions = [
  {
    question: "Какой язык отвечает за структуру веб-страницы?",
    answers: ["CSS", "HTML", "JavaScript", "Python"],
    correct: 1
  },
  {
    question: "Какой язык чаще всего используют для стилизации сайта?",
    answers: ["HTML", "SQL", "CSS", "PHP"],
    correct: 2
  },
  {
    question: "Что делает JavaScript на веб-странице?",
    answers: [
      "Добавляет интерактивность",
      "Создаёт только базу данных",
      "Заменяет браузер",
      "Удаляет HTML"
    ],
    correct: 0
  },
  {
    question: "Какой тег используется для подключения JavaScript-файла?",
    answers: ["<style>", "<link>", "<script>", "<main>"],
    correct: 2
  },
  {
    question: "Какой CSS-селектор выбирает элемент по id?",
    answers: [".box", "#box", "box", "*box"],
    correct: 1
  },
  {
    question: "Какой метод добавляет обработчик события в JavaScript?",
    answers: ["addEventListener()", "querySelector()", "push()", "parseInt()"],
    correct: 0
  },
  {
    question: "Какой метод выбирает первый подходящий элемент на странице?",
    answers: ["selectFirst()", "getArray()", "querySelector()", "findElement()"],
    correct: 2
  },
  {
    question: "Какой тип данных в JavaScript хранит список значений?",
    answers: ["String", "Array", "Boolean", "Number"],
    correct: 1
  },
  {
    question: "Что означает значение true?",
    answers: ["Строка", "Ложь", "Истина", "Ошибка"],
    correct: 2
  },
  {
    question: "Какой файл обычно содержит описание проекта на GitHub?",
    answers: ["README.md", "index.html", "style.css", "main.js"],
    correct: 0
  }
];

const quiz = document.getElementById("quiz");
const resultScreen = document.getElementById("result-screen");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const currentQuestionElement = document.getElementById("current-question");
const totalQuestionsElement = document.getElementById("total-questions");
const progressBar = document.getElementById("progress-bar");
const nextBtn = document.getElementById("next-btn");
const resultBtn = document.getElementById("result-btn");
const restartBtn = document.getElementById("restart-btn");
const restartResultBtn = document.getElementById("restart-result-btn");
const finalScore = document.getElementById("final-score");
const finalTotal = document.getElementById("final-total");
const resultMessage = document.getElementById("result-message");

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

totalQuestionsElement.textContent = questions.length;
finalTotal.textContent = `из ${questions.length}`;

function showQuestion() {
  answerSelected = false;

  const currentQuestion = questions[currentQuestionIndex];

  questionText.textContent = currentQuestion.question;
  currentQuestionElement.textContent = currentQuestionIndex + 1;
  answersContainer.innerHTML = "";

  updateProgress();

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(button, index));
    answersContainer.appendChild(button);
  });

  nextBtn.disabled = true;
  resultBtn.disabled = true;

  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.classList.add("hidden");
    resultBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    resultBtn.classList.add("hidden");
  }
}

function chooseAnswer(selectedButton, selectedIndex) {
  if (answerSelected) {
    return;
  }

  answerSelected = true;

  const currentQuestion = questions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  buttons[currentQuestion.correct].classList.add("correct");

  if (selectedIndex === currentQuestion.correct) {
    score++;
  } else {
    selectedButton.classList.add("wrong");
  }

  nextBtn.disabled = false;
  resultBtn.disabled = false;
}

function updateProgress() {
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = progress + "%";
}

function showNextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  }
}

function showResult() {
  quiz.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = score;

  const percent = Math.round((score / questions.length) * 100);

  if (percent >= 80) {
    resultMessage.textContent = "Отличный результат. Материал усвоен хорошо.";
  } else if (percent >= 50) {
    resultMessage.textContent = "Хороший результат, но некоторые темы лучше повторить.";
  } else {
    resultMessage.textContent = "Нужно повторить основы HTML, CSS и JavaScript.";
  }
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answerSelected = false;

  quiz.classList.remove("hidden");
  resultScreen.classList.add("hidden");

  showQuestion();
}

nextBtn.addEventListener("click", showNextQuestion);
resultBtn.addEventListener("click", showResult);
restartBtn.addEventListener("click", restartQuiz);
restartResultBtn.addEventListener("click", restartQuiz);

showQuestion();
