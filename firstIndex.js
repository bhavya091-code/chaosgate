
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Show / Hide password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Demo form validation
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Open ChaosGate website
    window.location.href = "index.html";

});

// Forgot password demo
document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();
        message.textContent =
            "Please contact your bank's official support.";

    });
