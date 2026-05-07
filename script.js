document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // SMOOTH SCROLL
    document.querySelectorAll("a[href^='#']").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth" });
        });
    });

    // SCROLL ANIMATION FOR NAVBAR
    const navbar = document.querySelector(".navbar");
    const navLogo = document.querySelector(".nav-logo");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY;
        const heroSection = document.querySelector(".hero");
        
        if (heroSection) {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            
            // When scrolling into white area, make navbar elements black
            if (scrollPosition > heroBottom) {
                navLogo.style.color = "black";
                navLinks.forEach(link => {
                    link.style.color = "black";
                });
            } 
            // When scrolling back to hero (blue area), make navbar elements white
            else {
                navLogo.style.color = "white";
                navLinks.forEach(link => {
                    link.style.color = "white";
                });
            }
        }
    });

});
