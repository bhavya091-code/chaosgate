
// Get HTML elements

const loginForm = document.getElementById("loginForm");

const username = document.getElementById("username");

const password = document.getElementById("password");

const message = document.getElementById("message");

const togglePassword = document.getElementById("togglePassword");

const forgotPassword = document.getElementById("forgotPassword");


// Show or hide password

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.textContent = "HIDE";

    } else {

        password.type = "password";

        togglePassword.textContent = "SHOW";

    }

});


// Handle login

loginForm.addEventListener("submit", function (event) {

    // Prevent page from refreshing

    event.preventDefault();

    const enteredUsername = username.value.trim();

    const enteredPassword = password.value;

    // Clear previous message styles

    message.className = "message";


    // Demo credentials only

    if (
        enteredUsername === "admin" &&
        enteredPassword === "hell123"
    ) {

        message.textContent =
            "🎉 Congratulations! You survived LOGIN HELL!";

        message.classList.add("success");

    } else {

        message.textContent =
            "💀 WRONG! Even the ghosts know better passwords.";

        message.classList.add("error");

    }

});


// Forgot password interaction

forgotPassword.addEventListener("click", function (event) {

    event.preventDefault();

    message.className = "message error";

    message.textContent =
        "😂 Your password has escaped. We cannot help you.";

});

// =====================================
// PHASE 2: ADVERTISEMENT EXPLOSION
// =====================================

// Get advertisement container

const adLayer = document.getElementById("adLayer");


// Fake advertisements

const advertisements = [
    {
        title: "🔥 YOU WON NOTHING!",
        description: "Congratulations! You have won 0 rupees.",
        button: "CLAIM NOTHING"
    },
    {
        title: "💀 PASSWORD INSURANCE",
        description: "Protect your password from imaginary ghosts.",
        button: "PROTECT NOW"
    },
    {
        title: "🚨 URGENT OFFER",
        description: "Buy 500 invisible products today!",
        button: "BUY AIR"
    },
    {
        title: "🐍 SNAKE PREMIUM",
        description: "Your computer needs 700 more snakes.",
        button: "GET SNAKES"
    },
    {
        title: "🎁 FREE NOTHING",
        description: "Pay attention to receive absolutely nothing.",
        button: "GET NOTHING"
    }
];


// Function to create advertisements

function createAdvertisement() {

    // Maximum 3 ads at a time

    if (adLayer.children.length >= 3) {
        return;
    }

    // Select a random advertisement

    const ad = advertisements[
        Math.floor(Math.random() * advertisements.length)
    ];

    // Create advertisement element

    const adBox = document.createElement("div");

    adBox.className = "ad-popup";

    // Random position

    const positions = [
        { top: "8%", left: "2%" },
        { top: "12%", right: "2%" },
        { bottom: "8%", right: "2%" },
        { top: "40%", left: "2%" },
        { bottom: "25%", left: "2%" }
    ];

    const position =
        positions[Math.floor(Math.random() * positions.length)];

    Object.assign(adBox.style, position);

    // Add advertisement content

    adBox.innerHTML = `
        <button class="close-ad" aria-label="Close advertisement">✕</button>
        <h3>${ad.title}</h3>
        <p>${ad.description}</p>
        <button class="ad-action">${ad.button}</button>
    `;

    // Close advertisement

    adBox.querySelector(".close-ad").addEventListener("click", () => {
        adBox.remove();
    });

    // Fake advertisement action

    adBox.querySelector(".ad-action").addEventListener("click", () => {
        alert("💀 Congratulations! You wasted another click!");
    });

    // Add advertisement to website

    adLayer.appendChild(adBox);
}


// Create first advertisement after 2 seconds

setTimeout(createAdvertisement, 2000);


// Create more advertisements every 7 seconds

setInterval(createAdvertisement, 7000);


// =====================================
// USELESS STATISTICS
// =====================================

const visitors = document.getElementById("visitors");

const clicks = document.getElementById("clicks");

const happiness = document.getElementById("happiness");

let clickCount = 0;


// Fake visitor counter

setInterval(() => {

    const fakeVisitors = Math.floor(
        Math.random() * 999999
    );

    visitors.textContent = fakeVisitors.toLocaleString();

}, 3000);


