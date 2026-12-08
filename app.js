const EXERCISES_DB = [
  // Chest
  { name: "Flat Barbell Bench Press", muscle: "Chest" }, { name: "Incline Barbell Bench Press", muscle: "Chest" },
  { name: "Decline Barbell Bench Press", muscle: "Chest" }, { name: "Flat Dumbbell Bench Press", muscle: "Chest" },
  { name: "Incline Dumbbell Bench Press", muscle: "Chest" }, { name: "Decline Dumbbell Bench Press", muscle: "Chest" },
  { name: "Machine Chest Press", muscle: "Chest" }, { name: "Incline Machine Chest Press", muscle: "Chest" },
  { name: "Decline Machine Chest Press", muscle: "Chest" }, { name: "Smith Machine Flat Bench Press", muscle: "Chest" },
  { name: "Smith Machine Incline Bench Press", muscle: "Chest" }, { name: "Pec Deck Fly", muscle: "Chest" },
  { name: "Cable Crossover (High to Low)", muscle: "Chest" }, { name: "Cable Crossover (Low to High)", muscle: "Chest" },
  { name: "Mid Cable Fly", muscle: "Chest" }, { name: "Single-Arm Cable Chest Press", muscle: "Chest" },
  { name: "Flat Dumbbell Fly", muscle: "Chest" }, { name: "Incline Dumbbell Fly", muscle: "Chest" },
  { name: "Weighted Chest Dips", muscle: "Chest" }, { name: "Bodyweight Chest Dips", muscle: "Chest" },
  { name: "Push-Ups", muscle: "Chest" }, { name: "Incline Push-Ups", muscle: "Chest" },
  { name: "Decline Push-Ups", muscle: "Chest" }, { name: "Dumbbell Pullover", muscle: "Chest" },
  { name: "Svend / Plate Squeeze Press", muscle: "Chest" }, { name: "Landmine Chest Press", muscle: "Chest" },
  { name: "Floor Dumbbell Press", muscle: "Chest" }, { name: "Iso-Lateral Chest Press", muscle: "Chest" },
  // Back
  { name: "Wide-Grip Lat Pulldown", muscle: "Back" }, { name: "Close-Grip Neutral Lat Pulldown", muscle: "Back" },
  { name: "Reverse-Grip Lat Pulldown", muscle: "Back" }, { name: "Single-Arm Cable Pulldown", muscle: "Back" },
  { name: "Seated Close-Grip Cable Row", muscle: "Back" }, { name: "Seated Wide-Grip Cable Row", muscle: "Back" },
  { name: "Single-Arm Seated Cable Row", muscle: "Back" }, { name: "Chest-Supported T-Bar Row", muscle: "Back" },
  { name: "Landmine T-Bar Row", muscle: "Back" }, { name: "Barbell Bent-Over Row", muscle: "Back" },
  { name: "Pendlay Row", muscle: "Back" }, { name: "Yates Row", muscle: "Back" },
  { name: "Single-Arm Dumbbell Row", muscle: "Back" }, { name: "Chest-Supported Dumbbell Row", muscle: "Back" },
  { name: "Machine High Row", muscle: "Back" }, { name: "Machine Low Row", muscle: "Back" },
  { name: "Straight-Arm Cable Pulldown", muscle: "Back" }, { name: "Pull-Ups", muscle: "Back" },
  { name: "Weighted Pull-Ups", muscle: "Back" }, { name: "Chin-Ups", muscle: "Back" },
  { name: "Assisted Pull-Up Machine", muscle: "Back" }, { name: "Barbell Shrugs", muscle: "Back" },
  { name: "Dumbbell Shrugs", muscle: "Back" }, { name: "Smith Machine Shrugs", muscle: "Back" },
  { name: "Cable Shrugs", muscle: "Back" }, { name: "Rack Pulls", muscle: "Back" },
  { name: "Back Extensions", muscle: "Back" }, { name: "Meadows Row", muscle: "Back" },
  { name: "Kroc Row", muscle: "Back" }, { name: "Seal Row", muscle: "Back" },
  { name: "Lat Prayer (Cable)", muscle: "Back" }, { name: "Inverted Row", muscle: "Back" },
  // Shoulders
  { name: "Seated Dumbbell Overhead Press", muscle: "Shoulders" }, { name: "Standing Barbell Overhead Press", muscle: "Shoulders" },
  { name: "Seated Barbell Overhead Press", muscle: "Shoulders" }, { name: "Smith Machine Shoulder Press", muscle: "Shoulders" },
  { name: "Machine Shoulder Press", muscle: "Shoulders" }, { name: "Arnold Press", muscle: "Shoulders" },
  { name: "Dumbbell Lateral Raise", muscle: "Shoulders" }, { name: "Seated Dumbbell Lateral Raise", muscle: "Shoulders" },
  { name: "Leaning Dumbbell Lateral Raise", muscle: "Shoulders" }, { name: "Cable Lateral Raise", muscle: "Shoulders" },
  { name: "Behind-Back Cable Lateral Raise", muscle: "Shoulders" }, { name: "Machine Lateral Raise", muscle: "Shoulders" },
  { name: "Dumbbell Front Raise", muscle: "Shoulders" }, { name: "Cable Front Raise", muscle: "Shoulders" },
  { name: "Plate Front Raise", muscle: "Shoulders" }, { name: "Reverse Pec Deck", muscle: "Shoulders" },
  { name: "Bent-Over Dumbbell Rear Delt Fly", muscle: "Shoulders" }, { name: "Chest-Supported Rear Delt Fly", muscle: "Shoulders" },
  { name: "Cable Face Pulls", muscle: "Shoulders" }, { name: "Cable Rear Delt Pull", muscle: "Shoulders" },
  { name: "Barbell Upright Row", muscle: "Shoulders" }, { name: "Dumbbell Upright Row", muscle: "Shoulders" },
  { name: "Cable Upright Row", muscle: "Shoulders" }, { name: "Landmine Shoulder Press", muscle: "Shoulders" },
  { name: "Lu Raise", muscle: "Shoulders" }, { name: "6-Way Shoulder Raise", muscle: "Shoulders" },
  // Legs
  { name: "Barbell Back Squat", muscle: "Legs" }, { name: "High-Bar Squat", muscle: "Legs" },
  { name: "Barbell Front Squat", muscle: "Legs" }, { name: "Smith Machine Squat", muscle: "Legs" },
  { name: "Hack Squat Machine", muscle: "Legs" }, { name: "Reverse Hack Squat", muscle: "Legs" },
  { name: "Pendulum Squat", muscle: "Legs" }, { name: "Belt Squat", muscle: "Legs" },
  { name: "45-Degree Leg Press", muscle: "Legs" }, { name: "Horizontal Leg Press", muscle: "Legs" },
  { name: "Single-Leg Press", muscle: "Legs" }, { name: "Goblet Squat", muscle: "Legs" },
  { name: "Bulgarian Split Squat", muscle: "Legs" }, { name: "Dumbbell Walking Lunges", muscle: "Legs" },
  { name: "Reverse Lunges", muscle: "Legs" }, { name: "Step-Ups", muscle: "Legs" },
  { name: "Seated Leg Extension", muscle: "Legs" }, { name: "Single-Leg Extension", muscle: "Legs" },
  { name: "Lying Hamstring Curl", muscle: "Legs" }, { name: "Seated Hamstring Curl", muscle: "Legs" },
  { name: "Single-Leg Hamstring Curl", muscle: "Legs" }, { name: "Barbell Romanian Deadlift", muscle: "Legs" },
  { name: "Dumbbell Romanian Deadlift", muscle: "Legs" }, { name: "Good Mornings", muscle: "Legs" },
  { name: "Barbell Hip Thrust", muscle: "Legs" }, { name: "Machine Hip Thrust", muscle: "Legs" },
  { name: "Hip Abduction Machine", muscle: "Legs" }, { name: "Hip Adduction Machine", muscle: "Legs" },
  { name: "Standing Calf Raise", muscle: "Legs" }, { name: "Seated Calf Raise", muscle: "Legs" },
  { name: "Leg Press Calf Raise", muscle: "Legs" }, { name: "Donkey Calf Raise", muscle: "Legs" },
  // Biceps
  { name: "Barbell Bicep Curl", muscle: "Biceps" }, { name: "EZ-Bar Bicep Curl", muscle: "Biceps" },
  { name: "Alternating Dumbbell Curl", muscle: "Biceps" }, { name: "Simultaneous Dumbbell Curl", muscle: "Biceps" },
  { name: "Incline Dumbbell Curl", muscle: "Biceps" }, { name: "Dumbbell Hammer Curl", muscle: "Biceps" },
  { name: "Cross-Body Hammer Curl", muscle: "Biceps" }, { name: "Rope Cable Hammer Curl", muscle: "Biceps" },
  { name: "Machine Preacher Curl", muscle: "Biceps" }, { name: "EZ-Bar Preacher Curl", muscle: "Biceps" },
  { name: "Dumbbell Preacher Curl", muscle: "Biceps" }, { name: "Cable Straight-Bar Curl", muscle: "Biceps" },
  { name: "Cable EZ-Bar Curl", muscle: "Biceps" }, { name: "Bayesian Cable Curl", muscle: "Biceps" },
  { name: "Spider Curl", muscle: "Biceps" }, { name: "Concentration Curl", muscle: "Biceps" },
  { name: "Reverse Barbell Curl", muscle: "Biceps" }, { name: "Reverse EZ-Bar Curl", muscle: "Biceps" },
  { name: "Drag Curl", muscle: "Biceps" }, { name: "Zottman Curl", muscle: "Biceps" },
  { name: "High Cable Curl", muscle: "Biceps" }, { name: "Chin-Up (Bicep Focus)", muscle: "Biceps" },
  // Triceps
  { name: "Cable Pushdown (Straight Bar)", muscle: "Triceps" }, { name: "Cable Pushdown (V-Bar)", muscle: "Triceps" },
  { name: "Cable Rope Pushdown", muscle: "Triceps" }, { name: "Single-Arm Cable Pushdown", muscle: "Triceps" },
  { name: "Overhead Cable Rope Extension", muscle: "Triceps" }, { name: "Overhead Cable Bar Extension", muscle: "Triceps" },
  { name: "Single-Arm Overhead Cable Extension", muscle: "Triceps" }, { name: "EZ-Bar Skullcrushers", muscle: "Triceps" },
  { name: "Dumbbell Skullcrushers", muscle: "Triceps" }, { name: "Seated Dumbbell Overhead Extension", muscle: "Triceps" },
  { name: "Two-Hand Dumbbell Overhead Extension", muscle: "Triceps" }, { name: "Close-Grip Barbell Bench Press", muscle: "Triceps" },
  { name: "Close-Grip Smith Bench Press", muscle: "Triceps" }, { name: "JM Press", muscle: "Triceps" },
  { name: "Triceps Dip Machine", muscle: "Triceps" }, { name: "Bench Dips", muscle: "Triceps" },
  { name: "Dumbbell Kickback", muscle: "Triceps" }, { name: "Cable Kickback", muscle: "Triceps" },
  { name: "Tate Press", muscle: "Triceps" }, { name: "Diamond Push-Ups", muscle: "Triceps" },
  // Core & Forearms
  { name: "Cable Rope Crunch", muscle: "Core" }, { name: "Hanging Leg Raise", muscle: "Core" },
  { name: "Hanging Knee Raise", muscle: "Core" }, { name: "Captain's Chair Leg Raise", muscle: "Core" },
  { name: "Ab Wheel Rollout", muscle: "Core" }, { name: "Machine Ab Crunch", muscle: "Core" },
  { name: "Decline Sit-Ups", muscle: "Core" }, { name: "Russian Twists", muscle: "Core" },
  { name: "Cable Woodchoppers", muscle: "Core" }, { name: "Plank", muscle: "Core" },
  { name: "Side Plank", muscle: "Core" }, { name: "Barbell Wrist Curl", muscle: "Forearms" },
  { name: "Dumbbell Wrist Curl", muscle: "Forearms" }, { name: "Reverse Barbell Wrist Curl", muscle: "Forearms" },
  { name: "Farmer's Walk", muscle: "Forearms" }, { name: "Dead Hang", muscle: "Forearms" }
];

