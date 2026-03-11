document.addEventListener("DOMContentLoaded", () => {

  const score   = localStorage.getItem("score") || 0;
  const total   = localStorage.getItem("total") || 10;
  const quiz_id = localStorage.getItem("quiz_id");

  showResult(Number(score), Number(total), quiz_id);
});


function showResult(score, total, quiz_id) {

  document.getElementById("score").textContent = score;
  document.getElementById("total").textContent = total;

  const percentage = total > 0 ? (score / total) * 100 : 0;
  const msg = document.getElementById("wishing");

  if (percentage >= 80) {
    msg.textContent = "🎉 Excellent! You passed!";
  } 
  else if (percentage >= 50) {
    msg.textContent = "🙂 Good effort, keep learning!";
  } 
  else {
    msg.textContent = "😔 Better luck next time!";
  }

  localStorage.setItem("score", score);
  localStorage.setItem("quiz_id", quiz_id);
}

function viewResult() {

  const user_id = localStorage.getItem("user_id");
  const quiz_id = localStorage.getItem("quiz_id");
  const score   = localStorage.getItem("score");

  if (!user_id || !quiz_id || !score) {
    alert("User / Quiz / Score missing");
    return;
  }
  

  fetch("/api/results/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: Number(user_id),
      quiz_id: Number(quiz_id),
      score: Number(score)
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      window.location.href = "View_Result.html";
    } else {
      alert("Result save failed");
    }
  })
  .catch(() => alert("Server error"));
}

function retakeQuiz() {
  window.location.href = "Html_Quiz.html";
}

function initializePageProtection() {
  localStorage.setItem("quizCompleted", "true");
  history.pushState(null, null, location.href);
  window.onpopstate = function () {
    window.location.replace("profile");
  };
}

document.addEventListener("DOMContentLoaded", initializePageProtection);


