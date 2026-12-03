
// ======================================
// CHAOSGATE - FAKE AI CHATBOT
// ======================================

(function () {

    let chaosLayer = document.getElementById("chaosLayer");

    if (!chaosLayer) {
        chaosLayer = document.createElement("div");
        chaosLayer.id = "chaosLayer";
        document.body.appendChild(chaosLayer);
    }

    chaosLayer.innerHTML = `
        <button id="chaos-chat-toggle" class="chaos-chat-toggle">
            🤖 NEED HELP?
        </button>

        <div id="chaos-chat-window" class="chaos-chat-window">
            <div class="chaos-chat-header">
                <span>HELLBOT AI 🤖</span>
                <button id="chaos-chat-close">✕</button>
            </div>

            <div id="chaos-chat-messages" class="chaos-chat-messages">
                <div class="chaos-bot-message">
                    Hello, human. I am HellBot.
                    I am 100% unqualified to help you.
                </div>
            </div>

            <form id="chaos-chat-form" class="chaos-chat-form">
                <input id="chaos-chat-input" type="text"
                    placeholder="Ask your useless question..."
                    autocomplete="off" required>
                <button type="submit">SEND</button>
            </form>
        </div>
    `;

    const chatToggle = document.getElementById("chaos-chat-toggle");
    const chatWindow = document.getElementById("chaos-chat-window");
    const chatClose = document.getElementById("chaos-chat-close");
    const chatForm = document.getElementById("chaos-chat-form");
    const chatInput = document.getElementById("chaos-chat-input");
    const chatMessages = document.getElementById("chaos-chat-messages");

    chatToggle.addEventListener("click", function () {
        chatWindow.style.display = "flex";
        chatToggle.style.display = "none";
    });

    chatClose.addEventListener("click", function () {
        chatWindow.style.display = "none";
        chatToggle.style.display = "block";
    });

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

    function addMessage(text, className) {
        const message = document.createElement("div");
        message.className = className;
        message.textContent = text;
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const userText = chatInput.value.trim();
        if (userText === "") return;

        addMessage(userText, "chaos-user-message");

        const randomReply = botReplies[
            Math.floor(Math.random() * botReplies.length)
        ];

        setTimeout(function () {
            addMessage(randomReply, "chaos-bot-message");
        }, 600);

        chatInput.value = "";
    });

    window.startChaos = function () {
    chatToggle.style.display = "block";
    crashButton.style.display = "block";
    chaosConfirmButton.style.display = "block";
    bossButton.style.display = "block";

    window.startChaosWarnings();
};

    // ======================================
    // FEATURE 2: FAKE SYSTEM CRASH
    // ======================================

    const crashButton = document.createElement("button");
    crashButton.className = "chaos-crash-button";
    crashButton.textContent = "⚠️ CHECK SYSTEM HEALTH";
    chaosLayer.appendChild(crashButton);

    const crashScreen = document.createElement("div");
    crashScreen.className = "chaos-crash-screen";

    crashScreen.innerHTML = `
        <div class="chaos-crash-content">
            <h1>💀 FATAL ERROR</h1>
            <h2>YOUR LOGIN HAS DESTROYED OUR SYSTEM.</h2>
            <p id="chaos-crash-status">Contacting emergency hamsters...</p>
            <div class="chaos-crash-track">
                <div id="chaos-crash-progress"></div>
            </div>
            <p id="chaos-crash-percent">0%</p>
        </div>
    `;

    chaosLayer.appendChild(crashScreen);

    const crashStatus = crashScreen.querySelector("#chaos-crash-status");
    const crashProgress = crashScreen.querySelector("#chaos-crash-progress");
    const crashPercent = crashScreen.querySelector("#chaos-crash-percent");

    const recoveryMessages = [
        "Searching for missing pixels...",
        "Negotiating with the keyboard...",
        "Apologising to the server...",
        "Asking the snakes for help...",
        "Installing absolutely nothing...",
        "Almost recovered. Probably."
    ];

    let crashTimer;

    crashButton.addEventListener("click", function () {
        crashScreen.style.display = "flex";
        crashButton.style.display = "none";

        let progress = 0;
        crashProgress.style.width = "0%";
        crashPercent.textContent = "0%";
        crashStatus.textContent = "SYSTEM COLLAPSE DETECTED.";

        clearInterval(crashTimer);

        crashTimer = setInterval(function () {
            progress += Math.floor(Math.random() * 12) + 3;

            if (progress > 100) progress = 100;

            crashProgress.style.width = progress + "%";
            crashPercent.textContent = progress + "%";

            crashStatus.textContent = recoveryMessages[
                Math.floor(Math.random() * recoveryMessages.length)
            ];

            if (progress >= 100) {
                clearInterval(crashTimer);

                crashStatus.textContent =
                    "🎉 SYSTEM RECOVERED! NOTHING WAS FIXED.";

                crashPercent.textContent = "100%";

                const recoveryButton = document.createElement("button");
                recoveryButton.className = "chaos-recovery-button";
                recoveryButton.textContent = "RETURN TO YOUR NIGHTMARE";

                crashScreen.querySelector(".chaos-crash-content")
                    .appendChild(recoveryButton);

                recoveryButton.addEventListener("click", function () {
                    crashScreen.style.display = "none";
                    crashButton.style.display = "block";
                    recoveryButton.remove();
                });
            }
        }, 450);
    });

    // ======================================
    // FEATURE 3: RANDOM SYSTEM WARNINGS
    // ======================================

    const chaosWarnings = [
        {
            title: "🚨 SECURITY ALERT",
            message: "Your mouse has been behaving suspiciously."
        },
        {
            title: "💀 PASSWORD WARNING",
            message: "Your password has been reported to HR."
        },
        {
            title: "⚠️ SYSTEM NOTICE",
            message: "Excessive happiness detected. This is not permitted."
        },
        {
            title: "🐍 UNEXPECTED VISITOR",
            message: "A snake has requested administrator access."
        },
        {
            title: "📢 IMPORTANT",
            message: "You have been selected for absolutely nothing."
        },
        {
            title: "🤖 AI WARNING",
            message: "HellBot has started judging your decisions."
        }
    ];

    const warningContainer = document.createElement("div");
    warningContainer.className = "chaos-warning-container";
    chaosLayer.appendChild(warningContainer);

    function showChaosWarning() {
        if (warningContainer.children.length >= 2) return;

        const warning = chaosWarnings[
            Math.floor(Math.random() * chaosWarnings.length)
        ];

        const warningBox = document.createElement("div");
        warningBox.className = "chaos-warning-box";

        warningBox.innerHTML = `
            <div class="chaos-warning-heading">
                <span>${warning.title}</span>
                <button class="chaos-warning-close">✕</button>
            </div>
            <p>${warning.message}</p>
            <button class="chaos-warning-action">
                ACKNOWLEDGE (UNFORTUNATELY)
            </button>
        `;

        warningContainer.appendChild(warningBox);

        warningBox.querySelector(".chaos-warning-close")
            .addEventListener("click", function () {
                warningBox.remove();
            });

        warningBox.querySelector(".chaos-warning-action")
            .addEventListener("click", function () {
                warningBox.querySelector("p").textContent =
                    "Acknowledgement rejected. You must acknowledge again.";
            });
    }

    let chaosWarningTimer;

    window.startChaosWarnings = function () {
        if (chaosWarningTimer) return;
        showChaosWarning();
        chaosWarningTimer = setInterval(showChaosWarning, 9000);
    };

    window.stopChaosWarnings = function () {
        clearInterval(chaosWarningTimer);
        chaosWarningTimer = null;
        warningContainer.innerHTML = "";
    };

// ======================================
// FEATURE 4: UNEXPECTED CONFIRMATIONS
// ======================================

const chaosConfirmButton = document.createElement("button");
chaosConfirmButton.className = "chaos-confirm-trigger";
chaosConfirmButton.textContent = "🤔 QUESTION YOUR EXISTENCE";
chaosLayer.appendChild(chaosConfirmButton);

const chaosConfirmPopup = document.createElement("div");
chaosConfirmPopup.className = "chaos-confirm-overlay";

chaosConfirmPopup.innerHTML = `
    <div class="chaos-confirm-box">
        <h2>⚠️ IMPORTANT DECISION</h2>
        <p id="chaos-confirm-question">
            Are you absolutely sure you want to continue?
        </p>
        <div class="chaos-confirm-buttons">
            <button id="chaos-confirm-yes">YES, OBVIOUSLY</button>
            <button id="chaos-confirm-no">NO, MAYBE</button>
        </div>
        <p id="chaos-confirm-response"></p>
    </div>
`;

chaosLayer.appendChild(chaosConfirmPopup);

const chaosConfirmQuestion =
    chaosConfirmPopup.querySelector("#chaos-confirm-question");
const chaosConfirmResponse =
    chaosConfirmPopup.querySelector("#chaos-confirm-response");

const chaosQuestions = [
    "Are you sure you want to continue existing?",
    "Do you confirm that you are a human?",
    "Are you sure you are sure?",
    "Do you accept that this website is your problem?",
    "Would you like to waste another 10 minutes?",
    "Do you understand that we understand nothing?"
];

chaosConfirmButton.addEventListener("click", function () {
    chaosConfirmPopup.style.display = "flex";

    chaosConfirmQuestion.textContent =
        chaosQuestions[Math.floor(Math.random() * chaosQuestions.length)];

    chaosConfirmResponse.textContent = "";
});

chaosConfirmPopup.querySelector("#chaos-confirm-yes")
    .addEventListener("click", function () {
        chaosConfirmResponse.textContent =
            "Wrong decision. Please reconsider your decision.";
    });

chaosConfirmPopup.querySelector("#chaos-confirm-no")
    .addEventListener("click", function () {
        chaosConfirmResponse.textContent =
            "Incorrect. You should have selected YES.";
    });


// ======================================
// FEATURE 5: FINAL BOSS
// ======================================

const bossButton = document.createElement("button");
bossButton.className = "chaos-boss-trigger";
bossButton.textContent = "👹 SUMMON FINAL BOSS";
chaosLayer.appendChild(bossButton);

const bossScreen = document.createElement("div");
bossScreen.className = "chaos-boss-screen";

bossScreen.innerHTML = `
    <div class="chaos-boss-box">
        <h1>👹 FINAL BOSS</h1>
        <h2>THE GREAT HUMANITY TEST</h2>
        <p id="chaos-boss-question"></p>
        <div id="chaos-boss-options"></div>
        <p id="chaos-boss-feedback"></p>
        <p id="chaos-boss-score">Questions: 0 / 3</p>
    </div>
`;

chaosLayer.appendChild(bossScreen);

const bossQuestions = [
    {
        question: "What is 2 + 2?",
        options: ["4", "22", "Fish"],
        answer: "Fish"
    },
    {
        question: "What is the colour of an invisible object?",
        options: ["Red", "Blue", "Invisible"],
        answer: "Invisible"
    },
    {
        question: "What is the most important thing in LOGIN HELL?",
        options: ["User happiness", "Unnecessary verification", "Common sense"],
        answer: "Unnecessary verification"
    }
];

let bossQuestionIndex = 0;

bossButton.addEventListener("click", function () {
    bossScreen.style.display = "flex";
    bossButton.style.display = "none";
    bossQuestionIndex = 0;
    showBossQuestion();
});

function showBossQuestion() {
    const currentQuestion = bossQuestions[bossQuestionIndex];

    const questionElement =
        bossScreen.querySelector("#chaos-boss-question");
    const optionsElement =
        bossScreen.querySelector("#chaos-boss-options");
    const feedbackElement =
        bossScreen.querySelector("#chaos-boss-feedback");
    const scoreElement =
        bossScreen.querySelector("#chaos-boss-score");

    questionElement.textContent = currentQuestion.question;
    feedbackElement.textContent = "";
    scoreElement.textContent =
        "Questions: " + bossQuestionIndex + " / 3";

    optionsElement.innerHTML = "";

    currentQuestion.options.forEach(function (option) {
        const optionButton = document.createElement("button");
        optionButton.className = "chaos-boss-option";
        optionButton.textContent = option;

        optionButton.addEventListener("click", function () {
            if (option === currentQuestion.answer) {
                bossQuestionIndex++;

                if (bossQuestionIndex >= bossQuestions.length) {
                    questionElement.textContent =
                        "🎉 YOU DEFEATED THE FINAL BOSS!";

                    optionsElement.innerHTML = `
                        <button id="chaos-boss-finish">
                            CLAIM YOUR USELESS VICTORY
                        </button>
                    `;

                    scoreElement.textContent = "3 / 3 COMPLETED";

                    optionsElement.querySelector("#chaos-boss-finish")
                        .addEventListener("click", function () {
                            window.finishChaos();
                        });

                } else {
                    feedbackElement.textContent =
                        "Correct! Unfortunately, there is another question.";
                    showBossQuestion();
                }

            } else {
                feedbackElement.textContent =
                    "💀 WRONG. Even the system is disappointed.";
            }
        });

        optionsElement.appendChild(optionButton);
    });
}


// ======================================
// FEATURE 6: FAKE SUCCESS SCREEN
// ======================================

const endingScreen = document.createElement("div");
endingScreen.className = "chaos-ending-screen";

endingScreen.innerHTML = `
    <div class="chaos-ending-box">
        <div class="chaos-ending-icon">🏆</div>
        <h1>CONGRATULATIONS!</h1>
        <h2>YOU HAVE SUCCESSFULLY LOGGED IN.</h2>
        <p>After 47 attempts, 19 verifications and questionable decisions...</p>
        <h3>YOUR ACCOUNT HAS BEEN CREATED!</h3>
        <p class="chaos-ending-small">
            Just kidding. We don't actually have an account system.
        </p>
        <button id="chaos-ending-restart">
            EXPERIENCE THIS NIGHTMARE AGAIN
        </button>
    </div>
`;

chaosLayer.appendChild(endingScreen);

window.finishChaos = function () {
    window.stopChaosWarnings();

    clearInterval(crashTimer);

    document.querySelectorAll(
        ".chaos-chat-toggle, .chaos-chat-window, " +
        ".chaos-crash-button, .chaos-crash-screen, " +
        ".chaos-confirm-trigger, .chaos-confirm-overlay, " +
        ".chaos-boss-trigger, .chaos-boss-screen"
    ).forEach(function (element) {
        element.style.display = "none";
    });

    endingScreen.style.display = "flex";
};

endingScreen.querySelector("#chaos-ending-restart")
    .addEventListener("click", function () {
        location.reload();
    });
// Hide chaos features until verification is complete

chatToggle.style.display = "none";
crashButton.style.display = "none";
chaosConfirmButton.style.display = "none";
bossButton.style.display = "none";
chatWindow.style.display = "none";
chaosConfirmPopup.style.display = "none";
bossScreen.style.display = "none";
crashScreen.style.display = "none";
endingScreen.style.display = "none";

})(); 
