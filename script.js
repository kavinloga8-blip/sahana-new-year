
// ==================================
// ELEMENTS
// ==================================

const envelope = document.getElementById("envelope");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("main-content");
const typedMessage = document.getElementById("typed-message");


// ==================================
// PERSONAL LETTER
// ==================================

const message = `Dear Sahana, 🖤

It's crazy how someone you just met can make your everyday routine feel a little more special.

Since we started talking this December, I've found myself looking forward to our time together. Even when we play Mobile Legends, it was never really about winning or losing for me. I just wanted an excuse to spend more time with you, talk a little longer, and share some laughs.

I still remember how Layla is your favourite hero. Every time you pick her, it reminds me of all those little gaming moments we've shared. Maybe you thought we were just playing a game, but for me, those were moments where I got to spend time with someone I genuinely enjoy talking to.

I don't know how much our little beginning will grow into, but I hope we don't stop creating these memories. I want more random conversations, silly jokes, gaming sessions, and moments that make us smile for no particular reason.

As 2027 arrives, I hope your days are filled with happiness, your dreams get closer, and you always have reasons to smile.

And if there's one thing I want you to know, it's this: **I never needed a reason to win a game. I just wanted a reason to spend time with you.**

Happy New Year, Sahana. Here's to our little beginning and whatever beautiful things may come next. 💙

With affection,  

KZ🖤`;

let messageIndex = 0;
let hasOpened = false;


// ==================================
// OPEN ENVELOPE
// ==================================

envelope.addEventListener("click", () => {

    if (hasOpened) return;

    hasOpened = true;

    envelope.classList.add("open");

    setTimeout(() => {

        welcome.style.opacity = "0";

        setTimeout(() => {

            welcome.classList.add("hidden");
            mainContent.classList.remove("hidden");

            window.scrollTo(0, 0);

            typeMessage();
            startPetals();

        }, 700);

    }, 1000);

});


// ==================================
// TYPEWRITER EFFECT
// ==================================

function typeMessage() {

    if (messageIndex < message.length) {

        typedMessage.textContent += message.charAt(messageIndex);

        messageIndex++;

        setTimeout(typeMessage, 35);

    }

}


// ==================================
// FALLING FLOWERS
// ==================================

function startPetals() {

    const petalsContainer = document.getElementById("petals");

    const flowers = [
        "🌸",
        "🌼",
        "🪻",
        "🌷",
        "💠",
        "🖤",
        "✨",
        "🌺"
    ];

    setInterval(() => {

        for (let i = 0; i < 2; i++) {

            const petal = document.createElement("span");

            petal.classList.add("petal");

            petal.textContent =
                flowers[Math.floor(Math.random() * flowers.length)];

            petal.style.left = Math.random() * 100 + "vw";

            petal.style.fontSize =
                (Math.random() * 18 + 14) + "px";

            petal.style.animationDuration =
                (Math.random() * 5 + 5) + "s";

            petalsContainer.appendChild(petal);

            setTimeout(() => {
                petal.remove();
            }, 11000);

        }

    }, 250);

}


// ==================================
// FLOATING HEARTS
// ==================================

function createHearts() {

    const hearts = ["🖤", "🖤", "💕", "♡", "✨"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "vw";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);

    }

}


// ==================================
// YES BUTTON
// ==================================

const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");

const responseMessage = document.getElementById("response-message");
const noMessage = document.getElementById("no-message");

yesButton.addEventListener("click", () => {

    responseMessage.textContent =
        "You just made my year even more special, Sahana! 🖤";

    noMessage.textContent = "";

    createHearts();

   yesButton.disabled = true;
noButton.disabled = true;

// Make the NO button disappear after YES is chosen
noButton.style.display = "none";

});


// ==================================
// MOVING NO BUTTON
// ==================================

function moveNoButton() {

    if (noButton.disabled) return;

    noMessage.textContent =
        "You don't have this option to click NO. Hehe! 🖤";

    const padding = 15;

    const maxX = Math.max(
        padding,
        window.innerWidth - noButton.offsetWidth - padding
    );

    const maxY = Math.max(
        padding,
        window.innerHeight - noButton.offsetHeight - padding
    );

    noButton.style.position = "fixed";

    noButton.style.left =
        padding + Math.random() * (maxX - padding) + "px";

    noButton.style.top =
        padding + Math.random() * (maxY - padding) + "px";

}

noButton.addEventListener("mouseenter", moveNoButton);

noButton.addEventListener("touchstart", (event) => {

    event.preventDefault();

    moveNoButton();

});

noButton.addEventListener("click", (event) => {

    event.preventDefault();

    moveNoButton();

});


// ==================================
// ROMANTIC BACKGROUND MUSIC
// ==================================

let audioContext;
let musicPlaying = false;
let musicTimer;

const musicButton = document.getElementById("music-button");

function playSoftNote(frequency, startTime, duration) {

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.exponentialRampToValueAtTime(
        0.035,
        startTime + 0.1
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + duration
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start(startTime);

    oscillator.stop(startTime + duration);

}

function playMelody() {

    if (!musicPlaying) return;

    const now = audioContext.currentTime;

    const notes = [
        261.63,
        329.63,
        392.00,
        329.63,
        293.66,
        349.23,
        440.00,
        349.23
    ];

    notes.forEach((note, index) => {

        playSoftNote(
            note,
            now + index * 0.55,
            1.2
        );

    });

}

musicButton.addEventListener("click", async () => {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {

            musicButton.textContent = "Music unavailable";

            return;

        }

        audioContext = new AudioContextClass();

    }

    if (audioContext.state === "suspended") {

        await audioContext.resume();

    }

    if (!musicPlaying) {

        musicPlaying = true;

        musicButton.textContent = "♫ Pause Music";

        playMelody();

        musicTimer = setInterval(playMelody, 4500);

    } else {

        musicPlaying = false;

        clearInterval(musicTimer);

        musicButton.textContent = "♫ Play Romantic Music";

    }

});
