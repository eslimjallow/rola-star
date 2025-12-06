// Contact Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Basic validation
            if (!name || !email || !phone || !message) {
                showMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                showMessage('Please enter a valid phone number.', 'error');
                return;
            }

            // Simulate form submission (in a real application, this would send to a server)
            // For now, we'll create a mailto link or WhatsApp message
            const serviceText = service ? `Service: ${document.getElementById('service').options[document.getElementById('service').selectedIndex].text}\n` : '';
            const emailBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n${serviceText}Message: ${message}`;
            
            // Create mailto link
            const mailtoLink = `mailto:rolastar40@gmail.com?subject=Contact Form Inquiry from ${name}&body=${encodeURIComponent(emailBody)}`;
            
            // Show success message
            showMessage('Thank you for your message! Opening your email client...', 'success');
            
            // Open email client after a short delay
            setTimeout(() => {
                window.location.href = mailtoLink;
            }, 1500);

            // Reset form after a delay
            setTimeout(() => {
                contactForm.reset();
                formMessage.classList.remove('success');
                formMessage.style.display = 'none';
            }, 5000);
        });
    }

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';

        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

