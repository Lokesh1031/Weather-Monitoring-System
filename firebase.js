
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBajwd1YjwZyd7ZYVPL9N7UmJIDBTA43QY",
    authDomain: "weather-forecasting-proj-6bcbe.firebaseapp.com",
    projectId: "weather-forecasting-proj-6bcbe",
    storageBucket: "weather-forecasting-proj-6bcbe.firebasestorage.app",
    messagingSenderId: "53825408525",
    appId: "1:53825408525:web:6ed108a22ec1205f92cf44",
    measurementId: "G-8RGQN4RSLC"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
