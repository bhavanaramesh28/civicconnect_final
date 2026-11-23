// main.js - shared by every page: navbar, routing, light/dark mode, API helper, utilities.

const CATEGORIES = [
  { name: 'Road damage', icon: 'fa-road', text: 'Potholes, cracks and broken pavements.' },
  { name: 'Garbage collection', icon: 'fa-trash-can', text: 'Missed pickups and overflowing bins.' },
  { name: 'Water supply', icon: 'fa-faucet-drip', text: 'No water, low pressure or leaking pipes.' },
  { name: 'Streetlight problems', icon: 'fa-lightbulb', text: 'Lights that are out or flickering.' },
  { name: 'Drainage problems', icon: 'fa-water', text: 'Blocked drains and waterlogged roads.' },
  { name: 'Traffic issues', icon: 'fa-traffic-light', text: 'Broken signals, jams and unsafe junctions.' },
  { name: 'Other civic problems', icon: 'fa-city', text: 'Anything else that affects your area.' }
];

// ==========================================================================
// Theme (Light / Dark Mode) Management
// ==========================================================================
function getStoredTheme() {
  const saved = localStorage.getItem('civic_theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('civic_theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || getStoredTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  toast(`Switched to ${next} mode`);
}

// Ensure theme is applied immediately
applyTheme(getStoredTheme());

// ==========================================================================
// API Helper & Utilities
// ==========================================================================
async function api(url, options = {}) {
  const opts = { credentials: 'same-origin', ...options };
  if (opts.body && !(opts.body instanceof FormData)) {
    opts.headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    opts.body = JSON.stringify(opts.body);
  }
  let res;
  try {
    res = await fetch(url, opts);
  } catch (e) {
    throw new Error('Cannot reach the server. Is it running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function esc(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function fmtDate(value) {
  if (!value) return '';
  const d = new Date(value.replace(' ', 'T') + 'Z');
  return d.toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function badge(status) {
  const cls = status === 'Resolved' ? 'resolved' : status === 'In Progress' ? 'progress' : 'pending';
  const icon = status === 'Resolved' ? 'fa-circle-check' : status === 'In Progress' ? 'fa-spinner' : 'fa-clock';
  return `<span class="badge ${cls}"><i class="fa-solid ${icon}"></i> ${esc(status)}</span>`;
}

function showAlert(el, type, message) {
  el.className = `alert alert-${type} show`;
  el.textContent = message;
}

function hideAlert(el) {
  el.className = 'alert';
}

function toast(message) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

// Injects ambient glow lights into background
function injectAmbientLights() {
  if (!document.querySelector('.ambient-glow-1')) {
    const g1 = document.createElement('div');
    g1.className = 'ambient-glow ambient-glow-1';
    document.body.prepend(g1);
  }
  if (!document.querySelector('.ambient-glow-2')) {
    const g2 = document.createElement('div');
    g2.className = 'ambient-glow ambient-glow-2';
    document.body.prepend(g2);
  }
}

// ==========================================================================
// Layout Builder: Navbar & Footer for Each Distinct Page
// ==========================================================================
async function buildLayout() {
  injectAmbientLights();

  let user = null;
  try {
    user = (await api('/api/auth/me')).user;
  } catch (e) {
    // Treat as logged out visitor
  }

  // Determine current active page cleanly
  const currentPath = (location.pathname || '/').toLowerCase().replace(/\.html$/, '').replace(/^\//, '');
  const isPage = (route) => {
    const r = route.toLowerCase().replace(/\.html$/, '').replace(/^\//, '');
    if ((r === '' || r === 'home' || r === 'index') && (currentPath === '' || currentPath === 'home' || currentPath === 'index')) {
      return 'active';
    }
    return currentPath === r ? 'active' : '';
  };

  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';

    // Build navigation links according to login status
    let navItems = `<li><a href="/home" class="${isPage('/home')}">Home</a></li>`;
    navItems += `<li><a href="/track" class="${isPage('/track')}">Track Issue</a></li>`;

    if (user && user.role === 'admin') {
      navItems += `<li><a href="/admin" class="${isPage('/admin')}"><i class="fa-solid fa-gauge-high"></i> Admin Dashboard</a></li>`;
      navItems += `<li><a href="/report" class="${isPage('/report')}">Submit Report</a></li>`;
      navItems += `<li><a href="/about" class="${isPage('/about')}">About</a></li>`;
      navItems += `<li><a href="/contact" class="${isPage('/contact')}">Contact</a></li>`;
    } else if (user && user.role === 'citizen') {
      navItems += `<li><a href="/report" class="${isPage('/report')}"><i class="fa-solid fa-bullhorn"></i> Report Issue</a></li>`;
      navItems += `<li><a href="/my-complaints" class="${isPage('/my-complaints')}"><i class="fa-solid fa-folder-open"></i> My Complaints</a></li>`;
      navItems += `<li><a href="/admin-login" class="${isPage('/admin-login')}">Admin Login</a></li>`;
      navItems += `<li><a href="/about" class="${isPage('/about')}">About</a></li>`;
      navItems += `<li><a href="/contact" class="${isPage('/contact')}">Contact</a></li>`;
    } else {
      navItems += `<li><a href="/report" class="${isPage('/report')}">Report Issue</a></li>`;
      navItems += `<li><a href="/login" class="${isPage('/login')}">Citizen Portal</a></li>`;
      navItems += `<li><a href="/admin-login" class="${isPage('/admin-login')}">Admin Portal</a></li>`;
      navItems += `<li><a href="/about" class="${isPage('/about')}">About</a></li>`;
      navItems += `<li><a href="/contact" class="${isPage('/contact')}">Contact</a></li>`;
    }

    // User / Auth actions
    let authArea = '';
    if (user) {
      authArea = `
        <span class="user-badge ${user.role}">
          <i class="fa-solid ${user.role === 'admin' ? 'fa-shield-halved' : 'fa-user'}"></i>
          <span>${esc(user.name.split(' ')[0])}</span>
        </span>
        <button class="btn btn-outline btn-sm" id="logout-btn" title="Sign out">
          <i class="fa-solid fa-right-from-bracket"></i> Log out
        </button>
      `;
    } else {
      authArea = `
        <a class="btn btn-outline btn-sm" href="/login">Log in</a>
        <a class="btn btn-primary btn-sm" href="/register">Register</a>
      `;
    }

    // Header HTML
    header.innerHTML = `
      <div class="container nav">
        <a class="brand" href="/home">
          <img src="images/logo.svg" alt="CivicConnect Logo">
          CivicConnect
        </a>
        <ul class="nav-links" id="nav-links">
          ${navItems}
        </ul>
        <div class="nav-actions">
          <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme" title="Toggle Light / Dark mode">
            <span class="theme-icon-container">
              <i class="fa-solid fa-moon icon-moon"></i>
              <i class="fa-solid fa-sun icon-sun"></i>
            </span>
          </button>
          ${authArea}
          <button class="nav-toggle" id="nav-toggle" aria-label="Open mobile menu">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    `;

    document.getElementById('theme-toggle').onclick = toggleTheme;
    document.getElementById('nav-toggle').onclick = () => {
      document.getElementById('nav-links').classList.toggle('open');
    };

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.onclick = async () => {
        try {
          await api('/api/auth/logout', { method: 'POST' });
          toast('Logged out successfully');
          setTimeout(() => { location.href = '/home'; }, 300);
        } catch (e) {
          location.href = '/home';
        }
      };
    }
  }

  // Footer HTML
  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>CivicConnect</h4>
            <p>A unified civic engagement platform helping citizens report local issues and enabling city administrators to resolve them promptly.</p>
          </div>
          <div>
            <h4>Citizen Services</h4>
            <a href="/report"><i class="fa-solid fa-bullhorn"></i> Report an Issue</a>
            <a href="/track"><i class="fa-solid fa-magnifying-glass-location"></i> Track a Complaint</a>
            <a href="${user && user.role === 'citizen' ? '/my-complaints' : '/login'}"><i class="fa-solid fa-folder-open"></i> My Complaints</a>
            <a href="/register"><i class="fa-solid fa-user-plus"></i> Citizen Registration</a>
            <a href="/login"><i class="fa-solid fa-right-to-bracket"></i> Citizen Login</a>
          </div>
          <div>
            <h4>Administration</h4>
            <a href="${user && user.role === 'admin' ? '/admin' : '/admin-login'}"><i class="fa-solid fa-gauge-high"></i> Admin Dashboard</a>
            <a href="/admin-login"><i class="fa-solid fa-shield-halved"></i> Administrator Login</a>
            <a href="/track"><i class="fa-solid fa-clock-rotate-left"></i> Public Issue Audit</a>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="/home"><i class="fa-solid fa-house"></i> Home</a>
            <a href="/about"><i class="fa-solid fa-circle-info"></i> About Us</a>
            <a href="/contact"><i class="fa-solid fa-envelope"></i> Contact Support</a>
            <a href="#" onclick="toggleTheme(); return false;"><i class="fa-solid fa-circle-half-stroke"></i> Switch Theme</a>
          </div>
        </div>
        <div class="copyright">
          <div>&copy; ${new Date().getFullYear()} CivicConnect Platform. All rights reserved.</div>
          <div>Light & Dark Mode Supported</div>
        </div>
      </div>
    `;
  }

  return user;
}

document.addEventListener('DOMContentLoaded', buildLayout);
