(() => {
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let selectedDateKey = window.toDateKey ? window.toDateKey(new Date()) : new Date().toISOString().slice(0, 10);
  let expandedLifts = {};

  function getDateKeyFromSession(sess) {
    if (sess.dateKey) return sess.dateKey;
    const dt = new Date(sess.date || Date.now());
    if (Number.isNaN(dt.getTime())) return "";
    return window.toDateKey(dt);
  }

  function getIsoWeekKey(dateObj) {
    const d = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
  }

  function computeStreaks(history) {
    if (!Array.isArray(history) || !history.length) {
      return { dailyStreak: 0, weeklyStreak: 0 };
    }

    const daySet = new Set();
    const weekSet = new Set();

    history.forEach((sess) => {
      const dt = new Date(sess.date || Date.now());
      if (Number.isNaN(dt.getTime())) return;
      daySet.add(window.toDateKey(dt));
      weekSet.add(getIsoWeekKey(dt));
    });

    let dailyStreak = 0;
    const cursor = new Date();
    if (!daySet.has(window.toDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (daySet.has(window.toDateKey(cursor))) {
      dailyStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    let weeklyStreak = 0;
    const weekCursor = new Date();
    if (!weekSet.has(getIsoWeekKey(weekCursor))) {
      weekCursor.setDate(weekCursor.getDate() - 7);
    }
    while (weekSet.has(getIsoWeekKey(weekCursor))) {
      weeklyStreak += 1;
      weekCursor.setDate(weekCursor.getDate() - 7);
    }

    return { dailyStreak, weeklyStreak };
  }

  function computeLast7DaysBars(history) {
    const bars = [];
    const today = new Date();
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    for (let i = 6; i >= 0; i -= 1) {
      const target = new Date(today);
      target.setDate(today.getDate() - i);
      const tKey = window.toDateKey(target);

      let vol = 0;
      (history || []).forEach((sess) => {
        if (getDateKeyFromSession(sess) === tKey) {
          vol += Number(sess.volume) || 0;
        }
      });

      bars.push({
        label: dayNames[target.getDay()],
        vol
      });
    }

    const maxVol = Math.max(1, ...bars.map((b) => b.vol));
    return bars.map((b) => ({
      ...b,
      pct: Math.max(6, Math.round((b.vol / maxVol) * 100))
    }));
  }

  function computeOverloadIntelligence(history) {
    const latestByLift = {};
    const ordered = [...(history || [])].sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));

    ordered.forEach((sess) => {
      (sess.exercises || []).forEach((ex) => {
        const doneSets = (ex.sets || []).filter((s) => s.done);
        if (!doneSets.length) return;
        const maxKg = Math.max(...doneSets.map((s) => parseFloat(s.kg) || 0));
        const maxReps = Math.max(...doneSets.map((s) => parseInt(s.reps, 10) || 0));
        if (maxKg > 0 || maxReps > 0) {
          latestByLift[ex.name] = { name: ex.name, maxKg, maxReps };
        }
      });
    });

    const lifts = Object.values(latestByLift).slice(0, 4);
    if (!lifts.length) {
      return ["Complete a session with checked sets to generate lift overload targets."];
    }

    return lifts.map((l) => {
      if (l.maxReps >= 10 && l.maxKg > 0) {
        return `<strong>${l.name}:</strong> Hit ${l.maxKg} kg × ${l.maxReps} reps — ready to bump to <strong>${(l.maxKg + 2.5).toFixed(1)} kg</strong> or push +1–2 reps.`;
      }
      if (l.maxKg > 0) {
        return `<strong>${l.name}:</strong> Anchor at <strong>${l.maxKg} kg</strong> and build reps toward 10–12 before adding plates.`;
      }
      return `<strong>${l.name}:</strong> Last logged ${l.maxReps} reps — aim for +1 rep or steady load.`;
    });
  }

  window.gmCalPrevMonth = function () {
    calMonth -= 1;
    if (calMonth < 0) {
      calMonth = 11;
      calYear -= 1;
    }
    window.renderStatsView();
  };

  window.gmCalNextMonth = function () {
    calMonth += 1;
    if (calMonth > 11) {
      calMonth = 0;
      calYear += 1;
    }
    window.renderStatsView();
  };

  window.gmSelectCalDate = function (dateKey) {
    selectedDateKey = dateKey;
    window.renderStatsView();
  };

  window.gmToggleLiftDetail = function (uid) {
    expandedLifts[uid] = !expandedLifts[uid];
    window.renderStatsView();
  };

  window.gmSaveDatePlan = function () {
    const sel = document.getElementById("cal-plan-select");
    if (!sel || !selectedDateKey) return;
    const val = sel.value;
    window.db.calendarPlan = window.db.calendarPlan || {};

    if (!val) {
      delete window.db.calendarPlan[selectedDateKey];
      window.gmShowToast("Day plan cleared.");
    } else if (val === "rest") {
      window.db.calendarPlan[selectedDateKey] = { type: "rest", label: "Rest & Recovery" };
      window.gmShowToast("Marked as Rest Day.");
    } else if (val.startsWith("split:")) {
      const [, progId, dayIdxStr] = val.split(":");
      const dayIdx = Number(dayIdxStr) || 0;
      const prog = (window.db.programs || []).find((p) => p.id === progId);
      const day = prog && prog.days ? prog.days[dayIdx] : null;
      if (day) {
        window.db.calendarPlan[selectedDateKey] = {
          type: "workout",
          progId,
          dayIdx,
          label: `${day.name} (${prog.name})`
        };
        window.gmShowToast(`Scheduled: ${day.name}`);
      }
    }

    window.persist();
    window.renderStatsView();
    if (typeof window.renderHome === "function") window.renderHome();
  };

  function renderSelectedDayInspector(history) {
    const daySessions = (history || []).filter((s) => getDateKeyFromSession(s) === selectedDateKey);
    const plan = (window.db.calendarPlan || {})[selectedDateKey] || null;
    const niceDate = new Date(`${selectedDateKey}T00:00:00`).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    const splitOptions = [];
    (window.db.programs || []).forEach((p) => {
      (p.days || []).forEach((d, idx) => {
        const optVal = `split:${p.id}:${idx}`;
        const selected = plan && plan.type === "workout" && plan.progId === p.id && Number(plan.dayIdx) === idx ? "selected" : "";
        splitOptions.push(`<option value="${optVal}" ${selected}>Workout: ${d.name} (${p.name})</option>`);
      });
    });

    let sessionsHtml = "";
    if (!daySessions.length) {
      sessionsHtml = `<p class="muted" style="margin-top:6px;">No completed workout logged on this date.</p>`;
    } else {
      sessionsHtml = daySessions.map((sess, sIdx) => {
        const liftsHtml = (sess.exercises || []).map((ex, eIdx) => {
          const uid = `${selectedDateKey}-${sIdx}-${eIdx}`;
          const isOpen = Boolean(expandedLifts[uid]);
          const doneSets = (ex.sets || []).filter((st) => st.done);
          const summaryTxt = doneSets.length
            ? `${doneSets.length} sets • max ${Math.max(...doneSets.map((st) => parseFloat(st.kg) || 0))} kg`
            : `${(ex.sets || []).length} sets`;

          const setsDetail = (ex.sets || []).map((st, idx) =>
            `Set ${idx + 1} [${st.type || "W"}]: <strong>${st.kg || 0} kg × ${st.reps || 0} reps</strong> ${st.done ? "✓" : "(unchecked)"}`
          ).join("<br>");

          return `
            <div class="lift-expand-card">
              <div class="lift-expand-head" onclick="gmToggleLiftDetail('${uid}')">
                <span class="lift-title">${ex.name}</span>
                <span class="muted">${summaryTxt} ${isOpen ? "▲" : "▼"}</span>
              </div>
              ${isOpen ? `<div class="lift-expand-sets">${setsDetail || "No sets recorded."}</div>` : ""}
            </div>
          `;
        }).join("");

        return `
          <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--glass-border);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:0.88rem;">${sess.title || "Session"}</strong>
              <span class="glass-pill">${(sess.volume || 0).toLocaleString()} kg</span>
            </div>
            <div class="muted" style="margin-bottom:6px;">Tap any exercise below to inspect exact weights &amp; reps:</div>
            ${liftsHtml}
          </div>
        `;
      }).join("");
    }

    return `
      <div class="cal-day-panel">
        <div class="card-head" style="margin-bottom:6px;">
          <strong style="font-size:0.86rem;">${niceDate}</strong>
          <span class="glass-pill">${plan ? (plan.type === "rest" ? "REST DAY" : "PLANNED") : "OPEN"}</span>
        </div>

        <label class="field-lbl" for="cal-plan-select" style="margin-top:6px;">Plan This Day</label>
        <div style="display:flex; gap:6px;">
          <select id="cal-plan-select" class="glass-select">
            <option value="">— No Plan —</option>
            <option value="rest" ${plan && plan.type === "rest" ? "selected" : ""}>Rest &amp; Recovery Day</option>
            ${splitOptions.join("")}
          </select>
          <button type="button" class="glass-btn btn-sm" onclick="gmSaveDatePlan()">Set</button>
        </div>

        ${sessionsHtml}
      </div>
    `;
  }

  window.renderStatsView = function () {
    const root = document.getElementById("stats-dynamic-root");
    if (!root) return;

    const history = (window.db && window.db.history) || [];
    const { dailyStreak, weeklyStreak } = computeStreaks(history);
    const bars = computeLast7DaysBars(history);
    const intelItems = computeOverloadIntelligence(history);
    const todayKey = window.toDateKey(new Date());

    const trainedDates = new Set(history.map((s) => getDateKeyFromSession(s)));
    const plans = (window.db && window.db.calendarPlan) || {};

    const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const monthLabel = new Date(calYear, calMonth, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

    const cells = [];
    for (let i = 0; i < firstDayOfMonth; i += 1) {
      cells.push(`<div class="cal-cell empty"></div>`);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const dKey = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const isTrained = trainedDates.has(dKey);
      const dayPlan = plans[dKey];
      const isRest = dayPlan && dayPlan.type === "rest";
      const isPlanned = dayPlan && dayPlan.type === "workout";
      const isToday = dKey === todayKey;
      const isSelected = dKey === selectedDateKey;

      const cls = [
        "cal-cell",
        isTrained ? "trained" : "",
        isRest ? "rest-day" : "",
        isPlanned ? "planned" : "",
        isToday ? "today" : "",
        isSelected ? "selected" : ""
      ].filter(Boolean).join(" ");

      const dots = [];
      if (isTrained) dots.push(`<span class="cal-dot"></span>`);
      if (isPlanned) dots.push(`<span class="cal-dot plan"></span>`);
      if (isRest) dots.push(`<span class="cal-dot rest"></span>`);

      cells.push(`
        <button type="button" class="${cls}" onclick="gmSelectCalDate('${dKey}')">
          <span>${d}</span>
          <span class="cal-dots">${dots.join("")}</span>
        </button>
      `);
    }

    root.innerHTML = `
      <div class="glass-card">
        <div class="cal-nav">
          <button type="button" class="glass-btn btn-sm" onclick="gmCalPrevMonth()">◀</button>
          <div class="card-title">${monthLabel}</div>
          <button type="button" class="glass-btn btn-sm" onclick="gmCalNextMonth()">▶</button>
        </div>

        <div class="cal-weekdays">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>
        <div class="cal-grid">${cells.join("")}</div>

        ${renderSelectedDayInspector(history)}
      </div>

      <div class="glass-card">
        <div class="card-head">
          <div class="card-title">Streaks &amp; 7-Day Tonnage</div>
          <span class="glass-pill">ANALYTICS</span>
        </div>

        <div class="streak-row">
          <div class="streak-box">
            <div class="muted">Active Streak</div>
            <div class="streak-val">${dailyStreak}d / ${weeklyStreak}w</div>
          </div>
          <div class="streak-box">
            <div class="muted">Total Sessions</div>
            <div class="streak-val">${history.length}</div>
          </div>
        </div>

        <div class="bar-chart-wrap">
          ${bars.map((b) => `
            <div class="bar-col" title="${b.label}: ${b.vol.toLocaleString()} kg">
              <div class="bar-fill" style="height:${b.pct}%;"></div>
              <div class="bar-lbl">${b.label}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="glass-card">
        <div class="card-title">Overload Intelligence</div>
        ${intelItems.map((line) => `<div class="intel-item">${line}</div>`).join("")}
      </div>
    `;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.renderStatsView());
  } else {
    window.renderStatsView();
  }
})();
