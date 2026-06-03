/* 
   GLOSSY PROFESSIONAL PORTFOLIO JAVASCRIPT
   Name: Mohamed Mufeez M
   Features: Glassmorphism Spotlights, Hamburger Navigation, Scroll Reveals, Skill Bars, Mock Contact Submission
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navigation Menu Elements ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('main-header');

    // Toggle Mobile Navigation
    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Toggle header opacity on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Active Menu Section Link Highlighting ---
    const sections = document.querySelectorAll('section[id]');
    
    const highlightActiveLink = () => {
        const scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightActiveLink);
    highlightActiveLink(); // Trigger initially on page load

    // --- 3. Scroll Reveal & Skill Progress Animations ---
    const revealItems = document.querySelectorAll('.reveal-item');
    const skillFills = document.querySelectorAll('.skill-progress-fill');

    // IntersectionObserver options
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // offset bottom of viewport
    };

    // Callback for observing elements
    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it is the skills category, trigger the inner progress bars animation
                if (entry.target.id && entry.target.id.startsWith('skills-cat')) {
                    const fills = entry.target.querySelectorAll('.skill-progress-fill');
                    fills.forEach(fill => {
                        const targetWidth = fill.getAttribute('data-percentage');
                        fill.style.width = targetWidth;
                    });
                }
                
                observer.unobserve(entry.target); // Unobserve once animated
            }
        });
    }, observerOptions);

    // Observe each reveal item
    revealItems.forEach(item => {
        elementObserver.observe(item);
    });

    // --- 4. Glass Card Spotlight Hover Effect (Mouse Glow Tracker) ---
    const glassCards = document.querySelectorAll('.project-card');

    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Calculate cursor coordinates relative to the card border bounds
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Update CSS variables on the card element
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // --- 5. Contact Form Submission Flow ---
    const contactForm = document.getElementById('contact-form');
    const formSuccessMessage = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard page reload

            // Collect input values
            const nameInput = document.getElementById('form-name').value.trim();
            const emailInput = document.getElementById('form-email').value.trim();
            const subjectInput = document.getElementById('form-subject').value.trim();
            const messageInput = document.getElementById('form-message').value.trim();
            const submitBtn = document.getElementById('form-submit-btn');

            if (nameInput && emailInput && subjectInput && messageInput) {
                // Disable button and show loading state
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin btn-icon"></i>';
                }

                // 1. Send Email Notification in the background (via FormSubmit AJAX using secure key)
                fetch("https://formsubmit.co/ajax/0e70508179fc57b3671fe2099db69a6e", {
                    method: "POST",
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        Name: nameInput,
                        Email: emailInput,
                        Subject: subjectInput,
                        Message: messageInput,
                        _subject: `New Portfolio Query: ${subjectInput}`
                    })
                })
                .then(response => response.json())
                .then(data => {
                    console.log("Email sent successfully:", data);
                })
                .catch(error => {
                    console.error("Error sending email:", error);
                });

                // 2. Open WhatsApp on mobile or web with pre-filled message
                const phoneNumber = "918668185199";
                const whatsappText = `Hello Mohamed Mufeez M,
I have sent a query from your portfolio website:
*Name:* ${nameInput}
*Email:* ${emailInput}
*Subject:* ${subjectInput}
*Message:* ${messageInput}`;
                const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(whatsappText)}`;
                
                // Open WhatsApp chat in a new tab
                window.open(whatsappUrl, '_blank');

                // 3. Show Success Block in the UI
                contactForm.style.transition = 'opacity 0.4s ease';
                contactForm.style.opacity = '0';
                
                setTimeout(() => {
                    // Hide form container completely
                    contactForm.style.display = 'none';
                    // Show success block with flex layout
                    formSuccessMessage.style.display = 'flex';
                }, 400);
            }
        });
    }
});
