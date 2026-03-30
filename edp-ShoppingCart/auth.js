// ─── AUTH STATE ───
// Demo-only — never store plain passwords in production.
// USER_KEY matches what script.js reads for checkout: localStorage.getItem("user")

const USER_KEY  = "user";
const USERS_KEY = "ds_users";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(USER_KEY) || "null");
}

function setCurrentUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// ─── MODAL CONTROLS ───
function openAuth() {
  document.getElementById("auth-overlay").classList.add("open");
  document.getElementById("auth-modal").classList.add("open");
}

function closeAuth() {
  document.getElementById("auth-overlay").classList.remove("open");
  document.getElementById("auth-modal").classList.remove("open");
  clearErrors();
}

function switchTab(tab) {
  const isLogin = tab === "login";
  document.getElementById("form-login").style.display  = isLogin ? "block" : "none";
  document.getElementById("form-signup").style.display = isLogin ? "none"  : "block";
  document.getElementById("tab-login").classList.toggle("active",  isLogin);
  document.getElementById("tab-signup").classList.toggle("active", !isLogin);
  clearErrors();
}

function clearErrors() {
  document.getElementById("login-error").textContent  = "";
  document.getElementById("signup-error").textContent = "";
}

// ─── LOGIN ───
function doLogin() {
  const email    = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;
  const errEl    = document.getElementById("login-error");

  if (!email || !password) {
    errEl.textContent = "Please fill in all fields.";
    return;
  }

  const match = getUsers().find(u => u.email === email && u.password === password);

  if (!match) {
    errEl.textContent = "Invalid email or password.";
    return;
  }

  setCurrentUser(match);
  updateAuthUI();
  closeAuth();
  toast(`yo, ${match.username}!`);
}

// ─── SIGNUP ───
function doSignup() {
  const username = document.getElementById("signup-username").value.trim();
  const email    = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  const confirm  = document.getElementById("signup-confirm").value;
  const errEl    = document.getElementById("signup-error");

  if (!username || !email || !password || !confirm) {
    errEl.textContent = "Please fill in all fields.";
    return;
  }

  if (password !== confirm) {
    errEl.textContent = "Passwords do not match.";
    return;
  }

  if (password.length < 6) {
    errEl.textContent = "Password must be at least 6 characters.";
    return;
  }

  const users = getUsers();

  if (users.find(u => u.email === email)) {
    errEl.textContent = "An account with that email already exists.";
    return;
  }

  const newUser = { username, email, password };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);
  updateAuthUI();
  closeAuth();
  toast(`Account created! Welcome, ${username}!`);
}

// ─── LOGOUT ───
function logout() {
  localStorage.removeItem(USER_KEY);
  updateAuthUI();
  toast("Logged out.");
}

// ─── UI SYNC ───
function updateAuthUI() {
  const user     = getCurrentUser();
  const authBtn  = document.getElementById("auth-btn");
  const userInfo = document.getElementById("user-info");
  const greeting = document.getElementById("user-greeting");

  if (user) {
    authBtn.style.display  = "none";
    userInfo.style.display = "flex";
    greeting.textContent   = `YO, ${user.username.toUpperCase()}`;
  } else {
    authBtn.style.display  = "";
    userInfo.style.display = "none";
  }
}

// ─── INIT ───
updateAuthUI();