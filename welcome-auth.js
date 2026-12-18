
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const getStarted = document.getElementById("getStarted");
const getStartedText = document.getElementById("getStartedText");

if (!getStarted || !getStartedText) {
    console.error("Get Started elements not found.");
} else {


    getStarted.style.display = "none";

    onAuthStateChanged(auth, (user) => {

        if (user) {

     
            getStarted.style.display = "inline-block";
            getStarted.classList.remove("disabled");

            getStartedText.textContent = "Get Started";
            getStarted.href = "./index.html";

            getStarted.setAttribute("aria-disabled", "false");

        } else {

            
            getStarted.style.display = "none";
            getStarted.classList.add("disabled");

            getStartedText.textContent = "Login to Get Started";
            getStarted.removeAttribute("href");

            getStarted.setAttribute("aria-disabled", "true");

        }

    });

}
