const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Open and close mobile navigation
menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
});

// Close menu after clicking a navigation link
navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
    });
});

// Highlight the active navigation link
navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.querySelectorAll("a").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});