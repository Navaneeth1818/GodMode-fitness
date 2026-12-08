(() => {
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let selectedDateKey = toDateKey(new Date());
  let selectedProgLift = "";

  function toDateKey(d) {
    const dt = new Date(d);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getStartOfWeek(dateObj) {
    const d = new Date(dateObj);
    const day = d.getDay(); // 0=Sun, 1=Mon
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function calcEstimated1RM(weight, reps) {
    const w = +weight || 0;
    const r = +reps || 0;
    if (w <= 0) return 0;
    if (r <= 1) return Math.round(w);
    return Math.round(w * (1 + r / 30));
  }

  function getHistoryByDateMap() {
    const map = {};
    (db.history || []).forEach((w) => {
      const k = toDateKey(w.date);
      if (!map[k]) map[k] = [];
      map[k].push(w);
    });
    return map;
  }

  function renderStatsView() {
    const root = document.getElementById("view-stats");
    if (!root) return;

    const now = new Date();
    const thisWeekStart = getStartOfWeek(now);
    const lastWeekStart = new Date(thisWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    let thisVol = 0, lastVol = 0, thisSess = 0, lastSess = 0, thisDur = 0;
    const muscleSets = {};
    const loggedLiftNames = new Set();

    (db.history || []).forEach((w) => {
      const wd = new Date(w.date);
      (w.exercises || []).forEach((ex) => {
        loggedLiftNames.add(ex.name);
      });

      if (wd >= thisWeekStart) {
        thisVol += w.volume || 0;
        thisSess += 1;
        thisDur += w.duration || 0;
        (w.exercises || []).forEach((ex) => {
          const m = ex.muscle || "Other";
          muscleSets[m] = (muscleSets[m] || 0) + (ex.sets ? ex.sets.length : 0);
        });
      } else if (wd >= lastWeekStart && wd < thisWeekStart) {
        lastVol += w.volume || 0;
        lastSess += 1;
      }
    });

    const volDiffPct = lastVol > 0 ? Math.round(((thisVol - lastVol) / lastVol) * 100) : null;
    const volBadge = volDiffPct === null
      ? `<span class="glass-pill">Baseline Week</span>`
      : `<span class="glass-pill" style="color:${volDiffPct >= 0 ? '#6ee7b7' : '#fca5a5'};">${volDiffPct >= 0 ? '+' : ''}${volDiffPct}% vs last wk</span>`;

    const liftOptions = Array.from(loggedLiftNames);
    if (!selectedProgLift || !loggedLiftNames.has(selectedProgLift)) {
      selectedProgLift = liftOptions[0] || "";
    }

    root.innerHTML = `
      <!-- WEEKLY OVERLOAD SUMMARY -->
      <div class="glass-card interactive-glass">
        <div class="card-head">
          <div class="card-title">Weekly Overload Report</div>
          ${volBadge}
        </div>
        <div class="kpi-grid" style="margin-bottom:10px;">
          <div class="split-subcard" style="text-align:center; margin-top:0;">
            <div class="kpi-num">${thisSess}</div>
            <div class="kpi-lbl">Sessions (Last: ${lastSess})</div>
          </div>
          <div class="split-subcard" style="text-align:center; margin-top:0;">
            <div class="kpi-num">${thisVol >= 1000 ? (thisVol / 1000).toFixed(1) + 'k' : thisVol} kg</div>
            <div class="kpi-lbl">This Wk Tonnage</div>
          </div>
          <div class="split-subcard" style="text-align:center; margin-top:0;">
            <div class="kpi-num">${Math.round(thisDur / 60)}m</div>
            <div class="kpi-lbl">Arena Time</div>
          </div>
        </div>

        <div style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:var(--muted); margin-bottom:6px;">
          This Week Working Sets by Muscle
        </div>
        ${renderMuscleBars(muscleSets)}
      </div>

      <!-- INTERACTIVE WORKOUT CALENDAR -->
      <div class="glass-card interactive-glass">
        <div class="card-head" style="align-items:center;">
          <button class="glass-btn btn-sm" onclick="GODMODE_STATS.shiftMonth(-1)">◀</button>
          <div class="card-title">${new Date(calYear, calMonth).toLocaleString("default", { month: "long", year: "numeric" })}</div>
          <button class="glass-btn btn-sm" onclick="GODMODE_STATS.shiftMonth(1)">▶</button>
        </div>
        <div class="cal-weekdays">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
        <div class="cal-grid" id="cal-days-grid">
          ${renderCalendarDays()}
        </div>
        <div id="cal-day-detail" style="margin-top:12px;">
          ${renderSelectedDayDetail()}
        </div>
      </div>

      <!-- EXERCISE PROGRESSION & EST. 1RM -->
      <div class="glass-card interactive-glass">
        <div class="card-head" style="align-items:center;">
          <div class="card-title">Lift Progression &amp; Est. 1RM</div>
        </div>
        ${liftOptions.length ? `
          <select class="glass-select" onchange="GODMODE_STATS.pickLift(this.value)" style="margin-bottom:10px;">
            ${liftOptions.map((name) => `<option value="${name.replace(/"/g, "&quot;")}" ${name === selectedProgLift ? "selected" : ""}>${name}</option>`).join("")}
          </select>
          ${renderLiftProgression(selectedProgLift)}
        ` : `<p class="muted">Log at least one completed session to unlock lift progression charts and estimated 1RM tracking.</p>`}
      </div>
    `;
  }

  function renderMuscleBars(muscleSets) {
    const entries = Object.entries(muscleSets).sort((a, b) => b[1] - a[1]);
    if (!entries.length) {
      return `<p class="muted">No sets logged yet this week. Enter the Arena to start tracking weekly volume.</p>`;
    }
    const maxSets = Math.max(...entries.map((e) => e[1]), 1);
    return entries.map(([muscle, count]) => {
      const pct = Math.min(100, Math.round((count / maxSets) * 100));
      return `
        <div style="margin-bottom:7px;">
          <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:3px;">
            <strong>${muscle}</strong>
            <span class="muted">${count} sets</span>
          </div>
          <div class="prog-track">
            <div class="prog-fill" style="width:${pct}%;"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderCalendarDays() {
    const byDate = getHistoryByDateMap();
    const firstDay = new Date(calYear, calMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const todayKey = toDateKey(new Date());

    let cells = "";
    for (let i = 0; i < startOffset; i++) {
      cells += `<div class="cal-cell empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const key = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const workouts = byDate[key] || [];
      const hasWorkout = workouts.length > 0;
      const hasSwap = workouts.some((w) => w.swaps && w.swaps.length > 0);
      const isSelected = key === selectedDateKey;
      const isToday = key === todayKey;

      cells += `
        <button class="cal-cell ${hasWorkout ? "trained" : ""} ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}"
                onclick="GODMODE_STATS.selectDate('${key}')">
          <span>${day}</span>
          ${hasWorkout ? `<i class="cal-dot ${hasSwap ? "swap" : ""}"></i>` : ""}
        </button>
      `;
    }
    return cells;
  }

  function renderSelectedDayDetail() {
    const byDate = getHistoryByDateMap();
    const list = byDate[selectedDateKey] || [];
    const prettyDate = new Date(selectedDateKey + "T00:00:00").toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric"
    });

    if (!list.length) {
      return `<div class="split-subcard"><span class="muted">${prettyDate} — Rest / Recovery Day (no workout logged).</span></div>`;
    }

    return list.map((w) => {
      const swapBanner = w.swaps && w.swaps.length
        ? `<div class="swap-note" style="margin:4px 0 6px;">↻ Split Deviation: ${w.swaps.join(" • ")}</div>`
        : "";
      const exLines = (w.exercises || []).map((ex) => {
        const bestSet = ex.sets.reduce((best, s) => ((+s.weight || 0) > (+best.weight || 0) ? s : best), ex.sets[0]);
        return `<div style="font-size:0.76rem; padding:3px 0; border-top:1px solid rgba(255,255,255,0.06);">
          <strong>${ex.name}</strong>: ${ex.sets.length} sets (Top: ${bestSet.weight || 0} kg × ${bestSet.reps || 0})
        </div>`;
      }).join("");

      return `
        <div class="split-subcard">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.88rem; color:var(--clock-color);">${w.name}</strong>
            <span class="muted">${fmtClock(w.duration)} • ${w.volume} kg</span>
          </div>
          ${swapBanner}
          <div style="margin-top:5px;">${exLines}</div>
        </div>
      `;
    }).join("");
  }

  function renderLiftProgression(exName) {
    const sessions = getExerciseSessions(exName).slice().reverse(); // oldest -> newest
    if (!sessions.length) return `<p class="muted">No sets logged for this lift yet.</p>`;

    const points = sessions.map((s) => {
      let topW = 0, topR = 0, est1RM = 0;
      s.sets.forEach((st) => {
        const w = +st.weight || 0, r = +st.reps || 0;
        const e1 = calcEstimated1RM(w, r);
        if (w > topW) { topW = w; topR = r; }
        if (e1 > est1RM) est1RM = e1;
      });
      return { date: s.date, workoutName: s.workoutName, topW, topR, est1RM };
    });

    const max1RM = Math.max(...points.map((p) => p.est1RM), 1);
    const latest = points[points.length - 1];

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="muted">Latest Top: <strong style="color:var(--text);">${latest.topW} kg × ${latest.topR}</strong></span>
        <span class="glass-pill">Est. 1RM: ${latest.est1RM} kg</span>
      </div>
      ${points.slice(-6).map((p) => {
        const pct = Math.max(12, Math.round((p.est1RM / max1RM) * 100));
        return `
          <div style="margin-bottom:6px;">
            <div style="display:flex; justify-content:space-between; font-size:0.74rem; margin-bottom:2px;">
              <span class="muted">${new Date(p.date).toLocaleDateString()} (${p.workoutName})</span>
              <strong>${p.topW}kg×${p.topR} • 1RM ${p.est1RM}kg</strong>
            </div>
            <div class="prog-track">
              <div class="prog-fill" style="width:${pct}%;"></div>
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  window.GODMODE_STATS = {
    render: renderStatsView,
    shiftMonth(delta) {
      calMonth += delta;
      if (calMonth < 0) { calMonth = 11; calYear -= 1; }
      if (calMonth > 11) { calMonth = 0; calYear += 1; }
      renderStatsView();
    },
    selectDate(key) {
      selectedDateKey = key;
      renderStatsView();
    },
    pickLift(name) {
      selectedProgLift = name;
      renderStatsView();
    }
  };
})();