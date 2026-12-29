// Typing Effect

let words = [
    "Software Developer",
    "Web Developer",
    "Programmer"
];

let wordIndex = 0;
let charIndex = 0;

function typingEffect() {

    let typing = document.getElementById("typing");

    if (charIndex < words[wordIndex].length) {

        typing.textContent += words[wordIndex][charIndex];

        charIndex++;

        setTimeout(typingEffect, 120);

    } else {

        setTimeout(function() {

            typing.textContent = "";

            charIndex = 0;

            wordIndex = (wordIndex + 1) % words.length;

            typingEffect();

        }, 1500);
    }
}

typingEffect();


// Dark Mode

document.getElementById("themeBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark");

    this.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";

});


// Mobile Menu

document.getElementById("menuBtn").addEventListener("click", function() {

    document.getElementById("navLinks").classList.toggle("active");

});


// Close Menu After Clicking

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navLinks").classList.remove("active");

    });

});


// Back To Top

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    topBtn.style.display = window.scrollY > 300 ? "block" : "none";

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// EmailJS Initialization

(function() {

    emailjs.init({
        publicKey: "fI1v9EvOozt76B7nj"
    });

})();


// Contact Form - EmailJS

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let sendBtn = document.getElementById("sendBtn");

    let status = document.getElementById("formStatus");

    let params = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        message: document.getElementById("message").value

    };

    sendBtn.disabled = true;

    sendBtn.textContent = "Sending...";

    status.textContent = "";

    emailjs.send(
        "service_np00qwa",
        "template_e5hohi2",
        params
    )

    .then(function(response) {

        status.textContent = "Message sent successfully!";

        status.style.color = "green";

        document.getElementById("contactForm").reset();

    })

    .catch(function(error) {

        status.textContent = "Message not sent. Please try again!";

        status.style.color = "red";

        console.log("EmailJS Error:", error);

    })

    .finally(function() {

        sendBtn.disabled = false;

        sendBtn.textContent = "Send Message";

    });

});