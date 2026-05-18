import { auth, db, storage, googleProvider } from "./firebase.js";

import {
  signInWithPopup, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";

import {
  doc, setDoc, getDoc, updateDoc,
  collection, addDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";

import { ref, uploadBytes, getDownloadURL }
  from "https://www.gstatic.com/firebasejs/11.8.1/firebase-storage.js";


// uid بتاع المستخدم - سواء logged in او manual
function _uid() {
  return auth.currentUser?.uid || localStorage.getItem("amalyUserId") || null;
}

function _fillUI(data) {
  if (!data) return;

  const nameEl = document.getElementById("display-name");
  if (nameEl) nameEl.innerText = data.name || "";

  const phoneEl = document.getElementById("home-phone-display");
  if (phoneEl) phoneEl.innerText = data.phone || data.email || "";

  if (data.photoURL) {
    ["avatar-preview", "home-avatar-img"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.src = data.photoURL;
        el.style.display = "block";
      }
    });
    ["avatar-placeholder", "home-avatar-placeholder"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
  }

  if (data.uid) localStorage.setItem("amalyUserId", data.uid);
  if (data.name) localStorage.setItem("amalyUserName", data.name);
}

async function _uploadAvatar(userId, file) {
  const ext = file.name.split(".").pop() || "jpg";
  const storRef = ref(storage, `avatars/${userId}.${ext}`);
  await uploadBytes(storRef, file);
  return getDownloadURL(storRef);
}


// لو المستخدم logged in خليه يعدي على splash/register
onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) {
      _fillUI(snap.data());
      const activeScreen = document.querySelector(".screen:not(.hidden)");
      if (activeScreen && ["splash", "register"].includes(activeScreen.id)) {
        if (typeof go === "function") go(activeScreen.id, "home");
      }
    }
  } catch(e) {
    console.warn("onAuthStateChanged:", e);
  }
});


window.manualLogin = async function () {
  const nameInput = document.getElementById("uName");
  const phoneInput = document.getElementById("uPhone");
  const name = nameInput?.value?.trim() || "";
  const phone = phoneInput?.value?.trim() || "";

  if (!name || name.split(" ").filter(Boolean).length < 2) {
    alert("من فضلك اكتب اسمك ثلاثي كامل (الاسم + اسم الأب + العيلة)");
    return;
  }
  if (!phone || phone.length < 10) {
    alert("من فضلك اكتب رقم تليفون صحيح");
    return;
  }

  const userId = "manual_" + phone.replace(/\D/g, "");

  const userData = {
    uid: userId,
    name,
    phone,
    email: "",
    photoURL: null,
    provider: "manual",
    joinedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const avatarInput = document.getElementById("avatar-input");
  if (avatarInput?.files?.[0]) {
    try {
      userData.photoURL = await _uploadAvatar(userId, avatarInput.files[0]);
    } catch(e) {
      console.warn("فشل رفع الصورة:", e);
    }
  }

  try {
    await setDoc(doc(db, "users", userId), userData, { merge: true });
  } catch(e) {
    console.error("manualLogin error:", e);
  }

  _fillUI(userData);
  if (typeof go === "function") go("register", "home");
};


window.googleLogin = async function () {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const snap = await getDoc(doc(db, "users", user.uid));

    if (!snap.exists()) {
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: user.displayName || "",
        email: user.email || "",
        photoURL: user.photoURL || null,
        phone: "",
        provider: "google",
        joinedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      if (typeof go === "function") go("register", "add-phone");
    } else {
      _fillUI(snap.data());
      if (typeof go === "function") go("register", "home");
    }
  } catch(err) {
    if (err.code !== "auth/popup-closed-by-user") {
      console.error("googleLogin error:", err);
      alert("حصل خطأ في تسجيل الدخول بـ Google. جرب تاني!");
    }
  }
};


// بعد google login - حفظ التليفون او skip
window.saveGooglePhone = async function () {
  const phone = document.getElementById("gPhone")?.value?.trim() || "";
  const user = auth.currentUser;
  if (!user) return;

  if (phone) {
    try {
      await updateDoc(doc(db, "users", user.uid), {
        phone,
        updatedAt: serverTimestamp(),
      });
    } catch(e) {
      console.warn("saveGooglePhone:", e);
    }
  }

  const snap = await getDoc(doc(db, "users", user.uid));
  if (snap.exists()) _fillUI(snap.data());
  if (typeof go === "function") go("add-phone", "home");
};

window.skipGooglePhone = async function () {
  const user = auth.currentUser;
  if (!user) return;
  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) _fillUI(snap.data());
  } catch(e) {}
  if (typeof go === "function") go("add-phone", "home");
};


window.logoutUser = async function () {
  const msg = (typeof t === "function" && t("confirmLogout")) || "هتمسح بياناتك ونتايجك. متأكد؟";
  if (!confirm(msg)) return;
  try { await signOut(auth); } catch(_) {}
  localStorage.clear();
  location.reload();
};


// حفظ نتيجة اختبار في Firestore
// مثال: await window.saveTestResult("college", { title: "IT", scores: {...} })
window.saveTestResult = async function (type, resultData) {
  const userId = _uid();
  if (!userId) return;

  const payload = {
    ...resultData,
    type,
    savedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, "users", userId, "results", type), payload, { merge: true });

    await updateDoc(doc(db, "users", userId), {
      [`lastResult_${type}`]: resultData.title || resultData.name || "",
      updatedAt: serverTimestamp(),
    }).catch(() => {});

    console.log("تم حفظ نتيجة " + type);
  } catch(err) {
    console.warn("saveTestResult:", err);
  }
};


window.getTestResult = async function (type) {
  const userId = _uid();
  if (!userId) return null;
  try {
    const snap = await getDoc(doc(db, "users", userId, "results", type));
    return snap.exists() ? snap.data() : null;
  } catch(err) {
    console.warn("getTestResult:", err);
    return null;
  }
};


// override على _saveFeedback عشان نحفظ على cloud كمان
const _origSaveFeedback = window._saveFeedback;
window._saveFeedback = function (entry) {
  if (typeof _origSaveFeedback === "function") _origSaveFeedback(entry);

  const userId = _uid();
  addDoc(collection(db, "feedback"), {
    userId: userId || "anonymous",
    stars: entry.stars || 0,
    type: entry.type || "",
    text: entry.text || "",
    createdAt: serverTimestamp(),
  }).catch(e => console.warn("feedback save error:", e));
};


window.updateAvatar = async function (file) {
  const userId = _uid();
  if (!userId || !file) return;
  try {
    const url = await _uploadAvatar(userId, file);

    if (auth.currentUser) {
      await updateDoc(doc(db, "users", userId), {
        photoURL: url,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
    }

    ["avatar-preview", "home-avatar-img"].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.src = url; el.style.display = "block"; }
    });
    ["avatar-placeholder", "home-avatar-placeholder"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = "none";
    });

    return url;
  } catch(err) {
    console.error("updateAvatar:", err);
  }
};


// بننتظر script.js يحمّل الأول
window.addEventListener("load", () => {
  const _origSaveToHistory = window._saveToHistory;
  if (typeof _origSaveToHistory !== "function") return;

  window._saveToHistory = function (entry) {
    _origSaveToHistory(entry);

    const userId = _uid();
    if (!userId) return;
    addDoc(collection(db, "users", userId, "history"), {
      ...entry,
      savedAt: serverTimestamp(),
    }).catch(e => console.warn("history save error:", e));
  };
});
