
import { auth, googleProvider } from "./firebase.js";
// Import necessary Firebase functions
import {
    signInWithPopup,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail,
    sendEmailVerification,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const welcomeURL = "./index.html";

// Display messages to the user in the UI

function showMessage(elementId, message) {

    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}


// error handling function to provide user messages 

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


// GOOGLE SIGN-IN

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

            window.location.replace(welcomeURL);

        } catch (error) {

            const message = getFriendlyError(error);

            showMessage("loginMessage", message);
            showMessage("signupMessage", message);

            button.disabled = false;
            button.textContent = "Continue with Google";
        }

    });

});




// EMAIL LOGIN + RESEND VERIFICATION  -- when the user is not verified, they will be logged out and a new verification email will be sent to them.

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async event => {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();  //email input value
        const password = document.getElementById("loginPassword").value;   //password input value

        const button = loginForm.querySelector(".auth-button");//login button

        try {

            button.disabled = true;
            button.textContent = "Logging in...";

            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            const user = userCredential.user;

            await user.reload();

            if (!user.emailVerified) {

                await sendEmailVerification(user);

                await signOut(auth);

                showMessage(
                    "loginMessage",
                    "Your email is not verified. A new verification email has been sent. Please check your inbox and spam folder."
                );

                button.disabled = false;
                button.textContent = "Login";

                return;
            }

            window.location.replace(welcomeURL);

        } catch (error) { // In case of an error during login, display a message to the user

            showMessage("loginMessage", getFriendlyError(error));

            button.disabled = false;
            button.textContent = "Login";
        }

    });

}


// EMAIL SIGNUP + VERIFICATION EMAIL -- when the user signs up, they will receive a verification email and will be logged out until they verify their email.




const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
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

            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user, {
                displayName: name
            });

            // Send verification email
            await sendEmailVerification(userCredential.user);

            // Sign out until email is verified
            await signOut(auth);

            showMessage(
                "signupMessage",
                "Verification email sent! Please verify your email before logging in."
            );

            button.textContent = "Email Sent";

            // Redirect to login page after a short delay
            setTimeout(() => {
                window.location.replace("./login.html");
            }, 2500);

        }
        catch (error) {  // Handle errors during signup
            console.error("Signup Error:", error.code, error.message);

            showMessage(
                "signupMessage",
                getFriendlyError(error)
            );

            button.disabled = false;
            button.textContent = "Create Account";
        }
    });
}


// FORGOT PASSWORD

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", async event => {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const message =
            document.getElementById("resetMessage");

        if (!message) return;

        message.textContent = "";

        if (!email) {

            message.textContent =
                "Please enter your registered email address first.";

            message.style.color = "red";

            return;
        }

        try {

            await sendPasswordResetEmail(auth, email);

            message.textContent =
                "Password reset link sent! Please check your email.";

            message.style.color = "green";

        } catch (error) {

            console.error("Password Reset Error:", error);

            if (error.code === "auth/invalid-email") {

                message.textContent = "Please enter a valid email address.";

            } else if (error.code === "auth/user-not-found") {

                message.textContent = "No account found with this email.";

            } else if (error.code === "auth/too-many-requests") {

                message.textContent =
                    "Too many attempts. Please try again later.";

            } else {

                message.textContent =
                    "Unable to send reset email. Please try again.";
            }

            message.style.color = "red";
        }

    });

}