// Count clicks anywhere on the page

document.addEventListener("click", function () {

    clickCount++;

    clicks.textContent = clickCount;

    // Happiness keeps decreasing

    const happinessValue = Math.max(
        0,
        100 - clickCount * 3
    );

    happiness.textContent = happinessValue + "%";

});


// =====================================
// RANDOM NOTIFICATIONS
// =====================================

const notification = document.getElementById("notification");

const notificationText = document.getElementById("notificationText");

const closeNotification = document.getElementById("closeNotification");


const notifications = [
    "💀 Why are you still here?",
    "🚨 Your mouse has been reported.",
    "🐍 A snake is thinking about joining you.",
    "😂 You have wasted another 10 seconds.",
    "⚠ System detected excessive happiness.",
    "📢 Congratulations! You did absolutely nothing!"
];


// Display notification

function showNotification() {

    const randomMessage = notifications[
        Math.floor(Math.random() * notifications.length)
    ];

    notificationText.textContent = randomMessage;

    notification.style.display = "block";

}


// Close notification

closeNotification.addEventListener("click", function () {

    notification.style.display = "none";

});


// Random notifications every 12 seconds

setInterval(showNotification, 12000);

// =====================================
// PHASE 3: SNAKE ATTACK
// =====================================

const snakeArena = document.getElementById("snakeArena");


// Create crawling snakes

function createSnakes() {

    // Don't create unlimited snakes

    if (snakeArena.children.length >= 3) {
        return;
    }

    const snake = document.createElement("div");

    snake.className = "snake";

    snake.textContent = "🐍";

    snakeArena.appendChild(snake);

    // Remove snake after animation

    setTimeout(() => {

        snake.remove();

    }, 8500);

}


// Start snake invasion

setInterval(createSnakes, 3000);


// =====================================
// MOVING LOGIN BUTTON
// =====================================

const loginButton = document.querySelector(".login-btn");

loginButton.addEventListener("mouseenter", function () {

    const x = Math.random() * 50 - 25;

    const y = Math.random() * 30 - 15;

    loginButton.style.transform =
        `translate(${x}px, ${y}px)`;

});

loginButton.addEventListener("mouseleave", function () {

    loginButton.style.transform = "translate(0, 0)";

});


// =====================================
// FAKE LOADING SYSTEM
// =====================================

const loadingBox = document.getElementById("loadingBox");

const loadingText = document.getElementById("loadingText");

const progressBar = document.getElementById("progressBar");

const progressNumber = document.getElementById("progressNumber");


// Ridiculous loading messages

const loadingMessages = [
    "Contacting the ghost server...",
    "Searching for your missing password...",
    "Asking snakes for permission...",
    "Installing unnecessary updates...",
    "Confusing the login system...",
    "Almost there... maybe."
];


// Loading sequence

const progressSequence = [
    10, 25, 18, 42, 35,
    65, 48, 82, 70, 95, 100
];


// Run fake loading when user submits

loginForm.addEventListener("submit", function () {

    // Stop previous loading sequence if running

    if (window.hellLoadingTimer) {
        clearInterval(window.hellLoadingTimer);
    }

    loadingBox.style.display = "block";

    loginButton.disabled = true;

    loginButton.textContent = "PLEASE WAIT...";

    progressBar.style.width = "0%";

    progressNumber.textContent = "0%";

    let step = 0;

    loadingText.textContent =
        loadingMessages[0];


    window.hellLoadingTimer = setInterval(function () {

        const progress = progressSequence[step];

        progressBar.style.width = progress + "%";

        progressNumber.textContent = progress + "%";

        loadingText.textContent =
            loadingMessages[
                Math.floor(Math.random() * loadingMessages.length)
            ];

        step++;

        // Finish loading

        if (step >= progressSequence.length) {

            clearInterval(window.hellLoadingTimer);

            loginButton.disabled = false;

            loginButton.textContent = "TRY AGAIN?";

            loadingText.textContent =
                "💀 SERVER CONFUSED. PLEASE TRY AGAIN.";

        }

    }, 650);

});
