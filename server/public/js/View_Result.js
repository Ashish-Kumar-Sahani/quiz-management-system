document.addEventListener("DOMContentLoaded", loadResults);

async function loadResults() {
  const loading = document.getElementById("loading");
  const container = document.getElementById("result-Container");

  const user_id = localStorage.getItem("user_id");
  console.log("USER ID:", user_id);

  if (!user_id) {
    loading.innerText = "❌ Please login first";
    return;
  }

  try {
    const res = await fetch(`/api/results/user?user_id=${user_id}`);
    const data = await res.json();

    console.log("API RESPONSE:", data);

    if (!data.success || data.data.length === 0) {
      loading.innerText = "⚠️ No results found";
      return;
    }
//Show UserName
document.getElementById("FullName").innerText ="Welcome "+data.data[0].FullName;
    let html = `
      <table>
        <tr>
          <th>Full Name</th>
          <th>Quiz ID</th>
          <th>Score</th>
          <th>Date</th>
        </tr>
    `;

    data.data.forEach(r => {
      html += `
        <tr>
          <td>${r.FullName}</td>
          <td>${r.quiz_id}</td>
          <td>${r.score}</td>
          <td>${new Date(r.submitted_at).toLocaleString()}</td>
        </tr>
      `;
    });

    html += "</table>";

    container.innerHTML = html;
    container.style.display = "block";
    loading.style.display = "none";

  } catch (err) {
    console.error("FETCH ERROR:", err);
    loading.innerText = "❌ Failed to load results";
  }
}