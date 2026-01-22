// auth.js - Simple authentication guard for PoliChat

function isLoggedIn() {
  // You can use localStorage/sessionStorage or IndexedDB for real auth
  // Here, we use a simple flag for demonstration
  return localStorage.getItem('polichat_logged_in') === '1';
}

function setLoggedIn() {
  localStorage.setItem('polichat_logged_in', '1');
}

function setLoggedOut() {
  localStorage.removeItem('polichat_logged_in');
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = './index.html';
  }
}

export { isLoggedIn, setLoggedIn, setLoggedOut, requireAuth };
