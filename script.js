const backend = "http://localhost:5000";

const questions = {
  "Web Developer": [
    "Explain event loop in JavaScript?",
    "What is REST API?",
    "Explain Flexbox vs Grid?"
  ],
  "Software Engineer": [
    "Explain OOPS in simple terms.",
    "What is time complexity?",
    "What is multithreading?"
  ],
  "Machine Learning": [
    "What is overfitting?",
    "Bias vs Variance?",
    "Supervised vs Unsupervised Learning?"
  ]
};

let currentQuestionIndex = 0;

const roleSelect = document.getElementById("role");
const questionBox = document.getElementById("question");

roleSelect.addEventListener("change", () => {
  currentQuestionIndex = 0;
  questionBox.innerText = questions[roleSelect.value][0];
});

questionBox.innerText = questions["Web Developer"][0];


// ---------- INTERVIEW ----------
async function submitInterview() {
  const role = roleSelect.value;
  const question = questionBox.innerText;
  const answer = document.getElementById("answer").value;

  const resultBox = document.getElementById("interviewResult");
  resultBox.innerText = "Thinking...";

  const res = await fetch(`${backend}/interview`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, question, answer })
  });

  const data = await res.json();
  resultBox.innerText = data.result || "Error!";

  currentQuestionIndex++;
  if (currentQuestionIndex < questions[role].length)
    questionBox.innerText = questions[role][currentQuestionIndex];
}


// ---------- RESUME ----------
async function submitResume() {
  const file = document.getElementById("resumeFile").files[0];
  const resultBox = document.getElementById("resumeResult");

  if (!file) {
    alert("Upload a resume first");
    return;
  }

  resultBox.innerText = "Analyzing...";

  const formData = new FormData();
  formData.append("resume", file);

  const res = await fetch(`${backend}/resume`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  resultBox.innerText = data.result || "Error!";
}
