
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let isOffline = true;

const firebaseConfigStr = process.env.FIREBASE_CONFIG;

if (firebaseConfigStr) {
  try {
    const config = JSON.parse(firebaseConfigStr);
    if (getApps().length === 0) {
      app = initializeApp(config);
    } else {
      app = getApps()[0];
    }
    auth = getAuth(app);
    db = getFirestore(app);
    isOffline = false;
    console.log("Firebase initialized successfully");
  } catch (error) {
    console.error("Failed to parse FIREBASE_CONFIG or initialize Firebase:", error);
  }
} else {
  console.warn("FIREBASE_CONFIG not found. Running in demo mode.");
}

export { auth, db, isOffline };
