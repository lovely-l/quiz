const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hypertext Markup Language", "Hyper Tool Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"],
    answer: "Hypertext Markup Language"
  }
];

let currentIndex = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function showQuestion() {
  const currentQ = questions[currentIndex];
  questionEl.textContent = currentQ.question;
  optionsEl.innerHTML = "";
  selectedOption = null;

  currentQ.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.onclick = () => {
      document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOption = option;
    };
    optionsEl.appendChild(btn);
  });
}

function showResult() {
  questionEl.classList.add("hide");
  optionsEl.classList.add("hide");
  nextBtn.classList.add("hide");
  resultEl.classList.remove("hide");
  resultEl.innerHTML = `<h2>Quiz Completed</h2><p>Your score: ${score} / ${questions.length}</p>`;
}

nextBtn.addEventListener("click", () => {
  if (!selectedOption) {
    alert("Please select an answer!");
    return;
  }

  if (selectedOption === questions[currentIndex].answer) {
    score++;
  }

  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

showQuestion();
