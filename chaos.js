// CHAOSGATE - COMPLETE CHAOS FEATURES
(() => {
    "use strict";

    const chaosLayer = document.getElementById("chaosLayer") ||
        document.body.appendChild(Object.assign(document.createElement("div"), { id: "chaosLayer" }));

    chaosLayer.innerHTML = `
        <button id="chaos-chat-toggle" class="chaos-chat-toggle">🤖 NEED HELP?</button>
        <div id="chaos-chat-window" class="chaos-chat-window">
            <div class="chaos-chat-header">
                <span>HELLBOT AI 🤖</span>
                <button id="chaos-chat-close">✕</button>
            </div>
            <div id="chaos-chat-messages" class="chaos-chat-messages">
                <div class="chaos-bot-message">Hello, human. I am HellBot. I am 100% unqualified to help you.</div>
            </div>
            <form id="chaos-chat-form" class="chaos-chat-form">
                <input id="chaos-chat-input" placeholder="Ask your useless question..." autocomplete="off" required>
                <button type="submit">SEND</button>
            </form>
        </div>

        <button class="chaos-crash-button">⚠️ CHECK SYSTEM HEALTH</button>
        <div class="chaos-crash-screen">
            <div class="chaos-crash-content">
                <h1>💀 FATAL ERROR</h1>
                <h2>YOUR LOGIN HAS DESTROYED OUR SYSTEM.</h2>
                <p id="chaos-crash-status">Contacting emergency hamsters...</p>
                <div class="chaos-crash-track"><div id="chaos-crash-progress"></div></div>
                <p id="chaos-crash-percent">0%</p>
            </div>
        </div>

        <div class="chaos-warning-container"></div>

        <button class="chaos-confirm-trigger">🤔 QUESTION YOUR EXISTENCE</button>
        <div class="chaos-confirm-overlay">
            <div class="chaos-confirm-box">
                <h2>⚠️ IMPORTANT DECISION</h2>
                <p id="chaos-confirm-question"></p>
                <div class="chaos-confirm-buttons">
                    <button id="chaos-confirm-yes">YES, OBVIOUSLY</button>
                    <button id="chaos-confirm-no">NO, MAYBE</button>
                </div>
                <p id="chaos-confirm-response"></p>
            </div>
        </div>

        <button class="chaos-boss-trigger">👹 SUMMON FINAL BOSS</button>
        <div class="chaos-boss-screen">
            <div class="chaos-boss-box">
                <h1>👹 FINAL BOSS</h1>
                <h2>THE GREAT HUMANITY TEST</h2>
                <p id="chaos-boss-question"></p>
                <div id="chaos-boss-options"></div>
                <p id="chaos-boss-feedback"></p>
                <p id="chaos-boss-score">Questions: 0 / 3</p>
            </div>
        </div>

        <div class="chaos-ending-screen">
            <div class="chaos-ending-box">
                <div class="chaos-ending-icon">🏆</div>
                <h1>CONGRATULATIONS!</h1>
                <h2>YOU HAVE SUCCESSFULLY LOGGED IN.</h2>
                <p>After 47 attempts, 19 verifications and questionable decisions...</p>
                <h3>YOUR ACCOUNT HAS BEEN CREATED!</h3>
                <p class="chaos-ending-small">Just kidding. We don't actually have an account system.</p>
                <button id="chaos-ending-restart">EXPERIENCE THIS NIGHTMARE AGAIN</button>
            </div>
        </div>
    `;

    const $ = (selector) => chaosLayer.querySelector(selector);
    const chatToggle = $("#chaos-chat-toggle");
    const chatWindow = $("#chaos-chat-window");
    const chatForm = $("#chaos-chat-form");
    const chatInput = $("#chaos-chat-input");
    const chatMessages = $("#chaos-chat-messages");
    const crashButton = $(".chaos-crash-button");
    const crashScreen = $(".chaos-crash-screen");
    const crashStatus = $("#chaos-crash-status");
    const crashProgress = $("#chaos-crash-progress");
    const crashPercent = $("#chaos-crash-percent");
    const warningContainer = $(".chaos-warning-container");
    const confirmButton = $(".chaos-confirm-trigger");
    const confirmPopup = $(".chaos-confirm-overlay");
    const bossButton = $(".chaos-boss-trigger");
    const bossScreen = $(".chaos-boss-screen");
    const endingScreen = $(".chaos-ending-screen");

    const botReplies = [
        "Have you tried turning your problem off and on again?",
        "Interesting. Unfortunately, I don't care.",
        "Processing... just kidding. I did nothing.",
        "Your question has been forwarded to absolutely nobody.",
        "ERROR 404: Helpful advice not found.",
        "I would help you, but my intelligence is currently on vacation.",
        "Have you considered giving up? Respectfully.",
        "That's a YOU problem. 🤖",
        "My calculations indicate that you should leave.",
        "Excellent question. Wrong chatbot."
    ];

    function addMessage(message, className) {
        const node = document.createElement("div");
        node.className = className;
        node.textContent = message;
        chatMessages.appendChild(node);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatToggle.addEventListener("click", () => {
        chatWindow.style.display = "flex";
        chatToggle.style.display = "none";
    });

    $("#chaos-chat-close").addEventListener("click", () => {
        chatWindow.style.display = "none";
        chatToggle.style.display = "block";
    });

    chatForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = chatInput.value.trim();
        if (!value) return;
        addMessage(value, "chaos-user-message");
        setTimeout(() => addMessage(
            botReplies[Math.floor(Math.random() * botReplies.length)],
            "chaos-bot-message"
        ), 600);
        chatInput.value = "";
    });

    // Fake system crash
    let crashTimer = null;
    const recoveryMessages = [
        "Searching for missing pixels...",
        "Negotiating with the keyboard...",
        "Apologising to the server...",
        "Asking the snakes for help...",
        "Installing absolutely nothing...",
        "Almost recovered. Probably."
    ];

    crashButton.addEventListener("click", () => {
        crashScreen.style.display = "flex";
        crashButton.style.display = "none";
        let progress = 0;
        crashProgress.style.width = "0%";
        crashPercent.textContent = "0%";
        crashStatus.textContent = "SYSTEM COLLAPSE DETECTED.";
        clearInterval(crashTimer);

        const oldRecovery = crashScreen.querySelector(".chaos-recovery-button");
        if (oldRecovery) oldRecovery.remove();

        crashTimer = setInterval(() => {
            progress = Math.min(100, progress + Math.floor(Math.random() * 12) + 3);
            crashProgress.style.width = progress + "%";
            crashPercent.textContent = progress + "%";
            crashStatus.textContent = recoveryMessages[
                Math.floor(Math.random() * recoveryMessages.length)
            ];

            if (progress >= 100) {
                clearInterval(crashTimer);
                crashStatus.textContent = "🎉 SYSTEM RECOVERED! NOTHING WAS FIXED.";
                const recovery = document.createElement("button");
                recovery.className = "chaos-recovery-button";
                recovery.textContent = "RETURN TO YOUR NIGHTMARE";
                $(".chaos-crash-content").appendChild(recovery);
                recovery.addEventListener("click", () => {
                    crashScreen.style.display = "none";
                    crashButton.style.display = "block";
                    recovery.remove();
                });
            }
        }, 450);
    });

    // Random warnings
    const warnings = [
        ["🚨 SECURITY ALERT", "Your mouse has been behaving suspiciously."],
        ["💀 PASSWORD WARNING", "Your password has been reported to HR."],
        ["⚠️ SYSTEM NOTICE", "Excessive happiness detected. This is not permitted."],
        ["🐍 UNEXPECTED VISITOR", "A snake has requested administrator access."],
        ["📢 IMPORTANT", "You have been selected for absolutely nothing."],
        ["🤖 AI WARNING", "HellBot has started judging your decisions."]
    ];

    let warningTimer = null;

    function showWarning() {
        if (warningContainer.children.length >= 2) return;
        const [title, message] = warnings[Math.floor(Math.random() * warnings.length)];
        const box = document.createElement("div");
        box.className = "chaos-warning-box";
        box.innerHTML = `
            <div class="chaos-warning-heading">
                <span></span><button class="chaos-warning-close">✕</button>
            </div>
            <p></p>
            <button class="chaos-warning-action">ACKNOWLEDGE (UNFORTUNATELY)</button>
        `;
        box.querySelector("span").textContent = title;
        box.querySelector("p").textContent = message;
        warningContainer.appendChild(box);
        box.querySelector(".chaos-warning-close").addEventListener("click", () => box.remove());
        box.querySelector(".chaos-warning-action").addEventListener("click", () => {
            box.querySelector("p").textContent =
                "Acknowledgement rejected. You must acknowledge again.";
        });
    }

    window.startChaosWarnings = function () {
        if (warningTimer) return;
        showWarning();
        warningTimer = setInterval(showWarning, 9000);
    };

    window.stopChaosWarnings = function () {
        clearInterval(warningTimer);
        warningTimer = null;
        warningContainer.innerHTML = "";
    };

    // Unexpected confirmations
    const questions = [
        "Are you sure you want to continue existing?",
        "Do you confirm that you are a human?",
        "Are you sure you are sure?",
        "Do you accept that this website is your problem?",
        "Would you like to waste another 10 minutes?",
        "Do you understand that we understand nothing?"
    ];

    confirmButton.addEventListener("click", () => {
        confirmPopup.style.display = "flex";
        $("#chaos-confirm-question").textContent =
            questions[Math.floor(Math.random() * questions.length)];
        $("#chaos-confirm-response").textContent = "";
    });

    $("#chaos-confirm-yes").addEventListener("click", () => {
        $("#chaos-confirm-response").textContent =
            "Wrong decision. Please reconsider your decision.";
    });

    $("#chaos-confirm-no").addEventListener("click", () => {
        $("#chaos-confirm-response").textContent =
            "Incorrect. You should have selected YES.";
    });

    // Final boss
    const bossQuestions = [
        { question: "What is 2 + 2?", options: ["4", "22", "Fish"], answer: "Fish" },
        { question: "What is the colour of an invisible object?", options: ["Red", "Blue", "Invisible"], answer: "Invisible" },
        { question: "What is the most important thing in LOGIN HELL?", options: ["User happiness", "Unnecessary verification", "Common sense"], answer: "Unnecessary verification" }
    ];
    let bossIndex = 0;

    function showBossQuestion() {
        const q = bossQuestions[bossIndex];
        $("#chaos-boss-question").textContent = q.question;
        $("#chaos-boss-feedback").textContent = "";
        $("#chaos-boss-score").textContent = `Questions: ${bossIndex} / 3`;
        const options = $("#chaos-boss-options");
        options.innerHTML = "";

        q.options.forEach((option) => {
            const button = document.createElement("button");
            button.className = "chaos-boss-option";
            button.textContent = option;
            button.addEventListener("click", () => {
                if (option !== q.answer) {
                    $("#chaos-boss-feedback").textContent =
                        "💀 WRONG. Even the system is disappointed.";
                    return;
                }

                bossIndex++;
                if (bossIndex === bossQuestions.length) {
                    $("#chaos-boss-question").textContent =
                        "🎉 YOU DEFEATED THE FINAL BOSS!";
                    $("#chaos-boss-score").textContent = "3 / 3 COMPLETED";
                    options.innerHTML = `<button id="chaos-boss-finish">CLAIM YOUR USELESS VICTORY</button>`;
                    $("#chaos-boss-finish").addEventListener("click", () => {
                        bossScreen.style.display = "none";
                        window.finishChaos();
                    });
                } else {
                    showBossQuestion();
                    $("#chaos-boss-feedback").textContent =
                        "Correct! Unfortunately, there is another question.";
                }
            });
            options.appendChild(button);
        });
    }

    bossButton.addEventListener("click", () => {
        bossScreen.style.display = "flex";
        bossButton.style.display = "none";
        bossIndex = 0;
        showBossQuestion();
    });

    // Ending / restart
    window.finishChaos = function () {
        window.stopChaosWarnings();
        clearInterval(crashTimer);

        [
            chatToggle, chatWindow, crashButton, crashScreen,
            confirmButton, confirmPopup, bossButton, bossScreen
        ].forEach((element) => element.style.display = "none");

        endingScreen.style.display = "flex";
    };

    $("#chaos-ending-restart").addEventListener("click", () => location.reload());

    // Start all chaos features only when verification calls this function.
    window.startChaos = function () {
        chatToggle.style.display = "block";
        crashButton.style.display = "block";
        confirmButton.style.display = "block";
        bossButton.style.display = "block";
        window.startChaosWarnings();
    };

    // Initial hidden state
    [
        chatToggle, chatWindow, crashButton, crashScreen,
        confirmButton, confirmPopup, bossButton, bossScreen, endingScreen
    ].forEach((element) => element.style.display = "none");

})();



// ===================================
// CHAOSGATE BACK BUTTON INTERCEPTION
// ===================================

const backWarning = document.getElementById("backWarning");
const stayBtn = document.getElementById("stayBtn");
const leaveBtn = document.getElementById("leaveBtn");

let warningShown = false;

// Create a history entry for the demo
history.pushState({ chaosgate: true }, "", location.href);

// Detect browser back button
window.addEventListener("popstate", function () {

    if (warningShown) return;

    warningShown = true;

    backWarning.classList.add("active");

});

// Stay button
stayBtn.addEventListener("click", function () {

    backWarning.classList.remove("active");

    // Restore the history entry
    history.pushState({ chaosgate: true }, "", location.href);

    warningShown = false;

});

leaveBtn.addEventListener("click", function () {

    document.getElementById("emotionalMessage").textContent =
        "Wait... Don't give up on us! Are you sure you want to leave?";

    leaveBtn.textContent = "I REALLY WANT TO LEAVE";

    stayBtn.textContent = "Okay, I'll Stay ❤️";

});
