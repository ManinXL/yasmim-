function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const error = document.getElementById("login-error");

    if (user === "Yasmim" && pass === "bebezona") {
        document.getElementById("login-container").style.display = "none";
        document.getElementById("main-content").style.display = "block";

        // Assim que logar, já inicia a música
        const audio = document.getElementById("audio");
        const btn = document.getElementById("music-btn");
        audio.play();
        btn.textContent = "⏸ Pause";
    } else {
        error.textContent = "Usuário ou senha incorretos!";
    }
}

function toggleMusic() {
    const audio = document.getElementById("audio");
    const btn = document.getElementById("music-btn");
    if (audio.paused) {
        audio.play();
        btn.textContent = "⏸ Pause";
    } else {
        audio.pause();
        btn.textContent = "▶ Play";
    }
}
function toggleCarta() {
    const cartaSection = document.getElementById("carta-section");
    const abrirCarta = document.getElementById("abrir-carta");

    if (cartaSection.style.display === "none") {
        cartaSection.style.display = "block";
        abrirCarta.style.display = "none";
    } else {
        cartaSection.style.display = "none";
        abrirCarta.style.display = "block";
    }
}