const VIBES = {
  overload: [
    "Beat last week's log by 1 rep or 2.5 kg. Progressive overload compounds.",
    "Off-day energy still counts: hit solid working reps and keep momentum alive.",
    "Every completed set across every split builds your real lift history."
  ],
  size: [
    "Thick upper back, wide shoulders, broad chest—build the frame one clean set at a time.",
    "Swap exercises smartly when needed—consistency beats rigid dogma every time.",
    "Heavy controlled reps create dense mass without chasing unnecessary fluff."
  ],
  focus: [
    "Tap PR or Last Session only when you want details—keep your eyes on the bar.",
    "One set at a time. Breathe, brace, and execute.",
    "Show up even on low-energy days. Momentum beats mood."
  ]
};

const TYPES = ["N", "W", "D", "S", "M", "F"];
let currentVibe = "overload";
let quoteIdx = 0;

let db = JSON.parse(localStorage.getItem("ironlog_v3") || "null") || {
  programs: [],
  history: [],
  customEx: [],
  active: null
};

let activeProgId = null;
let activeSplitId = null;
let pickerMode = "split";
let swapTargetIdx = null;
let pickerReturnTab = "programs";
let muscleFilter = "All";
let pickerSearchTimer = null;
let dirMuscleFilter = "All";
let restTimer = null;
let restLeft = 0;
let clockTimer = null;

