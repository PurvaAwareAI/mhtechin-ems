
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("errorMessage");
    const togglePassword = document.getElementById("togglePassword");

    // Demo credentials
    const demoEmail = "purvaaware678@gmail.com";
    const demoPassword = "purva";

    // Show or hide password
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Hide";
            togglePassword.setAttribute("aria-label", "Hide password");
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Show";
            togglePassword.setAttribute("aria-label", "Show password");
        }

    });

    // Clear error when user starts correcting the fields
    emailInput.addEventListener("input", function () {
        errorMessage.textContent = "";
    });

    passwordInput.addEventListener("input", function () {
        errorMessage.textContent = "";
    });

    // Handle login
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const enteredEmail = emailInput.value.trim().toLowerCase();
        const enteredPassword = passwordInput.value;

        if (
            enteredEmail === demoEmail &&
            enteredPassword === demoPassword
        ) {

            // Store a temporary demo login session
            sessionStorage.setItem("emsLoggedIn", "true");

            // Open employee dashboard
            window.location.href = "index.html";

        } else {

            errorMessage.textContent =
                "Incorrect email or password. Please try again.";

        }

    });

});
