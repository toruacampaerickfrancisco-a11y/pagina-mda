document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle ---
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const htmlEl = document.documentElement;
    const iconLight = document.querySelector('.theme-icon-light');
    const iconDark = document.querySelector('.theme-icon-dark');

    // Check saved theme
    const savedTheme = localStorage.getItem('cs-theme');
    if (savedTheme === 'light') {
        htmlEl.classList.add('light');
        iconLight.style.display = 'block';
        iconDark.style.display = 'none';
    } else {
        iconLight.style.display = 'none';
        iconDark.style.display = 'block';
    }

    themeToggleBtn.addEventListener('click', () => {
        htmlEl.classList.toggle('light');
        const isLight = htmlEl.classList.contains('light');
        
        if (isLight) {
            localStorage.setItem('cs-theme', 'light');
            iconLight.style.display = 'block';
            iconDark.style.display = 'none';
        } else {
            localStorage.setItem('cs-theme', 'dark');
            iconLight.style.display = 'none';
            iconDark.style.display = 'block';
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        
        // Transform hamburger icon
        const spans = mobileBtn.querySelectorAll('span');
        if (mobileMenu.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // --- Reveal Animations on Scroll ---
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Trigger once on load
    revealOnScroll();
});
