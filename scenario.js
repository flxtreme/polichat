/* ===========================
   STATE
=========================== */

let scenarioIndex = 0;
let scenarioOrder = window.shuffleScenarios(window.scenarios);
let selections = [];
let selectedOption = null;

/* ===========================
   ELEMENTS
=========================== */

const messagesEl = document.getElementById("messages");
const optionsEl = document.getElementById("options");
const progressBarsEl = document.getElementById("progressBars");
const scenarioCountEl = document.getElementById("scenarioCount");
const finishBtn = document.getElementById("finishBtn");

const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const finishAssessmentBtn = document.getElementById("finishAssessmentBtn");

const feedbackEl = document.getElementById("feedback");
const overlayEl = document.getElementById("overlay");

/* ===========================
   INIT
=========================== */

init();

function init() {
  messagesEl.innerHTML = "";
  optionsEl.innerHTML = "";
  progressBarsEl.innerHTML = "";

  selections = [];
  scenarioIndex = 0;

  renderProgress();
  renderScenario();

  // Add finish assessment button handler
  if (finishAssessmentBtn) {
    finishAssessmentBtn.onclick = async function() {
      // Save assessment to IndexedDB
      try {
        const userId = localStorage.getItem('polichat_user_id') || 'demo-user';
        const { saveAssessment } = await import('./assessment-store.js');
        await saveAssessment(userId, window.POLICHAT_RESULTS);
      } catch (e) {
        console.error('Failed to save assessment:', e);
      }
      window.location.href = 'reflection.html';
    };
  }
}

/* ===========================
   SCENARIO FLOW
=========================== */

function renderScenario() {
  const scenario = scenarioOrder[scenarioIndex];
  if (!scenario) return endScenario();

  if (scenarioIndex > 0) {
    const sysDiv = document.createElement("div");
    sysDiv.className = "bubble receiver";
    sysDiv.textContent = "Next...";
    messagesEl.appendChild(sysDiv);
    scrollDown();

    setTimeout(() => {
      renderReceiver(scenario.prompt);
      renderOptions(scenario);
      updateProgress();
    }, 600);
  } else {
    renderReceiver(scenario.prompt);
    renderOptions(scenario);
    updateProgress();
  }
}

/* ===========================
   CHAT BUBBLES
=========================== */

function renderReceiver(text) {
  const div = document.createElement("div");
  div.className = "bubble receiver";
  div.textContent = text;
  messagesEl.appendChild(div);
  scrollDown();
}

function renderSender(text) {
  const div = document.createElement("div");
  div.className = "bubble sender";
  div.textContent = text;
  messagesEl.appendChild(div);
  scrollDown();
}

/* ===========================
   OPTIONS / INPUT
=========================== */

function renderOptions(scenario) {
  optionsEl.innerHTML = "";
  optionsEl.style.display = "none";

  selectedOption = null;
  chatInput.textContent = "Select a response…";
  sendBtn.disabled = true;

  scenario.options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option.text;
    btn.onclick = () => {
      selectedOption = option;
      chatInput.textContent = option.text;
      sendBtn.disabled = false;
      optionsEl.style.display = "none";
    };
    optionsEl.appendChild(btn);
  });
}

chatInput.onclick = () => {
  if (optionsEl.innerHTML.trim()) {
    optionsEl.style.display = "flex";
  }
};

sendBtn.onclick = () => {
  if (!selectedOption) return;
  optionsEl.style.display = "none";
  sendBtn.disabled = true;
  handleOptionClick(scenarioOrder[scenarioIndex], selectedOption);
};

/* ===========================
   OPTION SELECTION
=========================== */

function handleOptionClick(scenario, option) {
  optionsEl.innerHTML = "";
  renderSender(option.text);

  selections.push({
    scenarioId: scenario.id,
    optionId: option.id
  });

  const percentages = window.computePercentages(selections);
  const feedback = window.getOptionFeedback(
    scenario.id,
    option.id,
    percentages
  );

  setTimeout(() => showFeedback(feedback), 400);
}

/* ===========================
   FEEDBACK
=========================== */

