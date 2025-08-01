// Smooth scroll to next section on scroll-down click
const scrollDown = document.querySelector('.scroll-down');
if(scrollDown) {
    scrollDown.addEventListener('click', () => {
        const nextSection = document.querySelector('section:nth-of-type(2)');
        if(nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}
// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Parallax effect for About section
window.addEventListener('scroll', function() {
    const parallax = document.querySelector('.parallax-bg');
    if (parallax) {
        let offset = window.scrollY;
        parallax.style.transform = 'translateY(' + offset * 0.2 + 'px)';
    }
});

// Timeline reveal animation
function revealTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    const triggerBottom = window.innerHeight * 0.85;
    items.forEach(item => {
        const boxTop = item.getBoundingClientRect().top;
        if(boxTop < triggerBottom) {
            item.classList.add('show');
        } else {
            item.classList.remove('show');
        }
    });
}
window.addEventListener('scroll', revealTimeline);
window.addEventListener('DOMContentLoaded', revealTimeline);

// Skills animated charts and reveal
function animateSkills() {
    const charts = document.querySelectorAll('.skill-chart');
    const triggerBottom = window.innerHeight * 0.92;
    charts.forEach(chart => {
        const boxTop = chart.getBoundingClientRect().top;
        if(boxTop < triggerBottom) {
            if (!chart.classList.contains('revealed')) {
                chart.classList.add('revealed');
                // Animate SVG circle
                const percent = parseInt(chart.getAttribute('data-percent'), 10);
                const circle = chart.querySelector('svg circle');
                const radius = circle.r.baseVal.value;
                const circumference = 2 * Math.PI * radius;
                circle.classList.add('progress');
                circle.style.strokeDasharray = circumference;
                circle.style.strokeDashoffset = circumference;
                setTimeout(() => {
                    circle.style.strokeDashoffset = circumference - (percent / 100) * circumference;
                }, 150);
            }
        } else {
            chart.classList.remove('revealed');
            const circle = chart.querySelector('svg circle');
            if(circle) circle.style.strokeDashoffset = 2 * Math.PI * circle.r.baseVal.value;
        }
    });
}
window.addEventListener('scroll', animateSkills);
window.addEventListener('DOMContentLoaded', animateSkills);

// Contact form validation and feedback
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.name.value.trim();
        const email = this.email.value.trim();
        const message = this.message.value.trim();
        if (name && email && message && email.includes('@')) {
            this.reset();
            showFormMessage('Thank you for your message! I will get back to you soon.', true);
        } else {
            showFormMessage('Please fill out all fields with a valid email.', false);
        }
    });
}
function showFormMessage(msg, success) {
    let msgElem = document.querySelector('.form-message');
    if (!msgElem) {
        msgElem = document.createElement('div');
        msgElem.className = 'form-message';
        contactForm.parentNode.insertBefore(msgElem, contactForm.nextSibling);
    }
    msgElem.textContent = msg;
    msgElem.style.color = success ? '#22577a' : '#c0392b';
    msgElem.style.margin = '1rem 0 0 0';
    msgElem.style.textAlign = 'center';
}
