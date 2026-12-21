function openSurprise() {
    const surprise = document.getElementById("surprise");

    surprise.classList.remove("hidden");

    document.querySelector("button").style.display = "none";

    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}