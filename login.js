import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const messageBox = document.getElementById('message-box');

// Optional: If user is already logged in, redirect them to home
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = 'home.html';
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value;
    const password = passwordInput.value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        
        // Login successful
        messageBox.textContent = "Login successful! Redirecting...";
        messageBox.className = "message success";
        messageBox.style.display = "block";
        
        // Wait briefly before redirecting to show the success message
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 1500); 
    } catch (error) {
        console.error("Login Error:", error);
        // Show error message to user
        let errorMessage = "Failed to log in. Please check your credentials.";
        if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
            errorMessage = "Invalid email or password.";
        } else {
            errorMessage = `Error: ${error.message}`;
        }
        
        messageBox.textContent = errorMessage;
        messageBox.className = "message error";
        messageBox.style.display = "block";
    }
});

const googleLoginBtn = document.getElementById('google-login-btn');
if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', async () => {
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            // Login successful
            messageBox.textContent = "Google Login successful! Redirecting...";
            messageBox.className = "message success";
            messageBox.style.display = "block";
            
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1500);
        } catch (error) {
            console.error("Google Login Error:", error);
            messageBox.textContent = `Error: ${error.message}`;
            messageBox.className = "message error";
            messageBox.style.display = "block";
        }
    });
}

const forgotPasswordLink = document.getElementById('forgot-password-link');
if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', async (e) => {
        e.preventDefault();
        const email = emailInput.value;
        if (!email) {
            messageBox.textContent = "Please enter your email address in the box first to reset your password.";
            messageBox.className = "message error";
            messageBox.style.display = "block";
            return;
        }

        try {
            await sendPasswordResetEmail(auth, email);
            messageBox.textContent = "Password reset email sent! Check your inbox to set a manual password.";
            messageBox.className = "message success";
            messageBox.style.display = "block";
        } catch (error) {
            console.error("Password Reset Error:", error);
            messageBox.textContent = `Error: ${error.message}`;
            messageBox.className = "message error";
            messageBox.style.display = "block";
        }
    });
}
