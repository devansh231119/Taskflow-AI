// =============================
// TaskFlow AI JavaScript
// =============================

// Welcome message
console.log("Welcome to TaskFlow AI");

// Get Started Button
const button = document.querySelector(".btn");

button.addEventListener("click", function (event) {
    event.preventDefault();

    alert("Thank you for choosing TaskFlow AI!");
});

// Navbar Active Link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});