function persist() {
  localStorage.setItem("ironlog_v3", JSON.stringify(db));
}

function switchTab(tab) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const view = document.getElementById("view-" + tab);
  if (!view) return;
  view.classList.add("active");
  const navTab = tab === "split-editor" ? "programs" : tab === "picker" ? pickerReturnTab === "split-editor" ? "programs" : "workout" : tab;
  const navButton = document.querySelector(`.nav-btn[data-tab="${navTab}"]`);
  if (navButton) navButton.classList.add("active");

  document.getElementById("mini-workout").style.display = (db.active && tab !== "workout") ? "flex" : "none";

  if (tab === "home") renderHome();
  if (tab === "programs") renderPrograms();
  if (tab === "workout") renderActiveWorkout();
  if (tab === "exercises") renderDirectory();
  if (tab === "stats" && window.GODMODE_STATS) window.GODMODE_STATS.render();
}

function getExerciseSessions(exName) {
  const list = [];
  for (let i = db.history.length - 1; i >= 0; i--) {
    const w = db.history[i];
    const ex = (w.exercises || []).find(e => e.name.toLowerCase() === exName.toLowerCase());
    if (ex && ex.sets && ex.sets.length) {
      list.push({ date: w.date, workoutName: w.name, sets: ex.sets });
    }
  }
  return list;
}

function getPRInfo(exName) {
  let bestWeight = 0, bestSet = null, bestDate = null;
  db.history.forEach(w => {
    (w.exercises || []).forEach(ex => {
      if (ex.name.toLowerCase() === exName.toLowerCase()) {
        (ex.sets || []).forEach(s => {
          const wt = +s.weight || 0;
          if (wt > bestWeight) {
            bestWeight = wt;
            bestSet = s;
            bestDate = w.date;
          }
        });
      }
    });
  });
  return { bestWeight, bestSet, bestDate };
}

function formatSetsDetail(sets) {
  return sets.map((s, i) => `Set ${i + 1} [${s.type || "N"}]: ${s.weight || 0} kg × ${s.reps || 0} reps`).join("<br>");
}

function toggleDetail(id, btn) {
  const box = document.getElementById(id);
  if (!box) return;
  const isOpen = box.classList.toggle("show");
  if (btn) btn.classList.toggle("open", isOpen);
}

function setVibe(v) {
  currentVibe = v;
  quoteIdx = 0;
  document.querySelectorAll(".vibe-chip").forEach(c => c.classList.toggle("active", c.dataset.vibe === v));
  renderQuote();
}

