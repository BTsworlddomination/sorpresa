// ⏳ CONTADOR DE CUMPLEAÑOS
const targetDate = new Date("July 1, 2026 00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    const birthdayDays = Math.floor(distance / (1000 * 60 * 60 * 24));
    
    if (birthdayDays > 0) {
        document.getElementById("countdown").innerHTML = birthdayDays + " DÍAS RESTANTES ❤️";
    } else {
        document.getElementById("countdown").innerHTML = "¡FELIZ CUMPLE MI AMOR! 🎂🎁";
    }
}, 1000);

// 💌 BOTÓN ABRIR CARTA SECRETA
document.getElementById("openLetter").addEventListener("click", () => {
    const letter = document.querySelector(".secret");
    const btn = document.getElementById("openLetter");
    
    if (letter.style.display === "block") {
        letter.style.display = "none";
        btn.innerHTML = "💌 Abrir carta secreta";
    } else {
        letter.style.display = "block";
        btn.innerHTML = "🔒 Cerrar carta";
    }
});

// 💕 CONTADOR DE DÍAS JUNTOS
const startDate = new Date("2026-04-04");
const today = new Date();
const diff = today - startDate;
const loveDays = Math.floor(diff / (1000 * 60 * 60 * 24));
document.getElementById("loveDays").innerText = loveDays;

// 🎁 REVELAR MISIÓN SECRETA
document.getElementById("secretMission").addEventListener("click", () => {
    document.getElementById("hiddenMission").style.display = "block";
});

// 💗 CORAZONES FLOATING AL MOVER EL MOUSE
document.addEventListener("mousemove", (e) => {
    const heart = document.createElement("div");
    heart.innerHTML = "💗";
    heart.style.position = "fixed";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.pointerEvents = "none";
    heart.style.fontSize = "18px";
    heart.style.zIndex = "999";
    heart.style.imageRendering = "pixelated";
    
    document.body.appendChild(heart);
    
    // Animación de desvanecimiento simple
    setTimeout(() => {
        heart.remove();
    }, 800);
});

// 🎵 BOTÓN DE REPRODUCTOR DE MÚSICA
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play().catch(err => console.log("Audio play blockeado por navegador"));
        musicBtn.innerHTML = "⏸ Pausar nuestra canción";
    } else {
        bgMusic.pause();
        musicBtn.innerHTML = "🎵 Reproducir nuestra canción";
    }
});

// 📦 MECÁNICA DE LA CAJA MISTERIOSA INTERACTIVA
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

const gifts = [
    "💖 Premio desbloqueado: 1 abrazo extra",
    "🌸 Premio desbloqueado: un beso gigante",
    "🎮 Premio desbloqueado: una partida en dúo asegurada",
    "⚽ Premio desbloqueado: hablar de Messi sin límites hoy",
    "🐶 Premio desbloqueado: foto de pug obligatoria",
    "❤️ Premio desbloqueado: te amo muchísimo"
];

giftBox.addEventListener("click", () => {
    // Escoge una recompensa aleatoria
    const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
    giftMessage.innerHTML = randomGift;
    
    // Efecto visual rápido de cambio de caja al abrirse
    giftBox.innerHTML = "📦";
    setTimeout(() => {
        giftBox.innerHTML = "🎁";
    }, 300);
});