// Facts page script

document.addEventListener("DOMContentLoaded", () => {
  renderFacts(FACTS);
  setupCategoryFilters();
  renderQuiz();
});

// ── Facts grid ───────────────────────────────────────
function factCardHTML(fact) {
  const catLabel = fact.category.charAt(0).toUpperCase() + fact.category.slice(1);
  return `
    <div class="fact-card" data-cat="${fact.category}">
      <div class="fact-icon">${fact.emoji}</div>
      <div class="fact-content">
        <h4>${catLabel}</h4>
        <p>${fact.text}</p>
      </div>
    </div>
  `;
}

function renderFacts(facts) {
  const container = document.getElementById("factsGrid");
  if (!container) return;

  if (facts.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#999;grid-column:1/-1;padding:3rem 0;">No facts in this category.</p>`;
    return;
  }

  container.innerHTML = facts.map(factCardHTML).join("");
}

function setupCategoryFilters() {
  const buttons = document.querySelectorAll("[data-cat]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const cat = btn.dataset.cat;
      const filtered = cat === "all" ? FACTS : FACTS.filter((f) => f.category === cat);
      renderFacts(filtered);
    });
  });
}

// ── Quiz ─────────────────────────────────────────────
let quizIndex = 0;
let quizScore = 0;
let answered  = false;

function renderQuiz() {
  const container = document.getElementById("quizBox");
  if (!container) return;

  if (quizIndex >= QUIZ.length) {
    container.innerHTML = `
      <div style="text-align:center">
        <div style="font-size:3rem;margin-bottom:1rem">&#x1F3C6;</div>
        <h3 style="font-size:1.5rem;margin-bottom:0.75rem">Quiz Complete!</h3>
        <p style="font-size:1.1rem;margin-bottom:1.5rem">
          You scored <strong>${quizScore}</strong> out of <strong>${QUIZ.length}</strong>
        </p>
        <p style="margin-bottom:1.5rem;color:rgba(255,255,255,0.7)">
          ${getRating(quizScore, QUIZ.length)}
        </p>
        <button class="btn btn-white" onclick="restartQuiz()">Play Again</button>
      </div>
    `;
    return;
  }

  const q = QUIZ[quizIndex];
  answered = false;

  container.innerHTML = `
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options
        .map(
          (opt, i) =>
            `<button class="quiz-option" data-index="${i}">${opt}</button>`
        )
        .join("")}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <div class="quiz-nav">
      <span>Question ${quizIndex + 1} / ${QUIZ.length}</span>
      <span class="quiz-score">Score: ${quizScore}</span>
    </div>
  `;

  container.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => handleAnswer(btn, q));
  });
}

function handleAnswer(btn, q) {
  if (answered) return;
  answered = true;

  const chosen = parseInt(btn.dataset.index, 10);
  const feedback = document.getElementById("quizFeedback");

  // Disable all options
  document.querySelectorAll(".quiz-option").forEach((b) => (b.disabled = true));

  if (chosen === q.answer) {
    btn.classList.add("correct");
    quizScore++;
    feedback.textContent = "Correct! ✅";
  } else {
    btn.classList.add("wrong");
    document.querySelectorAll(".quiz-option")[q.answer].classList.add("correct");
    feedback.textContent = "Not quite. ❌";
  }

  // Advance after short delay
  setTimeout(() => {
    quizIndex++;
    renderQuiz();
  }, 1800);
}

function restartQuiz() {
  quizIndex = 0;
  quizScore = 0;
  answered  = false;
  renderQuiz();
}

function getRating(score, total) {
  const pct = score / total;
  if (pct === 1)   return "Perfect score! You're a true dog expert! 🐕";
  if (pct >= 0.75) return "Great job! You know your dogs well! 🎉";
  if (pct >= 0.5)  return "Not bad! Keep learning about our furry friends! 📚";
  return "Keep exploring — there's so much to discover about dogs! 🐾";
}

// Expose for inline onclick
window.restartQuiz = restartQuiz;
