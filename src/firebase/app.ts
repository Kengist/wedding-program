import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseClientConfig, isFirebaseConfigured } from "./config.ts";

let app: FirebaseApp | undefined;

function firebaseApp() {
  if (!isFirebaseConfigured()) return null;
  app ??= initializeApp(firebaseClientConfig());
  return app;
}

export function firebaseAuth(): Auth | null {
  const instance = firebaseApp();
  return instance ? getAuth(instance) : null;
}

export function firebaseDb(): Firestore | null {
  const instance = firebaseApp();
  return instance ? getFirestore(instance) : null;
}
