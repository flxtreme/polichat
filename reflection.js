// reflection.js
// Handles reflection form, comments, and navigation

document.addEventListener('DOMContentLoaded', function() {
  const commentsList = document.getElementById('commentsList');
  const reflectionForm = document.getElementById('reflectionForm');
  const reflectionInput = document.getElementById('reflectionInput');
  const goToDashboardBtn = document.getElementById('goToDashboardBtn');


  function renderComments(comments) {
    commentsList.innerHTML = '';
    comments.slice(0, 3).forEach(comment => {
      const div = document.createElement('div');
      div.className = 'reflection-comment';
      div.innerHTML = `<strong>${comment.name}:</strong> ${comment.message}`;
      commentsList.appendChild(div);
    });
  }

  async function loadComments() {
    try {
      const { openPolichatDB, STORE_COMMENTS } = await import('./indexeddb.js');
      const db = await openPolichatDB();
      const tx = db.transaction(STORE_COMMENTS, 'readonly');
      const store = tx.objectStore(STORE_COMMENTS);
      const req = store.openCursor(null, 'prev');
      const comments = [];
      req.onsuccess = function(e) {
        const cursor = e.target.result;
        if (cursor && comments.length < 3) {
          comments.push(cursor.value);
          cursor.continue();
        } else {
          renderComments(comments);
        }
      };
      req.onerror = function() {
        renderComments([]);
      };
    } catch (err) {
      renderComments([]);
    }
  }

  reflectionForm.onsubmit = async function(e) {
    e.preventDefault();
    const val = reflectionInput.value.trim();
    if (val) {
      // Save reflection as comment in IndexedDB
      try {
        const userId = localStorage.getItem('polichat_user_id') || 'demo-user';
        const name = localStorage.getItem('polichat_user_name') || 'Anonymous';
        const { saveComment } = await import('./comment-store.js');
        await saveComment(userId, name, val);
      } catch (err) {
        console.error('Failed to save comment:', err);
      }
      reflectionInput.value = '';
      loadComments();
    }
  };

  goToDashboardBtn.onclick = function() {
    window.location.href = 'dashboard.html';
  };

  // Initial load
  loadComments();
});
