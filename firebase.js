
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// Import the Firebase app initialization function from the Firebase SDK

import {
    getAuth,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = { // Firebase configuration object containing keys and identifiers for the Firebase project
    apiKey: "AIzaSyBajwd1YjwZyd7ZYVPL9N7UmJIDBTA43QY", // API key for the Firebase project
    authDomain: "weather-forecasting-proj-6bcbe.firebaseapp.com",// Authentication domain for the Firebase project
    projectId: "weather-forecasting-proj-6bcbe",// Project ID for the Firebase project
    storageBucket: "weather-forecasting-proj-6bcbe.firebasestorage.app",// Storage bucket URL for the Firebase project
    messagingSenderId: "53825408525",// Messaging sender ID for the Firebase project
    appId: "1:53825408525:web:6ed108a22ec1205f92cf44",// Application ID for the Firebase project
    measurementId: "G-8RGQN4RSLC"// Measurement ID for the Firebase project
};
//Collect the entire data from the firebase project which is used to connect the project with the firebase services like authentication, database, storage etc.
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
