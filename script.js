// CONTACT FORM
const form = document.getElementById("contactForm");

// SUCCESS MESSAGE
const successMessage = document.getElementById("successMessage");

// FORM SUBMIT EVENT
form.addEventListener("submit", function (event) {

    // STOP PAGE REFRESH
    event.preventDefault();

    // GET VALUES
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // VALIDATION
    if (name === "" || email === "" || message === "") {

        successMessage.style.color = "red";

        successMessage.textContent = "Please fill all fields.";

        return;
    }

    // SUCCESS MESSAGE
    successMessage.style.color = "green";

    successMessage.textContent =
        "Form Submitted Successfully! Thank you for volunteering.";

    // RESET FORM
    form.reset();

});

// JOIN US BUTTON
const joinButton = document.querySelector(".home button");

// BUTTON CLICK EVENT
joinButton.addEventListener("click", function () {

    alert("Thank You For Joining She Can Foundation!");

});

// NAVBAR ACTIVE EFFECT
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.style.color = "#333";
        });

        this.style.color = "#ff4d6d";

    });

});

// SIMPLE SCROLL ANIMATION
const sections = document.querySelectorAll(
    ".about, .programs, .gallery, .impact, .testimonials, .form-section"
);

window.addEventListener("scroll", function () {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        const screenPosition = window.innerHeight / 1.3;

        if (sectionTop < screenPosition) {

            section.style.opacity = "1";

            section.style.transform = "translateY(0px)";
        }

    });

});