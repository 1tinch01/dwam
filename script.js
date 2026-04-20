document.addEventListener("DOMContentLoaded", () => {
    
    const header = document.getElementById('main-header');
    const scrollContainer = document.getElementById('scroll-wrapper');
    
    // 1. Header Dinámico (Scroll detect)
    scrollContainer.addEventListener('scroll', () => {
        if (scrollContainer.scrollTop > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Observer para animaciones de entrada
    const animElements = document.querySelectorAll('.reveal-text, .reveal-card');
    const observerOptions = {
        root: scrollContainer,
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };

    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    animElements.forEach(el => elementObserver.observe(el));

    // 3. Navegación fluida (Links y Botones internos)
    document.querySelectorAll('a[href^="#"], .btn').forEach(trigger => {
        if(trigger.classList.contains('btn-submit')) return;

        trigger.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if(targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // 4. Submit simulado
    const contactForm = document.querySelector('.contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-submit');
            btn.innerText = 'Enviando...';
            setTimeout(() => {
                alert('¡Propuesta recibida! En dwam nos pondremos en contacto pronto.');
                contactForm.reset();
                btn.innerText = 'Enviar Consulta';
            }, 1500);
        });
    }
});