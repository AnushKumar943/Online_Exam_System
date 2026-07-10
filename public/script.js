let time = 300;
let violations = 0;
let answers = [];

// TIMER
setInterval(() => {
  document.getElementById("timer").innerText =
    "Time Left: " + time-- + "s";
  if (time < 0) submitExam();
}, 1000);

// ANTI-CHEATING
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    violations++;
    alert("Warning! Tab switch detected");
    if (violations >= 3) {
      alert("Exam terminated");
      submitExam();
    }
  }
});

// LOAD QUESTIONS
fetch("/api/exam/start", {
  headers: {
    "Authorization": localStorage.getItem("token")
  }
})
.then(res => res.json())
.then(data => {
  const form = document.getElementById("examForm");

  data.questions.forEach((q, index) => {
    const div = document.createElement("div");

    div.innerHTML = `<p><b>${index + 1}. ${q.question}</b></p>`;

    q.options.forEach((opt, i) => {
      div.innerHTML += `
        <input type="radio" name="q${index}" value="${i}"
        onchange="answers[${index}] = ${i}">
        ${opt}<br>
      `;
    });

    form.appendChild(div);
  });
});

// SUBMIT EXAM
function submitExam() {
  fetch("/api/exam/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": localStorage.getItem("token")
    },
    body: JSON.stringify({ answers, violations })
  })
  .then(res => res.json())
  .then(data => {
    alert("Your Score: " + data.score);
    window.location.reload();
  });
}
