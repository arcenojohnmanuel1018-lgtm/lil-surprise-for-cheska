
function showSurprise() {

    const surprise = document.getElementById("surprise");

    surprise.classList.toggle("hidden");

    if (!surprise.classList.contains("hidden")) {
        createHearts();
    }
}

function createHearts() {

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💕";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "0";
        heart.style.fontSize = "25px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "999";

        heart.style.transition =
            "transform 3s, opacity 3s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform =
                "translateY(-100vh) rotate(360deg)";
            heart.style.opacity = "0";
        }, 100);

        setTimeout(() => {
            heart.remove();
        }, 3200);
    }
}
