import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// PASTE YOUR FREE FIREBASE WEB APP CONFIG HERE (from Firebase Console -> Project Settings)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC5Upvczel2N9SLVamRXnAeN0SlZ4FHgNw",
  authDomain: "godmode-tracker.firebaseapp.com",
  projectId: "godmode-tracker",
  storageBucket: "godmode-tracker.firebasestorage.app",
  messagingSenderId: "210178387437",
  appId: "1:210178387437:web:3ae34bf3d811bc83304be4"
};

const isConfigured = FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY";
let auth = null;
let firestore = null;
let currentUser = null;
let syncTimeout = null;
let syncPending = false;

if (isConfigured) {
  const app = initializeApp(FIREBASE_CONFIG);
  auth = getAuth(app);
  firestore = getFirestore(app);
}

function scheduleCloudSync() {
  clearTimeout(syncTimeout);
  syncTimeout = setTimeout(() => {
    syncTimeout = null;
    if (document.querySelector(".overlay.open")) {
      syncPending = true;
      return;
    }
    syncPending = false;
    pushLocalToCloud();
  }, 1200);
}

// Wrap existing persist() so saves made in a modal sync after it closes
const originalPersist = window.persist;
window.persist = function () {
  if (typeof originalPersist === "function") originalPersist();
  if (!currentUser || !firestore) return;
  if (document.querySelector(".overlay.open")) {
    clearTimeout(syncTimeout);
    syncTimeout = null;
    syncPending = true;
    return;
  }
  syncPending = false;
  scheduleCloudSync();
};

const modalObserver = new MutationObserver(() => {
  if (document.querySelector(".overlay.open")) {
    if (syncTimeout !== null) {
      clearTimeout(syncTimeout);
      syncTimeout = null;
      syncPending = true;
    }
    return;
  }
  if (syncPending && currentUser && firestore) {
    syncPending = false;
    scheduleCloudSync();
  }
});
document.querySelectorAll(".overlay").forEach((overlay) => {
  modalObserver.observe(overlay, { attributes: true, attributeFilter: ["class"] });
});

async function pushLocalToCloud() {
  if (!currentUser || !firestore) return;
  try {
    setSyncStatus("Syncing...");
    const ref = doc(firestore, "users", currentUser.uid);
    await setDoc(ref, {
      programs: db.programs || [],
      history: db.history || [],
      customEx: db.customEx || [],
      theme: localStorage.getItem("godmode_theme") || "beast",
      updatedAt: new Date().toISOString()
    }, { merge: true });
    setSyncStatus(`Synced • ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`);
  } catch (err) {
    console.error("Cloud push failed:", err);
    setSyncStatus("Offline (Saved Locally)");
  }
}

async function pullCloudToLocal() {
  if (!currentUser || !firestore) return;
  try {
    setSyncStatus("Pulling cloud data...");
    const ref = doc(firestore, "users", currentUser.uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const cloudData = snap.data();
      // Merge: if cloud has data, hydrate local state; if cloud is brand new, push local up
      if ((cloudData.programs && cloudData.programs.length) || (cloudData.history && cloudData.history.length)) {
        db.programs = cloudData.programs || [];
        db.history = cloudData.history || [];
        db.customEx = cloudData.customEx || [];
        if (typeof originalPersist === "function") originalPersist();
        if (cloudData.theme && typeof window.applyTheme === "function") {
          window.applyTheme(cloudData.theme);
        }
        if (typeof renderHome === "function") renderHome();
        if (typeof renderPrograms === "function") renderPrograms();
      } else {
        await pushLocalToCloud();
      }
    } else {
      await pushLocalToCloud();
    }
    setSyncStatus("Cloud Connected");
  } catch (err) {
    console.error("Cloud pull failed:", err);
    setSyncStatus("Offline (Local Cache)");
  }
}

function setSyncStatus(msg) {
  const el = document.getElementById("cloud-sync-status");
  if (el) el.textContent = msg;
}

function renderCloudAccountCard() {
  const box = document.getElementById("cloud-account-box");
  if (!box) return;

  if (!isConfigured) {
    box.innerHTML = `
      <div class="card-title" style="margin-bottom:6px;">Cloud Sync Setup Required</div>
      <p class="muted" style="margin-bottom:8px;">
        Paste your free Firebase config keys into <code>cloud.js</code> to activate Google &amp; Email login across your laptop and phone.
      </p>
      <span class="glass-pill">Running in Local PWA Mode</span>
    `;
    return;
  }

  if (currentUser) {
    box.innerHTML = `
      <div class="card-head" style="margin-bottom:6px;">
        <div class="card-title">Cloud Account Active</div>
        <span class="glass-pill" id="cloud-sync-status">Connected</span>
      </div>
      <p class="muted" style="margin-bottom:10px;">
        Signed in as <strong>${currentUser.email || currentUser.displayName || "Athlete"}</strong>
      </p>
      <div style="display:flex; gap:8px;">
        <button class="glass-btn" style="flex:1;" onclick="GODMODE_CLOUD.syncNow()">↻ Sync Now</button>
        <button class="glass-danger" onclick="GODMODE_CLOUD.logout()">Log Out</button>
      </div>
    `;
  } else {
    box.innerHTML = `
      <div class="card-head" style="margin-bottom:6px;">
        <div class="card-title">Cloud Login &amp; Sync</div>
        <span class="glass-pill" id="cloud-sync-status">Signed Out</span>
      </div>
      <p class="muted" style="margin-bottom:10px;">Sign in to sync your splits, PRs, and calendar across devices.</p>
      <button class="glass-primary" style="margin-bottom:10px;" onclick="GODMODE_CLOUD.googleLogin()">
        Continue with Google
      </button>
      <div style="display:flex; flex-direction:column; gap:7px;">
        <input type="email" id="auth-email" placeholder="Email address" />
        <input type="password" id="auth-pass" placeholder="Password (min 6 chars)" />
        <div style="display:flex; gap:7px;">
          <button class="glass-btn" style="flex:1;" onclick="GODMODE_CLOUD.emailLogin()">Sign In</button>
          <button class="glass-btn" style="flex:1;" onclick="GODMODE_CLOUD.emailSignup()">Create Account</button>
        </div>
      </div>
    `;
  }
}

if (auth) {
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    renderCloudAccountCard();
    if (user) {
      await pullCloudToLocal();
    }
  });
} else {
  renderCloudAccountCard();
}

window.GODMODE_CLOUD = {
  async googleLogin() {
    if (!auth) return;
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      alert("Google Sign-In error: " + e.message);
    }
  },
  async emailLogin() {
    if (!auth) return;
    const email = document.getElementById("auth-email")?.value.trim();
    const pass = document.getElementById("auth-pass")?.value;
    if (!email || !pass) return alert("Enter email and password.");
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      alert("Sign-In error: " + e.message);
    }
  },
  async emailSignup() {
    if (!auth) return;
    const email = document.getElementById("auth-email")?.value.trim();
    const pass = document.getElementById("auth-pass")?.value;
    if (!email || !pass) return alert("Enter email and password (6+ characters).");
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      alert("Sign-Up error: " + e.message);
    }
  },
  async logout() {
    if (!auth) return;
    await signOut(auth);
  },
  async syncNow() {
    await pushLocalToCloud();
  }
};