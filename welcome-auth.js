
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const getStarted = document.getElementById("getStarted");
const getStartedText = document.getElementById("getStartedText");

const loginButton = document.getElementById("loginButton");
const signupButton = document.getElementById("signupButton");

onAuthStateChanged(auth, (user) => {

    if (user) {

        // Hide Login and Sign Up
        loginButton.style.display = "none";
        signupButton.style.display = "none";

        // Show Get Started
        getStarted.style.display = "inline-flex";
        getStarted.classList.remove("disabled");

        getStartedText.textContent = "Get Started";
        getStarted.href = "./index.html";

        getStarted.setAttribute("aria-disabled", "false");

    } else {

        // Show Login and Sign Up
        loginButton.style.display = "inline-block";
        signupButton.style.display = "inline-block";

        // Hide Get Started
        getStarted.style.display = "none";
        getStarted.classList.add("disabled");

        getStartedText.textContent = "Login to Get Started";
        getStarted.removeAttribute("href");

        getStarted.setAttribute("aria-disabled", "true");

    }

});
