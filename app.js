/* ══════════════════════════════════════════════
   SAFE NAV 360X — APP NAVIGATION & LOGIC
══════════════════════════════════════════════ */

// Merge all screen parts
// screens.js, screens2.js, screens3.js all append to SCREENS object

let currentScreen = 'home';

/* ── BOOT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderAllScreens();
  populateNotifications();
  navigate('home');
  startClock();
});

/* ── RENDER ALL SCREENS INTO DOM ── */
function renderAllScreens() {
  const container = document.getElementById('screens');
  const ids = ['home','navigate','analytics','activity','wallet','profile','settings','notifications','chat','security'];
  ids.forEach(id => {
    const div = document.createElement('div');
    div.className = 'screen';
    div.id = 'screen-' + id;
    div.innerHTML = SCREENS[id] || emptyState(id);
    container.appendChild(div);
  });
}

/* ── EMPTY STATE FALLBACK ── */
function emptyState(id) {
  return `<div class="empty-state" style="height:100%;justify-content:center">
    <div class="empty-icon"><svg width="32" height="32" fill="none" stroke="var(--txtw2)" stroke-width="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/></svg></div>
    <p class="t3-w">${id.charAt(0).toUpperCase()+id.slice(1)}</p>
    <p class="t5-w">Coming soon</p>
  </div>`;
}

/* ── NAVIGATE ── */
function navigate(id) {
  // Hide current
  const prev = document.getElementById('screen-' + currentScreen);
  if (prev) { prev.style.display = 'none'; prev.classList.remove('active'); }

  // Show new
  const next = document.getElementById('screen-' + id);
  if (next) {
    next.style.display = 'flex';
    next.classList.add('active');
    next.scrollTop = 0;
  }

  // Update nav
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === id);
  });

  currentScreen = id;
}

/* ── MODAL ── */
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.style.display = 'flex'; setTimeout(()=>el.classList.add('open'),10); }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); setTimeout(()=>el.style.display='none',300); }
}

/* ── CHIP SELECT ── */
function setChip(el) {
  const parent = el.closest('.chip-row');
  if (!parent) return;
  parent.querySelectorAll('.chip').forEach(c => {
    c.className = 'chip chip-inactive';
  });
  el.className = 'chip chip-active';
}

/* ── CLOCK ── */
function startClock() {
  const el = document.querySelector('.status-bar .time');
  function tick() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2,'0');
    const m = now.getMinutes().toString().padStart(2,'0');
    if (el) el.textContent = h + ':' + m;
  }
  tick();
  setInterval(tick, 30000);
}

/* ── NOTIFICATIONS POPULATE ── */
function populateNotifications() {
  const list = document.getElementById('notifList');
  if (!list) return;
  const items = [
    {title:'SOS Alert Resolved',body:'Emergency in Sector 7 resolved.',time:'2m ago',color:'var(--red)'},
    {title:'Safety Score Updated',body:'Your score improved to 94!',time:'18m ago',color:'var(--green)'},
    {title:'New Route Suggested',body:'AI found a safer evening route.',time:'1h ago',color:'var(--accent)'}
  ];
  list.innerHTML = items.map(n=>`
    <div style="display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--border)">
      <div style="width:8px;height:8px;border-radius:50%;background:${n.color};margin-top:5px;flex-shrink:0"></div>
      <div>
        <p style="font-size:14px;font-weight:600;color:var(--txtw)">${n.title}</p>
        <p style="font-size:12px;color:var(--txtw2);margin:2px 0">${n.body}</p>
        <p style="font-size:11px;color:var(--accent)">${n.time}</p>
      </div>
    </div>`).join('');
}

