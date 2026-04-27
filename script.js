let addCard = document.getElementById("addCard");
let displayCard = document.getElementById("displayCard");
let downloadCard = document.getElementById("downloadCard");
let fileInput = document.getElementById("fileInput");
let imageBefore = document.getElementById("display-img");
let startBtn = document.getElementById("startBtn");
let imageAfter = document.querySelector(".image-after");
let imageBeforeSM = document.querySelector(".image-before");
let downloadHref = document.getElementById("downloadHref");

const reader = new FileReader();
const formData = new FormData();
let file = null;
const API_URL = "https://api.remove.bg/v1.0/removebg";
const API_KEY = "MKcutZL9EBkjFmhEEtjkggqP";

const activeScreen = (screen) => {
    addCard.style.display = "none";
    displayCard.style.display = "none";
    downloadCard.style.display = "none";
    screen.style.display = "flex";
};

// Initialize
activeScreen(addCard);

fileInput.addEventListener("input", () => {
    let file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
            imageBefore.src = reader.result;
            imageBeforeSM.src = reader.result;
            activeScreen(displayCard);
        };
    }
});

startBtn.addEventListener("click", () => {
    let file = fileInput.files[0];
    startBtn.innerText = "Processing..."; // User feedback
    startBtn.disabled = true;
    startBtn.style.opacity = "0.7";

    const formData = new FormData();
    formData.append("image_file", file);

    fetch("https://api.remove.bg/v1.0/removebg", {
        method: "POST",
        headers: {
            "X-Api-key": API_KEY,
        },
        body: formData,
    })
    .then((res) => res.blob())
    .then((blob) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
            imageAfter.src = reader.result;
            downloadHref.setAttribute("href", reader.result);
            activeScreen(downloadCard);
            
            // Reset button for next time
            startBtn.innerText = "Remove Background";
            startBtn.disabled = false;
            startBtn.style.opacity = "1";
        };
    })
    .catch((err) => {
        console.error(err);
        alert("Something went wrong! Check your API key or internet connection.");
        startBtn.innerText = "Remove Background";
        startBtn.disabled = false;
    });
});