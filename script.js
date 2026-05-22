const themeBtn = document.getElementById("theme-btn");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-theme");
    themeBtn.innerHTML = "☀";
}else{
    themeBtn.innerHTML = "☾";
}

themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark-theme");

    if(document.body.classList.contains("dark-theme")){
        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "☀";
    }else{
        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "☾";
    }
});


const textArray = [
    "Web Development Enthusiast",
    "Machine Learning Explorer",
    "Creative Frontend Designer",
    "Information Science Student",
    "AIML learner"
];

let textIndex = 0;
let charIndex = 0;

const typingText = document.querySelector(".typing-text");

function typeText(){
    if(charIndex < textArray[textIndex].length){
        typingText.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 100);
    }else{
        setTimeout(eraseText, 1500);
    }
}

function eraseText(){
    if(charIndex > 0){
        typingText.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseText, 50);
    }else{
        textIndex++;

        if(textIndex >= textArray.length){
            textIndex = 0;
        }

        setTimeout(typeText, 300);
    }
}

document.addEventListener("DOMContentLoaded", function(){
    if(typingText){
        setTimeout(typeText, 500);
    }
});


const contactForm = document.querySelector(".contact-form");

if(contactForm){
    contactForm.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Thank you! Your message has been submitted.");
        contactForm.reset();
    });
}


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", function(){
    let current = "";

    sections.forEach(function(section){
        let sectionTop = section.offsetTop - 140;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link){
        link.classList.remove("active-link");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active-link");
        }
    });
});