document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Simple Contact Form Submission Handler
    const contactForm = document.getElementById('contact-form');
    const contactMessage = document.getElementById('contact-message');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // In a real application, you would send this data to a backend server.
        // For this assignment, we'll just simulate a success.

        // Hide the form and show the success message
        contactForm.classList.add('hidden');
        contactMessage.classList.remove('hidden');

        // Optional: Reset form after a few seconds
        setTimeout(() => {
            contactMessage.classList.add('hidden');
            contactForm.classList.remove('hidden');
            contactForm.reset();
        }, 5000);
    });
});