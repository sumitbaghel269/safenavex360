/* ── SCREENS PART 3: PROFILE + SETTINGS + NOTIFICATIONS + CHAT ── */

/* ══════════════════════════════
   PROFILE SCREEN
══════════════════════════════ */
SCREENS.profile = `
<div class="screen-content">
  <div style="padding:8px 20px 20px">
    <div class="flex items-center justify-between mb-20">
      <h1 class="t2-w">Profile</h1>
      <button class="hdr-icon-btn" onclick="navigate('settings')">
        <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
      </button>
    </div>

    <!-- Avatar & name -->
    <div style="display:flex;flex-direction:column;align-items:center;margin-bottom:24px">
      <div class="avatar-placeholder lg" style="width:80px;height:80px;font-size:28px;margin-bottom:14px;box-shadow:0 8px 24px rgba(74,158,224,0.35)">RS</div>
      <h2 class="t2-w" style="margin-bottom:4px">Rahul Sharma</h2>
      <p class="t5-w">rahul.sharma@email.com</p>
      <div class="badge badge-blue" style="margin-top:8px">SafeNav Pro Member</div>
    </div>

    <!-- Stats row -->
    <div class="card mb-16" style="background:var(--card)">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0">
        ${[{v:'247',l:'Trips'},{v:'94',l:'Safety Score'},{v:'12K',l:'Distance'}].map((s,i,a)=>`
        <div style="text-align:center;${i<a.length-1?'border-right:1px solid rgba(0,0,0,0.06)':''}">
          <div class="stat-value" style="font-size:22px">${s.v}</div>
          <div class="stat-label">${s.l}</div>
        </div>`).join('')}
      </div>
    </div>

    <!-- Achievements -->
    <div class="mb-16">
      <div class="section-head" style="padding:0 0 12px"><span class="t3-w">Achievements</span></div>
      <div class="scroll-row" style="padding:0">
        ${[
          {title:'Safe Driver',sub:'100 Safe Trips',color:'#3ABFA8',icon:'🛡️'},
          {title:'Night Owl',sub:'50 Night Rides',color:'#4A9EE0',icon:'🌙'},
          {title:'Speed Master',sub:'No Speed Alerts',color:'#F5A623',icon:'⚡'},
          {title:'Explorer',sub:'10 New Routes',color:'#A78BFA',icon:'🗺️'}
        ].map(a=>`
        <div class="scroll-card card-sm" style="min-width:120px;text-align:center;background:var(--card)">
          <div style="font-size:28px;margin-bottom:8px">${a.icon}</div>
          <p style="font-size:12px;font-weight:700;color:var(--txt)">${a.title}</p>
          <p style="font-size:11px;color:var(--txt2)">${a.sub}</p>
        </div>`).join('')}
      </div>
    </div>

    <!-- Menu items -->
    <div class="card">
      ${[
        {label:'Personal Info',icon:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',target:'settings'},
        {label:'Security',icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',target:'security'},
        {label:'Notifications',icon:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',target:'notifications'},
        {label:'Help & Support',icon:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',target:'chat'},
        {label:'Settings',icon:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33"/>',target:'settings'}
      ].map(m=>`
      <div class="list-row" style="cursor:pointer" onclick="navigate('${m.target}')">
        <div class="icon-box-sm icon-box-accent">
          <svg width="16" height="16" fill="none" stroke="var(--accent)" stroke-width="1.8" viewBox="0 0 24 24">${m.icon}</svg>
        </div>
        <span class="t4" style="flex:1">${m.label}</span>
        <svg width="16" height="16" fill="none" stroke="var(--txt3)" stroke-width="1.8" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </div>`).join('')}
    </div>
  </div>
</div>`;

