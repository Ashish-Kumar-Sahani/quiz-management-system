
// Initialize quiz variables
let timerInterval;
let questionOrder = [];
let questions = [];
let userAnswers = {};
let quizId = localStorage.getItem("quiz_id") || "";

if (localStorage.getItem("quizCompleted") === "true") {
  window.location.replace("Home.html"); // ya Dashboard.html
}

function showResult() {
  clearInterval(timerInterval);

  let score = 0;
  questionOrder.forEach((qIdx) => {
    const q = questions[qIdx];
    const userAns = userAnswers[qIdx];
    if (userAns === q.correct_option) score++;
  });

  // Store for next page (Result.html)
  localStorage.setItem("score", score);
  localStorage.setItem("total", questions.length);
  localStorage.setItem("quiz_id", quizId);
  localStorage.setItem("user_id", 1); // Replace with actual logged user ID
  localStorage.setItem("userAnswers", JSON.stringify(userAnswers));

  // Send result to backend
  fetch("/api/results/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: 1,
      quiz_id: quizId,
      score: score
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);
    //  Redirect to Result page
    window.location.href = "/html/Result.html";
  })
  .catch(err => {
    console.error("Error saving result:", err);
    //  Redirect to Result page
    window.location.href = "/html/Result.html";
  });
}
