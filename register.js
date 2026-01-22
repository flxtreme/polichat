// register.js - Handles user registration for PoliChat

import { openPolichatDB, STORE_USERS } from './indexeddb.js';


// Register user
async function registerUser(name, email, password) {
  const db = await openPolichatDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_USERS, 'readwrite');
    const store = tx.objectStore(STORE_USERS);
    // Simple base64 encoding as a placeholder for password 'encryption'
    const passwordHash = btoa(unescape(encodeURIComponent(password)));
    const createdAt = new Date().toISOString();
    const user = { name, email, passwordHash, createdAt };
    const req = store.add(user);
    req.onsuccess = () => resolve(user);
    req.onerror = (e) => reject(e.target.error);
  });
}

// Example usage: attach to form
window.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('register-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const password = form.elements['password'].value;
    try {
      await registerUser(name, email, password);
      alert('Registration successful!');
      window.location.href = './index.html';
    } catch (err) {
      alert('Registration failed: ' + err);
    }
  });
});
