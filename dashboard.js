document.addEventListener('DOMContentLoaded', () => {
  const INDICATOR_NAMES = {
    C: 'Clarity',
    D: 'Directness',
    P: 'Politeness',
    CL: 'Clearness'
  };

  const INDICATOR_FOCUS_TEXT = {
    C: 'Focus on structuring your thoughts more clearly in future scenarios.',
    D: 'Focus on stating your purpose clearly in the next scenarios.',
    P: 'Focus on maintaining respect while expressing your views.',
    CL: 'Focus on expressing clearness in your responses.'
  };

  async function loadDashboard() {
    const userId = localStorage.getItem('polichat_user_id');
    const tipsDiv = document.getElementById('dashboardTips');

    if (!userId) {
      tipsDiv.innerHTML = '<em>Please log in to view your dashboard.</em>';
      return;
    }

    try {
      const { openPolichatDB, STORE_ASSESSMENTS } = await import('./indexeddb.js');
      const db = await openPolichatDB();

      const assessments = [];
      const tx = db.transaction(STORE_ASSESSMENTS, 'readonly');
      const store = tx.objectStore(STORE_ASSESSMENTS);
      const req = store.index('userId').openCursor(IDBKeyRange.only(userId), 'prev');

      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          assessments.push(cursor.value);
          cursor.continue();
        } else {
          renderIndicators(assessments);
        }
      };
    } catch (err) {
      console.error(err);
      tipsDiv.innerHTML = '<em>Unable to load dashboard data.</em>';
    }
  }

  function renderIndicators(assessments) {
    const indicatorDiv = document.getElementById('indicatorProgress');
    const tipsDiv = document.getElementById('dashboardTips');

    let percentages = { C: 0, D: 0, P: 0, CL: 0 };

    if (assessments.length && assessments[0].data?.percentages) {
      percentages = assessments[0].data.percentages;
    }

    let lowestKey = null;
    let lowestValue = Infinity;

    Object.entries(percentages).forEach(([k, v]) => {
      if (v < lowestValue) {
        lowestValue = v;
        lowestKey = k;
      }
    });

    const radius = 20;
    const circumference = 2 * Math.PI * radius;

    indicatorDiv.innerHTML = Object.keys(INDICATOR_NAMES).map(key => {
      const isLowest = key === lowestKey;
      const percent = percentages[key];
      const progress = (percent / 100) * circumference;
      // stroke-dasharray: progress, remainder; stroke-dashoffset: 0
      return `
        <div class="indicator-card-item ${isLowest ? 'lowest' : ''}">
          <svg viewBox="0 0 50 50" class="indicator-svg">
            <circle cx="25" cy="25" r="${radius}" class="bg" />
            <circle
              cx="25"
              cy="25"
              r="${radius}"
              class="progress"
              style="stroke-dasharray:${progress} ${circumference - progress}; stroke-dashoffset:0;"
            />
          </svg>
          <div class="indicator-value">${percent}%</div>
          <div class="indicator-label">${INDICATOR_NAMES[key]}</div>
        </div>
      `;
    }).join('');

    if (lowestKey) {
      tipsDiv.innerHTML = `
        <div class="indicator-focus">
          <strong>${INDICATOR_NAMES[lowestKey]}</strong> is currently your lowest-scoring indicator.
          ${INDICATOR_FOCUS_TEXT[lowestKey]}
        </div>
      `;
    } else {
      tipsDiv.innerHTML = '<em>Complete an assessment to see your indicators.</em>';
    }
  }

  loadDashboard();
});
