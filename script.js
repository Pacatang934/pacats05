// Smooth scrolling for navigation
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Button click action
document.querySelector('.btn').addEventListener('click', function (e) {
    e.preventDefault();
    alert("Welcome to My Website 🚀");
});


// Scroll animation
const elements = document.querySelectorAll('.about, .services, .card');

function showOnScroll() {
    const screenHeight = window.innerHeight;

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < screenHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();