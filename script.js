window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a, .logo');

    if (window.scrollY > 50) {
        // Scrolled State
        nav.style.background = '#ffffff';
        nav.style.padding = '15px 10%';
        nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        
        // Change text color to dark when background is white
        nav.querySelector('.logo').style.color = '#2d3748';
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.style.color = '#2d3748';
        });
    } else {
        // Top State (Transparent)
        nav.style.background = 'transparent';
        nav.style.padding = '20px 10%';
        nav.style.boxShadow = 'none';
        
        // Change text color back to white
        nav.querySelector('.logo').style.color = '#ffffff';
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.style.color = '#ffffff';
        });
    }
});

// Simple Form Submission Handler
document.getElementById('consultingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! Our team will contact you shortly.');
    this.reset();
});