import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.replace("./login.html");
        return;
    }

    await user.reload();

    if (!user.emailVerified) {
        await signOut(auth);
        window.location.replace("./login.html");
        return;
    }

    const userElement = document.getElementById("loggedInUser");

    if (userElement) {
        userElement.textContent = user.displayName || user.email;
    }

});

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async () => {

        try {
            await signOut(auth);
            window.location.replace("./welcome.html");

        } catch (error) {
            alert("Unable to log out. Please try again.");
        }

    });

}