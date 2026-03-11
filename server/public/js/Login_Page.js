  const password = document.getElementById("Password");
    const toggleIcon = document.getElementById("toggleIcon");
    const toggleImg = toggleIcon.querySelector("img");
    
    //  Toggle Password Visibility
    toggleIcon.addEventListener("click", (e) => {
      e.preventDefault();
      if (password.type === "password") {
        password.type = "text";
        toggleImg.src = "visual.png";
      } else {
        password.type = "password";
        toggleImg.src = "hide.png";
      }
    });

    //  Login API Call
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("Password").value.trim();

  if (!username || !password) {
    document.getElementById("message").textContent = "Please fill all fields!";
    return;
  }

  try {
    const res = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (data.success) {
  localStorage.clear();

  // SAVE CURRENT LOGGED-IN USER
  localStorage.setItem("user_id", data.user.UserID);
  localStorage.setItem("username", data.user.Username);
  localStorage.setItem("fullName", data.user.FullName);
  localStorage.setItem("Email",data.user.Email)

  alert(data.message);

  //  redirect after saving data
  window.location.href = data.redirect;
}
else {
      document.getElementById("message").textContent = data.message;
    }
  } catch (error) {
    console.error("Login error:", error);
    document.getElementById("message").textContent = "Error connecting to server!";
  }
});
