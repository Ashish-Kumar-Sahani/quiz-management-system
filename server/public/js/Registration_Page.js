document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullName = document.getElementById("FullName").value.trim();
  const userName = document.getElementById("UserName").value.trim();
  const gender = document.getElementById("gender").value;
  const email = document.getElementById("Email").value.trim();
  const password = document.getElementById("Password").value;
  const confirmPassword = document.getElementById("ConfirmPassword").value;

  if (!fullName || !userName || !email || !password || !gender) {
    alert("All fields are required!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  const res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, userName, gender, email, password }),
  });

  const data = await res.json();
  alert(data.message);

  if (data.success) {
    window.location.href = "../html/Login_Page.html";
  }
});

// Password Show/Hide
const toggleIcon = document.getElementById("toggleIcon");
const password = document.getElementById("Password");
const toggleImg = document.getElementById("toggleImg");

toggleIcon.addEventListener("click", (e) => {
  e.preventDefault();
  if (password.type === "password") {
    password.type = "text";
    toggleImg.src = toggleImg.dataset.showSrc;
  } else {
    password.type = "password";
    toggleImg.src = toggleImg.dataset.hideSrc;
  }
});