import { initializeApp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDelUgUQd34zItMpvZ4zfeDnI0YD59IfzU",
  authDomain: "amaly-app-4f6dd.firebaseapp.com",
  projectId: "amaly-app-4f6dd",
  storageBucket: "amaly-app-4f6dd.firebasestorage.app",
  messagingSenderId: "737813548376",
  appId: "1:737813548376:web:68c04ea6f5bda1f6cee92d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider };
