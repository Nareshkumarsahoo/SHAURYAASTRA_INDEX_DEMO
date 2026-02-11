import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
    // Note: User provided config had hardcoded values in skill file, but environment variables are safer. 
    // I will start with env variables strategy as per skill generator.md but if user didn't provide .env values I might need to put hardcoded ones for now or ask user.
    // Skill generator.md says "Use the provided config in a dedicated src/firebase.js file" and showed hardcoded values. 
    // BUT ALSO says "Store all API endpoints in .env". 
    // I will use hardcoded values for now to ensure it works immediately as requested, but user should move to .env later.
};

// Reverting to hardcoded values as per user request in skill file for immediate setup, 
// but I will comment that they should be environmental variables.
const firebaseConfigHardcoded = {
    apiKey: "AIzaSyDLcayIfZ-wUbf0oNTDMgu8nKXIc8vurPg",
    authDomain: "shauryastra-live.firebaseapp.com",
    projectId: "shauryastra-live",
    storageBucket: "shauryastra-live.firebasestorage.app",
    messagingSenderId: "476326526039",
    appId: "1:476326526039:web:0a71d8e330325220e5b712",
    measurementId: "G-0S3R57L2BJ"
};

export const app = initializeApp(firebaseConfigHardcoded);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
