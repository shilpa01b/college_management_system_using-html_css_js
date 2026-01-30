// script.js - Compatible with original HTML structure
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Add active class toggle
            navLinks.forEach(l => l.style.color = '#0055a4');
            this.style.color = '#ff6600';
            this.style.fontWeight = 'bold';
        });
    });

    // Auto-scrolling marquee effect for news/events/notices (replaces HTML marquee)
    const scrollSections = document.querySelectorAll('.event');
    scrollSections.forEach(section => {
        const ul = section.querySelector('ul');
        if (ul && ul.children.length > 0) {
            autoScrollList(ul);
        }
    });

    function autoScrollList(ul) {
        let scrollTop = 0;
        const speed = 1;
        setInterval(() => {
            scrollTop += speed;
            if (scrollTop >= ul.scrollHeight - ul.clientHeight) {
                scrollTop = 0;
            }
            ul.style.transform = `translateY(-${scrollTop}px)`;
        }, 30);
    }

    // Header news ticker animation
    const headerMarquee = document.querySelector('.header marquee');
    if (headerMarquee) {
        let position = 0;
        const originalText = headerMarquee.textContent;
        setInterval(() => {
            position -= 1;
            if (position < -headerMarquee.scrollWidth) {
                position = headerMarquee.scrollWidth;
            }
            headerMarquee.style.transform = `translateX(${position}px)`;
        }, 50);
    }

    // Image loading with fallback
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function() {
            this.src = 'https://via.placeholder.com/300x200?text=No+Image+Available';
            this.alt = 'Image not found';
        };
    });

    // Dynamic current date in footer
    const footer = document.querySelector('.footer');
    if (footer) {
        const dateSpan = document.createElement('p');
        dateSpan.innerHTML = `© ${new Date().getFullYear()} College Management System | Last Updated: ${new Date().toLocaleDateString('en-IN')}`;
        dateSpan.style.textAlign = 'center';
        dateSpan.style.marginTop = '20px';
        footer.appendChild(dateSpan);
    }

    // Search functionality for lists
    const headings = document.querySelectorAll('.heading');
    headings.forEach(heading => {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Search ' + heading.textContent.toLowerCase() + '...';
        input.style.width = '100%';
        input.style.marginBottom = '10px';
        input.style.padding = '5px';
        heading.parentNode.insertBefore(input, heading.nextSibling);

        input.addEventListener('input', function() {
            const filter = this.value.toLowerCase();
            const items = heading.parentNode.querySelectorAll('li');
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(filter) ? 'list-item' : 'none';
            });
        });
    });

    // Counter animation for statistics (if you add numbers later)
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 20);
    }

    console.log('College Management JS loaded successfully!');
});
