document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("message").innerText = "Tack för ditt meddelande!";
});