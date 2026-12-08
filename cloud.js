import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC5Upvczel2N9SLVamRXnAeN0SlZ4FHgNw",
  authDomain: "godmode-tracker.firebaseapp.com",
  projectId: "godmode-tracker",
  storageBucket: "godmode-tracker.firebasestorage.app",
  messagingSenderId: "210178387437",
  appId: "1:210178387437:web:3ae34bf3d811bc83304be4"
};

let appInstance = null;
let auth = null;
let firestore = null;
let currentUser = null;
let syncTimer = null;
let statusText = "Offline / Local Only";

try {
  if (FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith("YOUR_")) {
    appInstance = initializeApp(FIREBASE_CONFIG);
    auth = getAuth(appInstance);
    firestore = getFirestore(appInstance);
  }
} catch (err) {
  console.warn("Firebase init skipped:", err);
}

async function pullUserDataFromCloud(uid) {
  if (!firestore || !uid) return;
  try {
    const snap = await getDoc(doc(firestore, "users", uid));
    if (snap.exists()) {
      const data = snap.data();
      if (data.ironlog) {
        window.db = {
          programs: Array.isArray(data.ironlog.programs) ? data.ironlog.programs : window.db.programs,
          history: Array.isArray(data.ironlog.history) ? data.ironlog.history : window.db.history,
          customExercises: Array.isArray(data.ironlog.customExercises) ? data.ironlog.customExercises : window.db.customExercises,
          calendarPlan: data.ironlog.calendarPlan && typeof data.ironlog.calendarPlan === "object" ? data.ironlog.calendarPlan : (window.db.calendarPlan || {})
        };
        localStorage.setItem("ironlog_v3", JSON.stringify(window.db));
      }
      if (data.profile) {
        window.gmProfile = {
          ...window.gmProfile,
          ...data.profile,
          measurements: Array.isArray(data.profile.measurements) ? data.profile.measurements : (window.gmProfile.measurements || [])
        };
        localStorage.setItem("godmode_profile_v1", JSON.stringify(window.gmProfile));
      }
      if (typeof window.renderHome === "function") window.renderHome();
      if (typeof window.renderPrograms === "function") window.renderPrograms();
      if (typeof window.renderStatsView === "function") window.renderStatsView();
      if (typeof window.renderYouView === "function") window.renderYouView();
    } else if (typeof window.maybePromptFirstLoginSetup === "function") {
      window.maybePromptFirstLoginSetup();
    }
    statusText = "Cloud Connected";
  } catch (err) {
    console.warn("Cloud pull error:", err);
    statusText = "Local Cache (Sync Retry Pending)";
  }
  window.renderCloudAccountBox();
}

async function pushUserDataToCloud() {
  if (!firestore || !currentUser) return;
  try {
    await setDoc(
      doc(firestore, "users", currentUser.uid),
      {
        email: currentUser.email || "",
        ironlog: window.db,
        profile: window.gmProfile,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    statusText = "Cloud Connected";
  } catch (err) {
    console.warn("Cloud push error:", err);
    statusText = "Offline (Queued Locally)";
  }
  window.renderCloudAccountBox();
}

window.gmOnDbUpdated = function () {
  if (!firestore || !currentUser) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    pushUserDataToCloud();
  }, 1200);
};

window.renderCloudAccountBox = function () {
  const box = document.getElementById("cloud-account-box");
  if (!box) return;

  if (!auth) {
    box.innerHTML = `
      <div class="card-title" style="margin-bottom:6px;">Cloud Sync</div>
      <p class="muted">Add your Firebase project keys in <code>cloud.js</code> to enable account sync.</p>
    `;
    return;
  }

  if (currentUser) {
    box.innerHTML = `
      <div class="card-head">
        <div class="card-title">Cloud Account</div>
        <span class="glass-pill">${statusText}</span>
      </div>
      <p class="muted" style="margin-bottom:10px;">Signed in as <strong>${currentUser.email || "Lifter"}</strong></p>
      <div style="display:flex; gap:8px;">
        <button class="glass-btn" style="flex:1;" id="gm-sync-now-btn">Sync Now</button>
        <button class="glass-danger" id="gm-logout-btn">Sign Out</button>
      </div>
    `;
    document.getElementById("gm-sync-now-btn")?.addEventListener("click", () => pushUserDataToCloud());
    document.getElementById("gm-logout-btn")?.addEventListener("click", async () => {
      await signOut(auth);
      statusText = "Signed Out (Local Only)";
      window.renderCloudAccountBox();
    });
    return;
  }

  box.innerHTML = `
    <div class="card-head">
      <div class="card-title">Cloud Sync</div>
      <span class="glass-pill">${statusText}</span>
    </div>
    <p class="muted" style="margin-bottom:10px;">Sign in to isolate your splits, logs, and profile per account.</p>
    <button class="glass-primary" style="margin-bottom:10px;" id="gm-google-btn">Continue with Google</button>
    <div class="form-grid-2" style="margin-bottom:8px;">
      <input type="email" id="gm-auth-email" placeholder="Email" />
      <input type="password" id="gm-auth-pass" placeholder="Password (6+ chars)" />
    </div>
    <div style="display:flex; gap:8px;">
      <button class="glass-btn" style="flex:1;" id="gm-email-login-btn">Sign In</button>
      <button class="glass-btn" style="flex:1;" id="gm-email-signup-btn">Create Account</button>
    </div>
  `;

  document.getElementById("gm-google-btn")?.addEventListener("click", async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      if (typeof window.gmShowToast === "function") window.gmShowToast(err.message || "Google login failed");
    }
  });

  const getCreds = () => ({
    email: (document.getElementById("gm-auth-email")?.value || "").trim(),
    pass: document.getElementById("gm-auth-pass")?.value || ""
  });

  document.getElementById("gm-email-login-btn")?.addEventListener("click", async () => {
    const { email, pass } = getCreds();
    if (!email || !pass) return;
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err) {
      if (typeof window.gmShowToast === "function") window.gmShowToast(err.message || "Sign in failed");
    }
  });

  document.getElementById("gm-email-signup-btn")?.addEventListener("click", async () => {
    const { email, pass } = getCreds();
    if (!email || pass.length < 6) return;
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
    } catch (err) {
      if (typeof window.gmShowToast === "function") window.gmShowToast(err.message || "Sign up failed");
    }
  });
};

if (auth) {
  onAuthStateChanged(auth, async (user) => {
    currentUser = user || null;
    if (currentUser) {
      statusText = "Syncing...";
      window.renderCloudAccountBox();
      await pullUserDataFromCloud(currentUser.uid);
    } else {
      statusText = "Local Only";
      window.renderCloudAccountBox();
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  window.renderCloudAccountBox();
});
