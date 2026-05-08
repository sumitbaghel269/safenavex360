/* ── SCREENS PART 2: ACTIVITY + WALLET ── */

/* ══════════════════════════════
   ACTIVITY SCREEN
══════════════════════════════ */
SCREENS.activity = `
<div class="screen-content">
  <div style="padding:8px 20px 16px" class="flex items-center justify-between">
    <div><p class="label-w mb-4">Tracking</p><h1 class="t2-w">Activity</h1></div>
    <button class="hdr-icon-btn">
      <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" width="20" height="20"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    </button>
  </div>

  <!-- Chips -->
  <div class="chip-row mb-20">
    <button class="chip chip-active" onclick="setChip(this)">All</button>
    <button class="chip chip-inactive" onclick="setChip(this)">Trips</button>
    <button class="chip chip-inactive" onclick="setChip(this)">Alerts</button>
    <button class="chip chip-inactive" onclick="setChip(this)">Events</button>
  </div>

  <!-- Live route map -->
  <div class="mx mb-16">
    <div class="map-container">
      <div class="map-grid"></div>
      <div class="map-route"></div>
      <div class="map-pin map-pin-start"></div>
      <div class="map-pin map-pin-end"></div>
      <div class="map-pulse"></div>
      <div style="position:absolute;top:12px;left:12px;background:rgba(13,27,46,0.85);border-radius:10px;padding:6px 12px;backdrop-filter:blur(8px);">
        <span style="font-size:12px;font-weight:600;color:var(--txtw)">📍 Live — Sector 12, Delhi</span>
      </div>
      <div style="position:absolute;bottom:12px;right:12px">
        <div class="badge badge-green"><span class="dot dot-green"></span>Active</div>
      </div>
    </div>
  </div>

  <!-- Current trip stats -->
  <div class="mx mb-16">
    <div class="card" style="background:var(--card)">
      <p class="label mb-12">Current Trip</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
        ${[{v:'12.4 km',l:'Distance'},{v:'34 min',l:'Duration'},{v:'94',l:'Safety'}].map(s=>`
        <div class="stat-box"><div class="stat-value" style="font-size:20px">${s.v}</div><div class="stat-label">${s.l}</div></div>`).join('')}
      </div>
    </div>
  </div>

  <!-- Timeline -->
  <div class="mx">
    <div class="section-head" style="padding:0 0 12px"><span class="t3-w">Today's Timeline</span></div>
    <div class="card-dark">
      ${[
        {time:'08:02',title:'Morning Commute Started',sub:'Home → Office · 8.2 km',color:'var(--accent)',dot:'dot-blue'},
        {time:'08:47',title:'Trip Completed',sub:'Arrived safely · 94 score',color:'var(--green)',dot:'dot-green'},
        {time:'12:30',title:'Lunch Break Route',sub:'Office → Canteen · 0.4 km',color:'var(--green)',dot:'dot-green'},
        {time:'14:15',title:'Speed Alert Triggered',sub:'65 km/h in 40 zone — Auto-resolved',color:'var(--amber)',dot:'dot-amber'},
        {time:'18:10',title:'Evening Commute',sub:'Office → Home · In Progress',color:'var(--accent)',dot:'dot-blue'}
      ].map((e,i,a)=>`
      <div class="flex gap-12" style="margin-bottom:${i<a.length-1?'20px':'0'}">
        <div style="display:flex;flex-direction:column;align-items:center;gap:0;min-width:12px">
          <span class="dot ${e.dot}" style="margin-top:2px;flex-shrink:0"></span>
          ${i<a.length-1?`<div style="width:1px;flex:1;background:var(--border);margin:6px 0"></div>`:''}
        </div>
        <div style="flex:1;padding-bottom:${i<a.length-1?'0':'0'}">
          <div class="flex justify-between mb-2">
            <span style="font-size:13px;font-weight:600;color:var(--txtw)">${e.title}</span>
            <span style="font-size:11px;color:var(--txtw2)">${e.time}</span>
          </div>
          <p style="font-size:12px;color:var(--txtw2)">${e.sub}</p>
        </div>
      </div>`).join('')}
    </div>
  </div>
</div>`;

