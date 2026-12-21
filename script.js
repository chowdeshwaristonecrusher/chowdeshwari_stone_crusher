// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Change header color while scrolling
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");

    if (window.scrollY > 80) {
        header.style.background = "#111";
    } else {
        header.style.background = "#1e1e1e";
    }
});