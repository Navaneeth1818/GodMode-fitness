(() => {
  const STORAGE_KEY = "ironlog_v3";
  const PROFILE_KEY = "godmode_profile_v1";

  /* -------------------- SYSTEM HAPTICS -------------------- */
  window.gmHaptic = function (pattern = 12) {
    try {
      if (navigator && typeof navigator.vibrate === "function") {
        navigator.vibrate(pattern);
      }
    } catch {}
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("button, .pick-row, .cal-cell, .brand")) {
      window.gmHaptic(10);
    }
  }, { passive: true });

  const QUOTES = [
    "Grind now, glow later.",
    "Chasing goals, not perfection.",
    "Confidence is built one rep at a time.",
    "If you want to survive, you have to learn how to suffer.",
    "When you feel like quitting, think about why you started.",
    "Built in the dark, tested under the bar.",
    "\"Yeah buddy! Lightweight baby!\" — Ronnie Coleman",
    "\"Everybody wants to be a bodybuilder, but nobody wants to lift no heavy-ass weights.\" — Ronnie Coleman",
    "\"Ain't nothin' to it but to do it.\" — Ronnie Coleman",
    "\"Stop whining.\" — Arnold Schwarzenegger",
    "\"The last three or four reps is what makes the muscle grow.\" — Arnold Schwarzenegger",
    "Heavy iron doesn't care about excuses—show up and earn the frame.",
    "Quiet discipline in the morning builds loud results all year.",
    "Add a rep, add a plate, or shut up and execute."
  ];

