/* ==========================================================================
   NovaMarketing — Script principal
   ========================================================================== */

(() => {
    'use strict';

    /* ---------- 1. Menu mobile ---------- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            navToggle.classList.toggle('open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navToggle.classList.remove('open');
        });
    });

    /* ---------- 2. Header au scroll ---------- */
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');

    const onScroll = () => {
        const scrolled = window.scrollY > 50;
        header.classList.toggle('scrolled', scrolled);
        backToTop.classList.toggle('visible', window.scrollY > 400);
        updateActiveLink();
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- 3. Lien actif selon section visible ---------- */
    const sections = document.querySelectorAll('main section[id]');

    function updateActiveLink() {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav__link[href="#${id}"]`);
            if (!link) return;
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    }

    /* ---------- 4. Retour en haut ---------- */
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- 5. Animations d'apparition ---------- */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

    /* ---------- 6. Compteurs animés ---------- */
    const counters = document.querySelectorAll('[data-count]');

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    function animateCounter(el) {
        const target = +el.getAttribute('data-count');
        const duration = 1800;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(eased * target);
            el.textContent = value + (target >= 100 ? '+' : '');
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target + (target >= 100 ? '+' : '');
        }
        requestAnimationFrame(tick);
    }

    /* ---------- 7. Slider Témoignages ---------- */
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    const dotsContainer = document.getElementById('testimonials-dots');

    if (track) {
        const slides = track.children;
        const total = slides.length;
        let current = 0;
        let autoplayId;

        for (let i = 0; i < total; i++) {
            const dot = document.createElement('button');
            dot.setAttribute('aria-label', `Témoignage ${i + 1}`);
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goTo(i));
            dotsContainer.appendChild(dot);
        }

        const dots = dotsContainer.children;

        function goTo(index) {
            current = (index + total) % total;
            track.style.transform = `translateX(-${current * 100}%)`;
            [...dots].forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function next() { goTo(current + 1); }
        function prev() { goTo(current - 1); }

        nextBtn.addEventListener('click', () => { next(); resetAutoplay(); });
        prevBtn.addEventListener('click', () => { prev(); resetAutoplay(); });

        function startAutoplay() { autoplayId = setInterval(next, 6000); }
        function resetAutoplay() { clearInterval(autoplayId); startAutoplay(); }

        startAutoplay();

        let touchStartX = 0;
        track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
        track.addEventListener('touchend', e => {
            const diff = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? prev() : next();
                resetAutoplay();
            }
        });
    }

    /* ---------- 8. Formulaire de contact ---------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const message = contactForm.message.value.trim();

            if (!name || !email || !message) {
                showStatus('Veuillez remplir tous les champs obligatoires.', 'error');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showStatus('Veuillez saisir un email valide.', 'error');
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi en cours...';

            setTimeout(() => {
                showStatus(`Merci ${name} ! Votre message a bien été envoyé. Nous vous répondrons sous 24h.`, 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Envoyer le message';
            }, 1200);
        });
    }

    function showStatus(msg, type) {
        formStatus.textContent = msg;
        formStatus.className = `form__status ${type}`;
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form__status';
        }, 6000);
    }

    /* ---------- 9. Newsletter ---------- */
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', e => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            alert(`Merci ! ${input.value} est maintenant inscrit à notre newsletter.`);
            input.value = '';
        });
    }

    /* ---------- 10. Année du footer ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- 11. Scroll doux pour liens d'ancrage ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

})();
