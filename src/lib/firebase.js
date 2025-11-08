import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyALnOkpX45SwVWZQfG5xZsELizgI4fVRE4",
  authDomain: "edusoft-ba6a5.firebaseapp.com",
  projectId: "edusoft-ba6a5",
  storageBucket: "edusoft-ba6a5.firebasestorage.app",
  messagingSenderId: "644188186903",
  appId: "1:644188186903:web:67d452b84ac7194f202f52",
  measurementId: "G-R4J1310SV0"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
