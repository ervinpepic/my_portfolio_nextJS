import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

/** Firebase configuration object containing the necessary credentials and settings for connecting to the Firebase project.
 *
 * @type {Object} firebaseConfig - The configuration object for Firebase.
 * @property {string} apiKey - The API key for the Firebase project.
 * @property {string} authDomain - The authentication domain for the Firebase project.
 * @property {string} databaseURL - The URL of the Firebase Realtime Database.
 * @property {string} projectId - The project ID of the Firebase project.
 * @property {string} storageBucket - The storage bucket for the Firebase project.
 * @property {string} messagingSenderId - The sender ID for Firebase Cloud Messaging.
 * @property {string} appId - The application ID for the Firebase project.
 * @property {string} measurementId - The measurement ID for Google Analytics (optional).
 */ 
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const firestoreDB = getFirestore();

export { firestoreDB };
