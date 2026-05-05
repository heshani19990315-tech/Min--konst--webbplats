const bilder = document.querySelectorAll(".card img");
const lightbox = document.getElementById("ljuslåda");
const lightboxImg = document.getElementById("lightbox-img");

bilder.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.classList.remove("dold");
        lightboxImg.src = img.src;
    });
});

lightbox.addEventListener("click", () => {
    lightbox.classList.add("dold");
});

/* ESC för att stänga */
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.classList.add("dold");
    }
});

/* FORMULÄRVALIDERING */
document.getElementById("formulär").addEventListener("submit", function (e) {
    e.preventDefault();

    const namn = document.getElementById("namn").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!namn || !email) {
        document.getElementById("meddelande").innerText =
            "Fyll i allt först. Det är inte valfritt.";
        return;
    }

    document.getElementById("meddelande").innerText =
        "Meddelandet skickat!";
});