/* ── CHAT SEND ── */
function sendChat() {
  const input = document.getElementById('chatInput');
  if (!input || !input.value.trim()) return;
  const text = input.value.trim();
  input.value = '';
  const chatBody = input.closest('.screen-content').querySelector('[style*="overflow-y:auto"]');
  if (!chatBody) return;

  // User bubble
  const userDiv = document.createElement('div');
  userDiv.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end';
  userDiv.innerHTML = `<div class="chat-bubble bubble-out">${text}</div><p class="bubble-time" style="color:var(--txtw2)">Just now</p>`;
  chatBody.appendChild(userDiv);

  // AI reply
  setTimeout(()=>{
    const aiDiv = document.createElement('div');
    aiDiv.style.cssText = 'display:flex;align-items:flex-end;gap:8px';
    aiDiv.innerHTML = `
      <div style="width:28px;height:28px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="14" height="14" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </div>
      <div>
        <div class="chat-bubble bubble-in">I understand! Let me process that for you and provide the safest recommendation. 🛡️</div>
        <p class="bubble-time" style="color:var(--txtw2);margin-left:4px">Just now</p>
      </div>`;
    chatBody.appendChild(aiDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 900);
  chatBody.scrollTop = chatBody.scrollHeight;
}

/* ── TOGGLES ── */
document.addEventListener('change', e => {
  if (e.target.type === 'checkbox') {
    const track = e.target.nextElementSibling;
    const thumb = e.target.nextElementSibling?.nextElementSibling;
    if (track) track.style.background = e.target.checked ? 'var(--accent)' : '';
    if (thumb) thumb.style.transform = e.target.checked ? 'translateX(20px)' : '';
  }
});

/* ── KEYBOARD ENTER for chat ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('chatInput') === document.activeElement) {
    sendChat();
  }
});

/* ── SOS TRIGGER ── */
function triggerSOS() {
  closeModal('sosModal');
  const phone = document.getElementById('app');
  const flash = document.createElement('div');
  flash.style.cssText = 'position:absolute;inset:0;background:rgba(224,92,92,0.12);z-index:500;border-radius:44px;pointer-events:none';
  phone.appendChild(flash);
  setTimeout(()=>flash.remove(), 800);
  const toast = document.createElement('div');
  toast.style.cssText = 'position:absolute;top:60px;left:50%;transform:translateX(-50%);background:#E05C5C;color:#fff;padding:12px 20px;border-radius:var(--r-pill);font-size:13px;font-weight:700;z-index:600;white-space:nowrap;box-shadow:0 8px 24px rgba(224,92,92,0.4);font-family:var(--font)';
  toast.textContent = '🚨 SOS Alert Sent! Contacts Notified.';
  phone.appendChild(toast);
  setTimeout(()=>{ toast.style.opacity='0'; toast.style.transition='opacity .4s'; setTimeout(()=>toast.remove(),400); }, 3500);
}

/* ── NAVIGATE SCREEN FUNCTIONS ── */
function selectRoute(el) {
  const parent = el.closest('.screen-content');
  if (!parent) return;
  parent.querySelectorAll('[onclick="selectRoute(this)"]').forEach(row => {
    row.style.background = 'rgba(255,255,255,0.04)';
    row.style.border = '1px solid var(--border)';
  });
  el.style.background = 'var(--card)';
  el.style.border = '1.5px solid rgba(74,158,224,0.2)';
}

function setDestination(place) {
  const input = document.getElementById('navSearch');
  if (input) { input.value = place; input.focus(); }
}

function filterNavSearch(val) {
  // Placeholder — in real app would filter map results
  const input = document.getElementById('navSearch');
  if (input && val.length > 0) input.style.color = 'var(--txtw)';
}

function toggleNavMode(btn) {
  btn.style.background = btn.style.background === 'var(--accent)' ? '' : 'var(--accent)';
}

function startNavigation() {
  const phone = document.getElementById('app');
  const toast = document.createElement('div');
  toast.style.cssText = 'position:absolute;top:60px;left:50%;transform:translateX(-50%);background:var(--accent);color:#fff;padding:12px 20px;border-radius:var(--r-pill);font-size:13px;font-weight:700;z-index:600;white-space:nowrap;box-shadow:0 8px 24px rgba(74,158,224,0.38);font-family:var(--font)';
  toast.textContent = '🧭 Safe Navigation Started!';
  phone.appendChild(toast);
  setTimeout(()=>{ toast.style.opacity='0'; toast.style.transition='opacity .4s'; setTimeout(()=>toast.remove(),400); }, 3000);
}


