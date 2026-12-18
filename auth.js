
import { auth, googleProvider } from "./firebase.js";

import {
    signInWithRedirect,
    getRedirectResult,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const welcomeURL = "./welcome.html";

function showMessage(elementId, message) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}

function getFriendlyError(error) {
    switch (error.code) {
        case "auth/email-already-in-use":
            return "This email is already registered.";
        case "auth/invalid-email":
            return "Please enter a valid email address.";
        case "auth/weak-password":
            return "Please choose a stronger password.";
        case "auth/invalid-credential":
            return "Incorrect email or password.";
        case "auth/unauthorized-domain":
            return "This domain is not authorized in Firebase.";
        case "auth/network-request-failed":
            return "Check your internet connection.";
        default:
            return error.message || "Something went wrong.";
    }
}


async function handleRedirectResult() {
    try {
        const result = await getRedirectResult(auth);

        if (result && result.user) {
            window.location.replace(welcomeURL);
        }
    } catch (error) {
        showMessage("loginMessage", getFriendlyError(error));
        showMessage("signupMessage", getFriendlyError(error));
    }
}

handleRedirectResult();

// Google authentication
document.querySelectorAll(".google-button").forEach(button => {
    button.addEventListener("click", async () => {
        try {
            button.disabled = true;
            await signInWithRedirect(auth, googleProvider);
        } catch (error) {
            showMessage("loginMessage", getFriendlyError(error));
            showMessage("signupMessage", getFriendlyError(error));
            button.disabled = false;
        }
    });
});

// Email and password login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async event => {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const button = loginForm.querySelector(".auth-button");

        try {
            button.disabled = true;
            button.textContent = "Logging in...";

            await signInWithEmailAndPassword(auth, email, password);

            window.location.replace(welcomeURL);
        } catch (error) {
            showMessage("loginMessage", getFriendlyError(error));
            button.disabled = false;
            button.textContent = "Login";
        }
    });
}

// Email and password signup
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async event => {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const button = signupForm.querySelector(".auth-button");

        if (password !== confirmPassword) {
            showMessage("signupMessage", "Passwords do not match.");
            return;
        }

        try {
            button.disabled = true;
            button.textContent = "Creating account...";

            const userCredential =
                await createUserWithEmailAndPassword(auth, email, password);

            await updateProfile(userCredential.user, {
                displayName: name
            });

            window.location.replace(welcomeURL);
        } catch (error) {
            showMessage("signupMessage", getFriendlyError(error));
            button.disabled = false;
            button.textContent = "Create Account";
        }
    });
}