function showFeedback(feedback) {
  let html = '<div class="feedback-columns">';

  html += '<div class="feedback-col"><strong>Met</strong>';
  html += feedback.met.length
    ? feedback.met.map(k =>
        `<span class="chip good"><span class="dot"></span>${window.INDICATOR_NAMES[k]}</span>`
      ).join(" ")
    : '<span class="chip none">None</span>';
  html += '</div>';

  html += '<div class="feedback-col"><strong>Missed</strong>';
  html += feedback.missed.length
    ? feedback.missed.map(k =>
        `<span class="chip bad"><span class="dot"></span>${window.INDICATOR_NAMES[k]}</span>`
      ).join(" ")
    : '<span class="chip none">None</span>';
  html += '</div></div>';

  const div = document.createElement("div");
  div.className = "bubble receiver feedback-bubble";
  div.innerHTML = html;
  messagesEl.appendChild(div);
  scrollDown();

  if (feedback.indicator) {
    const tipsObj = window.IMPROVEMENT_TIPS[feedback.indicator];
    if (tipsObj?.tips?.length) {
      setTimeout(() => {
        const tipsDiv = document.createElement("div");
        tipsDiv.className = "bubble receiver tips-bubble";
        tipsDiv.innerHTML = `
          <span class="tips-icon" title="Tips">💡</span>
          <span class="tips-content">
            <div style="font-weight:600;color:var(--accent-2,#06b6d4);margin-bottom:0.3em;">
              Tips to improve your ${window.INDICATOR_NAMES[feedback.indicator].toLowerCase()}:
            </div>
            <ul>
              ${tipsObj.tips.map(t => `<li>${t}</li>`).join("")}
            </ul>
          </span>
        `;
        messagesEl.appendChild(tipsDiv);
        scrollDown();
      }, 900);
      return advanceScenario(2200);
    }
  }

  if (feedback.tip) {
    setTimeout(() => renderReceiver(feedback.tip), 600);
    return advanceScenario(1600);
  }

  advanceScenario(1000);
}

function advanceScenario(delay) {
  setTimeout(() => {
    scenarioIndex++;
    renderScenario();
  }, delay);
}

/* ===========================
   PROGRESS
=========================== */

function renderProgress() {
  ["C", "D", "P", "CL"].forEach(key => {
    const row = document.createElement("div");
    row.className = "bar";
    row.innerHTML = `
      <div class="name">${window.INDICATOR_NAMES[key]}</div>
      <div class="track"><div class="fill" id="bar-${key}"></div></div>
      <div class="pct" id="pct-${key}">0%</div>
    `;
    progressBarsEl.appendChild(row);
  });
}

function updateProgress() {
  const total = scenarioOrder.length;
  scenarioCountEl.textContent = `Scenario ${scenarioIndex + 1} of ${total}`;

  const percentages = window.computePercentages(selections);
  Object.keys(percentages).forEach(key => {
    document.getElementById(`bar-${key}`).style.width = percentages[key] + "%";
    document.getElementById(`pct-${key}`).textContent = percentages[key] + "%";
  });
}

/* ===========================
   END
=========================== */

function endScenario() {
  renderReceiver("You’ve completed all scenarios. Great work!");

  const tips = window.tipsForLowest(
    window.computePercentages(selections)
  );

  if (tips) {
    const tipsDiv = document.createElement("div");
    tipsDiv.className = "bubble receiver tips-bubble";
    tipsDiv.innerHTML = `
      <span class="tips-icon" title="Tips">💡</span>
      <span class="tips-content">
        <div style="font-weight:600;color:var(--accent-2,#06b6d4);margin-bottom:0.3em;">
          ${tips.header}
        </div>
        <ul>
          ${tips.tips.map(t => `<li>${t}</li>`).join("")}
        </ul>
      </span>
    `;
    messagesEl.appendChild(tipsDiv);
    scrollDown();
  }

  // Hide input and send button, show finish/submit button
  chatInput.style.display = "none";
  sendBtn.style.display = "none";
  finishAssessmentBtn.style.display = "inline-block";

  // Save results as JSON object for later use
  window.POLICHAT_RESULTS = {
    selections: [...selections],
    percentages: window.computePercentages(selections),
    completedAt: new Date().toISOString()
  };
  // (IndexDB storage will be implemented later)
}

/* ===========================
   HELPERS
=========================== */

function scrollDown() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