function nextQuote() {
  quoteIdx = (quoteIdx + 1) % VIBES[currentVibe].length;
  renderQuote();
}

function renderQuote() {
  document.getElementById("home-quote").textContent = `"${VIBES[currentVibe][quoteIdx]}"`;
}

function quickStartLatest() {
  for (const p of db.programs) {
    if (p.splits.length) return startSplit(p.id, p.splits[0].id);
  }
  switchTab("programs");
}

function renderHome() {
  renderQuote();
  const sessions = db.history.length;
  const vol = db.history.reduce((a, b) => a + (b.volume || 0), 0);
  const prs = db.history.reduce((a, b) => a + (b.prs || 0), 0);
  document.getElementById("kpi-sessions").textContent = sessions;
  document.getElementById("kpi-vol").textContent = vol >= 1000 ? (vol / 1000).toFixed(1) + "k kg" : vol + " kg";
  document.getElementById("kpi-prs").textContent = prs;

  const splits = [];
  db.programs.forEach(p => p.splits.forEach(s => splits.push({ p, s })));
  document.getElementById("home-splits").innerHTML = splits.length
    ? splits.map(({ p, s }) => `
        <div class="list-divider" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${s.name}</div>
            <div class="muted">${p.name} • ${s.exercises.map(x => x.name).join(", ") || "Empty"}</div>
          </div>
          <button class="glass-primary btn-sm" style="width:auto; flex-shrink:0;" onclick="startSplit('${p.id}','${s.id}')">▶ Start</button>
        </div>
      `).join("")
    : `<p class="muted">No splits yet. Tap <strong>+ Build</strong> to create your program & split days.</p>`;

  document.getElementById("home-recent").innerHTML = db.history.length
    ? db.history.slice(-4).reverse().map(h => {
        const swapNote = h.swaps && h.swaps.length ? `<div class="swap-note">↻ Swapped: ${h.swaps.join(", ")}</div>` : "";
        return `
          <div class="list-divider">
            <div style="display:flex; justify-content:space-between;">
              <strong style="font-size:0.88rem;">${h.name}</strong>
              <span class="muted">${new Date(h.date).toLocaleDateString()}</span>
            </div>
            <div class="muted">${fmtClock(h.duration)} • ${h.volume} kg • ${h.prs || 0} PRs</div>
            ${swapNote}
          </div>
        `;
      }).join("")
    : `<p class="muted">Completed sessions will show here.</p>`;
}

function createProgram() {
  const inp = document.getElementById("prog-input");
  const name = inp.value.trim();
  if (!name) return;
  db.programs.push({ id: "p_" + Date.now(), name, splits: [] });
  inp.value = "";
  persist();
  renderPrograms();
}

function deleteProgram(pid) {
  if (!confirm("Delete program?")) return;
  db.programs = db.programs.filter(p => p.id !== pid);
  persist();
  renderPrograms();
}

function addSplit(pid) {
  const p = db.programs.find(x => x.id === pid);
  if (!p) return;
  const s = { id: "s_" + Date.now(), name: `Day ${p.splits.length + 1}`, exercises: [] };
  p.splits.push(s);
  persist();
  renderPrograms();
  openSplitEditorPage(pid, s.id);
}

function renderPrograms() {
  const box = document.getElementById("programs-list");
  if (!db.programs.length) {
    box.innerHTML = `<div class="glass-card"><p class="muted">Clean slate. Create a program above, then add Day splits inside it. Live exercise swaps won't alter your saved split blueprint.</p></div>`;
    return;
  }
  box.innerHTML = db.programs.map(p => `
    <div class="glass-card">
      <div class="card-head">
        <div class="card-title">📁 ${p.name}</div>
        <div style="display:flex; gap:5px;">
          <button class="glass-btn btn-sm" onclick="addSplit('${p.id}')">+ Split Day</button>
          <button class="glass-danger btn-sm" onclick="deleteProgram('${p.id}')">✕</button>
        </div>
      </div>
      ${p.splits.length ? p.splits.map(s => `
        <div class="split-subcard" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <div style="font-weight:700; font-size:0.88rem;">${s.name}</div>
            <div class="muted">${s.exercises.map(e => e.name).join(" • ") || "No exercises yet"}</div>
          </div>
          <div style="display:flex; gap:5px; flex-shrink:0;">
            <button class="glass-btn btn-sm" onclick="openSplitEditorPage('${p.id}','${s.id}')">Edit</button>
            <button class="glass-primary btn-sm" style="width:auto;" onclick="startSplit('${p.id}','${s.id}')">▶</button>
          </div>
        </div>
      `).join("") : `<p class="muted">No split days yet.</p>`}
    </div>
  `).join("");
}

function openSplitEditorPage(pid, sid) {
  activeProgId = pid;
  activeSplitId = sid;
  const p = db.programs.find(x => x.id === pid);
  const s = p && p.splits.find(x => x.id === sid);
  if (!p || !s) return;
  document.getElementById("split-sheet-title").textContent = p.name;
  document.getElementById("split-name-inp").value = s.name;
  renderSplitSheet();
  switchTab("split-editor");
  window.scrollTo(0, 0);
}

function closeSplitEditor() {
  persist();
  switchTab("programs");
  renderPrograms();
  renderHome();
}

