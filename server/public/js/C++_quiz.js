let questions = [];
let usedQuestions = [];
let questionOrder = [];
let userAnswers = {};
let currentQNumber = 1;
let currentQuestionIndex = -1;
let timerInterval;
let timePerQuestion = 15; // ⏰ each question 15 seconds

// ✅ Get quiz_id from URL (example: C++_Quiz.html?id=2)
const urlParams = new URLSearchParams(window.location.search);
const quizId = urlParams.get("id") || 2;

// ✅ Quiz info (you can extend for more)
const quizInfo = {
  1: { title: "HTML Quiz", description: "Test your knowledge of HTML basics, tags, and structure." },
  2: { title: "C++ Quiz", description: "Challenge your understanding of C++ syntax and OOP concepts." }
}[quizId];

document.getElementById("quiz-title").innerText = quizInfo.title;
document.getElementById("quiz-description").innerText = quizInfo.description;

// ✅ Timer for each question
function startTimer() {
  let secondsLeft = timePerQuestion;
  const timerEl = document.getElementById("timer");
  clearInterval(timerInterval);

  timerEl.innerText = `00:${secondsLeft < 10 ? "0" : ""}${secondsLeft}`;

  timerInterval = setInterval(() => {
    secondsLeft--;
    timerEl.innerText = `00:${secondsLeft < 10 ? "0" : ""}${secondsLeft}`;

    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      alert("⏰ Time up for this question!");
      nextQuestion();
    }
  }, 1000);
}

// ✅ Fetch questions from backend
async function loadQuestionsFromServer() {
  try {
    const response = await fetch(`/api/questions/${quizId}`);
    questions = await response.json();

    if (!questions || questions.length === 0) {
      document.getElementById("question").innerText = "⚠️ No questions found!";
      return;
    }

    loadQuestion();
  } catch (err) {
    console.error("Error loading questions:", err);
    document.getElementById("question").innerText = "Error loading questions!";
  }
}

// ✅ Load next question
function loadQuestion() {
  if (usedQuestions.length === questions.length) {
    showResult();
    return;
  }

  do {
    currentQuestionIndex = Math.floor(Math.random() * questions.length);
  } while (usedQuestions.includes(currentQuestionIndex));

  usedQuestions.push(currentQuestionIndex);
  questionOrder.push(currentQuestionIndex);

  const questionObj = questions[currentQuestionIndex];
  document.getElementById("question-number").innerText = `Q${currentQNumber}.`;
  document.getElementById("question").innerText = questionObj.question_text;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  const options = [questionObj.optionA, questionObj.optionB, questionObj.optionC, questionObj.optionD];
  options.forEach((opt) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerText = opt;
    div.addEventListener("click", () => {
      document.querySelectorAll(".option").forEach((el) => el.classList.remove("selected"));
      div.classList.add("selected");
      userAnswers[currentQuestionIndex] = opt;
    });
    optionsDiv.appendChild(div);
  });

  // ⏱️ Start 15s countdown for each question
  startTimer();
}

// ✅ Move to next question
function nextQuestion() {
  clearInterval(timerInterval);

  if (userAnswers[currentQuestionIndex] === undefined) {
    userAnswers[currentQuestionIndex] = "No Answer";
  }

  currentQNumber++;
  loadQuestion();
}
// ✅ Show result
async function showResult() {
  clearInterval(timerInterval);

  let score = 0;
  questionOrder.forEach((qIdx) => {
    const q = questions[qIdx];
    const userAns = userAnswers[qIdx];
    if (userAns === q.correct_option) score++;
  });

  // ✅ Save score temporarily in localStorage
  localStorage.setItem("score", score);
  localStorage.setItem("total", questions.length);
  localStorage.setItem("quiz_id", quizId);

  // ✅ Optionally send to backend
  try {
    const response = await fetch("/api/result/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: 1, // ⚠️ Replace with logged-in user ID
        quiz_id: quizId,
        score: score,
      }),
    });
    const data = await response.json();
    console.log("Result saved:", data);
  } catch (err) {
    console.error("Failed to save result:", err);
  }

  // ✅ Redirect to result page
  window.location.href = "Result.html";
}

loadQuestionsFromServer();
