document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("fname").value.trim();
    let email = document.getElementById("email").value.trim();
    let service = document.getElementById("services").value;

    if (name === "") {
        alert("Please enter your full name.");
        return;
    }

    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    if (service === "") {
        alert("Please choose a service.");
        return;
    }

    alert("Thanks for reaching out, " + name + "!");
    this.reset();
});