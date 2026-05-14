// Website Loaded
window.onload = function () {
    console.log("Gaming with Aloo Loaded Successfully!");
};

// Join Button
const joinBtn = document.getElementById("joinBtn");

joinBtn.addEventListener("click", function () {

    alert("Welcome to Gaming with Aloo Tournament!");

});

// Navbar Hover Glow
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("mouseover", function () {

        this.style.textShadow = "0 0 10px #00ffe5";

    });

    link.addEventListener("mouseout", function () {

        this.style.textShadow = "none";

    });

});

// Card Animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";

});

window.addEventListener("scroll", revealCards);

function revealCards(){

    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < triggerBottom){

            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";
        }

    });
}

revealCards();