function onSplitNameInput(val) {
  const s = getCurrentSplit();
  if (s) { s.name = val; persist(); }
}

function getCurrentSplit() {
  const p = db.programs.find(x => x.id === activeProgId);
  return p ? p.splits.find(x => x.id === activeSplitId) : null;
}

function renderSplitSheet() {
  const s = getCurrentSplit();
  const box = document.getElementById("split-ex-box");
  if (!box) return;
  if (!s || !s.exercises.length) {
    box.innerHTML = `<p class="muted" style="margin-bottom:8px;">No exercises in this split yet.</p>`;
    return;
  }
  box.innerHTML = s.exercises.map((ex, ei) => `
    <div class="split-subcard">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <strong style="font-size:0.86rem;">${ex.name}</strong>
        <button class="glass-danger btn-sm" onclick="delSplitEx(${ei})">Remove</button>
      </div>
      ${ex.sets.map((st, si) => `
        <div style="display:grid; grid-template-columns:38px 1fr 1fr 32px; gap:5px; margin-bottom:5px; align-items:center;">
          <button class="badge-type t-${st.type}" onclick="cycleSplitType(${ei},${si})">${st.type}</button>
          <input type="number" step="any" placeholder="kg" value="${st.weight}" oninput="editSplitSet(${ei},${si},'weight',this.value)" />
          <input type="number" placeholder="reps" value="${st.reps}" oninput="editSplitSet(${ei},${si},'reps',this.value)" />
          <button class="glass-danger btn-sm" onclick="delSplitSet(${ei},${si})">✕</button>
        </div>
      `).join("")}
      <button class="glass-btn btn-sm" style="width:100%; margin-top:3px;" onclick="addSplitSet(${ei})">+ Set</button>
    </div>
  `).join("");
}

function cycleSplitType(ei, si) {
  const st = getCurrentSplit().exercises[ei].sets[si];
  st.type = TYPES[(TYPES.indexOf(st.type) + 1) % TYPES.length];
  persist();
  renderSplitSheet();
}

function editSplitSet(ei, si, k, v) {
  getCurrentSplit().exercises[ei].sets[si][k] = v;
  persist();
}

function addSplitSet(ei) {
  const sets = getCurrentSplit().exercises[ei].sets;
  const prev = sets[sets.length - 1] || { type: "N", weight: "", reps: "8" };
  sets.push({ ...prev });
  persist();
  renderSplitSheet();
}

function delSplitSet(ei, si) {
  getCurrentSplit().exercises[ei].sets.splice(si, 1);
  persist();
  renderSplitSheet();
}

function delSplitEx(ei) {
  getCurrentSplit().exercises.splice(ei, 1);
  persist();
  renderSplitSheet();
}

function openPicker(mode, idx = null) {
  pickerMode = mode;
  swapTargetIdx = idx;
  pickerReturnTab = mode === "split" ? "split-editor" : "workout";
  muscleFilter = "All";
  clearTimeout(pickerSearchTimer);
  pickerSearchTimer = null;
  document.getElementById("picker-heading").textContent =
    mode === "swap" ? "Swap Exercise for Today" : "Exercise Library (200+)";
  document.getElementById("pick-search").value = "";
  renderMuscleChips();
  renderPickerList();
  switchTab("picker");
  window.scrollTo(0, 0);
  setTimeout(() => document.getElementById("pick-search").focus(), 40);
}

function closePicker() {
  clearTimeout(pickerSearchTimer);
  pickerSearchTimer = null;
  if (pickerReturnTab === "split-editor") renderSplitSheet();
  switchTab(pickerReturnTab);
  window.scrollTo(0, 0);
}

function renderMuscleChips() {
  const list = ["All", "Chest", "Back", "Shoulders", "Legs", "Biceps", "Triceps", "Core", "Forearms", "Custom"];
  document.getElementById("pick-muscles").innerHTML = list.map(m => `
    <button class="btn-sm ${muscleFilter === m ? 'glass-primary' : 'glass-btn'}" style="width:auto; flex-shrink:0;" onclick="muscleFilter='${m}'; renderMuscleChips(); renderPickerList();">${m}</button>
  `).join("");
}

function debouncedPickerRender() {
  clearTimeout(pickerSearchTimer);
  pickerSearchTimer = setTimeout(renderPickerList, 120);
}

