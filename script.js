// Find the contact form and error message
const contactForm = document.querySelector("#contact-form");
const formError = document.querySelector("#form-error");
if (contactForm) {
// Check the form when someone clicks Send Message
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        formError.textContent = "Please complete all required fields.";
    } else {
        formError.textContent = "";
    }
});

// Clear the error when the user corrects the form
contactForm.addEventListener("input", function() {
    if (contactForm.checkValidity()) {
        formError.textContent = "";
    }
});
}
// Find the button and the Things I Love section
const loveButton = document.querySelector("#toggle-love");
const thingsILove = document.querySelector("#things-i-love");

// Show or hide the Things I Love section
if (loveButton && thingsILove) {
    loveButton.addEventListener("click", function() {
        thingsILove.hidden = !thingsILove.hidden;

        if (thingsILove.hidden) {
            loveButton.textContent = "Show Things I Love";
        } else {
            loveButton.textContent = "Hide Things I Love";
        }
    });
}