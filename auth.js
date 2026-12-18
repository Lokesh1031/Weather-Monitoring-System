
import { auth, googleProvider } from "./firebase.js";

import {
    signInWithPopup,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const welcomeURL = "./welcome.html";

// Display messages
function showMessage(elementId, message) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}

// Friendly Firebase errors
function getFriendlyError(error) {

    console.error("Authentication Error:", error);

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

        case "auth/popup-blocked":
            return "Your browser blocked the Google popup. Allow popups and try again.";

        case "auth/popup-closed-by-user":
            return "Google sign-in was cancelled or the popup was closed.";

        case "auth/cancelled-popup-request":
            return "Another Google sign-in request is already running.";

        case "auth/network-request-failed":
            return "Check your internet connection.";

        case "auth/operation-not-allowed":
            return "Google sign-in is not enabled in Firebase.";

        case "auth/account-exists-with-different-credential":
            return "An account already exists with this email using another sign-in method.";

        default:
            return error.message || "Something went wrong.";
    }
}

// ==================================
// GOOGLE AUTHENTICATION
// ==================================

googleProvider.setCustomParameters({
    prompt: "select_account"
});

const googleButtons = document.querySelectorAll(".google-button");

googleButtons.forEach(button => {

    button.addEventListener("click", async () => {

        try {

            button.disabled = true;
            button.textContent = "Connecting to Google...";

            const result = await signInWithPopup(auth, googleProvider);

            console.log("Google Sign-In Successful!");
            console.log("User:", result.user);
            console.log("Email:", result.user.email);

            window.location.replace(welcomeURL);

        } catch (error) {

            console.error("Google Sign-In Error:", error);

            const message = getFriendlyError(error);

            showMessage("loginMessage", message);
            showMessage("signupMessage", message);

            // Show exact error for debugging
            alert(
                "Google Sign-In Failed\n\n" +
                "Error Code: " + error.code +
                "\nError Message: " + error.message
            );

            button.disabled = false;
            button.textContent = "Continue with Google";
        }

    });

});

// ==================================
// EMAIL AND PASSWORD LOGIN
// ==================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async event => {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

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

// ==================================
// EMAIL AND PASSWORD SIGNUP
// ==================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async event => {

        event.preventDefault();

        const name =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("signupEmail").value.trim();

        const password =
            document.getElementById("signupPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const button = signupForm.querySelector(".auth-button");

        if (password !== confirmPassword) {

            showMessage("signupMessage", "Passwords do not match.");

            return;
        }

        try {

            button.disabled = true;
            button.textContent = "Creating account...";

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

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
