function openSurprise() {
    const surprise = document.getElementById("surprise");

    surprise.classList.remove("hidden");

    document.querySelector("button").style.display = "none";

    document.querySelector(".pikachu-image").style.display = "none";

    document.querySelector(".pikachu-text").style.display = "none";

    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
.welcome {
    width: 96% !important;
    max-width: 500px !important;
    min-height: 90vh !important;
    padding: 30px 20px !important;
    margin: 10px auto !important;
    transform: none !important;
}