/* ══════════════════════════════
   SETTINGS SCREEN
══════════════════════════════ */
SCREENS.settings = `
<div class="screen-content">
  <div style="padding:8px 20px 20px">
    <div class="flex items-center gap-12 mb-20">
      <button class="hdr-icon-btn" onclick="navigate('profile')">
        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <h1 class="t2-w">Settings</h1>
    </div>

    ${[
      {section:'Account', items:[
        {label:'Edit Profile',sub:'Update personal info',toggle:false},
        {label:'Change Password',sub:'Last changed 30 days ago',toggle:false},
        {label:'Two-Factor Auth',sub:'SMS & Authenticator',toggle:true,on:true}
      ]},
      {section:'Tracking', items:[
        {label:'Live Location Share',sub:'Share with trusted contacts',toggle:true,on:true},
        {label:'Background Tracking',sub:'Track when app is closed',toggle:true,on:false},
        {label:'Auto-Route Save',sub:'Save all journey routes',toggle:true,on:true}
      ]},
      {section:'Alerts', items:[
        {label:'Emergency SOS',sub:'Auto-detect incidents',toggle:true,on:true},
        {label:'Speed Alerts',sub:'Notify over speed limit',toggle:true,on:true},
        {label:'Safe Zone Alerts',sub:'Alert when leaving safe zone',toggle:true,on:false}
      ]},
      {section:'Appearance', items:[
        {label:'Dark Mode',sub:'Always on (system default)',toggle:true,on:true},
        {label:'Haptic Feedback',sub:'Vibration on alerts',toggle:true,on:true}
      ]}
    ].map(g=>`
    <div class="mb-16">
      <p class="label-w" style="margin-bottom:10px;padding-left:4px">${g.section}</p>
      <div class="card">
        ${g.items.map(item=>`
        <div class="list-row">
          <div style="flex:1">
            <p class="t4">${item.label}</p>
            <p class="t5">${item.sub}</p>
          </div>
          ${item.toggle ? `
          <label class="toggle">
            <input type="checkbox" ${item.on?'checked':''} onchange="this.checked">
            <div class="toggle-track"></div>
            <div class="toggle-thumb"></div>
          </label>` : `<svg width="16" height="16" fill="none" stroke="var(--txt3)" stroke-width="1.8" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`}
        </div>`).join('')}
      </div>
    </div>`).join('')}

    <button class="btn btn-secondary btn-full" style="color:var(--red);font-size:14px">Sign Out</button>
  </div>
</div>`;

/* ══════════════════════════════
   NOTIFICATIONS SCREEN
══════════════════════════════ */
SCREENS.notifications = `
<div class="screen-content">
  <div style="padding:8px 20px 20px">
    <div class="flex items-center justify-between mb-20">
      <h1 class="t2-w">Notifications</h1>
      <button class="btn btn-ghost" style="font-size:12px;padding:8px 14px">Mark All Read</button>
    </div>

    ${[
      {group:'New',items:[
        {title:'SOS Alert Resolved',body:'Emergency alert from Sector 7 has been resolved.',time:'2m ago',icon:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',color:'var(--red)',unread:true},
        {title:'Safety Score Updated',body:'Your score improved to 94 — keep it up!',time:'18m ago',icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',color:'var(--green)',unread:true},
        {title:'New Route Suggestion',body:'AI found a safer alternative for your evening commute.',time:'1h ago',icon:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>',color:'var(--accent)',unread:true}
      ]},
      {group:'Earlier',items:[
        {title:'Speed Limit Exceeded',body:'You drove 68 km/h in a 50 km/h zone.',time:'Yesterday',icon:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>',color:'var(--amber)',unread:false},
        {title:'Trip Completed',body:'Morning commute saved. Distance: 8.2 km',time:'2 days ago',icon:'<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',color:'var(--green)',unread:false},
        {title:'Reward Credited',body:'₹50 safety bonus added to your wallet.',time:'3 days ago',icon:'<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',color:'var(--accent)',unread:false}
      ]}
    ].map(g=>`
    <div class="mb-16">
      <p class="label-w" style="margin-bottom:10px">${g.group}</p>
      <div class="card-dark" style="padding:0">
        ${g.items.map((n,i,a)=>`
        <div style="display:flex;align-items:flex-start;gap:12px;padding:14px 16px;${n.unread?'background:rgba(74,158,224,0.04);':''};${i<a.length-1?'border-bottom:1px solid var(--border)':''}">
          <div class="icon-box-sm" style="background:rgba(74,158,224,0.1);border-radius:var(--r-md);margin-top:2px;flex-shrink:0">
            <svg width="16" height="16" fill="none" stroke="${n.color}" stroke-width="1.8" viewBox="0 0 24 24">${n.icon}</svg>
          </div>
          <div style="flex:1">
            <div class="flex items-center gap-8 mb-2">
              <span style="font-size:13px;font-weight:600;color:var(--txtw)">${n.title}</span>
              ${n.unread?'<div style="width:6px;height:6px;border-radius:50%;background:var(--accent);flex-shrink:0"></div>':''}
            </div>
            <p style="font-size:12px;color:var(--txtw2);line-height:1.4">${n.body}</p>
            <p style="font-size:11px;color:var(--accent);margin-top:4px">${n.time}</p>
          </div>
        </div>`).join('')}
      </div>
    </div>`).join('')}
  </div>
</div>`;

