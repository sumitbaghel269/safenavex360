/* ── ANALYTICS SCREEN (appended to screens.js) ── */
SCREENS.analytics = `
<div class="screen-content">
  <div style="padding:8px 20px 16px">
    <p style="font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--txtw2);margin-bottom:4px">OVERVIEW</p>
    <h1 class="t2-w">Analytics</h1>
  </div>

  <div class="chip-row mb-20">
    <button class="chip chip-active" onclick="setChip(this)">7 Days</button>
    <button class="chip chip-inactive" onclick="setChip(this)">30 Days</button>
    <button class="chip chip-inactive" onclick="setChip(this)">3 Months</button>
    <button class="chip chip-inactive" onclick="setChip(this)">Year</button>
  </div>

  <div class="mx mb-16">
    <div class="grid-2">
      <div class="card-sm"><p class="label mb-8">Safety Score</p><div class="stat-value">94.2</div><div class="flex items-center gap-4 mt-4"><span class="stat-change stat-up">↑ 2.1%</span><span class="stat-label">vs last week</span></div></div>
      <div class="card-sm"><p class="label mb-8">Alerts</p><div class="stat-value">3</div><div class="flex items-center gap-4 mt-4"><span class="stat-change stat-up">↓ 40%</span><span class="stat-label">vs last week</span></div></div>
    </div>
  </div>

  <div class="mx mb-16">
    <div class="card">
      <div class="flex items-center justify-between mb-16">
        <div><p class="label mb-4">Journey Safety</p><p class="t3">Weekly Report</p></div>
        <span class="badge badge-blue">Live</span>
      </div>
      <div class="bar-chart">
        ${[75,88,62,94,80,98,85].map((h,i)=>`<div class="bar${i===5?' active':''}" style="height:${h}%"></div>`).join('')}
      </div>
      <div class="flex justify-between mt-8">
        ${['M','T','W','T','F','S','S'].map(d=>`<span style="font-size:10px;font-weight:500;color:var(--txt2);flex:1;text-align:center">${d}</span>`).join('')}
      </div>
    </div>
  </div>

  <div class="mx mb-16">
    <div class="card">
      <p class="label mb-16">Risk Distribution</p>
      <div class="flex justify-around items-center">
        ${[{label:'Low Risk',pct:72,color:'#3ABFA8',dash:'226.2',offset:'63.3'},{label:'Medium',pct:20,color:'#F5A623',dash:'226.2',offset:'180.9'},{label:'High Risk',pct:8,color:'#E05C5C',dash:'226.2',offset:'208.1'}].map(r=>`
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
          <div class="ring-wrap">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="27" fill="none" stroke="#DDE0E8" stroke-width="5"/>
              <circle cx="32" cy="32" r="27" fill="none" stroke="${r.color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${r.dash}" stroke-dashoffset="${r.offset}" transform="rotate(-90 32 32)"/>
            </svg>
            <div class="ring-label"><span style="font-size:13px;font-weight:700;color:var(--txt)">${r.pct}%</span></div>
          </div>
          <span style="font-size:11px;font-weight:500;color:var(--txt2)">${r.label}</span>
        </div>`).join('')}
      </div>
    </div>
  </div>

  <div class="mx mb-20">
    <div class="card">
      <p class="label mb-12">Performance Metrics</p>
      ${[{name:'Response Time',val:'1.2s',pct:88,color:'var(--accent)'},{name:'Alert Accuracy',val:'97.4%',pct:97,color:'var(--green)'},{name:'Route Efficiency',val:'84.1%',pct:84,color:'var(--amber)'},{name:'Incident Coverage',val:'99.2%',pct:99,color:'var(--green)'}].map(m=>`
      <div style="margin-bottom:14px">
        <div class="flex justify-between mb-6"><span style="font-size:13px;font-weight:500;color:var(--txt)">${m.name}</span><span style="font-size:13px;font-weight:700;color:var(--txt)">${m.val}</span></div>
        <div class="progress-track"><div style="height:6px;width:${m.pct}%;background:${m.color};border-radius:999px;transition:width .6s ease"></div></div>
      </div>`).join('')}
    </div>
  </div>
</div>`;
