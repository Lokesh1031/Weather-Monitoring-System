
import { auth } from "./firebase.js";

import { onAuthStateChanged } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const getStarted = document.getElementById("getStarted");
const getStartedText = document.getElementById("getStartedText");
// Get references to the "Get Started" button and its text element in the DOM
onAuthStateChanged(auth, (user) => {
// Listen for changes in the user's authentication state using Firebase's onAuthStateChanged function
    if (user) {
        getStarted.classList.remove("disabled");
        getStartedText.textContent = "Get Started";
        getStarted.setAttribute("href", "./index.html");
        getStarted.setAttribute("aria-disabled", "false");

    } else {
        getStarted.classList.add("disabled");
        getStartedText.textContent = "Login to Get Started";
        getStarted.removeAttribute("href");
        getStarted.setAttribute("aria-disabled", "true");
    }

});
