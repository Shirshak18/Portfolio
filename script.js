/* =========================
   TYPEWRITER EFFECT
========================= */


const typewriterText = "Welcome to my Portfolio!";

const typewriterElement = document.querySelector(".typewriter");


let typeIndex = 0;


function typeWriter() {

    if (typeIndex < typewriterText.length) {

        typewriterElement.textContent += typewriterText.charAt(typeIndex);

        typeIndex++;

        setTimeout(typeWriter, 100);

    }

}



window.addEventListener("load", () => {

    typeWriter();

});





/* =========================
   SCROLL REVEAL
========================= */


const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(
(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},
{
    threshold:0.15
}
);



revealElements.forEach(element=>{

    revealObserver.observe(element);

});






/* =========================
   MOBILE NAVBAR
========================= */


const hamburger = document.getElementById("hamburger");

const nav = document.getElementById("primary-nav");



if(hamburger){

    hamburger.addEventListener("click",()=>{


        nav.classList.toggle("active");

        hamburger.classList.toggle("active");


        const expanded =
        hamburger.getAttribute("aria-expanded") === "true";


        hamburger.setAttribute(
            "aria-expanded",
            !expanded
        );


    });

}