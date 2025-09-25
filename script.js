// script.js

// =================== Burger Menu ===================
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !burger.contains(event.target)) {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    }
});

// =================== EmailJS Form ===================
// Attendre que le DOM soit entièrement chargé
window.addEventListener('DOMContentLoaded', () => {

    if (!window.emailjs) {
        console.error("EmailJS SDK non chargé !");
        return;
    }

    emailjs.init("FRbGoCGzmX31hHW1t"); // Ta Public Key


    const form = document.getElementById('contact-form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        emailjs.sendForm('service_3e569yq', 'template_6rzbwt7', this)
            .then(function() {
                alert('Message envoyé avec succès !');
                form.reset();
            }, function(error) {
                alert('Erreur lors de l\'envoi : ' + JSON.stringify(error));
            });
    });

});

// =================== Smooth Scroll ===================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// =================== Scroll Animations ===================
const faders = document.querySelectorAll('.fade-in');
const sliders = document.querySelectorAll('.slide-in'); 
const options = {
    threshold: 0,
    rootMargin: "0px 0px -100px 0px"
};
const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        }  
        else {
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        }   
    });
}, options);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
}); 
