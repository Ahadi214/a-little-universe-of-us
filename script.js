
// =============================
// ENTER THE WEBSITE
// =============================

const enterButton = document.getElementById("enterButton");
const intro = document.getElementById("intro");
const mainWebsite = document.getElementById("mainWebsite");

enterButton.addEventListener("click", function () {

    intro.classList.add("hidden");
    mainWebsite.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =============================
// POPUP ELEMENTS
// =============================

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
const closePopup = document.getElementById("closePopup");


// =============================
// REASONS TO LOVE HER
// =============================

const reasonCards = document.querySelectorAll(".reason-card");

reasonCards.forEach(function (card) {

    card.addEventListener("click", function () {

        popupTitle.textContent = "Something I adore about you.";
        popupMessage.textContent = card.dataset.message;

        popup.classList.remove("hidden");

    });

});


// =============================
// OPEN WHEN LETTERS
// =============================

const letterCards = document.querySelectorAll(".letter-card");

letterCards.forEach(function (card) {

    card.addEventListener("click", function () {

        popupTitle.textContent = card.dataset.title;
        popupMessage.textContent = card.dataset.message;

        popup.classList.remove("hidden");

    });

});


// =============================
// CLOSE POPUP
// =============================

closePopup.addEventListener("click", function () {

    popup.classList.add("hidden");

});

popup.addEventListener("click", function (event) {

    if (event.target === popup) {
        popup.classList.add("hidden");
    }

});


// =============================
// FINAL LETTER
// =============================

const letterButton = document.getElementById("letterButton");
const finalLetter = document.getElementById("finalLetter");
const closeFinalLetter = document.getElementById("closeFinalLetter");

letterButton.addEventListener("click", function () {

    finalLetter.classList.remove("hidden");

});

closeFinalLetter.addEventListener("click", function () {

    finalLetter.classList.add("hidden");

});

finalLetter.addEventListener("click", function (event) {

    if (event.target === finalLetter) {
        finalLetter.classList.add("hidden");
    }

});


// =============================
// ESCAPE KEY
// =============================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        popup.classList.add("hidden");
        finalLetter.classList.add("hidden");

    }

});
