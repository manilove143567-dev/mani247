
const authPanel = document.getElementById('authPanel');
const dashboard = document.getElementById('dashboard');
const form = document.getElementById('authForm');
const errorBox = document.getElementById('authError');

let isLogin = false;

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem('mani247_demo_users') || '{}');
  } catch {
    return {};
  }
}

function writeUsers(users) {
  localStorage.setItem('mani247_demo_users', JSON.stringify(users));
}

function showDashboard(username, coins) {
  authPanel.classList.add('hidden');
  dashboard.classList.remove('hidden');
  document.getElementById('memberName').textContent = username;
  document.getElementById('coinBalance').textContent = coins;
}

function showAuth() {
  dashboard.classList.add('hidden');
  authPanel.classList.remove('hidden');
}

document.getElementById('switchMode').addEventListener('click', () => {
  isLogin = !isLogin;
  document.getElementById('formTitle').textContent =
    isLogin ? 'Log in to MANI 247' : 'Create your account';
  document.getElementById('submitBtn').innerHTML =
    isLogin ? 'LOG IN <span>→</span>' : 'CREATE ACCOUNT <span>→</span>';
  document.getElementById('switchText').textContent =
    isLogin ? 'New here?' : 'Already a member?';
  document.getElementById('switchMode').textContent =
    isLogin ? 'Create account' : 'Log in';
  errorBox.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.textContent = '';

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const users = readUsers();

  if (isLogin) {
    if (!users[username] || users[username].password !== password) {
      errorBox.textContent = 'Username or password is incorrect.';
      return;
    }
    showDashboard(username, users[username].coins);
  } else {
    if (users[username]) {
      errorBox.textContent = 'That username is already taken.';
      return;
    }
    users[username] = { password, coins: 10 };
    writeUsers(users);
    showDashboard(username, 10);
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  form.reset();
  showAuth();
});
