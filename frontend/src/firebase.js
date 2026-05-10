import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBx0BcOQl3NoEWgxEinQ0-oT8oiFhllCQs",
  authDomain: "skills-exchange-68619.firebaseapp.com",
  projectId: "skills-exchange-68619",
  storageBucket: "skills-exchange-68619.firebasestorage.app",
  messagingSenderId: "488366804772",
  appId: "1:488366804772:web:ad458071f01005510f6db1",
  measurementId: "G-8DNNW0ZFGG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    return {
      name: user.displayName,
      email: user.email,
      photo: user.photoURL,
      uid: user.uid
    };
  } catch (error) {
    throw error;
  }
};