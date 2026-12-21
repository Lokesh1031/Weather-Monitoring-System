
import { auth } from "./firebase.js";
// Import the Firebase authentication module from the firebase.js file

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const getStarted = document.getElementById("getStarted");
const getStartedText = document.getElementById("getStartedText");

const loginButton = document.getElementById("loginButton");
const signupButton = document.getElementById("signupButton");
// Get references to the "Get Started" button, its text element, and the login/signup buttons in the DOM
onAuthStateChanged(auth, (user) => {
// Listen for changes in the user's authentication state using Firebase's onAuthStateChanged function
    if (user) {        
        loginButton.style.display = "none";
        signupButton.style.display = "none";
        getStarted.style.display = "inline-flex";
        getStarted.classList.remove("disabled");

        getStartedText.textContent = "Get Started";
        getStarted.href = "./index.html";

        getStarted.setAttribute("aria-disabled", "false");

    } else {
        loginButton.style.display = "inline-block";
        signupButton.style.display = "inline-block";
        getStarted.style.display = "none";
        getStarted.classList.add("disabled");

        getStartedText.textContent = "Login to Get Started";
        getStarted.removeAttribute("href");

        getStarted.setAttribute("aria-disabled", "true");

    }

});
