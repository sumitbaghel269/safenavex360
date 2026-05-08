/* ══════════════════════════════════════════════
   NAVIGATE SCREEN — Full Route Intelligence
══════════════════════════════════════════════ */
SCREENS.navigate = `
<div class="screen-content">

  <!-- ── HEADER ── -->
  <div style="padding:8px 20px 12px">
    <div class="flex items-center justify-between mb-14">
      <div>
        <p style="font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--txtw2)">SAFE NAVIGATION</p>
        <h1 style="font-size:20px;font-weight:800;color:var(--txtw)">Navigate</h1>
      </div>
      <button class="hdr-icon-btn" id="navModeToggle" onclick="toggleNavMode(this)">
        <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" width="20" height="20"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
      </button>
    </div>

    <!-- Search Bar -->
    <div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,0.07);border:1px solid var(--border);border-radius:var(--r-pill);padding:11px 16px;">
      <svg width="16" height="16" fill="none" stroke="var(--accent)" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input id="navSearch" type="text" placeholder="Search destination, city, area…" style="flex:1;background:none;border:none;outline:none;color:var(--txtw);font-size:14px;font-family:var(--font);" oninput="filterNavSearch(this.value)">
      <svg width="16" height="16" fill="none" stroke="var(--txtw2)" stroke-width="1.8" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </div>

    <!-- Recent searches -->
    <div class="chip-row mt-12" style="padding:0">
      <button class="chip chip-inactive" style="font-size:12px" onclick="setDestination('Connaught Place')">📍 Connaught Place</button>
      <button class="chip chip-inactive" style="font-size:12px" onclick="setDestination('IGI Airport')">✈️ IGI Airport</button>
      <button class="chip chip-inactive" style="font-size:12px" onclick="setDestination('Cyber City')">🏢 Cyber City</button>
    </div>
  </div>

  <!-- ── FULL MAP VIEW ── -->
  <div class="mx mb-14">
    <div style="border-radius:var(--r-xl);overflow:hidden;border:1px solid var(--border);position:relative">
      <!-- Map -->
      <div style="width:100%;height:220px;background:linear-gradient(145deg,#091525 0%,#0d2040 50%,#091525 100%);position:relative;overflow:hidden;">
        <!-- Grid -->
        <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(74,158,224,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(74,158,224,0.05) 1px,transparent 1px);background-size:28px 28px;"></div>
        <!-- Road lines -->
        <div style="position:absolute;top:45%;left:0;right:0;height:2px;background:rgba(74,158,224,0.15);"></div>
        <div style="position:absolute;top:0;bottom:0;left:35%;width:2px;background:rgba(74,158,224,0.10);"></div>
        <div style="position:absolute;top:0;bottom:0;left:65%;width:2px;background:rgba(74,158,224,0.10);"></div>
        <!-- Safe Route (green) -->
        <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" viewBox="0 0 370 220" preserveAspectRatio="none">
          <path d="M 40 170 Q 90 100 160 95 Q 230 90 280 60 L 330 50" stroke="#3ABFA8" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="6 3"/>
          <path d="M 40 170 Q 100 160 160 155 Q 230 150 300 120 L 330 110" stroke="rgba(74,158,224,0.4)" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="4 4"/>
        </svg>
        <!-- Safety zones -->
        <div style="position:absolute;left:30%;top:25%;width:60px;height:40px;border-radius:12px;background:rgba(58,191,168,0.08);border:1px solid rgba(58,191,168,0.2);"></div>
        <div style="position:absolute;right:15%;top:60%;width:50px;height:35px;border-radius:10px;background:rgba(245,166,35,0.08);border:1px solid rgba(245,166,35,0.2);"></div>
        <!-- Current location -->
        <div style="position:absolute;left:10%;top:70%;width:14px;height:14px;border-radius:50%;background:var(--accent);border:2px solid #fff;box-shadow:0 0 0 4px rgba(74,158,224,0.25);"></div>
        <div style="position:absolute;left:10%;top:70%;width:14px;height:14px;border-radius:50%;animation:mapPulse 2s infinite;"></div>
        <!-- Destination pin -->
        <div style="position:absolute;right:10%;top:20%;display:flex;flex-direction:column;align-items:center;">
          <div style="width:12px;height:12px;border-radius:50%;background:#E05C5C;border:2px solid #fff;"></div>
          <div style="width:2px;height:8px;background:#E05C5C;"></div>
        </div>
        <!-- Unsafe zone badge -->
        <div style="position:absolute;right:14%;top:58%;background:rgba(245,166,35,0.9);border-radius:6px;padding:3px 8px;font-size:10px;font-weight:700;color:#0D1B2E;">⚠️ Medium Risk</div>
        <!-- Map controls -->
        <div style="position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:6px;">
          <button style="width:32px;height:32px;border-radius:8px;background:rgba(13,27,46,0.85);border:1px solid var(--border);color:var(--txtw);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)">+</button>
          <button style="width:32px;height:32px;border-radius:8px;background:rgba(13,27,46,0.85);border:1px solid var(--border);color:var(--txtw);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)">−</button>
        </div>
        <!-- ETA bar -->
        <div style="position:absolute;bottom:10px;left:10px;right:10px;background:rgba(13,27,46,0.88);border-radius:10px;padding:8px 14px;backdrop-filter:blur(8px);display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12px;font-weight:700;color:var(--txtw)">📍 Sector 12 → Connaught Place</span>
          <span style="font-size:12px;font-weight:600;color:var(--green)">ETA 28 min</span>
        </div>
      </div>
    </div>
  </div>

  <!-- ── ROUTE OPTIONS ── -->
  <div class="mx mb-14">
    <p style="font-size:13px;font-weight:700;color:var(--txtw2);margin-bottom:10px;letter-spacing:.04em">ROUTE OPTIONS</p>
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${[
        {label:'Safest Route',sub:'Via Ring Road · 12.4 km · 28 min',score:96,color:'var(--green)',active:true,icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'},
        {label:'Fastest Route',sub:'Via NH-48 · 9.8 km · 22 min',score:74,color:'var(--amber)',active:false,icon:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'},
        {label:'Custom Route',sub:'Avoid highways · 14.2 km · 34 min',score:88,color:'var(--accent)',active:false,icon:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82"/>'}
      ].map(r=>`
      <div onclick="selectRoute(this)" style="display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:var(--r-lg);background:${r.active?'var(--card)':'rgba(255,255,255,0.04)'};border:${r.active?'1.5px solid var(--accent-10)':'1px solid var(--border)'};cursor:pointer;transition:all .2s;">
        <div style="width:40px;height:40px;border-radius:var(--r-md);background:${r.active?'rgba(74,158,224,0.1)':'rgba(255,255,255,0.05)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <svg width="18" height="18" fill="none" stroke="${r.color}" stroke-width="1.8" viewBox="0 0 24 24">${r.icon}</svg>
        </div>
        <div style="flex:1">
          <p style="font-size:14px;font-weight:700;color:${r.active?'var(--txt)':'var(--txtw)'};margin-bottom:2px">${r.label}</p>
          <p style="font-size:11px;color:${r.active?'var(--txt2)':'var(--txtw2)'}">${r.sub}</p>
        </div>
        <div style="text-align:right">
          <div style="font-size:16px;font-weight:800;color:${r.color}">${r.score}</div>
          <div style="font-size:10px;color:${r.active?'var(--txt2)':'var(--txtw2)'};font-weight:500">Safety</div>
        </div>
        ${r.active?'<div style="width:8px;height:8px;border-radius:50%;background:var(--accent);flex-shrink:0"></div>':''}
      </div>`).join('')}
    </div>
  </div>

  <!-- ── SAFETY INDICATORS ── -->
  <div class="mx mb-14">
    <p style="font-size:13px;font-weight:700;color:var(--txtw2);margin-bottom:10px;letter-spacing:.04em">ROUTE SAFETY INDICATORS</p>
    <div class="card" style="background:var(--card);padding:16px">
      ${[
        {name:'Crime Level',val:'Low',pct:15,color:'var(--green)',icon:'🔒'},
        {name:'Lighting Level',val:'Good',pct:82,color:'var(--accent)',icon:'💡'},
        {name:'Crowd Density',val:'Moderate',pct:55,color:'var(--amber)',icon:'👥'},
        {name:'Time-Based Risk',val:'Low (Day)',pct:18,color:'var(--green)',icon:'🕐'}
      ].map(s=>`
      <div style="margin-bottom:13px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
          <div style="display:flex;align-items:center;gap:7px">
            <span style="font-size:14px">${s.icon}</span>
            <span style="font-size:13px;font-weight:500;color:var(--txt)">${s.name}</span>
          </div>
          <span style="font-size:12px;font-weight:700;color:${s.color}">${s.val}</span>
        </div>
        <div style="height:5px;background:var(--card3);border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${s.pct}%;background:${s.color};border-radius:99px;transition:width .7s ease"></div>
        </div>
      </div>`).join('')}
    </div>
  </div>

  <!-- ── NAVIGATION MODE ── -->
  <div class="mx mb-14">
    <p style="font-size:13px;font-weight:700;color:var(--txtw2);margin-bottom:10px;letter-spacing:.04em">NAVIGATION MODE</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div style="border-radius:var(--r-lg);background:var(--card);padding:14px;cursor:pointer">
        <div style="width:38px;height:38px;border-radius:var(--r-md);background:rgba(74,158,224,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:8px">
          <svg width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="1.8" viewBox="0 0 24 24"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
        </div>
        <p style="font-size:13px;font-weight:700;color:var(--txt);margin-bottom:2px">Turn-by-Turn</p>
        <p style="font-size:11px;color:var(--txt2)">Step guidance</p>
        <div class="badge badge-blue" style="margin-top:8px;font-size:10px">Active</div>
      </div>
      <div style="border-radius:var(--r-lg);background:rgba(255,255,255,0.04);border:1px solid var(--border);padding:14px;cursor:pointer">
        <div style="width:38px;height:38px;border-radius:var(--r-md);background:rgba(58,191,168,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:8px">
          <svg width="18" height="18" fill="none" stroke="var(--green)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
        </div>
        <p style="font-size:13px;font-weight:700;color:var(--txtw);margin-bottom:2px">Voice Guide</p>
        <p style="font-size:11px;color:var(--txtw2)">Audio alerts</p>
        <div class="badge badge-green" style="margin-top:8px;font-size:10px">Available</div>
      </div>
    </div>
  </div>

  <!-- ── LIVE ALERTS ── -->
  <div class="mx mb-20">
    <p style="font-size:13px;font-weight:700;color:var(--txtw2);margin-bottom:10px;letter-spacing:.04em">LIVE ALERTS ON ROUTE</p>
    <div class="card-dark" style="padding:0;overflow:hidden">
      ${[
        {icon:'⚠️',title:'Medium Risk Zone Ahead',sub:'Near India Gate · 2.1 km · Avoid after 10 PM',color:'var(--amber)',badge:'badge-amber',btext:'Warning'},
        {icon:'💡',title:'Poor Lighting — Rerouting',sub:'Suggested: Via Rajpath · +4 min',color:'var(--accent)',badge:'badge-blue',btext:'Suggestion'},
        {icon:'👮',title:'Police Presence Detected',sub:'Connaught Place Inner Circle — Safe',color:'var(--green)',badge:'badge-green',btext:'Safe'},
        {icon:'🚧',title:'Roadblock — Auto Rerouted',sub:'Alternate: Via Minto Road · Same ETA',color:'var(--accent)',badge:'badge-blue',btext:'Updated'}
      ].map((a,i,arr)=>`
      <div style="display:flex;align-items:flex-start;gap:12px;padding:12px 14px;${i<arr.length-1?'border-bottom:1px solid var(--border)':''}">
        <div style="font-size:18px;flex-shrink:0;margin-top:1px">${a.icon}</div>
        <div style="flex:1;min-width:0">
          <p style="font-size:13px;font-weight:600;color:var(--txtw);margin-bottom:2px">${a.title}</p>
          <p style="font-size:11px;color:var(--txtw2);line-height:1.4">${a.sub}</p>
        </div>
        <div class="badge ${a.badge}" style="font-size:10px;flex-shrink:0">${a.btext}</div>
      </div>`).join('')}
    </div>
  </div>

  <!-- ── START NAVIGATION BUTTON ── -->
  <div class="mx mb-20">
    <button onclick="startNavigation()" style="width:100%;padding:16px;border-radius:var(--r-pill);background:var(--accent);border:none;color:#fff;font-size:15px;font-weight:800;cursor:pointer;font-family:var(--font);box-shadow:0 6px 20px rgba(74,158,224,0.38);display:flex;align-items:center;justify-content:center;gap:10px;">
      <svg width="18" height="18" fill="none" stroke="white" stroke-width="2.2" viewBox="0 0 24 24"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
      Start Safe Navigation
    </button>
  </div>

</div>`;
