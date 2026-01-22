// login.js - Handles user login for PoliChat
import { openPolichatDB, STORE_USERS } from './indexeddb.js';

// Simple base64 encoding to match register.js
function encodePassword(password) {
  return btoa(unescape(encodeURIComponent(password)));
}

async function loginUser(email, password) {
  const db = await openPolichatDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_USERS, 'readonly');
    const store = tx.objectStore(STORE_USERS);
    const index = store.index('email');
    const req = index.get(email);
    req.onsuccess = () => {
      const user = req.result;
      if (!user) {
        reject('User not found');
        return;
      }
      const passwordHash = encodePassword(password);
      if (user.passwordHash === passwordHash) {
        resolve(user);
      } else {
        reject('Incorrect password');
      }
    };
    req.onerror = (e) => reject(e.target.error);
  });
}

// Example usage: attach to form
window.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.elements['email'].value.trim();
    const password = form.elements['password'].value;
    try {
      const user = await loginUser(email, password);
      // Set login flag for guard
      localStorage.setItem('polichat_logged_in', '1');
      // Store user id and name for later use
      if (user && user.id) localStorage.setItem('polichat_user_id', user.id);
      if (user && user.name) localStorage.setItem('polichat_user_name', user.name);
      alert('Login successful!');
      window.location.href = './splash.html';
    } catch (err) {
      alert('Login failed: ' + err);
    }
  });
});
