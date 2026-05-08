/* ── SCREENS PART 1: HOME + ANALYTICS ── */
const SCREENS = {};

/* ══════════════════════════════
   HOME SCREEN — FULL SPEC
══════════════════════════════ */
SCREENS.home = `
<div class="screen-content">

  <!-- ── TOP HEADER: Profile (left) + Chat + Notif (right) ── -->
  <div style="padding:8px 20px 14px">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-10" style="cursor:pointer" onclick="navigate('profile')">
        <div class="avatar-placeholder md" style="box-shadow:0 4px 12px rgba(74,158,224,0.28)">RS</div>
        <div>
          <p style="font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--txtw2)">WELCOME BACK</p>
          <h1 style="font-size:17px;font-weight:800;color:var(--txtw)">Rahul Sharma</h1>
        </div>
      </div>
      <div class="flex gap-8">
        <button class="hdr-icon-btn" onclick="navigate('chat')">
          <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" width="20" height="20"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
        <button class="hdr-icon-btn notif-dot" onclick="openModal('notifModal')">
          <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" width="20" height="20"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
      </div>
    </div>
  </div>

  <!-- ── MAP: Current Location + Safety Radius ── -->
  <div class="mx mb-16 anim-in">
    <div class="flex items-center justify-between mb-10">
      <span class="t3-w">Live Location</span>
      <div class="badge badge-green"><span class="dot dot-green" style="width:6px;height:6px;margin-right:4px"></span>GPS Active</div>
    </div>
    <div style="border-radius:var(--r-xl);overflow:hidden;border:1px solid var(--border)">
      <div class="map-container" style="height:185px">
        <div class="map-grid"></div>
        <!-- safety radius rings -->
        <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:110px;height:110px;border-radius:50%;border:1.5px solid rgba(74,158,224,0.20)"></div>
        <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:66px;height:66px;border-radius:50%;border:1.5px solid rgba(74,158,224,0.35)"></div>
        <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:rgba(74,158,224,0.18);border:2.5px solid var(--accent)"></div>
        <div class="map-pulse"></div>
        <div style="position:absolute;bottom:10px;left:10px;background:rgba(13,27,46,0.88);border-radius:10px;padding:5px 12px;backdrop-filter:blur(8px)">
          <span style="font-size:11px;font-weight:600;color:var(--txtw)">📍 Sector 12, New Delhi</span>
        </div>
        <div style="position:absolute;top:10px;right:10px"><div class="badge badge-green">Safe Zone ✓</div></div>
      </div>
      <div class="flex justify-between" style="padding:11px 16px;background:var(--bg3)">
        <div><div style="font-size:15px;font-weight:800;color:var(--txtw)">500m</div><div style="font-size:11px;color:var(--txtw2)">Safety Radius</div></div>
        <div style="text-align:right"><div style="font-size:15px;font-weight:800;color:var(--green)">Low Risk</div><div style="font-size:11px;color:var(--txtw2)">Current Zone</div></div>
      </div>
    </div>
  </div>

  <!-- ── QUICK ACTION CARDS ── -->
  <div class="mx mb-16 anim-in delay-1">
    <div class="flex items-center justify-between mb-10">
      <span class="t3-w">Quick Actions</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">

      <!-- Trusted Contacts -->
      <div class="card-sm" style="cursor:pointer;padding:14px 12px" onclick="navigate('security')">
        <div style="width:36px;height:36px;border-radius:var(--r-md);background:rgba(74,158,224,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:8px">
          <svg width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <p style="font-size:12px;font-weight:700;color:var(--txt);margin-bottom:2px">Trusted</p>
        <p style="font-size:11px;color:var(--txt2)">2 contacts</p>
        <div style="margin-top:7px;width:100%;height:3px;background:var(--card3);border-radius:99px"><div style="width:40%;height:100%;background:var(--accent);border-radius:99px"></div></div>
      </div>

      <!-- Permissions Status -->
      <div class="card-sm" style="cursor:pointer;padding:14px 12px" onclick="navigate('settings')">
        <div style="width:36px;height:36px;border-radius:var(--r-md);background:rgba(58,191,168,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:8px">
          <svg width="18" height="18" fill="none" stroke="var(--green)" stroke-width="1.8" viewBox="0 0 24 24"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        </div>
        <p style="font-size:12px;font-weight:700;color:var(--txt);margin-bottom:2px">Perms</p>
        <p style="font-size:11px;color:var(--txt2)">4/5 allowed</p>
        <div style="margin-top:7px;width:100%;height:3px;background:var(--card3);border-radius:99px"><div style="width:80%;height:100%;background:var(--green);border-radius:99px"></div></div>
      </div>

      <!-- Profile Completion -->
      <div class="card-sm" style="cursor:pointer;padding:14px 12px" onclick="navigate('profile')">
        <div style="width:36px;height:36px;border-radius:var(--r-md);background:rgba(245,166,35,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:8px">
          <svg width="18" height="18" fill="none" stroke="var(--amber)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <p style="font-size:12px;font-weight:700;color:var(--txt);margin-bottom:2px">Profile</p>
        <p style="font-size:11px;color:var(--txt2)">75% done</p>
        <div style="margin-top:7px;width:100%;height:3px;background:var(--card3);border-radius:99px"><div style="width:75%;height:100%;background:var(--amber);border-radius:99px"></div></div>
      </div>

    </div>
  </div>

  <!-- ── SAFETY SCORE CARD ── -->
  <div class="mx mb-16 anim-in delay-2">
    <div style="background:linear-gradient(135deg,#112240 0%,#0F2035 100%);border-radius:var(--r-xl);padding:18px 20px;border:1px solid var(--border);position:relative;overflow:hidden">
      <div style="position:absolute;top:-20px;right:-20px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(74,158,224,0.10) 0%,transparent 70%)"></div>
      <div class="flex items-center justify-between">
        <div>
          <p style="font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--txtw2);margin-bottom:6px">SAFETY SCORE</p>
          <div class="flex items-center gap-12">
            <span style="font-size:40px;font-weight:900;color:var(--txtw)">94</span>
            <div><div class="badge badge-green" style="margin-bottom:4px">↑ +2.1%</div><p style="font-size:12px;color:var(--txtw2)">Excellent</p></div>
          </div>
        </div>
        <svg viewBox="0 0 72 72" width="68" height="68">
          <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(74,158,224,0.15)" stroke-width="6"/>
          <circle cx="36" cy="36" r="30" fill="none" stroke="#4A9EE0" stroke-width="6" stroke-linecap="round" stroke-dasharray="188.4" stroke-dashoffset="11.3" transform="rotate(-90 36 36)"/>
          <text x="36" y="40" text-anchor="middle" fill="white" font-size="13" font-weight="700" font-family="Inter">94%</text>
        </svg>
      </div>
      <div style="height:5px;background:rgba(255,255,255,0.08);border-radius:99px;margin-top:14px;margin-bottom:6px">
        <div style="height:100%;width:94%;background:var(--accent);border-radius:99px"></div>
      </div>
      <div class="flex justify-between"><span style="font-size:12px;color:var(--txtw2)">Risk: Low</span><span style="font-size:12px;color:var(--txtw2)">Target: 98</span></div>
    </div>
  </div>

  <!-- ── RECENT ACTIVITY FEED ── -->
  <div class="mx mb-20 anim-in delay-3">
    <div class="flex items-center justify-between mb-10">
      <span class="t3-w">Activity Feed</span>
      <span class="see-all" onclick="navigate('activity')">See All</span>
    </div>
    <div class="card-dark" style="padding:0;overflow:hidden">
      ${[
        {title:'Safe Check-In Sent',sub:'Shared with 2 contacts · 8:05 AM',svgPath:'<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',sc:'var(--green)',badge:'badge-green',btext:'Check-In'},
        {title:'SOS Alert Triggered',sub:'Auto-detected · Resolved in 2 min',svgPath:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/>',sc:'var(--red)',badge:'badge-red',btext:'Alert'},
        {title:'Location Shared Live',sub:'Priya Sharma · Active 45 min',svgPath:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',sc:'var(--accent)',badge:'badge-blue',btext:'Sharing'},
        {title:'Arrived Home Safely',sub:'Auto check-in · 7:48 PM',svgPath:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',sc:'var(--green)',badge:'badge-green',btext:'Check-In'}
      ].map((r,i,a)=>`
      <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;${i<a.length-1?'border-bottom:1px solid var(--border)':''}">
        <div style="width:38px;height:38px;border-radius:var(--r-md);background:rgba(74,158,224,0.07);display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <svg width="17" height="17" fill="none" stroke="${r.sc}" stroke-width="1.8" viewBox="0 0 24 24">${r.svgPath}</svg>
        </div>
        <div style="flex:1;min-width:0">
          <p style="font-size:13px;font-weight:600;color:var(--txtw);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${r.title}</p>
          <p style="font-size:11px;color:var(--txtw2);margin-top:2px">${r.sub}</p>
        </div>
        <div class="badge ${r.badge}" style="font-size:10px;flex-shrink:0">${r.btext}</div>
      </div>`).join('')}
    </div>
  </div>

</div>`;