function renderPickerList() {
  const listEl = document.getElementById("pick-list");
  if (!listEl) return;

  const q = (document.getElementById("pick-search")?.value || "").trim().toLowerCase();
  const activeMuscle = muscleFilter || "All";
  const source = [...db.customEx, ...EXERCISES_DB];
  const filtered = source.filter((item) => {
    const name = typeof item === "string" ? item : (item.name || "");
    const muscle = typeof item === "string" ? "" : (item.muscle || "");
    const matchesMuscle = activeMuscle === "All" || muscle.toLowerCase() === activeMuscle.toLowerCase();
    const matchesQuery = !q || name.toLowerCase().includes(q) || muscle.toLowerCase().includes(q);
    return matchesMuscle && matchesQuery;
  });

  const slice = filtered.slice(0, 35);
  if (!slice.length) {
    listEl.innerHTML = `<div class="muted" style="padding:12px 6px;">No matching exercises. Add a custom one below.</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  slice.forEach((item) => {
    const name = typeof item === "string" ? item : (item.name || "Lift");
    const muscle = typeof item === "string" ? "General" : (item.muscle || "General");
    const row = document.createElement("div");
    row.className = "pick-row";

    const nameLabel = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = name;
    nameLabel.appendChild(strong);
    row.appendChild(nameLabel);

    const muscleLabel = document.createElement("span");
    muscleLabel.className = "muted";
    muscleLabel.textContent = muscle;
    row.appendChild(muscleLabel);

    row.onclick = () => addPickedEx(name, muscle);
    frag.appendChild(row);
  });

  listEl.innerHTML = "";
  listEl.appendChild(frag);

  if (filtered.length > 35) {
    const note = document.createElement("div");
    note.className = "muted";
    note.style.padding = "8px";
    note.textContent = `Showing top 35 of ${filtered.length} — type in search to filter.`;
    listEl.appendChild(note);
  }
}

function createCustomEx() {
  const inp = document.getElementById("custom-ex-inp");
  const name = inp.value.trim();
  if (!name) return;
  db.customEx.unshift({ name, muscle: "Custom" });
  inp.value = "";
  persist();
  addPickedEx(name, "Custom");
}

function buildSetsFromHistory(exName, fallbackSets = null) {
  const sessions = getExerciseSessions(exName);
  const lastSets = sessions.length ? sessions[0].sets : [];
  if (fallbackSets && fallbackSets.length) {
    return fallbackSets.map((st, i) => ({
      type: st.type || "N",
      weight: st.weight !== "" ? st.weight : (lastSets[i] ? lastSets[i].weight : ""),
      reps: st.reps !== "" ? st.reps : (lastSets[i] ? lastSets[i].reps : ""),
      done: false
    }));
  }
  if (lastSets.length) {
    return lastSets.map(p => ({ type: p.type || "N", weight: p.weight, reps: p.reps, done: false }));
  }
  return [{ type: "N", weight: "", reps: "", done: false }, { type: "N", weight: "", reps: "", done: false }, { type: "N", weight: "", reps: "", done: false }];
}

function addPickedEx(name, muscle) {
  if (pickerMode === "split") {
    const s = getCurrentSplit();
    if (!s) return;
    s.exercises.push({
      name, muscle,
      sets: [{ type: "N", weight: "", reps: "8" }, { type: "N", weight: "", reps: "8" }, { type: "N", weight: "", reps: "8" }]
    });
    persist();
    closePicker();
  } else if (pickerMode === "workout" && db.active) {
    db.active.exercises.push({
      plannedName: null,
      name, muscle,
      sets: buildSetsFromHistory(name)
    });
    persist();
    closePicker();
    renderActiveWorkout();
  } else if (pickerMode === "swap" && db.active && swapTargetIdx !== null) {
    const target = db.active.exercises[swapTargetIdx];
    const originalPlan = target.plannedName || target.name;
    db.active.exercises[swapTargetIdx] = {
      plannedName: originalPlan,
      name,
      muscle,
      sets: buildSetsFromHistory(name)
    };
    persist();
    closePicker();
    renderActiveWorkout();
  }
}

function startSplit(pid, sid) {
  if (db.active && !confirm("Replace active session?")) return;
  const p = db.programs.find(x => x.id === pid);
  const s = p.splits.find(x => x.id === sid);
  db.active = {
    name: s.name,
    plannedExercises: s.exercises.map(e => e.name),
    startedAt: Date.now(),
    baseElapsed: 0,
    paused: false,
    exercises: s.exercises.map(ex => ({
      plannedName: ex.name,
      name: ex.name,
      muscle: ex.muscle,
      sets: buildSetsFromHistory(ex.name, ex.sets)
    }))
  };
  persist();
  runWorkoutClock();
  switchTab("workout");
}

function startBlankWorkout() {
  db.active = { name: "Quick Session", plannedExercises: [], startedAt: Date.now(), baseElapsed: 0, paused: false, exercises: [] };
  persist();
  runWorkoutClock();
  renderActiveWorkout();
}

function currentElapsedSec() {
  if (!db.active) return 0;
  if (db.active.paused) return db.active.baseElapsed;
  return db.active.baseElapsed + Math.floor((Date.now() - db.active.startedAt) / 1000);
}

function runWorkoutClock() {
  clearInterval(clockTimer);
  clockTimer = setInterval(() => {
    if (!db.active) return;
    const txt = fmtClock(currentElapsedSec());
    const a = document.getElementById("w-clock");
    const b = document.getElementById("mini-clock");
    if (a) a.textContent = txt;
    if (b) b.textContent = txt;
  }, 500);
}

function toggleWorkoutPause() {
  if (!db.active) return;
  if (!db.active.paused) {
    db.active.baseElapsed = currentElapsedSec();
    db.active.paused = true;
  } else {
    db.active.startedAt = Date.now();
    db.active.paused = false;
  }
  persist();
  renderActiveWorkout();
}

function startRest(sec) {
  clearInterval(restTimer);
  restLeft = sec;
  paintRest();
  restTimer = setInterval(() => {
    restLeft--;
    paintRest();
    if (restLeft <= 0) {
      clearInterval(restTimer);
      document.getElementById("rest-txt").textContent = "GO!";
      if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
    }
  }, 1000);
}

function stopRest() {
  clearInterval(restTimer);
  restLeft = 0;
  document.getElementById("rest-txt").textContent = "OFF";
}

function paintRest() {
  const m = Math.floor(restLeft / 60), s = restLeft % 60;
  document.getElementById("rest-txt").textContent = `${m}:${s < 10 ? "0" : ""}${s}`;
}

function renderActiveWorkout() {
  const idle = document.getElementById("workout-idle");
  const box = document.getElementById("workout-active");
  if (!db.active) {
    idle.style.display = "block";
    box.style.display = "none";
    return;
  }
  idle.style.display = "none";
  box.style.display = "block";

  const aw = db.active;
  document.getElementById("w-title").textContent = aw.name;
  document.getElementById("mini-title").textContent = aw.name;
  document.getElementById("w-clock").textContent = fmtClock(currentElapsedSec());
  document.getElementById("w-pause-btn").textContent = aw.paused ? "Resume" : "Pause";
  updateSummaryText();

  document.getElementById("w-exercises").innerHTML = aw.exercises.map((ex, ei) => {
    const sessions = getExerciseSessions(ex.name);
    const lastSess = sessions.length ? sessions[0] : null;
    const pr = getPRInfo(ex.name);

    const prLabel = pr.bestWeight > 0
      ? `🏆 PR: ${pr.bestWeight} kg × ${pr.bestSet.reps || 0}`
      : "🏆 PR: —";
    const lastLabel = lastSess
      ? `🕒 Last: ${lastSess.sets.map(s => `${s.weight || 0}×${s.reps || 0}`).join(", ")}`
      : "🕒 Last: First time";

    const isSwapped = ex.plannedName && ex.plannedName !== ex.name;
    const swapBadge = isSwapped
      ? `<div class="swap-note">Swapped for <strong>${ex.plannedName}</strong> (split blueprint unchanged)</div>`
      : "";

    return `
      <div class="glass-card">
        <div class="card-head" style="margin-bottom:4px;">
          <div>
            <div class="card-title lift-title">${ex.name}</div>
            ${swapBadge}
            <div class="ref-chips">
              <button class="ref-chip pr" onclick="toggleDetail('pr-box-${ei}', this)">${prLabel} ▾</button>
              <button class="ref-chip" onclick="toggleDetail('last-box-${ei}', this)">${lastLabel} ▾</button>
            </div>
            <div class="ref-detail" id="pr-box-${ei}">
              ${pr.bestWeight > 0
                ? `<strong>Best Lift:</strong> ${pr.bestWeight} kg × ${pr.bestSet.reps || 0} reps (${new Date(pr.bestDate).toLocaleDateString()})`
                : "No previous PR logged yet for this lift."}
            </div>
            <div class="ref-detail" id="last-box-${ei}">
              ${lastSess
                ? `<strong>Last Session (${new Date(lastSess.date).toLocaleDateString()}):</strong><br>${formatSetsDetail(lastSess.sets)}`
                : "No prior session recorded for this lift."}
            </div>
          </div>
          <div style="display:flex; gap:4px; flex-shrink:0;">
            <button class="glass-btn btn-sm" onclick="openPicker('swap', ${ei})" title="Swap exercise today">↻ Swap</button>
            <button class="glass-danger btn-sm" onclick="delWorkoutEx(${ei})">✕</button>
          </div>
        </div>

        <div class="set-head" style="margin-top:8px;">
          <div>Type</div><div>Last</div><div>kg</div><div>Reps</div><div>✓</div>
        </div>
        ${ex.sets.map((st, si) => {
          const p = lastSess && lastSess.sets[si] ? lastSess.sets[si] : null;
          return `
            <div class="set-line ${st.done ? 'done' : ''}">
              <button class="badge-type t-${st.type}" onclick="cycleWorkoutType(${ei},${si})">${st.type}</button>
              <div class="muted" style="font-size:0.74rem; font-variant-numeric:tabular-nums;">${p ? `${p.weight || 0}×${p.reps || 0}` : "—"}</div>
              <input type="number" step="any" inputmode="decimal" value="${st.weight}" oninput="silentSetEdit(${ei},${si},'weight',this.value)" />
              <input type="number" inputmode="numeric" value="${st.reps}" oninput="silentSetEdit(${ei},${si},'reps',this.value)" />
              <button class="done-btn" onclick="toggleDone(${ei},${si})">✓</button>
            </div>
          `;
        }).join("")}
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px;">
          <span class="muted" style="font-size:0.68rem;">N=Norm W=Warm D=Drop S=Sup M=Myo F=Fail</span>
          <button class="glass-btn btn-sm" onclick="addWorkoutSet(${ei})">+ Set</button>
        </div>
      </div>
    `;
  }).join("");
}

function silentSetEdit(ei, si, k, val) {
  db.active.exercises[ei].sets[si][k] = val;
  persist();
  updateSummaryText();
}

function updateSummaryText() {
  if (!db.active) return;
  let sets = 0, vol = 0;
  db.active.exercises.forEach(ex => ex.sets.forEach(s => {
    if (s.done) { sets++; vol += (+s.weight || 0) * (+s.reps || 0); }
  }));
  document.getElementById("w-summary").textContent = `${sets} sets • ${vol} kg`;
}

function cycleWorkoutType(ei, si) {
  const st = db.active.exercises[ei].sets[si];
  st.type = TYPES[(TYPES.indexOf(st.type) + 1) % TYPES.length];
  persist();
  renderActiveWorkout();
}

function toggleDone(ei, si) {
  const st = db.active.exercises[ei].sets[si];
  st.done = !st.done;
  if (st.done) startRest(90);
  persist();
  renderActiveWorkout();
}

function addWorkoutSet(ei) {
  const sets = db.active.exercises[ei].sets;
  const last = sets[sets.length - 1] || { type: "N", weight: "", reps: "" };
  sets.push({ type: last.type, weight: last.weight, reps: last.reps, done: false });
  persist();
  renderActiveWorkout();
}

function delWorkoutEx(ei) {
  db.active.exercises.splice(ei, 1);
  persist();
  renderActiveWorkout();
}

function finishWorkout() {
  if (!db.active) return;
  let volume = 0, prs = 0;
  const swaps = [];

  const exercises = db.active.exercises.map(ex => {
    if (ex.plannedName && ex.plannedName !== ex.name) {
      swaps.push(`${ex.name} instead of ${ex.plannedName}`);
    }
    const done = ex.sets.filter(s => s.done);
    const prevBest = getPRInfo(ex.name).bestWeight;
    done.forEach(s => {
      const w = +s.weight || 0, r = +s.reps || 0;
      volume += w * r;
      if (w > prevBest && prevBest > 0) prs++;
    });
    return { name: ex.name, plannedName: ex.plannedName || ex.name, muscle: ex.muscle, sets: done };
  }).filter(ex => ex.sets.length);

  db.history.push({
    id: "h_" + Date.now(),
    date: new Date().toISOString(),
    name: db.active.name,
    plannedExercises: db.active.plannedExercises || [],
    swaps,
    duration: currentElapsedSec(),
    volume,
    prs,
    exercises
  });

  db.active = null;
  clearInterval(clockTimer);
  stopRest();
  persist();
  alert(`Workout Saved! Volume: ${volume} kg • PRs: ${prs}`);
  switchTab("home");
}

function discardWorkout() {
  if (!confirm("Discard session?")) return;
  db.active = null;
  clearInterval(clockTimer);
  stopRest();
  persist();
  switchTab("home");
}

function renderDirectory() {
  const muscles = ["All", "Chest", "Back", "Shoulders", "Legs", "Biceps", "Triceps", "Core", "Forearms", "Custom"];
  document.getElementById("dir-muscles").innerHTML = muscles.map(m => `
    <button class="btn-sm ${dirMuscleFilter === m ? 'glass-primary' : 'glass-btn'}" style="width:auto; flex-shrink:0;" onclick="dirMuscleFilter='${m}'; renderDirectory();">${m}</button>
  `).join("");

  const q = (document.getElementById("dir-search")?.value || "").trim().toLowerCase();
  const pool = [...db.customEx, ...EXERCISES_DB];
  const list = pool.filter(e =>
    (dirMuscleFilter === "All" || e.muscle === dirMuscleFilter) &&
    (!q || e.name.toLowerCase().includes(q) || e.muscle.toLowerCase().includes(q))
  ).slice(0, 40);

  document.getElementById("dir-list").innerHTML = list.map((e, idx) => {
    const pr = getPRInfo(e.name);
    const sessions = getExerciseSessions(e.name);
    const last = sessions[0] || null;
    return `
      <div class="glass-card" style="padding:12px 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${e.name}</div>
            <div class="muted">${e.muscle} • ${sessions.length} logged session(s)</div>
          </div>
        </div>
        <div class="ref-chips">
          <button class="ref-chip pr" onclick="toggleDetail('dir-pr-${idx}', this)">
            🏆 PR: ${pr.bestWeight > 0 ? `${pr.bestWeight} kg × ${pr.bestSet.reps || 0}` : "—"} ▾
          </button>
          <button class="ref-chip" onclick="toggleDetail('dir-last-${idx}', this)">
            🕒 Last: ${last ? `${last.sets.length} sets (${last.sets[last.sets.length-1].weight || 0} kg)` : "None"} ▾
          </button>
        </div>
        <div class="ref-detail" id="dir-pr-${idx}">
          ${pr.bestWeight > 0
            ? `<strong>All-Time Best:</strong> ${pr.bestWeight} kg × ${pr.bestSet.reps || 0} reps on ${new Date(pr.bestDate).toLocaleDateString()}`
            : "No PR logged yet."}
        </div>
        <div class="ref-detail" id="dir-last-${idx}">
          ${last
            ? `<strong>Last Session (${last.workoutName} • ${new Date(last.date).toLocaleDateString()}):</strong><br>${formatSetsDetail(last.sets)}`
            : "No session history for this exercise yet."}
        </div>
      </div>
    `;
  }).join("");
}

function fmtClock(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h > 0
    ? `${h}:${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`
    : `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
}

renderHome();
renderPrograms();
if (db.active) {
  runWorkoutClock();
  document.getElementById("mini-workout").style.display = "flex";
}

(() => {
  window.editSplit = openSplitEditorPage;
  window.onSplitNameInput = onSplitNameInput;
  window.openPicker = openPicker;
  window.closePicker = closePicker;
  window.createCustomEx = createCustomEx;
  window.renderPickerList = renderPickerList;

  document.getElementById("btn-back-splits").addEventListener("click", closeSplitEditor);
  document.getElementById("btn-open-split-picker").addEventListener("click", () => openPicker("split"));
  document.getElementById("btn-open-workout-picker").addEventListener("click", () => openPicker("workout"));
  document.getElementById("btn-close-picker").addEventListener("click", closePicker);
  document.getElementById("btn-add-custom-ex").addEventListener("click", createCustomEx);
})();
