

function toggleMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.querySelector("#musicButton");

    if (music.paused) {
        music.play()
            .then(() => {
                button.textContent = "🔊 Musik ausschalten";
            })
            .catch(error => {
                console.error("Musik konnte nicht abgespielt werden:", error);
            });
    } else {
        music.pause();
        button.textContent = "🎵 Musik einschalten";
    }
}


// Antwort überprüfen
let moveSound;

function playMoveSound() {
    if (!moveSound) {
        moveSound = new Audio("sounds/chess-piece-placement.mp3");
        moveSound.preload = "auto";
    }

    moveSound.currentTime = 0;
    const playback = moveSound.play();
    if (playback && typeof playback.catch === "function") {
        playback.catch(error => {
            console.warn("Zugsound konnte nicht abgespielt werden:", error);
        });
    }
}

function checkAnswer() {
    const input = document.getElementById("answer");
    const result = document.getElementById("result");
    const quizBox = document.querySelector(".quiz");

    if (!input || !result || !quizBox) return;

    const nutzerAntwort = input.value.trim().toLowerCase();
    const rawAnswers = quizBox.dataset.answers || "";

    const erlaubteAntworten = rawAnswers
        .split("|")
        .map(antwort => antwort.trim().toLowerCase())
        .filter(Boolean);

    if (nutzerAntwort === "") {
        result.textContent = "Bitte gib zuerst einen Zug ein.";
        return;
    }

    playMoveSound();

    if (erlaubteAntworten.includes(nutzerAntwort)) {
        result.textContent = "Richtig! Super Zug.";
    } else {
        result.textContent = "Leider nicht ganz – versuch es noch einmal!";
    }
}
