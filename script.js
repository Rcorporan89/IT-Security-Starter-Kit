
// IT SECURITY STARTER KIT
// Website JavaScript functionality

// 1. Display a welcome message in the browser console
console.log("Welcome to my Cybersecurity Portfolio!");

// 2. Highlight the active navigation link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "#38bdf8";
    });
});

// 3. Add the current year to the footer
const footer = document.querySelector("footer p");

if (footer) {
    const currentYear = new Date().getFullYear();
    footer.textContent =
        `© ${currentYear} IT Security Starter Kit | Cybersecurity Portfolio`;
}

// 4. Show a message when a project card is clicked
const projectCards = document.querySelectorAll("#projects .card");

projectCards.forEach(card => {
    card.addEventListener("click", function() {
        const projectName = this.querySelector("h3");

        if (projectName) {
            console.log("You selected: " + projectName.textContent);
        }
    });
});
