// MOBILE NAVIGATION MENU

function toggleMenu() {
    let nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
}

let menuButton = document.getElementById("menuBtn");

menuButton.addEventListener("click", toggleMenu);


// CONTACT FORM

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get the values entered by the visitor
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Check whether all fields are filled
    if (name == "" || email == "" || message == "") {
        document.getElementById("formMessage").innerHTML =
            "Please fill in all the fields.";
    } else {
        document.getElementById("formMessage").innerHTML =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    }
});