/* ══════════════════════════════
   WALLET SCREEN
══════════════════════════════ */
SCREENS.wallet = `
<div class="screen-content">
  <div style="padding:8px 20px 16px" class="flex items-center justify-between">
    <div><p class="label-w mb-4">Finance</p><h1 class="t2-w">Wallet</h1></div>
    <button class="hdr-icon-btn" onclick="openModal('qrModal')">
      <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" width="20" height="20"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
    </button>
  </div>

  <!-- Balance card -->
  <div class="mx mb-16">
    <div style="background:linear-gradient(135deg,#112240 0%,#0F2035 100%);border-radius:var(--r-2xl);padding:24px;border:1px solid var(--border);position:relative;overflow:hidden">
      <div style="position:absolute;right:-30px;top:-30px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(74,158,224,0.10) 0%,transparent 70%)"></div>
      <p class="label-w mb-8">SafeNav Credits</p>
      <div class="flex items-end gap-4 mb-16">
        <span style="font-size:38px;font-weight:900;color:var(--txtw)">₹4,820</span>
        <span class="badge badge-green mb-4">+12%</span>
      </div>
      <div class="flex justify-between">
        <div><p class="label-w" style="font-size:10px;margin-bottom:2px">Card Number</p><p style="font-size:14px;font-weight:600;color:var(--txtw);letter-spacing:2px">•••• •••• 8291</p></div>
        <div style="text-align:right"><p class="label-w" style="font-size:10px;margin-bottom:2px">Valid Thru</p><p style="font-size:14px;font-weight:600;color:var(--txtw)">12/27</p></div>
      </div>
    </div>
  </div>

  <!-- Quick Pay actions -->
  <div class="mx mb-20">
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
      ${[{l:'Send',ic:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'},
         {l:'Receive',ic:'<polyline points="8 17 12 21 16 17"/><line x1="12" y1="3" x2="12" y2="21"/>'},
         {l:'Pay',ic:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>'},
         {l:'Top Up',ic:'<line x1="12" y1="5" x2="12" y2="19"/><polyline points="5 12 12 5 19 12"/>'}
      ].map(a=>`
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer">
        <div class="icon-box icon-box-accent" style="border-radius:var(--r-lg);width:52px;height:52px">
          <svg width="22" height="22" fill="none" stroke="var(--accent)" stroke-width="1.8" viewBox="0 0 24 24">${a.ic}</svg>
        </div>
        <span style="font-size:11px;font-weight:600;color:var(--txtw2)">${a.l}</span>
      </div>`).join('')}
    </div>
  </div>

  <!-- Stats -->
  <div class="mx mb-16">
    <div class="grid-2">
      <div class="card-sm">
        <p class="label mb-8">Spent</p>
        <div class="stat-value">₹1,240</div>
        <p class="stat-label">This month</p>
        <div class="progress-track mt-8"><div class="progress-fill progress-fill-amber" style="width:54%"></div></div>
      </div>
      <div class="card-sm">
        <p class="label mb-8">Earned</p>
        <div class="stat-value">₹680</div>
        <p class="stat-label">Safety rewards</p>
        <div class="progress-track mt-8"><div class="progress-fill progress-fill-green" style="width:38%"></div></div>
      </div>
    </div>
  </div>

  <!-- Transactions -->
  <div class="mx mb-20">
    <div class="section-head" style="padding:0 0 12px"><span class="t3-w">Transactions</span><span class="see-all">See All</span></div>
    <div class="card">
      ${[
        {name:'Safety Premium Plan',date:'Today, 9:00 AM',amt:'-₹299',color:'var(--red)',icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'},
        {name:'Trip Reward Bonus',date:'Yesterday',amt:'+₹50',color:'var(--green)',icon:'<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>'},
        {name:'Emergency SOS Credit',date:'3 days ago',amt:'+₹100',color:'var(--green)',icon:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'},
        {name:'Route Analytics',date:'5 days ago',amt:'-₹49',color:'var(--red)',icon:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>'}
      ].map(t=>`
      <div class="list-row">
        <div class="icon-box icon-box-accent" style="border-radius:var(--r-md)">
          <svg width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="1.8" viewBox="0 0 24 24">${t.icon}</svg>
        </div>
        <div style="flex:1">
          <p class="t4" style="font-size:14px">${t.name}</p>
          <p class="t5">${t.date}</p>
        </div>
        <span style="font-size:14px;font-weight:700;color:${t.color}">${t.amt}</span>
      </div>`).join('')}
    </div>
  </div>
</div>`;