/* ══════════════════════════════
   CHAT / AI ASSISTANT SCREEN
══════════════════════════════ */
SCREENS.chat = `
<div class="screen-content" style="display:flex;flex-direction:column;height:calc(100% - 80px)">
  <div style="padding:8px 20px 16px" class="flex items-center gap-12">
    <button class="hdr-icon-btn" onclick="navigate('profile')">
      <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg>
    </button>
    <div style="flex:1">
      <h1 class="t3-w">NavAI Assistant</h1>
      <div class="flex items-center gap-6">
        <div class="dot dot-green" style="width:6px;height:6px"></div>
        <p style="font-size:12px;color:var(--green)">Online · Always Available</p>
      </div>
    </div>
    <div style="width:36px;height:36px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center">
      <svg width="18" height="18" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
    </div>
  </div>

  <!-- Chat messages -->
  <div style="flex:1;overflow-y:auto;padding:0 16px 16px;display:flex;flex-direction:column;gap:12px;scrollbar-width:none">
    <!-- AI welcome -->
    <div style="display:flex;align-items:flex-end;gap:8px">
      <div style="width:28px;height:28px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="14" height="14" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </div>
      <div>
        <div class="chat-bubble bubble-in">Hello Rahul! I'm NavAI 👋 I can help you with route safety, alerts, and navigation. How can I assist you today?</div>
        <p class="bubble-time" style="color:var(--txtw2);margin-left:4px">10:02 AM</p>
      </div>
    </div>

    <!-- User msg -->
    <div style="display:flex;flex-direction:column;align-items:flex-end">
      <div class="chat-bubble bubble-out">Show me the safest route to Connaught Place</div>
      <p class="bubble-time" style="color:var(--txtw2)">10:03 AM</p>
    </div>

    <!-- AI reply -->
    <div style="display:flex;align-items:flex-end;gap:8px">
      <div style="width:28px;height:28px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="14" height="14" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </div>
      <div>
        <div class="chat-bubble bubble-in">Found 3 routes! 🗺️ The safest option via Ring Road is <strong>12.4 km</strong> — ETA <strong>28 mins</strong>. Safety score: <strong style="color:var(--accent)">96/100</strong>. No incidents reported.</div>
        <p class="bubble-time" style="color:var(--txtw2);margin-left:4px">10:03 AM</p>
      </div>
    </div>

    <!-- User -->
    <div style="display:flex;flex-direction:column;align-items:flex-end">
      <div class="chat-bubble bubble-out">Any alerts on that route?</div>
      <p class="bubble-time" style="color:var(--txtw2)">10:04 AM</p>
    </div>

    <!-- AI -->
    <div style="display:flex;align-items:flex-end;gap:8px">
      <div style="width:28px;height:28px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="14" height="14" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </div>
      <div>
        <div class="chat-bubble bubble-in">✅ Route is clear! Minor construction near India Gate — adds ~3 mins. I'll monitor and reroute automatically if needed.</div>
        <p class="bubble-time" style="color:var(--txtw2);margin-left:4px">10:04 AM</p>
      </div>
    </div>

    <!-- Quick replies -->
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
      ${['Start Navigation','Check Safety Score','Set Destination','Emergency SOS'].map(q=>`
      <button class="chip chip-inactive" style="font-size:12px;padding:7px 14px" onclick="this.style.background='var(--accent)';this.style.color='white'">${q}</button>`).join('')}
    </div>
  </div>

  <!-- Input bar -->
  <div class="chat-input-bar" style="position:relative;flex-shrink:0">
    <input type="text" placeholder="Ask NavAI anything…" id="chatInput">
    <button class="btn-icon" style="background:var(--accent);width:40px;height:40px;border-radius:50%" onclick="sendChat()">
      <svg width="18" height="18" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
    </button>
  </div>
</div>`;

