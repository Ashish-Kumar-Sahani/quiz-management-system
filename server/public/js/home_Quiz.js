const settingsIcon = document.getElementById('settingsIcon');
const profileMenu = document.getElementById('profileMenu');

settingsIcon.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent accidental close
  profileMenu.classList.toggle('show');
});

// Load user data from localStorage
document.addEventListener("DOMContentLoaded", () => {

  const headerFullName = document.getElementById("headerFullName");
  const fullName = document.getElementById("fullName");
  const userEmail = document.getElementById("userEmail");

  const name  = localStorage.getItem("fullName") || "Guest User";
  const Email = localStorage.getItem("Email") || "guest@example.com";

  if (headerFullName) headerFullName.innerText = name;
  if (fullName) fullName.innerText = name;
  if (userEmail) userEmail.innerText = Email;

});
//LogoutBtn
document.getElementById("logoutBtn").addEventListener("click", () => {

  localStorage.clear();
  window.location.replace("/login");
});



// Update profile redirect
document.getElementById('updateProfileBtn').addEventListener('click', () => {
  window.location.href = 'updateProfile.html';
});

// Close menu if clicked outside
window.addEventListener('click', (e) => {
  if (!profileMenu.contains(e.target) && !settingsIcon.contains(e.target)) {
    profileMenu.classList.remove('show');
  }
});
//Leaderboard
document.addEventListener("DOMContentLoaded", loadLeaderboard);

async function loadLeaderboard() {
  const ul = document.getElementById("leaderboardList");
  const TOTAL = 15; // total quiz questions

  if (!ul) {
    console.error("❌ leaderboardList not found");
    return;
  }

  ul.innerHTML = "<li>⏳ Loading leaderboard...</li>";

  try {
    const res = await fetch("/api/results/leaderboard");

    if (!res.ok) throw new Error("API error");

    const data = await res.json();

    if (!data.success || data.data.length === 0) {
      ul.innerHTML = "<li>No leaderboard data</li>";
      return;
    }

    ul.innerHTML = "";

    data.data.forEach((u, i) => {
      const percent = (Number(u.score) / TOTAL) * 100;

      const medal =
        i === 0 ? "🥇" :
        i === 1 ? "🥈" :
        i === 2 ? "🥉" : "⭐";

      const li = document.createElement("li");
      li.textContent = `${medal} ${u.FullName} — ${percent.toFixed(1)}%`;
      ul.appendChild(li);
    });

  } catch (err) {
    console.error("❌ Leaderboard fetch error:", err);
    ul.innerHTML = "<li>❌ Failed to load leaderboard</li>";
  }
}