"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const welcomeScreen = document.getElementById("welcome");
    const mainContent = document.getElementById("main-content");
    const openButton = document.getElementById("open-surprise");

    const music = document.getElementById("background-music");
    const musicButton = document.getElementById("music-toggle");

    // OUVERTURE DE LA LETTRE ET DÉMARRAGE DE LA MUSIQUE
    if (welcomeScreen && mainContent && openButton) {

        openButton.addEventListener("click", () => {

            welcomeScreen.hidden = true;
            mainContent.hidden = false;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            // La lecture est déclenchée par le clic d'Edith.
            if (music) {
                music.volume = 0.4;

                music.play()
                    .then(() => {
                        if (musicButton) {
                            musicButton.textContent = "Ⅱ Pause our song";
                        }
                    })
                    .catch((error) => {
                        console.error("Music playback error:", error);

                        if (musicButton) {
                            musicButton.textContent = "♫ Play our song";
                        }
                    });
            }
        });
    }

    // BOUTON PAUSE / LECTURE
    if (music && musicButton) {

        musicButton.addEventListener("click", async () => {

            if (music.paused) {
                try {
                    await music.play();
                    musicButton.textContent = "Ⅱ Pause our song";
                } catch (error) {
                    musicButton.textContent = "Unable to play music";
                    console.error("Music playback error:", error);
                }
            } else {
                music.pause();
                musicButton.textContent = "♫ Play our song";
            }
        });

        music.addEventListener("ended", () => {
            musicButton.textContent = "♫ Play our song";
        });

        music.addEventListener("error", () => {
            musicButton.textContent = "Music unavailable";
            console.error("The music file could not be loaded.");
        });
    }
});