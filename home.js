import { auth } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

const userEmailSpan = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');

// Listen for auth state changes to protect the home page
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in, display their email
        userEmailSpan.textContent = user.email;
    } else {
        // User is signed out, redirect back to login page
        window.location.href = 'index.html';
    }
});

// Handle logout button click
logoutBtn.addEventListener('click', async () => {
    try {
        await signOut(auth);
        // The onAuthStateChanged listener will automatically redirect to index.html
    } catch (error) {
        console.error("Error signing out: ", error);
        alert("Failed to log out. Please try again.");
    }
});