/* ══════════════════════════════
   SECURITY SCREEN
══════════════════════════════ */
SCREENS.security = `
<div class="screen-content">
  <div style="padding:8px 20px 20px">
    <div class="flex items-center gap-12 mb-20">
      <button class="hdr-icon-btn" onclick="navigate('profile')">
        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <h1 class="t2-w">Security</h1>
    </div>

    <!-- Biometric card -->
    <div class="card-dark mb-16" style="text-align:center;padding:32px 20px">
      <div class="biometric-ring" style="margin-bottom:16px">
        <svg width="48" height="48" fill="none" stroke="var(--accent)" stroke-width="1.5" viewBox="0 0 24 24">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          <line x1="12" y1="19" x2="12" y2="23"/>
          <line x1="8" y1="23" x2="16" y2="23"/>
        </svg>
      </div>
      <p class="t3-w mb-4">Biometric Auth</p>
      <p class="t5-w">Fingerprint & Face ID enabled</p>
      <div class="badge badge-green" style="margin:12px auto 0;display:inline-flex">Active & Secured</div>
    </div>

    <!-- Security stats -->
    <div class="grid-2 mb-16">
      <div class="card-sm">
        <p class="label mb-8">Threat Level</p>
        <div class="stat-value" style="color:var(--green)">Low</div>
        <div class="progress-track mt-8"><div class="progress-fill progress-fill-green" style="width:12%"></div></div>
      </div>
      <div class="card-sm">
        <p class="label mb-8">Last Login</p>
        <div class="stat-value" style="font-size:16px">Today</div>
        <p class="stat-label">10:02 AM · Delhi</p>
      </div>
    </div>

    <!-- Security options -->
    <div class="card mb-16">
      <p class="label mb-12">Protection Settings</p>
      ${[
        {l:'Face ID',s:'Unlock & approve actions',on:true},
        {l:'Fingerprint',s:'Quick access authentication',on:true},
        {l:'PIN Backup',s:'4-digit emergency PIN',on:true},
        {l:'Stealth Mode',s:'Hide app on notification bar',on:false},
        {l:'Remote Lock',s:'Lock device via SafeNav',on:false}
      ].map(s=>`
      <div class="list-row">
        <div style="flex:1"><p class="t4">${s.l}</p><p class="t5">${s.s}</p></div>
        <label class="toggle">
          <input type="checkbox" ${s.on?'checked':''}>
          <div class="toggle-track"></div>
          <div class="toggle-thumb"></div>
        </label>
      </div>`).join('')}
    </div>

    <!-- Emergency contacts -->
    <div class="section-head" style="padding:0 0 12px"><span class="t3-w">Emergency Contacts</span><span class="see-all">Add</span></div>
    <div class="card">
      ${[{name:'Priya Sharma',rel:'Sister',ph:'+91 98765 43210'},{name:'Amit Kumar',rel:'Friend',ph:'+91 87654 32109'}].map(c=>`
      <div class="list-row">
        <div class="avatar-placeholder sm">${c.name[0]}</div>
        <div style="flex:1"><p class="t4">${c.name}</p><p class="t5">${c.rel} · ${c.ph}</p></div>
        <div class="badge badge-green">SOS</div>
      </div>`).join('')}
    </div>
  </div>
</div>`;