const DEFAULT_EXERCISES = [
  // CHEST (50)
  { name: "Flat Barbell Bench Press", muscle: "Chest" },
  { name: "Incline Barbell Bench Press", muscle: "Chest" },
  { name: "Decline Barbell Bench Press", muscle: "Chest" },
  { name: "Close-Grip Barbell Bench Press", muscle: "Chest" },
  { name: "Paused Flat Barbell Bench Press", muscle: "Chest" },
  { name: "Paused Incline Barbell Bench Press", muscle: "Chest" },
  { name: "Flat Dumbbell Bench Press", muscle: "Chest" },
  { name: "Incline Dumbbell Bench Press", muscle: "Chest" },
  { name: "Decline Dumbbell Bench Press", muscle: "Chest" },
  { name: "Neutral-Grip Dumbbell Bench Press", muscle: "Chest" },
  { name: "Alternating Dumbbell Bench Press", muscle: "Chest" },
  { name: "Single-Arm Dumbbell Floor Press", muscle: "Chest" },
  { name: "Barbell Floor Press", muscle: "Chest" },
  { name: "Dumbbell Floor Press", muscle: "Chest" },
  { name: "Flat Dumbbell Fly", muscle: "Chest" },
  { name: "Incline Dumbbell Fly", muscle: "Chest" },
  { name: "Decline Dumbbell Fly", muscle: "Chest" },
  { name: "Dumbbell Pullover", muscle: "Chest" },
  { name: "Barbell Pullover", muscle: "Chest" },
  { name: "Pec Deck Machine Fly", muscle: "Chest" },
  { name: "Seated Chest Press Machine", muscle: "Chest" },
  { name: "Incline Chest Press Machine", muscle: "Chest" },
  { name: "Decline Chest Press Machine", muscle: "Chest" },
  { name: "Plate-Loaded Chest Press", muscle: "Chest" },
  { name: "Plate-Loaded Incline Press", muscle: "Chest" },
  { name: "Plate-Loaded Decline Press", muscle: "Chest" },
  { name: "High-to-Low Cable Fly", muscle: "Chest" },
  { name: "Low-to-High Cable Fly", muscle: "Chest" },
  { name: "Mid Cable Chest Fly", muscle: "Chest" },
  { name: "Single-Arm Cable Chest Press", muscle: "Chest" },
  { name: "Standing Cable Chest Press", muscle: "Chest" },
  { name: "Cable Pullover", muscle: "Chest" },
  { name: "Chest Dips", muscle: "Chest" },
  { name: "Weighted Chest Dips", muscle: "Chest" },
  { name: "Assisted Chest Dip Machine", muscle: "Chest" },
  { name: "Standard Push-Up", muscle: "Chest" },
  { name: "Wide-Grip Push-Up", muscle: "Chest" },
  { name: "Diamond Push-Up", muscle: "Chest" },
  { name: "Incline Push-Up", muscle: "Chest" },
  { name: "Decline Push-Up", muscle: "Chest" },
  { name: "Archer Push-Up", muscle: "Chest" },
  { name: "Weighted Push-Up", muscle: "Chest" },
  { name: "Smith Machine Flat Bench Press", muscle: "Chest" },
  { name: "Smith Machine Incline Bench Press", muscle: "Chest" },
  { name: "Smith Machine Decline Bench Press", muscle: "Chest" },
  { name: "Landmine Squeeze Press", muscle: "Chest" },
  { name: "Single-Arm Landmine Press", muscle: "Chest" },
  { name: "Svend Press", muscle: "Chest" },
  { name: "Hex Dumbbell Press", muscle: "Chest" },
  { name: "Guillotine Bench Press", muscle: "Chest" },

  // BACK (50)
  { name: "Conventional Deadlift", muscle: "Back" },
  { name: "Sumo Deadlift", muscle: "Back" },
  { name: "Rack Pull", muscle: "Back" },
  { name: "Block Pull", muscle: "Back" },
  { name: "Barbell Bent-Over Row", muscle: "Back" },
  { name: "Underhand Barbell Row (Yates)", muscle: "Back" },
  { name: "Pendlay Row", muscle: "Back" },
  { name: "Single-Arm Dumbbell Row", muscle: "Back" },
  { name: "Chest-Supported Dumbbell Row", muscle: "Back" },
  { name: "Incline Bench Dumbbell Row", muscle: "Back" },
  { name: "Kroc Row", muscle: "Back" },
  { name: "Seated Cable Row (V-Bar)", muscle: "Back" },
  { name: "Seated Cable Row (Wide Grip)", muscle: "Back" },
  { name: "Single-Arm Seated Cable Row", muscle: "Back" },
  { name: "Wide-Grip Lat Pulldown", muscle: "Back" },
  { name: "Close-Grip Lat Pulldown", muscle: "Back" },
  { name: "Reverse-Grip Lat Pulldown", muscle: "Back" },
  { name: "Neutral-Grip Lat Pulldown", muscle: "Back" },
  { name: "Single-Arm Lat Pulldown", muscle: "Back" },
  { name: "Straight-Arm Cable Pulldown", muscle: "Back" },
  { name: "Pull-Ups", muscle: "Back" },
  { name: "Chin-Ups", muscle: "Back" },
  { name: "Neutral-Grip Pull-Ups", muscle: "Back" },
  { name: "Weighted Pull-Ups", muscle: "Back" },
  { name: "Weighted Chin-Ups", muscle: "Back" },
  { name: "Assisted Pull-Up Machine", muscle: "Back" },
  { name: "T-Bar Row", muscle: "Back" },
  { name: "Chest-Supported T-Bar Row", muscle: "Back" },
  { name: "Plate-Loaded High Row", muscle: "Back" },
  { name: "Plate-Loaded Low Row", muscle: "Back" },
  { name: "Plate-Loaded Iso-Lateral Row", muscle: "Back" },
  { name: "Machine Pullover", muscle: "Back" },
  { name: "Meadows Row", muscle: "Back" },
  { name: "Landmine Row", muscle: "Back" },
  { name: "Inverted Bodyweight Row", muscle: "Back" },
  { name: "Barbell Shrug", muscle: "Back" },
  { name: "Dumbbell Shrug", muscle: "Back" },
  { name: "Trap Bar Shrug", muscle: "Back" },
  { name: "Cable Shrug", muscle: "Back" },
  { name: "Smith Machine Shrug", muscle: "Back" },
  { name: "Back Extension (Roman Chair)", muscle: "Back" },
  { name: "Weighted Back Extension", muscle: "Back" },
  { name: "Good Morning", muscle: "Back" },
  { name: "Seated Good Morning", muscle: "Back" },
  { name: "Seal Row", muscle: "Back" },
  { name: "Helms Row", muscle: "Back" },
  { name: "Gorilla Row", muscle: "Back" },
  { name: "Renegade Row", muscle: "Back" },
  { name: "Smith Machine Row", muscle: "Back" },
  { name: "Behind-the-Back Cable Shrug", muscle: "Back" },

  // SHOULDERS (50)
  { name: "Overhead Barbell Press (OHP)", muscle: "Shoulders" },
  { name: "Seated Barbell Overhead Press", muscle: "Shoulders" },
  { name: "Push Press", muscle: "Shoulders" },
  { name: "Behind-the-Neck Barbell Press", muscle: "Shoulders" },
  { name: "Seated Dumbbell Shoulder Press", muscle: "Shoulders" },
  { name: "Standing Dumbbell Shoulder Press", muscle: "Shoulders" },
  { name: "Arnold Dumbbell Press", muscle: "Shoulders" },
  { name: "Single-Arm Dumbbell Shoulder Press", muscle: "Shoulders" },
  { name: "Machine Shoulder Press", muscle: "Shoulders" },
  { name: "Plate-Loaded Shoulder Press", muscle: "Shoulders" },
  { name: "Smith Machine Overhead Press", muscle: "Shoulders" },
  { name: "Dumbbell Lateral Raise", muscle: "Shoulders" },
  { name: "Seated Dumbbell Lateral Raise", muscle: "Shoulders" },
  { name: "Leaning Dumbbell Lateral Raise", muscle: "Shoulders" },
  { name: "Cable Lateral Raise", muscle: "Shoulders" },
  { name: "Behind-the-Back Cable Lateral Raise", muscle: "Shoulders" },
  { name: "Machine Lateral Raise", muscle: "Shoulders" },
  { name: "Dumbbell Front Raise", muscle: "Shoulders" },
  { name: "Barbell Front Raise", muscle: "Shoulders" },
  { name: "Plate Front Raise", muscle: "Shoulders" },
  { name: "Cable Front Raise", muscle: "Shoulders" },
  { name: "Rope Front Raise", muscle: "Shoulders" },
  { name: "Reverse Pec Deck Fly", muscle: "Shoulders" },
  { name: "Bent-Over Dumbbell Rear Delt Fly", muscle: "Shoulders" },
  { name: "Chest-Supported Rear Delt Fly", muscle: "Shoulders" },
  { name: "Incline Bench Rear Delt Row", muscle: "Shoulders" },
  { name: "Cable Rear Delt Fly", muscle: "Shoulders" },
  { name: "High Cable Face Pull", muscle: "Shoulders" },
  { name: "Rope Face Pull", muscle: "Shoulders" },
  { name: "Barbell Upright Row", muscle: "Shoulders" },
  { name: "EZ-Bar Upright Row", muscle: "Shoulders" },
  { name: "Dumbbell Upright Row", muscle: "Shoulders" },
  { name: "Cable Upright Row", muscle: "Shoulders" },
  { name: "Lu Raise (Full Raise)", muscle: "Shoulders" },
  { name: "Y-Raise on Incline Bench", muscle: "Shoulders" },
  { name: "Cuban Press", muscle: "Shoulders" },
  { name: "Z-Press", muscle: "Shoulders" },
  { name: "Landmine Shoulder Press", muscle: "Shoulders" },
  { name: "Pike Push-Up", muscle: "Shoulders" },
  { name: "Handstand Push-Up", muscle: "Shoulders" },
  { name: "Scaption Dumbbell Raise", muscle: "Shoulders" },
  { name: "Single-Arm Cable Y-Raise", muscle: "Shoulders" },
  { name: "Seated Cable Lateral Raise", muscle: "Shoulders" },
  { name: "Dumbbell External Rotation", muscle: "Shoulders" },
  { name: "Cable External Rotation", muscle: "Shoulders" },
  { name: "Plate Overhead Carry", muscle: "Shoulders" },
  { name: "Dumbbell Overhead Carry", muscle: "Shoulders" },
  { name: "Bus Driver (Plate Hold)", muscle: "Shoulders" },
  { name: "Rear Delt Cable Pull", muscle: "Shoulders" },
  { name: "6-Ways Shoulder Complex", muscle: "Shoulders" },

  // LEGS (55)
  { name: "Barbell Back Squat", muscle: "Legs" },
  { name: "High-Bar Barbell Squat", muscle: "Legs" },
  { name: "Low-Bar Barbell Squat", muscle: "Legs" },
  { name: "Barbell Front Squat", muscle: "Legs" },
  { name: "Box Squat", muscle: "Legs" },
  { name: "Pause Squat", muscle: "Legs" },
  { name: "Safety Squat Bar (SSB) Squat", muscle: "Legs" },
  { name: "Goblet Squat", muscle: "Legs" },
  { name: "Dumbbell Front Squat", muscle: "Legs" },
  { name: "Smith Machine Squat", muscle: "Legs" },
  { name: "Hack Squat Machine", muscle: "Legs" },
  { name: "Reverse Hack Squat", muscle: "Legs" },
  { name: "Pendulum Squat", muscle: "Legs" },
  { name: "Belt Squat", muscle: "Legs" },
  { name: "45-Degree Leg Press", muscle: "Legs" },
  { name: "Horizontal Leg Press", muscle: "Legs" },
  { name: "Single-Leg Press", muscle: "Legs" },
  { name: "Seated Leg Extension", muscle: "Legs" },
  { name: "Single-Leg Extension", muscle: "Legs" },
  { name: "Lying Leg Curl", muscle: "Legs" },
  { name: "Seated Leg Curl", muscle: "Legs" },
  { name: "Standing Leg Curl", muscle: "Legs" },
  { name: "Single-Leg Lying Curl", muscle: "Legs" },
  { name: "Romanian Deadlift (RDL)", muscle: "Legs" },
  { name: "Dumbbell Romanian Deadlift", muscle: "Legs" },
  { name: "Stiff-Leg Deadlift", muscle: "Legs" },
  { name: "Single-Leg Romanian Deadlift", muscle: "Legs" },
  { name: "Trap Bar Deadlift", muscle: "Legs" },
  { name: "Bulgarian Split Squat (Barbell)", muscle: "Legs" },
  { name: "Bulgarian Split Squat (Dumbbell)", muscle: "Legs" },
  { name: "Walking Dumbbell Lunge", muscle: "Legs" },
  { name: "Reverse Dumbbell Lunge", muscle: "Legs" },
  { name: "Forward Barbell Lunge", muscle: "Legs" },
  { name: "Lateral Lunge / Cossack Squat", muscle: "Legs" },
  { name: "Step-Up (Dumbbell)", muscle: "Legs" },
  { name: "Step-Up (Barbell)", muscle: "Legs" },
  { name: "Sissy Squat", muscle: "Legs" },
  { name: "Nordic Hamstring Curl", muscle: "Legs" },
  { name: "Barbell Hip Thrust", muscle: "Legs" },
  { name: "Machine Hip Thrust", muscle: "Legs" },
  { name: "Smith Machine Hip Thrust", muscle: "Legs" },
  { name: "Glute Bridge", muscle: "Legs" },
  { name: "Cable Pull-Through", muscle: "Legs" },
  { name: "Hip Abduction Machine", muscle: "Legs" },
  { name: "Hip Adduction Machine", muscle: "Legs" },
  { name: "Standing Calf Raise Machine", muscle: "Legs" },
  { name: "Seated Calf Raise Machine", muscle: "Legs" },
  { name: "Leg Press Calf Raise", muscle: "Legs" },
  { name: "Smith Machine Calf Raise", muscle: "Legs" },
  { name: "Donkey Calf Raise", muscle: "Legs" },
  { name: "Single-Leg Standing Calf Raise", muscle: "Legs" },
  { name: "Wall Sit", muscle: "Legs" },
  { name: "Spanish Squat", muscle: "Legs" },
  { name: "Curtsy Lunge", muscle: "Legs" },
  { name: "Glute Ham Raise (GHR)", muscle: "Legs" },

  // ARMS (50)
  { name: "Barbell Bicep Curl", muscle: "Arms" },
  { name: "EZ-Bar Bicep Curl", muscle: "Arms" },
  { name: "Wide-Grip EZ-Bar Curl", muscle: "Arms" },
  { name: "Close-Grip EZ-Bar Curl", muscle: "Arms" },
  { name: "Standing Dumbbell Bicep Curl", muscle: "Arms" },
  { name: "Alternating Dumbbell Curl", muscle: "Arms" },
  { name: "Dumbbell Hammer Curl", muscle: "Arms" },
  { name: "Cross-Body Hammer Curl", muscle: "Arms" },
  { name: "Incline Dumbbell Curl", muscle: "Arms" },
  { name: "Seated Dumbbell Curl", muscle: "Arms" },
  { name: "Concentration Curl", muscle: "Arms" },
  { name: "Preacher Curl (EZ-Bar)", muscle: "Arms" },
  { name: "Preacher Curl (Dumbbell)", muscle: "Arms" },
  { name: "Preacher Curl Machine", muscle: "Arms" },
  { name: "Spider Curl", muscle: "Arms" },
  { name: "Cable Bicep Curl (Straight Bar)", muscle: "Arms" },
  { name: "Cable Bicep Curl (EZ Attachment)", muscle: "Arms" },
  { name: "Cable Rope Hammer Curl", muscle: "Arms" },
  { name: "Single-Arm Cable Curl", muscle: "Arms" },
  { name: "High Cable Curl (Double Bicep)", muscle: "Arms" },
  { name: "Bayesian Cable Curl", muscle: "Arms" },
  { name: "Reverse Barbell Curl", muscle: "Arms" },
  { name: "Reverse EZ-Bar Curl", muscle: "Arms" },
  { name: "Reverse Cable Curl", muscle: "Arms" },
  { name: "Zottman Curl", muscle: "Arms" },
  { name: "Cable Rope Tricep Pushdown", muscle: "Arms" },
  { name: "Straight-Bar Tricep Pushdown", muscle: "Arms" },
  { name: "V-Bar Tricep Pushdown", muscle: "Arms" },
  { name: "Reverse-Grip Tricep Pushdown", muscle: "Arms" },
  { name: "Single-Arm Cable Tricep Pushdown", muscle: "Arms" },
  { name: "Overhead Cable Tricep Extension (Rope)", muscle: "Arms" },
  { name: "Overhead Cable Tricep Extension (Bar)", muscle: "Arms" },
  { name: "Single-Arm Overhead Cable Extension", muscle: "Arms" },
  { name: "Skullcrushers (EZ-Bar)", muscle: "Arms" },
  { name: "Skullcrushers (Barbell)", muscle: "Arms" },
  { name: "Dumbbell Skullcrushers", muscle: "Arms" },
  { name: "Incline EZ-Bar Skullcrushers", muscle: "Arms" },
  { name: "JM Press", muscle: "Arms" },
  { name: "Two-Hand Dumbbell Overhead Tricep Extension", muscle: "Arms" },
  { name: "Single-Dumbbell Overhead Tricep Extension", muscle: "Arms" },
  { name: "Dumbbell Kickback", muscle: "Arms" },
  { name: "Cable Kickback", muscle: "Arms" },
  { name: "Tricep Dip Machine", muscle: "Arms" },
  { name: "Bench Dip", muscle: "Arms" },
  { name: "Tate Press", muscle: "Arms" },
  { name: "Barbell Wrist Curl", muscle: "Arms" },
  { name: "Barbell Reverse Wrist Curl", muscle: "Arms" },
  { name: "Dumbbell Wrist Curl", muscle: "Arms" },
  { name: "Farmer's Walk / Carry", muscle: "Arms" },
  { name: "Plate Pinch Hold", muscle: "Arms" },

  // CORE (45)
  { name: "Hanging Leg Raise", muscle: "Core" },
  { name: "Hanging Knee Raise", muscle: "Core" },
  { name: "Captain's Chair Leg Raise", muscle: "Core" },
  { name: "Captain's Chair Knee Raise", muscle: "Core" },
  { name: "Cable Crunch (Kneeling Rope)", muscle: "Core" },
  { name: "Cable Woodchopper (High to Low)", muscle: "Core" },
  { name: "Cable Woodchopper (Low to High)", muscle: "Core" },
  { name: "Ab Crunch Machine", muscle: "Core" },
  { name: "Ab Wheel Rollout (Kneeling)", muscle: "Core" },
  { name: "Ab Wheel Rollout (Standing)", muscle: "Core" },
  { name: "Barbell Rollout", muscle: "Core" },
  { name: "Decline Sit-Up", muscle: "Core" },
  { name: "Weighted Decline Sit-Up", muscle: "Core" },
  { name: "Standard Crunch", muscle: "Core" },
  { name: "Bicycle Crunch", muscle: "Core" },
  { name: "Reverse Crunch", muscle: "Core" },
  { name: "V-Up", muscle: "Core" },
  { name: "Toe-to-Bar", muscle: "Core" },
  { name: "L-Sit Hold", muscle: "Core" },
  { name: "Front Plank", muscle: "Core" },
  { name: "Weighted Plank", muscle: "Core" },
  { name: "RKC Plank", muscle: "Core" },
  { name: "Side Plank", muscle: "Core" },
  { name: "Pallof Press (Cable)", muscle: "Core" },
  { name: "Pallof Press (Band)", muscle: "Core" },
  { name: "Russian Twist", muscle: "Core" },
  { name: "Weighted Russian Twist", muscle: "Core" },
  { name: "Dead Bug", muscle: "Core" },
  { name: "Bird Dog", muscle: "Core" },
  { name: "Hollow Body Hold", muscle: "Core" },
  { name: "Mountain Climbers", muscle: "Core" },
  { name: "Flutter Kicks", muscle: "Core" },
  { name: "Scissor Kicks", muscle: "Core" },
  { name: "Dragon Flag", muscle: "Core" },
  { name: "Windshield Wipers", muscle: "Core" },
  { name: "Landmine Rotation", muscle: "Core" },
  { name: "Suitcase Carry (Dumbbell)", muscle: "Core" },
  { name: "Suitcase Carry (Kettlebell)", muscle: "Core" },
  { name: "Sandbag Bear Hug Carry", muscle: "Core" },
  { name: "Decline Twist", muscle: "Core" },
  { name: "Stability Ball Pike", muscle: "Core" },
  { name: "Stability Ball Rollout", muscle: "Core" },
  { name: "Seated Leg Tuck", muscle: "Core" },
  { name: "Cross-Body Mountain Climber", muscle: "Core" },
  { name: "Vacuum Hold", muscle: "Core" }
];

  function createDefaultDb() {
    return {
      programs: [
        {
          id: "prog-default-1",
          name: "Frame & Overload Split",
          days: [
            {
              name: "Push A — Chest & Shoulders",
              exercises: [
                {
                  name: "Flat Barbell Bench Press",
                  muscle: "Chest",
                  sets: [
                    { type: "W", kg: "", reps: "8", done: false },
                    { type: "W", kg: "", reps: "8", done: false },
                    { type: "W", kg: "", reps: "8", done: false }
                  ]
                },
                {
                  name: "Incline Dumbbell Press",
                  muscle: "Chest",
                  sets: [
                    { type: "W", kg: "", reps: "10", done: false },
                    { type: "W", kg: "", reps: "10", done: false },
                    { type: "W", kg: "", reps: "10", done: false }
                  ]
                },
                {
                  name: "Cable Lateral Raise",
                  muscle: "Shoulders",
                  sets: [
                    { type: "W", kg: "", reps: "15", done: false },
                    { type: "W", kg: "", reps: "15", done: false },
                    { type: "W", kg: "", reps: "15", done: false }
                  ]
                }
              ]
            },
            {
              name: "Pull & Legs Core",
              exercises: [
                {
                  name: "Barbell Back Squat",
                  muscle: "Legs",
                  sets: [
                    { type: "W", kg: "", reps: "8", done: false },
                    { type: "W", kg: "", reps: "8", done: false },
                    { type: "W", kg: "", reps: "8", done: false }
                  ]
                },
                {
                  name: "Lat Pulldown",
                  muscle: "Back",
                  sets: [
                    { type: "W", kg: "", reps: "10", done: false },
                    { type: "W", kg: "", reps: "10", done: false },
                    { type: "W", kg: "", reps: "10", done: false }
                  ]
                }
              ]
            }
          ]
        }
      ],
      history: [],
      customExercises: [],
      calendarPlan: {}
    };
  }

  function createDefaultProfile() {
    return {
      onboarded: false,
      name: "",
      age: "",
      dob: "",
      heightCm: "",
      weightKg: "",
      notes: "",
      measurements: []
    };
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultDb();
      const parsed = JSON.parse(raw);
      return {
        programs: Array.isArray(parsed.programs) ? parsed.programs : createDefaultDb().programs,
        history: Array.isArray(parsed.history) ? parsed.history : [],
        customExercises: Array.isArray(parsed.customExercises) ? parsed.customExercises : [],
        calendarPlan: parsed.calendarPlan && typeof parsed.calendarPlan === "object" ? parsed.calendarPlan : {}
      };
    } catch {
      return createDefaultDb();
    }
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return createDefaultProfile();
      const p = JSON.parse(raw);
      return {
        onboarded: Boolean(p.onboarded),
        name: p.name ?? "",
        age: p.age ?? "",
        dob: p.dob ?? "",
        heightCm: p.heightCm ?? "",
        weightKg: p.weightKg ?? "",
        notes: p.notes ?? "",
        measurements: Array.isArray(p.measurements) ? p.measurements : []
      };
    } catch {
      return createDefaultProfile();
    }
  }

  window.db = loadDb();
  window.gmProfile = loadProfile();
  window.activeWorkout = null;

  function saveLocalOnly() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.db));
    } catch (e) {
      console.warn("Storage write issue:", e);
    }
  }

  function saveProfileOnly() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(window.gmProfile));
    } catch (e) {
      console.warn("Profile save issue:", e);
    }
  }

  window.persist = function () {
    saveLocalOnly();
    if (typeof window.gmOnDbUpdated === "function") {
      window.gmOnDbUpdated();
    }
  };

  window.toDateKey = function (d) {
    const dt = d instanceof Date ? d : new Date(d);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  /* -------------------- IN-APP THEMED MODAL & TOAST -------------------- */
  let toastTimer = null;
  window.gmShowToast = function (msg) {
    const el = document.getElementById("gm-toast-banner");
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2800);
  };

  window.gmDialog = function ({
    badge = "GOD MODE",
    title = "Notice",
    message = "",
    confirmText = "OK",
    cancelText = "",
    danger = false
  }) {
    return new Promise((resolve) => {
      const backdrop = document.getElementById("gm-modal-backdrop");
      const badgeEl = document.getElementById("gm-modal-badge");
      const titleEl = document.getElementById("gm-modal-title");
      const bodyEl = document.getElementById("gm-modal-body");
      const actionsEl = document.getElementById("gm-modal-actions");

      if (!backdrop || !titleEl || !bodyEl || !actionsEl) {
        resolve(true);
        return;
      }

      badgeEl.textContent = badge;
      titleEl.textContent = title;
      bodyEl.innerHTML = message;
      actionsEl.innerHTML = "";

      const close = (val) => {
        backdrop.classList.remove("open");
        backdrop.setAttribute("aria-hidden", "true");
        resolve(val);
      };

      if (cancelText) {
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "glass-btn btn-sm";
        cancelBtn.textContent = cancelText;
        cancelBtn.onclick = () => close(false);
        actionsEl.appendChild(cancelBtn);
      }

      const okBtn = document.createElement("button");
      okBtn.type = "button";
      okBtn.className = `${danger ? "glass-danger" : "glass-primary"} btn-sm`;
      okBtn.style.width = "auto";
      okBtn.textContent = confirmText;
      okBtn.onclick = () => close(true);
      actionsEl.appendChild(okBtn);

      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
    });
  };

  window.gmConfirm = function ({
    badge = "CONFIRM",
    title = "Are you sure?",
    message = "",
    confirmText = "Confirm",
    cancelText = "Cancel",
    danger = false
  }) {
    return window.gmDialog({ badge, title, message, confirmText, cancelText, danger });
  };

  /* -------------------- EASTER EGGS -------------------- */
  let konamiIdx = 0;
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"];
  let crestTapCount = 0;
  let crestTapTimer = null;

  function triggerGodOverdriveEgg() {
    window.gmHaptic([20, 40, 30]);
    const pill = document.getElementById("header-theme-pill");
    if (pill) pill.textContent = "OVERDRIVE UNLOCKED";
    window.gmShowToast("EASTER EGG: Secret Overload Protocol activated.");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === KONAMI[konamiIdx]) {
      konamiIdx += 1;
      if (konamiIdx === KONAMI.length) {
        konamiIdx = 0;
        triggerGodOverdriveEgg();
      }
    } else {
      konamiIdx = e.key === KONAMI[0] ? 1 : 0;
    }
  });

  function checkTextEasterEggs(text) {
    const t = String(text || "").toLowerCase();
    if (!t) return;
    if (t.includes("lightweight") || t.includes("yeah buddy")) {
      window.gmShowToast("EASTER EGG: \"Yeah buddy! Lightweight baby!\" — Ronnie");
    } else if (t.includes("whining") || t.includes("arnold")) {
      window.gmShowToast("EASTER EGG: \"Stop whining.\" — Arnold");
    } else if (t.includes("hulk") || t.includes("god mode")) {
      window.gmShowToast("EASTER EGG: Big upper frame + controlled waist/stomach = pure presence.");
    }
  }

  function checkNumberEasterEggs(numVal, kind) {
    const n = Number(numVal);
    if (!Number.isFinite(n)) return;
    if (n === 42) {
      window.gmShowToast("EASTER EGG: 42 — the answer to life, universe & overload.");
    } else if (kind === "kg" && n >= 200) {
      window.gmShowToast(`EASTER EGG: ${n} kg loaded on the bar. Serious iron.`);
    } else if (kind === "kg" && n >= 100) {
      window.gmShowToast(`EASTER EGG: Triple-digit ${n} kg working load logged.`);
    }
  }

  function checkSessionTimeEasterEgg() {
    const hr = new Date().getHours();
    if (hr >= 0 && hr < 4) {
      window.gmShowToast("EASTER EGG: Midnight session detected — silent discipline mode.");
    }
  }

  /* -------------------- NAVIGATION -------------------- */
  let currentTab = "home";

  window.switchTab = function (tabName) {
    currentTab = tabName;
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${tabName}`);
    });

    const dockTab = tabName === "split-editor" || tabName === "picker" ? "programs" : tabName;
    document.querySelectorAll(".dock-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === dockTab);
    });

    if (tabName === "home") renderHome();
    if (tabName === "programs") renderPrograms();
    if (tabName === "workout") renderWorkoutView();
    if (tabName === "exercises") renderDirectory();
    if (tabName === "stats" && typeof window.renderStatsView === "function") {
      window.renderStatsView();
    }
    if (tabName === "you") renderYouView();
    if (tabName === "settings" && typeof window.renderCloudAccountBox === "function") {
      window.renderCloudAccountBox();
    }
    syncMiniWorkout();
  };

  /* -------------------- AUTO-ROTATING QUOTE WINDOW -------------------- */
  let quoteIndex = 0;
  function renderQuoteWindow() {
    const el = document.getElementById("home-quote");
    if (!el) return;
    el.classList.add("quote-swap");
    setTimeout(() => {
      el.textContent = QUOTES[quoteIndex % QUOTES.length];
      el.classList.remove("quote-swap");
    }, 180);
  }

  setInterval(() => {
    if (currentTab === "home") {
      quoteIndex = (quoteIndex + 1) % QUOTES.length;
      renderQuoteWindow();
    }
  }, 6000);

  /* -------------------- METRICS, PRs WITH REPS & GREETING -------------------- */
  function computeWorkoutVolume(w) {
    if (!w || !Array.isArray(w.exercises)) return 0;
    let total = 0;
    w.exercises.forEach((ex) => {
      (ex.sets || []).forEach((s) => {
        if (!s.done) return;
        const kg = parseFloat(s.kg) || 0;
        const reps = parseFloat(s.reps) || 0;
        total += kg * reps;
      });
    });
    return Math.round(total);
  }

  window.computeTotalStats = function () {
    const hist = window.db.history || [];
    let totalVol = 0;
    let prCount = 0;
    const maxByLift = {};

    const chronological = [...hist].sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
    chronological.forEach((sess) => {
      (sess.exercises || []).forEach((ex) => {
        const name = ex.name || "Lift";
        let bestKg = 0;
        let bestReps = 0;

        (ex.sets || []).forEach((s) => {
          if (!s.done) return;
          const kg = parseFloat(s.kg) || 0;
          const reps = parseInt(s.reps, 10) || 0;
          totalVol += kg * reps;

          if (kg > bestKg || (kg === bestKg && reps > bestReps)) {
            bestKg = kg;
            bestReps = reps;
          }
        });

        if (bestKg > 0) {
          const prev = maxByLift[name];
          if (!prev || bestKg > prev.kg || (bestKg === prev.kg && bestReps > prev.reps)) {
            maxByLift[name] = { kg: bestKg, reps: bestReps };
            prCount += 1;
          }
        }
      });
    });

    return {
      sessions: hist.length,
      volume: Math.round(totalVol),
      prs: prCount,
      maxByLift
    };
  };

  function getTimeGreeting() {
    const hr = new Date().getHours();
    let base = "Good evening";
    if (hr >= 4 && hr < 12) base = "Good morning";
    else if (hr >= 12 && hr < 17) base = "Good afternoon";
    const userName = (window.gmProfile.name || "").trim();
    return userName ? `${base}, ${userName}` : base;
  }

  window.renderHome = function () {
    renderQuoteWindow();
    const greetEl = document.getElementById("home-greeting");
    const planEl = document.getElementById("home-today-plan");
    if (greetEl) greetEl.textContent = getTimeGreeting();

    const todayKey = window.toDateKey(new Date());
    const todayPlan = (window.db.calendarPlan || {})[todayKey];
    if (planEl) {
      if (todayPlan && todayPlan.type === "rest") {
        planEl.textContent = "Scheduled: Rest & Recovery Day";
      } else if (todayPlan && todayPlan.label) {
        planEl.textContent = `Scheduled today: ${todayPlan.label}`;
      } else {
        planEl.textContent = "Ready for heavy iron.";
      }
    }

    const st = window.computeTotalStats();
    const volEl = document.getElementById("kpi-vol");
    const sessEl = document.getElementById("kpi-sessions");
    const prsEl = document.getElementById("kpi-prs");
    if (volEl) volEl.textContent = `${st.volume.toLocaleString()} kg`;
    if (sessEl) sessEl.textContent = String(st.sessions);
    if (prsEl) prsEl.textContent = String(st.prs);

    const splitsBox = document.getElementById("home-splits");
    if (splitsBox) {
      const days = [];
      (window.db.programs || []).forEach((p) => {
        (p.days || []).forEach((d, idx) => {
          days.push({ progId: p.id, progName: p.name, day: d, dayIdx: idx });
        });
      });

      if (!days.length) {
        splitsBox.innerHTML = `<p class="muted">No splits forged yet.</p>`;
      } else {
        splitsBox.innerHTML = days.slice(0, 4).map((item) => `
          <div class="list-divider" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <div style="font-weight:800; font-size:0.86rem;">${item.day.name}</div>
              <div class="muted">${(item.day.exercises || []).length} lifts • ${item.progName}</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="glass-btn btn-sm" onclick="editSplit('${item.progId}', ${item.dayIdx})">Edit</button>
              <button class="glass-fire btn-sm" onclick="startWorkoutFromSplit('${item.progId}', ${item.dayIdx})">Start</button>
            </div>
          </div>
        `).join("");
      }
    }

    const recentBox = document.getElementById("home-recent");
    if (recentBox) {
      const recent = [...(window.db.history || [])].reverse().slice(0, 3);
      if (!recent.length) {
        recentBox.innerHTML = `<p class="muted">No completed sessions yet.</p>`;
      } else {
        recentBox.innerHTML = recent.map((h) => `
          <div class="list-divider">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:0.85rem;">${h.title || "Session"}</strong>
              <span class="muted">${(h.volume || 0).toLocaleString()} kg${h.cleanSweep ? " • CLEAN SWEEP" : ""}</span>
            </div>
            <div class="muted">${h.dateLabel || ""}</div>
          </div>
        `).join("");
      }
    }
  };

  window.quickStartLatest = function () {
    const todayKey = window.toDateKey(new Date());
    const todayPlan = (window.db.calendarPlan || {})[todayKey];
    if (todayPlan && todayPlan.type === "workout" && todayPlan.progId) {
      window.startWorkoutFromSplit(todayPlan.progId, Number(todayPlan.dayIdx) || 0);
      return;
    }

    const firstProg = (window.db.programs || [])[0];
    if (firstProg && firstProg.days && firstProg.days[0]) {
      window.startWorkoutFromSplit(firstProg.id, 0);
    } else {
      window.startBlankWorkout();
    }
  };

  /* -------------------- PROGRAMS & SPLITS -------------------- */
  window.createProgram = function () {
    const inp = document.getElementById("prog-input");
    const name = (inp?.value || "").trim();
    if (!name) return;
    checkTextEasterEggs(name);

    window.db.programs.unshift({
      id: `prog-${Date.now()}`,
      name,
      days: [{ name: "Day 1", exercises: [] }]
    });
    if (inp) inp.value = "";
    window.persist();
    renderPrograms();
    window.gmShowToast(`Created "${name}"`);
  };

  window.addSplitDay = function (progId) {
    const prog = (window.db.programs || []).find((p) => p.id === progId);
    if (!prog) return;
    prog.days = prog.days || [];
    prog.days.push({ name: `Day ${prog.days.length + 1}`, exercises: [] });
    window.persist();
    renderPrograms();
  };

  window.deleteProgram = async function (progId) {
    const ok = await window.gmConfirm({
      badge: "SPLITS",
      title: "Delete Program?",
      message: "Remove this entire training program and all its split days?",
      confirmText: "Delete",
      danger: true
    });
    if (!ok) return;
    window.db.programs = (window.db.programs || []).filter((p) => p.id !== progId);
    window.persist();
    renderPrograms();
  };

  window.renderPrograms = function () {
    const box = document.getElementById("programs-list");
    if (!box) return;
    const progs = window.db.programs || [];
    if (!progs.length) {
      box.innerHTML = `<div class="glass-card"><p class="muted">Create a program above to organize your splits.</p></div>`;
      return;
    }

    box.innerHTML = progs.map((p) => `
      <div class="glass-card">
        <div class="card-head">
          <div class="card-title">${p.name}</div>
          <div style="display:flex; gap:6px;">
            <button class="glass-btn btn-sm" onclick="addSplitDay('${p.id}')">+ Day</button>
            <button class="glass-danger btn-sm" onclick="deleteProgram('${p.id}')">✕</button>
          </div>
        </div>
        ${(p.days || []).map((d, dIdx) => `
          <div class="list-divider" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <div style="font-weight:800; font-size:0.86rem;">${d.name}</div>
              <div class="muted">${(d.exercises || []).length} exercises</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="glass-btn btn-sm" onclick="editSplit('${p.id}', ${dIdx})">Edit</button>
              <button class="glass-fire btn-sm" onclick="startWorkoutFromSplit('${p.id}', ${dIdx})">Start</button>
            </div>
          </div>
        `).join("")}
      </div>
    `).join("");
  };

  /* -------------------- FULL-SCREEN SPLIT EDITOR & PICKER -------------------- */
  let gmProgId = null;
  let gmDayIdx = null;
  let gmPickerMode = "split";
  let gmMuscle = "All";

  function getActiveSplitDay() {
    const prog = (window.db.programs || []).find((p) => String(p.id) === String(gmProgId));
    if (!prog || !Array.isArray(prog.days)) return null;
    return { prog, day: prog.days[gmDayIdx] || null };
  }

  function gmRenderSplitList(day) {
    const box = document.getElementById("split-ex-box");
    if (!box || !day) return;
    const list = Array.isArray(day.exercises) ? day.exercises : [];

    if (!list.length) {
      box.innerHTML = `<div class="glass-card"><p class="muted">No lifts in this day yet. Tap "+ Add Lift" above.</p></div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach((ex, idx) => {
      const name = typeof ex === "string" ? ex : (ex.name || "Lift");
      const setsLen = typeof ex === "object" && Array.isArray(ex.sets) ? ex.sets.length : 3;
      const card = document.createElement("div");
      card.className = "split-subcard";
      card.innerHTML = `
        <div class="card-head" style="margin-bottom:0;">
          <div>
            <strong class="lift-title">${idx + 1}. ${name}</strong>
            <div class="muted">${setsLen} working sets</div>
          </div>
          <button class="glass-danger btn-sm" type="button">Remove</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => {
        day.exercises.splice(idx, 1);
        gmRenderSplitList(day);
        window.persist();
      });
      frag.appendChild(card);
    });

    box.innerHTML = "";
    box.appendChild(frag);
  }

  window.editSplit = function (progId, dayIdx) {
    gmProgId = progId;
    gmDayIdx = dayIdx;
    const ctx = getActiveSplitDay();
    if (!ctx || !ctx.day) return;

    const titleEl = document.getElementById("split-sheet-title");
    const inp = document.getElementById("split-name-inp");
    if (titleEl) titleEl.textContent = `${ctx.prog.name} — Edit`;
    if (inp) inp.value = ctx.day.name || "";

    gmRenderSplitList(ctx.day);
    window.switchTab("split-editor");
    window.scrollTo(0, 0);
  };

  window.onSplitNameInput = function (val) {
    const ctx = getActiveSplitDay();
    if (!ctx || !ctx.day) return;
    ctx.day.name = val;
    checkTextEasterEggs(val);
    saveLocalOnly();
  };

  function gmRenderMuscles() {
    const wrap = document.getElementById("pick-muscles");
    if (!wrap) return;
    const muscles = ["All", "Chest", "Back", "Shoulders", "Legs", "Arms", "Core"];
    wrap.innerHTML = "";
    muscles.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `vibe-chip ${gmMuscle === m ? "active" : ""}`;
      btn.textContent = m;
      btn.addEventListener("click", () => {
        gmMuscle = m;
        gmRenderMuscles();
        gmRenderExercises();
      });
      wrap.appendChild(btn);
    });
  }

  function gmSelectExercise(name, muscle) {
    checkTextEasterEggs(name);
    if (gmPickerMode === "split") {
      const ctx = getActiveSplitDay();
      if (ctx && ctx.day) {
        ctx.day.exercises = Array.isArray(ctx.day.exercises) ? ctx.day.exercises : [];
        ctx.day.exercises.push({
          name,
          muscle: muscle || "General",
          sets: [
            { type: "W", kg: "", reps: "8", done: false },
            { type: "W", kg: "", reps: "8", done: false },
            { type: "W", kg: "", reps: "8", done: false }
          ]
        });
        window.persist();
        gmRenderSplitList(ctx.day);
      }
      window.switchTab("split-editor");
      window.scrollTo(0, 0);
      return;
    }

    if (!window.activeWorkout) return;
    window.activeWorkout.exercises.push({
      name,
      muscle: muscle || "General",
      sets: [
        { type: "W", kg: "", reps: "8", done: false },
        { type: "W", kg: "", reps: "8", done: false },
        { type: "W", kg: "", reps: "8", done: false }
      ]
    });
    renderWorkoutActive();
    window.switchTab("workout");
    window.scrollTo(0, 0);
  }

  function gmRenderExercises() {
    const listEl = document.getElementById("pick-list");
    if (!listEl) return;

    const q = (document.getElementById("pick-search")?.value || "").trim().toLowerCase();
    if (q) checkTextEasterEggs(q);

    const combined = [...DEFAULT_EXERCISES, ...(window.db.customExercises || [])];
    const filtered = combined.filter((item) => {
      const name = item.name || "";
      const muscle = item.muscle || "General";
      const mOk = gmMuscle === "All" || muscle.toLowerCase() === gmMuscle.toLowerCase();
      const qOk = !q || name.toLowerCase().includes(q) || muscle.toLowerCase().includes(q);
      return mOk && qOk;
    }).slice(0, 45);

    if (!filtered.length) {
      listEl.innerHTML = `<p class="muted">No lifts matched. Add a custom one above.</p>`;
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((item) => {
      const row = document.createElement("div");
      row.className = "pick-row";
      row.innerHTML = `<span><strong>${item.name}</strong></span><span class="muted">${item.muscle || "General"}</span>`;
      row.addEventListener("click", () => gmSelectExercise(item.name, item.muscle || "General"));
      frag.appendChild(row);
    });

    listEl.innerHTML = "";
    listEl.appendChild(frag);
  }

  window.openPicker = function (mode) {
    gmPickerMode = mode === "workout" ? "workout" : "split";
    gmMuscle = "All";
    const heading = document.getElementById("picker-heading");
    const search = document.getElementById("pick-search");
    if (heading) heading.textContent = gmPickerMode === "workout" ? "Add Lift to Session" : "Add Lift to Split";
    if (search) search.value = "";
    gmRenderMuscles();
    gmRenderExercises();
    window.switchTab("picker");
    window.scrollTo(0, 0);
  };

  window.closePicker = function () {
    const ctx = getActiveSplitDay();
    if (gmPickerMode === "split" && ctx && ctx.day) {
      gmRenderSplitList(ctx.day);
      window.switchTab("split-editor");
    } else {
      window.switchTab("workout");
    }
    window.scrollTo(0, 0);
  };

  window.renderPickerList = gmRenderExercises;

  /* -------------------- WORKOUT ARENA, TIMERS & SOCIAL SUMMARY CARD -------------------- */
  let sessionTimerId = null;
  let restTimerId = null;
  let restRemaining = 0;

  function startSessionTicker() {
    clearInterval(sessionTimerId);
    sessionTimerId = setInterval(() => {
      if (!window.activeWorkout || window.activeWorkout.paused) return;
      window.activeWorkout.elapsedSec = (window.activeWorkout.elapsedSec || 0) + 1;
      updateClocks();
    }, 1000);
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateClocks() {
    const txt = formatSec(window.activeWorkout?.elapsedSec || 0);
    const wClk = document.getElementById("w-clock");
    const mClk = document.getElementById("mini-clock");
    if (wClk) wClk.textContent = txt;
    if (mClk) mClk.textContent = txt;
  }

  function syncMiniWorkout() {
    const mini = document.getElementById("mini-workout");
    const mTitle = document.getElementById("mini-title");
    if (!mini) return;
    if (window.activeWorkout && currentTab !== "workout") {
      mini.style.display = "flex";
      if (mTitle) mTitle.textContent = window.activeWorkout.title || "Active Session";
      updateClocks();
    } else {
      mini.style.display = "none";
    }
  }

  window.startWorkoutFromSplit = function (progId, dayIdx) {
    const prog = (window.db.programs || []).find((p) => p.id === progId);
    const day = prog && prog.days ? prog.days[dayIdx] : null;
    if (!day) return;

    window.gmHaptic([16, 30, 16]);
    window.activeWorkout = {
      title: day.name,
      elapsedSec: 0,
      paused: false,
      exercises: (day.exercises || []).map((ex) => ({
        name: ex.name,
        muscle: ex.muscle || "General",
        sets: (ex.sets || []).map((s) => ({
          type: s.type || "W",
          kg: s.kg || "",
          reps: s.reps || "8",
          done: false
        }))
      }))
    };

    checkSessionTimeEasterEgg();
    startSessionTicker();
    window.switchTab("workout");
  };

  window.startBlankWorkout = function () {
    window.gmHaptic([16, 30, 16]);
    window.activeWorkout = {
      title: "Open Session",
      elapsedSec: 0,
      paused: false,
      exercises: []
    };
    checkSessionTimeEasterEgg();
    startSessionTicker();
    renderWorkoutView();
  };

  window.toggleWorkoutPause = function () {
    if (!window.activeWorkout) return;
    window.activeWorkout.paused = !window.activeWorkout.paused;
    const btn = document.getElementById("w-pause-btn");
    if (btn) btn.textContent = window.activeWorkout.paused ? "Resume" : "Pause";
  };

  window.startRest = function (sec) {
    restRemaining = sec;
    clearInterval(restTimerId);
    const txt = document.getElementById("rest-txt");
    if (txt) {
      txt.textContent = formatSec(restRemaining);
      txt.className = "rest-active";
    }
    restTimerId = setInterval(() => {
      restRemaining -= 1;
      if (txt) txt.textContent = formatSec(restRemaining);
      if (restRemaining <= 0) {
        clearInterval(restTimerId);
        if (txt) txt.textContent = "DONE";
        window.gmHaptic([120, 60, 120]);
        window.gmShowToast("Rest complete — next set.");
      }
    }, 1000);
  };

  window.stopRest = function () {
    clearInterval(restTimerId);
    restRemaining = 0;
    const txt = document.getElementById("rest-txt");
    if (txt) txt.textContent = "OFF";
  };

  function updateWorkoutHeaderSummary() {
    if (!window.activeWorkout) return;
    let doneSets = 0;
    (window.activeWorkout.exercises || []).forEach((ex) => {
      (ex.sets || []).forEach((s) => {
        if (s.done) doneSets += 1;
      });
    });
    const vol = computeWorkoutVolume(window.activeWorkout);
    const sumEl = document.getElementById("w-summary");
    if (sumEl) sumEl.textContent = `${doneSets} sets • ${vol.toLocaleString()} kg`;
  }

  function renderWorkoutActive() {
    const listEl = document.getElementById("w-exercises");
    if (!listEl || !window.activeWorkout) return;

    const titleEl = document.getElementById("w-title");
    if (titleEl) titleEl.textContent = window.activeWorkout.title || "Session";

    listEl.innerHTML = (window.activeWorkout.exercises || []).map((ex, eIdx) => `
      <div class="glass-card">
        <div class="card-head">
          <div>
            <div class="card-title lift-title">${ex.name}</div>
            <div class="muted">${ex.muscle || "General"}</div>
          </div>
          <button class="glass-btn btn-sm" onclick="addSetToActive(${eIdx})">+ Set</button>
        </div>
        <div class="set-head">
          <span>Type</span>
          <span>Load (kg)</span>
          <span>Reps</span>
          <span>Done</span>
          <span>Del</span>
        </div>
        ${(ex.sets || []).map((s, sIdx) => `
          <div class="set-line ${s.done ? "done" : ""}">
            <button type="button" class="badge-type t-${s.type || "W"}" onclick="cycleSetType(${eIdx}, ${sIdx})">${s.type || "W"}</button>
            <input type="number" inputmode="decimal" step="0.5" value="${s.kg}" placeholder="kg" onchange="onSetVal(${eIdx}, ${sIdx}, 'kg', this.value)" />
            <input type="number" inputmode="numeric" value="${s.reps}" placeholder="reps" onchange="onSetVal(${eIdx}, ${sIdx}, 'reps', this.value)" />
            <button type="button" class="done-btn" onclick="toggleSetDone(${eIdx}, ${sIdx})">✓</button>
            <button type="button" class="glass-danger btn-sm" onclick="removeSetFromActive(${eIdx}, ${sIdx})">✕</button>
          </div>
        `).join("")}
      </div>
    `).join("");

    updateWorkoutHeaderSummary();
    updateClocks();
  }

  window.addSetToActive = function (eIdx) {
    const ex = window.activeWorkout?.exercises?.[eIdx];
    if (!ex) return;
    const prev = ex.sets[ex.sets.length - 1] || { type: "W", kg: "", reps: "8" };
    ex.sets.push({ type: prev.type || "W", kg: prev.kg || "", reps: prev.reps || "8", done: false });
    renderWorkoutActive();
  };

  window.removeSetFromActive = function (eIdx, sIdx) {
    const ex = window.activeWorkout?.exercises?.[eIdx];
    if (!ex) return;
    ex.sets.splice(sIdx, 1);
    renderWorkoutActive();
  };

  window.cycleSetType = function (eIdx, sIdx) {
    const order = ["W", "D", "S", "M", "F"];
    const setObj = window.activeWorkout?.exercises?.[eIdx]?.sets?.[sIdx];
    if (!setObj) return;
    const nextIdx = (order.indexOf(setObj.type || "W") + 1) % order.length;
    setObj.type = order[nextIdx];
    renderWorkoutActive();
  };

  window.onSetVal = function (eIdx, sIdx, field, val) {
    const setObj = window.activeWorkout?.exercises?.[eIdx]?.sets?.[sIdx];
    if (!setObj) return;
    setObj[field] = val;
    if (field === "kg") checkNumberEasterEggs(val, "kg");
    if (field === "reps") checkNumberEasterEggs(val, "reps");
    updateWorkoutHeaderSummary();
  };

  window.toggleSetDone = function (eIdx, sIdx) {
    const setObj = window.activeWorkout?.exercises?.[eIdx]?.sets?.[sIdx];
    if (!setObj) return;
    setObj.done = !setObj.done;
    if (setObj.done) {
      window.gmHaptic([14, 24, 18]);
      checkNumberEasterEggs(setObj.kg, "kg");
      checkNumberEasterEggs(setObj.reps, "reps");
    }
    renderWorkoutActive();
  };

  let lastShareSummary = null;

  function openShareSummaryCard(summary) {
    lastShareSummary = summary;
    const backdrop = document.getElementById("gm-share-backdrop");
    if (!backdrop) return;

    document.getElementById("share-date-pill").textContent = summary.dateLabel.toUpperCase();
    document.getElementById("share-sweep-tag").textContent = summary.cleanSweep ? "CLEAN SWEEP" : "SESSION LOGGED";
    document.getElementById("share-workout-title").textContent = summary.title;
    document.getElementById("share-user-line").textContent = summary.userName
      ? `${summary.userName} • ${summary.exercisesCount} Exercises`
      : `${summary.exercisesCount} Exercises Completed`;
    document.getElementById("share-vol").textContent = `${summary.volume.toLocaleString()} kg`;
    document.getElementById("share-dur").textContent = formatSec(summary.durationSec);
    document.getElementById("share-prs").textContent = String(summary.newPrs);
    document.getElementById("share-sets").textContent = String(summary.doneSets);
    document.getElementById("share-top-lift").textContent = summary.topLiftText;

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function downloadShareCardPng(summary) {
    if (!summary) return;
    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 1120;
    const ctx = c.getContext("2d");

    const styles = getComputedStyle(document.body);
    const bg = styles.getPropertyValue("--bg").trim() || "#090102";
    const accent = styles.getPropertyValue("--accent").trim() || "#ef4444";
    const textCol = styles.getPropertyValue("--text").trim() || "#ffffff";
    const mutedCol = styles.getPropertyValue("--muted").trim() || "#b89c9f";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    const glow = ctx.createRadialGradient(220, 180, 20, 450, 450, 720);
    glow.addColorStop(0, "rgba(255,255,255,0.14)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, c.width - 96, c.height - 96);

    ctx.fillStyle = accent;
    ctx.font = "800 24px sans-serif";
    ctx.fillText(summary.dateLabel.toUpperCase(), 92, 128);

    ctx.fillStyle = textCol;
    ctx.font = "900 54px sans-serif";
    ctx.fillText(summary.title.slice(0, 24), 92, 205);

    ctx.fillStyle = mutedCol;
    ctx.font = "700 26px sans-serif";
    ctx.fillText(summary.userName ? `${summary.userName} • ${summary.exercisesCount} Exercises` : `${summary.exercisesCount} Exercises`, 92, 252);

    const boxes = [
      { label: "VOLUME", val: `${summary.volume.toLocaleString()} kg`, x: 92, y: 315 },
      { label: "DURATION", val: formatSec(summary.durationSec), x: 468, y: 315 },
      { label: "NEW PRS", val: String(summary.newPrs), x: 92, y: 525 },
      { label: "WORKING SETS", val: String(summary.doneSets), x: 468, y: 525 }
    ];

    boxes.forEach((b) => {
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(b.x, b.y, 340, 175);
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.strokeRect(b.x, b.y, 340, 175);

      ctx.fillStyle = textCol;
      ctx.font = "900 44px sans-serif";
      ctx.fillText(b.val, b.x + 28, b.y + 88);

      ctx.fillStyle = mutedCol;
      ctx.font = "800 20px sans-serif";
      ctx.fillText(b.label, b.x + 28, b.y + 134);
    });

    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.fillRect(92, 745, 716, 92);
    ctx.fillStyle = accent;
    ctx.font = "800 25px sans-serif";
    ctx.fillText(summary.topLiftText.slice(0, 48), 118, 800);

    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.moveTo(92, 930);
    ctx.lineTo(808, 930);
    ctx.stroke();

    ctx.fillStyle = textCol;
    ctx.font = "900 32px sans-serif";
    ctx.fillText("GOD MODE", 92, 992);

    ctx.fillStyle = mutedCol;
    ctx.font = "700 22px sans-serif";
    ctx.fillText("OVERLOAD & PHYSIQUE TRACKER", 445, 992);

    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `godmode-session-${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
    window.gmShowToast("Session card saved as PNG.");
  }

  window.finishWorkout = function () {
    if (!window.activeWorkout) return;
    const beforeStats = window.computeTotalStats();
    const vol = computeWorkoutVolume(window.activeWorkout);
    let totalSets = 0;
    let doneSets = 0;
    let newPrs = 0;
    let topLiftKg = 0;
    let topLiftReps = 0;
    let topLiftName = "";

    (window.activeWorkout.exercises || []).forEach((ex) => {
      let exBestKg = 0;
      let exBestReps = 0;
      (ex.sets || []).forEach((s) => {
        totalSets += 1;
        if (!s.done) return;
        doneSets += 1;
        const kg = parseFloat(s.kg) || 0;
        const reps = parseInt(s.reps, 10) || 0;
        if (kg > exBestKg || (kg === exBestKg && reps > exBestReps)) {
          exBestKg = kg;
          exBestReps = reps;
        }
        if (kg > topLiftKg || (kg === topLiftKg && reps > topLiftReps)) {
          topLiftKg = kg;
          topLiftReps = reps;
          topLiftName = ex.name;
        }
      });

      if (exBestKg > 0) {
        const prev = beforeStats.maxByLift[ex.name];
        if (!prev || exBestKg > prev.kg || (exBestKg === prev.kg && exBestReps > prev.reps)) {
          newPrs += 1;
        }
      }
    });

    const cleanSweep = totalSets > 0 && totalSets === doneSets;
    const now = new Date();
    const dateLabel = now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    const title = window.activeWorkout.title || "Session";
    const durationSec = window.activeWorkout.elapsedSec || 0;
    const exercisesCount = (window.activeWorkout.exercises || []).length;

    window.db.history.push({
      id: `sess-${Date.now()}`,
      date: now.toISOString(),
      dateKey: window.toDateKey(now),
      dateLabel,
      title,
      durationSec,
      volume: vol,
      cleanSweep,
      exercises: window.activeWorkout.exercises
    });

    window.activeWorkout = null;
    clearInterval(sessionTimerId);
    window.stopRest();
    window.persist();
    renderWorkoutView();
    window.switchTab("home");
    window.gmHaptic([24, 45, 32]);

    const topLiftText = topLiftName
      ? `Top Lift: ${topLiftName} — ${topLiftKg} kg × ${topLiftReps}`
      : `Completed ${doneSets} sets across ${exercisesCount} exercises`;

    openShareSummaryCard({
      title,
      dateLabel,
      userName: (window.gmProfile.name || "").trim(),
      volume: vol,
      durationSec,
      newPrs,
      doneSets,
      exercisesCount,
      cleanSweep,
      topLiftText
    });
  };

  window.discardWorkout = async function () {
    const ok = await window.gmConfirm({
      badge: "ARENA",
      title: "Discard Active Session?",
      message: "Unlogged sets from this session will not be saved.",
      confirmText: "Discard",
      danger: true
    });
    if (!ok) return;
    window.activeWorkout = null;
    clearInterval(sessionTimerId);
    window.stopRest();
    renderWorkoutView();
  };

  function renderWorkoutView() {
    const idle = document.getElementById("workout-idle");
    const active = document.getElementById("workout-active");
    if (!idle || !active) return;
    if (window.activeWorkout) {
      idle.style.display = "none";
      active.style.display = "block";
      renderWorkoutActive();
    } else {
      idle.style.display = "block";
      active.style.display = "none";
    }
    syncMiniWorkout();
  }

  /* -------------------- LIFTS DIRECTORY (SHOWS PR WEIGHT + REPS) -------------------- */
  let dirMuscle = "All";

  function renderDirMuscles() {
    const wrap = document.getElementById("dir-muscles");
    if (!wrap) return;
    const muscles = ["All", "Chest", "Back", "Shoulders", "Legs", "Arms", "Core"];
    wrap.innerHTML = muscles.map((m) =>
      `<button type="button" class="vibe-chip ${dirMuscle === m ? "active" : ""}" onclick="setDirMuscle('${m}')">${m}</button>`
    ).join("");
  }

  window.setDirMuscle = function (m) {
    dirMuscle = m;
    renderDirMuscles();
    renderDirectory();
  };

  window.renderDirectory = function () {
    renderDirMuscles();
    const listEl = document.getElementById("dir-list");
    if (!listEl) return;

    const q = (document.getElementById("dir-search")?.value || "").trim().toLowerCase();
    if (q) checkTextEasterEggs(q);

    const stats = window.computeTotalStats();
    const combined = [...DEFAULT_EXERCISES, ...(window.db.customExercises || [])];
    const filtered = combined.filter((item) => {
      const mOk = dirMuscle === "All" || (item.muscle || "").toLowerCase() === dirMuscle.toLowerCase();
      const qOk = !q || (item.name || "").toLowerCase().includes(q);
      return mOk && qOk;
    }).slice(0, 40);

    listEl.innerHTML = filtered.map((item) => {
      const pr = stats.maxByLift[item.name];
      const badgeTxt = pr ? `PR: ${pr.kg} kg × ${pr.reps}` : "NO LOG";
      return `
        <div class="glass-card">
          <div class="card-head" style="margin-bottom:0;">
            <div>
              <div class="card-title lift-title">${item.name}</div>
              <div class="muted">${item.muscle || "General"}</div>
            </div>
            <span class="glass-pill">${badgeTxt}</span>
          </div>
        </div>
      `;
    }).join("");
  };

  /* -------------------- YOU PROFILE & MEASUREMENTS -------------------- */
  function computeAgeFromDob(dobStr) {
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    if (Number.isNaN(dob.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age -= 1;
    return age >= 0 ? age : null;
  }

  function updateBmiBadge() {
    const pill = document.getElementById("you-bmi-pill");
    const h = parseFloat(window.gmProfile.heightCm);
    const w = parseFloat(window.gmProfile.weightKg);
    if (!pill) return;
    if (h > 50 && w > 20) {
      const bmi = (w / ((h / 100) * (h / 100))).toFixed(1);
      pill.textContent = `BMI ${bmi}`;
    } else {
      pill.textContent = "PROFILE";
    }
  }

  function renderMeasurementsHistory() {
    const box = document.getElementById("measurements-history");
    const lastLbl = document.getElementById("meas-last-date");
    const logs = window.gmProfile.measurements || [];
    if (!box) return;

    if (!logs.length) {
      if (lastLbl) lastLbl.textContent = "No log yet";
      box.innerHTML = `<p class="muted">Log your arms, waist, stomach, legs, chest, or bodyweight to track progress.</p>`;
      return;
    }

    const latest = logs[logs.length - 1];
    if (lastLbl) lastLbl.textContent = latest.dateLabel;

    box.innerHTML = [...logs].reverse().slice(0, 5).map((entry) => {
      const parts = [];
      if (entry.arms) parts.push(`Arms: ${entry.arms}"`);
      if (entry.waist) parts.push(`Waist: ${entry.waist}"`);
      if (entry.stomach) parts.push(`Stomach: ${entry.stomach}"`);
      if (entry.legs) parts.push(`Legs: ${entry.legs}"`);
      if (entry.chest) parts.push(`Chest: ${entry.chest}"`);
      if (entry.bw) parts.push(`BW: ${entry.bw} kg`);
      return `
        <div class="list-divider">
          <div style="font-weight:800; font-size:0.82rem;">${entry.dateLabel}</div>
          <div class="muted">${parts.join(" • ") || "Logged"}</div>
        </div>
      `;
    }).join("");
  }

  window.renderYouView = function () {
    const p = window.gmProfile;
    const nameInp = document.getElementById("you-name");
    const ageInp = document.getElementById("you-age");
    const dobInp = document.getElementById("you-dob");
    const hInp = document.getElementById("you-height");
    const wInp = document.getElementById("you-weight");
    const nInp = document.getElementById("you-notes");

    if (nameInp) nameInp.value = p.name || "";
    if (ageInp) ageInp.value = p.age || "";
    if (dobInp) dobInp.value = p.dob || "";
    if (hInp) hInp.value = p.heightCm || "";
    if (wInp) wInp.value = p.weightKg || "";
    if (nInp) nInp.value = p.notes || "";

    const latest = (p.measurements || [])[p.measurements.length - 1] || {};
    if (document.getElementById("m-arms")) document.getElementById("m-arms").value = latest.arms || "";
    if (document.getElementById("m-waist")) document.getElementById("m-waist").value = latest.waist || "";
    if (document.getElementById("m-stomach")) document.getElementById("m-stomach").value = latest.stomach || "";
    if (document.getElementById("m-legs")) document.getElementById("m-legs").value = latest.legs || "";
    if (document.getElementById("m-chest")) document.getElementById("m-chest").value = latest.chest || "";
    if (document.getElementById("m-bw")) document.getElementById("m-bw").value = latest.bw || p.weightKg || "";

    updateBmiBadge();
    renderMeasurementsHistory();
  };

  window.maybePromptFirstLoginSetup = async function () {
    if (window.gmProfile.onboarded) return;
    window.gmProfile.onboarded = true;
    saveProfileOnly();

    const go = await window.gmConfirm({
      badge: "NEW LIFTER",
      title: "Set Up Your Lifter Profile?",
      message: "Enter your name, age, date of birth, height, weight, and body measurements in the <strong>You</strong> tab so greetings and gains are tracked accurately.",
      confirmText: "Open You Tab",
      cancelText: "Later"
    });
    if (go) window.switchTab("you");
  };

  /* -------------------- DOM EVENT BINDINGS -------------------- */
  window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btn-close-share-card")?.addEventListener("click", () => {
      const backdrop = document.getElementById("gm-share-backdrop");
      if (backdrop) {
        backdrop.classList.remove("open");
        backdrop.setAttribute("aria-hidden", "true");
      }
    });

    document.getElementById("btn-download-share-card")?.addEventListener("click", () => {
      downloadShareCardPng(lastShareSummary);
    });

    document.getElementById("brand-crest-btn")?.addEventListener("click", () => {
      crestTapCount += 1;
      clearTimeout(crestTapTimer);
      crestTapTimer = setTimeout(() => { crestTapCount = 0; }, 1400);
      if (crestTapCount >= 7) {
        crestTapCount = 0;
        triggerGodOverdriveEgg();
      }
    });

    const volCard = document.getElementById("kpi-vol-card");
    if (volCard) {
      let pressTimer = null;
      const onStart = () => {
        pressTimer = setTimeout(() => {
          const st = window.computeTotalStats();
          const avg = st.sessions ? Math.round(st.volume / st.sessions) : 0;
          window.gmShowToast(`EASTER EGG: Avg ${avg.toLocaleString()} kg per session across ${st.sessions} sessions.`);
        }, 550);
      };
      const onEnd = () => clearTimeout(pressTimer);
      volCard.addEventListener("pointerdown", onStart);
      volCard.addEventListener("pointerup", onEnd);
      volCard.addEventListener("pointerleave", onEnd);
    }

    document.getElementById("btn-back-splits")?.addEventListener("click", () => {
      window.persist();
      window.switchTab("programs");
      renderPrograms();
      window.renderHome();
    });

    document.getElementById("btn-open-split-picker")?.addEventListener("click", () => {
      window.openPicker("split");
    });

    document.getElementById("btn-open-workout-picker")?.addEventListener("click", () => {
      window.openPicker("workout");
    });

    document.getElementById("btn-close-picker")?.addEventListener("click", () => {
      window.closePicker();
    });

    document.getElementById("btn-add-custom-ex")?.addEventListener("click", () => {
      const inp = document.getElementById("custom-ex-inp");
      const name = (inp?.value || "").trim();
      if (!name) return;
      const muscle = gmMuscle === "All" ? "General" : gmMuscle;
      window.db.customExercises.push({ name, muscle });
      if (inp) inp.value = "";
      gmSelectExercise(name, muscle);
    });

    document.getElementById("you-dob")?.addEventListener("change", (e) => {
      const calcAge = computeAgeFromDob(e.target.value);
      const ageInp = document.getElementById("you-age");
      if (calcAge !== null && ageInp) ageInp.value = String(calcAge);
    });

    document.getElementById("btn-save-profile")?.addEventListener("click", () => {
      const nameVal = (document.getElementById("you-name")?.value || "").trim();
      const dobVal = document.getElementById("you-dob")?.value || "";
      const ageVal = document.getElementById("you-age")?.value || (computeAgeFromDob(dobVal) ?? "");
      const hVal = document.getElementById("you-height")?.value || "";
      const wVal = document.getElementById("you-weight")?.value || "";
      const notesVal = (document.getElementById("you-notes")?.value || "").trim();

      window.gmProfile = {
        ...window.gmProfile,
        onboarded: true,
        name: nameVal,
        age: ageVal,
        dob: dobVal,
        heightCm: hVal,
        weightKg: wVal,
        notes: notesVal
      };
      saveProfileOnly();
      updateBmiBadge();
      checkTextEasterEggs(notesVal);
      window.renderHome();
      window.gmShowToast("Profile saved.");
    });

    document.getElementById("btn-log-measurements")?.addEventListener("click", async () => {
      const arms = parseFloat(document.getElementById("m-arms")?.value);
      const waist = parseFloat(document.getElementById("m-waist")?.value);
      const stomach = parseFloat(document.getElementById("m-stomach")?.value);
      const legs = parseFloat(document.getElementById("m-legs")?.value);
      const chest = parseFloat(document.getElementById("m-chest")?.value);
      const bw = parseFloat(document.getElementById("m-bw")?.value);

      const prev = (window.gmProfile.measurements || [])[window.gmProfile.measurements.length - 1] || null;
      const positiveChanges = [];

      if (prev) {
        if (Number.isFinite(arms) && Number.isFinite(prev.arms) && arms > prev.arms) {
          positiveChanges.push(`Arms: +${(arms - prev.arms).toFixed(1)}" (now ${arms}")`);
        }
        if (Number.isFinite(chest) && Number.isFinite(prev.chest) && chest > prev.chest) {
          positiveChanges.push(`Chest: +${(chest - prev.chest).toFixed(1)}" (now ${chest}")`);
        }
        if (Number.isFinite(legs) && Number.isFinite(prev.legs) && legs > prev.legs) {
          positiveChanges.push(`Legs: +${(legs - prev.legs).toFixed(1)}" (now ${legs}")`);
        }
        if (Number.isFinite(waist) && Number.isFinite(prev.waist) && waist < prev.waist) {
          positiveChanges.push(`Waist tightened: -${(prev.waist - waist).toFixed(1)}" (now ${waist}")`);
        }
        if (Number.isFinite(stomach) && Number.isFinite(prev.stomach) && stomach < prev.stomach) {
          positiveChanges.push(`Stomach tightened: -${(prev.stomach - stomach).toFixed(1)}" (now ${stomach}")`);
        }
      }

      const now = new Date();
      window.gmProfile.measurements.push({
        date: now.toISOString(),
        dateLabel: now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        arms: Number.isFinite(arms) ? arms : null,
        waist: Number.isFinite(waist) ? waist : null,
        stomach: Number.isFinite(stomach) ? stomach : null,
        legs: Number.isFinite(legs) ? legs : null,
        chest: Number.isFinite(chest) ? chest : null,
        bw: Number.isFinite(bw) ? bw : null
      });

      if (Number.isFinite(bw)) {
        window.gmProfile.weightKg = bw;
        updateBmiBadge();
      }
      saveProfileOnly();
      renderMeasurementsHistory();

      if (positiveChanges.length > 0) {
        window.gmHaptic([25, 45, 35]);
        await window.gmDialog({
          badge: "PROGRESS LOGGED",
          title: "Positive Frame Shift",
          message: `<strong>${positiveChanges.join("<br>")}</strong><br><br>Consistency in the gym and kitchen is paying off.`,
          confirmText: "Keep Going"
        });
      } else {
        window.gmShowToast("Measurements logged.");
      }
    });

    window.renderHome();
    if (typeof window.renderStatsView === "function") {
      window.renderStatsView();
    }
  });
})();
