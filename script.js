const music = document.getElementById("bg-music");

document.addEventListener("click", () => {
    if (music.paused) music.play();
}, { once:true });