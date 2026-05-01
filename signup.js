import { auth } from './firebase-config.js';
import { createUserWithEmailAndPassword, sendEmailVerification, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

const signupForm = document.getElementById('signup-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const messageBox = document.getElementById('message-box');

// Optional: If user is already logged in, redirect them to home
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = 'home.html';
    }
});

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (password !== confirmPassword) {
        messageBox.textContent = "Passwords do not match. Please try again.";
        messageBox.className = "message error";
        messageBox.style.display = "block";
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // Signup successful message
        messageBox.textContent = "Account created successfully! Redirecting...";
        messageBox.className = "message success";
        messageBox.style.display = "block";
        
        // Wait briefly before redirecting to home page
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 1500); 
    } catch (error) {
        console.error("Signup Error:", error);
        
        // Handle common errors with friendly messages
        let errorMessage = `Error: ${error.message}`;
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = "This email is already in use. Try signing in.";
        } else if (error.code === 'auth/weak-password') {
            errorMessage = "Password should be at least 6 characters.";
        }
        
        messageBox.textContent = errorMessage;
        messageBox.className = "message error";
        messageBox.style.display = "block";
    }
});
