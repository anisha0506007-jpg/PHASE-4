// import { API_KEY } from "./config.js";

const SUGGESTIONS = [
  "Space & Astronomy","World Capitals","Ancient Egypt",
  "Football","JavaScript","Bollywood",
  "Cricket","Anime","Cooking","Human Body"
];

const COUNTS = [5, 10, 15,20,25];

let state = {
  screen: "setup",
  dark: false,
  topic: "",
  count: 5,
  questions: [],
  current: 0,
  score: 0,
  answered: false
};

function toggleTheme() {
  state.dark = !state.dark;
  document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent =
    state.dark ? "☀️ Light" : "🌙 Dark";
}

function render() {
  const app = document.getElementById("app");

  if (state.screen === "setup") app.innerHTML = setupHTML();
  else if (state.screen === "loading") app.innerHTML = loadingHTML();
  else if (state.screen === "quiz") app.innerHTML = quizHTML();
  else app.innerHTML = resultHTML();
}

function setupHTML() {
  return `
  <div class="card">
    <div class="title">Pick Your Topic</div>

    <input id="topicInput" type="text"
      placeholder="Enter topic"
      value="${state.topic}"
      oninput="state.topic=this.value"
    />

    <div class="chips">
      ${SUGGESTIONS.map(s =>
        `<div class="chip ${state.topic===s?"active":""}" onclick="pickTopic('${s}')">${s}</div>`
      ).join("")}
    </div>

    <div class="chips">
      ${COUNTS.map(c =>
        `<div class="chip ${state.count===c?"active":""}" onclick="pickCount(${c})">${c}</div>`
      ).join("")}
    </div>

    <button onclick="startQuiz()" ${!state.topic ? "disabled":""}>
      Start Quiz
    </button>
  </div>`;
}

function loadingHTML() {
  return `<div class="card">Loading questions...</div>`;
}

function quizHTML() {
  const q = state.questions[state.current];

  return `
  <div class="card">
    <h3>Q ${state.current+1}/${state.questions.length}</h3>
    <p>${q.question}</p>

    ${q.options.map((o,i)=>
      `<button class="opt" onclick="answer(${i})">${o}</button>`
    ).join("")}

    ${state.answered ? `
      <p><b>Explanation:</b> ${q.reason}</p>
      <button onclick="nextQ()">Next</button>
    `:""}
  </div>`;
}

function resultHTML() {
  return `
  <div class="card">
    <h2>Score: ${state.score}/${state.questions.length}</h2>
    <button onclick="resetQuiz()">Play Again</button>
  </div>`;
}

function pickTopic(t){ state.topic = t; render(); }
function pickCount(c){ state.count = c; render(); }

function resetQuiz(){
  state.screen="setup";
  state.questions=[];
  state.current=0;
  state.score=0;
  state.answered=false;
  render();
}


async function startQuiz() {

  if (!state.topic) return;

  state.screen = "loading";
  render();

  try {
    const prompt = `Create ${state.count} MCQ questions on "${state.topic}".
Return ONLY JSON like this:
{"questions":[{"question":"...","options":["a","b","c","d"],"correct":0,"reason":"..."}]}
No markdown. No explanation.`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAk4hxThG1sc7DHb5M33-SuLkHrNpsKVuM`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    );

    const data = await res.json();

    const text = data.candidates[0].content.parts[0].text;

    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    state.questions = parsed.questions;
    state.screen = "quiz";

  } catch (err) {
    console.error(err);
    alert("Error fetching quiz");
    state.screen = "setup";
  }

  render();
}

function answer(i){
  if(state.answered) return;

  state.answered =true;
  const correct = state.questions[state.current].correct;
  const btns = document.querySelectorAll(".opt");


  if(i === correct){
    state.score++;
    btns[i].classList.add("correct");
  } else {
    btns[i].classList.add("wrong");
    btns[correct].classList.add("correct");
  }
   setTimeout(() => {
    render();
  }, 500);
  
}

function nextQ(){
  state.current++;
  state.answered=false;

  if(state.current >= state.questions.length){
    state.screen="result";
  }

  render();

}


render();