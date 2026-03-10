// Strict scroll reset logic on load
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

// Clear hash dynamically if a user refreshes mid-hash anchored URL
if (window.location.hash) {
    window.history.replaceState(null, null, window.location.pathname + window.location.search);
}

document.addEventListener('DOMContentLoaded', () => {

    // 1. STICKY HEADER SCROLL EFFECT
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. MOBILE MENU TOGGLE
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');

        // Toggle hamburger icon animation
        const spans = mobileMenuBtn.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Close menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 3. CONTACT FORM HANDLING
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = 'Preparing message...';

            const name = document.getElementById('name').value;
            const business = document.getElementById('business').value;
            const whatsapp = document.getElementById('whatsapp').value;
            const type = document.getElementById('type').value;
            const packageInterest = document.getElementById('package').value;
            const message = document.getElementById('message').value;

            const text = `Hi ShowUp Digital! 👋\n\nName: ${name}\nBusiness: ${business}\nMy WhatsApp: ${whatsapp}\nType of Business: ${type}\nPackage Interest: ${packageInterest}\n\nMessage: ${message}`;
            const encodedText = encodeURIComponent(text);

            const waLink = `https://wa.me/919500091029?text=${encodedText}`;

            setTimeout(() => {
                btn.innerHTML = originalText;
                contactForm.reset();
                window.open(waLink, '_blank');
            }, 600);
        });
    }

    // 4. ADD REVEAL DYNAMICALLY
    const addRevealClass = (selector, delay = 0) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add('reveal');
            if (delay) el.style.transitionDelay = `${index * delay}s`;
        });
    };

    addRevealClass('.hero-title');
    addRevealClass('.hero-subtitle', 0.1);
    addRevealClass('.hero-buttons', 0.2);
    addRevealClass('.problem-card', 0.1);
    addRevealClass('.step-card', 0.1);
    addRevealClass('.service-box', 0.1);
    addRevealClass('.pricing-teaser .service-box', 0.15);
    addRevealClass('.portfolio-card', 0.1);

    const cards3D = document.querySelectorAll('.problem-card, .service-box, .portfolio-card');
    cards3D.forEach(card => card.classList.add('hover-3d'));

    // 5. SCROLL REVEAL OBSERVER
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('in-view');
        });
    }, 2000);

    // 6. THREE.JS 3D BACKGROUND
    const init3D = () => {
        if (typeof THREE === 'undefined') return;

        const canvas = document.getElementById('bgCanvas');
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create a golden, wireframe, abstract sphere (Icosahedron)
        const geometry = new THREE.IcosahedronGeometry(2, 1);
        const material = new THREE.MeshBasicMaterial({
            color: 0xcba258,
            wireframe: true,
            transparent: true,
            opacity: 0.2
        });

        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.x = window.innerWidth > 768 ? 3 : 0;
        scene.add(sphere);

        // Add some floating dust particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 200;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 15;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particlesMaterial = new THREE.PointsMaterial({
            size: 0.05,
            color: 0xcba258,
            transparent: true,
            opacity: 0.8, // Changed from 0.4 to 0.8
            blending: THREE.AdditiveBlending
        });

        particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        camera.position.z = 5;

        // Mouse movement interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX - windowHalfX);
            mouseY = (e.clientY - windowHalfY);
        });

        // Animation Loop
        const clock = new THREE.Clock();
        const tick = () => {
            const elapsedTime = clock.getElapsedTime();

            sphere.rotation.y = .1 * elapsedTime;
            sphere.rotation.x = .05 * elapsedTime;
            particlesMesh.rotation.y = -0.05 * elapsedTime;

            // Smooth mouse follow parallax
            targetX = mouseX * .001;
            targetY = mouseY * .001;

            sphere.rotation.y += 0.05 * (targetX - sphere.rotation.y);
            sphere.rotation.x += 0.05 * (targetY - sphere.rotation.x);

            particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
            particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);

            renderer.render(scene, camera);
            window.requestAnimationFrame(tick);
        };

        tick();

        // Handle Resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            sphere.position.x = window.innerWidth > 768 ? 3 : 0;
        });

        // 7. THEME SWITCHER LOGIC (REMOVED)
    };

    setTimeout(init3D, 200);

    // 8. PRELOADER & DECRYPT EFFECT
    const preloader = document.getElementById('preloader');

    // Note: window.onload inside DOMContentLoaded might not fire if it already loaded. 
    // Usually it's better to just run it immediately or with a timeout for the preloader.
    setTimeout(() => {
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }
    }, 2500);

    // 9. CUSTOM MAGNETIC CURSOR
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    let cursorMouseX = window.innerWidth / 2;
    let cursorMouseY = window.innerHeight / 2;
    let outlineX = window.innerWidth / 2;
    let outlineY = window.innerHeight / 2;
    let isMagnetic = false;
    let targetButton = null;

    if (cursorDot && cursorOutline) {
        document.addEventListener('mousemove', (e) => {
            cursorMouseX = e.clientX;
            cursorMouseY = e.clientY;
            if (!isMagnetic) {
                cursorDot.style.left = `${cursorMouseX}px`;
                cursorDot.style.top = `${cursorMouseY}px`;
            }
        });

        const loopCursor = () => {
            outlineX += (cursorMouseX - outlineX) * 0.15;
            outlineY += (cursorMouseY - outlineY) * 0.15;
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
            requestAnimationFrame(loopCursor);
        };
        loopCursor();

        const hoverElements = document.querySelectorAll('a, button, input, textarea');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
                if (el.classList.contains('btn')) {
                    isMagnetic = true;
                    targetButton = el;
                }
                cursorDot.style.transform = 'translate(-50%, -50%) rotate(180deg)';
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
                if (el.classList.contains('btn')) {
                    isMagnetic = false;
                    targetButton.style.transform = 'translate(0px, 0px)';
                    targetButton = null;
                }
                cursorDot.style.transform = 'translate(-50%, -50%) rotate(0deg)';
            });
        });
    }



    // PRICING MODAL LOGIC
    const packages = {
        basic: {
            name: 'BASIC', price: 'LKR 15,000', tagline: 'Get online today — clean, simple, effective',
            included: ['Single page scrollable website', 'Mobile-friendly design', 'WhatsApp booking form', 'Services & packages listed', 'Contact details & location', 'Built for Google indexing', '1 year domain registration — included', 'SSL security (https://) — included', '1 round of revisions', '10–15 day delivery', 'Full site ownership', 'Google Meet handover walkthrough'],
            excluded: ['Portfolio photo gallery', 'Instagram photo gallery', 'Testimonials section', 'Animations & effects', 'Multiple separate pages', 'Reels / video section', 'Venue credibility bar']
        },
        starter: {
            name: 'STARTER', price: 'LKR 30,000', tagline: 'A proper website with your work on display',
            included: ['Up to 4 pages', 'Mobile-friendly design', 'WhatsApp booking form', 'Portfolio gallery (up to 8 photos)', 'Testimonials section', 'Services & packages section', 'Contact details & location', 'Built for Google indexing', '1 year domain registration — included', 'SSL security (https://) — included', '1 round of revisions', '10–15 day delivery', 'Full site ownership', 'Google Meet handover walkthrough'],
            excluded: ['Instagram photo gallery', 'Animations & effects', 'Reels / video section', 'Venue credibility bar', 'Stats counter section']
        },
        professional: {
            name: 'PROFESSIONAL', price: 'LKR 60,000', tagline: 'Everything you need to stand out and get booked',
            included: ['Up to 7 pages', 'Premium mobile-first design', 'WhatsApp booking form', 'Full portfolio gallery', 'Instagram photo gallery', 'Testimonials section', 'Services & packages section', 'Smooth animations & effects', 'Stats counter section', 'Built for Google indexing', '1 year domain registration — included', 'SSL security (https://) — included', '2 rounds of revisions', '10–15 day delivery', 'Full site ownership', 'Google Meet handover walkthrough'],
            excluded: ['Reels / video section', 'Venue credibility bar', 'Masterclass / events section', 'Floating WhatsApp button']
        },
        premium: {
            name: 'PREMIUM', price: 'LKR 100,000', tagline: 'A complete luxury website — every feature, nothing held back',
            included: ['All pages your business needs', 'Luxury design with animations', 'WhatsApp booking form', 'Full portfolio gallery', 'Instagram photo gallery', 'Reels / video section', 'Venue credibility bar', 'Testimonials section', 'Stats counter section', 'Masterclass / events section', 'Floating WhatsApp button', 'Built for Google indexing', '1 year domain registration — included', 'SSL security (https://) — included', '2 rounds of revisions', '10–15 day delivery', 'Full site ownership', 'Google Meet handover walkthrough'],
            excluded: ['Nothing — this is the complete package ✦']
        }
    };

    const pricingModal = document.getElementById('pricingModal');
    const pricingModalClose = document.getElementById('pricingModalClose');
    const pricingModalBtn = document.getElementById('pricingModalBtn');

    if (pricingModal && document.querySelectorAll('.pricing-trigger').length > 0) {
        document.querySelectorAll('.pricing-trigger').forEach(card => {
            card.addEventListener('click', () => {
                const pkg = packages[card.dataset.package];
                document.getElementById('pricingModalName').textContent = pkg.name;
                document.getElementById('pricingModalPrice').textContent = pkg.price;
                document.getElementById('pricingModalTagline').textContent = pkg.tagline;
                const included = pkg.included.map(i => `<li style="margin-bottom:10px; color:var(--text-main);"><span style="color:var(--primary); margin-right:8px;">✓</span>${i}</li>`).join('');
                const excluded = pkg.excluded.map(i => `<li style="margin-bottom:10px; color:var(--text-muted); opacity:0.6;"><span style="color:#666; margin-right:8px;">–</span>${i}</li>`).join('');
                document.getElementById('pricingModalFeatures').innerHTML = `<ul style="list-style:none; padding:0; margin:0;">${included}${excluded}</ul>`;
                if (card.dataset.package === 'professional') {
                    pricingModalBtn.className = 'btn btn-primary';
                } else {
                    pricingModalBtn.className = 'btn btn-outline';
                }
                pricingModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });

        pricingModalClose.addEventListener('click', () => {
            pricingModal.style.display = 'none';
            document.body.style.overflow = '';
        });

        pricingModal.addEventListener('click', (e) => {
            if (e.target === pricingModal) {
                pricingModal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });

        pricingModalBtn.addEventListener('click', () => {
            pricingModal.style.display = 'none';
            document.body.style.overflow = '';
        });
    }

    // 11. FAQ ACCORDION
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other faqs
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 40 + "px"; // +40 for padding
            }
        });
    });

    // 12. TESTIMONIAL CAROUSEL
    const track = document.querySelector('.carousel-track');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    if (track && dots.length > 0) {
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));

                // Update active dot
                dots.forEach(d => d.classList.remove('active'));
                e.target.classList.add('active');

                // Move track (each card is 33.333% of the track, so we move track by -33.333% * index)
                track.style.transform = `translateX(-${index * 33.333}%)`;
            });
        });

        // Auto play carousel
        let currentSlide = 0;
        setInterval(() => {
            currentSlide = (currentSlide + 1) % dots.length;
            dots[currentSlide].click();
        }, 5000);
    }

    // 13. STATS COUNTER ANIMATION
    const stats = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const countUp = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCount);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for stats
    if (stats.length > 0) {
        const statsSection = document.querySelector('.stats');
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                countUp();
                hasCounted = true;
            }
        }, { threshold: 0.5 });

        if (statsSection) observer.observe(statsSection);
    }

    // 14. SERVICE MODALS
    const serviceTriggers = document.querySelectorAll('.service-box.modal-trigger');
    const serviceModal = document.getElementById('service-modal-container');
    const serviceModalBody = document.getElementById('service-modal-body');
    const serviceClose = document.querySelector('.service-close');

    const serviceData = {
        'service-web': {
            title: 'Website Design & Development',
            desc: 'We build clean, mobile-friendly websites completely tailored for your service business. Everything is designed to convert visitors into WhatsApp bookings.',
            list: ['Custom UI/UX Design', 'Mobile-First Responsive', 'Optimised for Fast Loading', 'Premium Animations']
        },
        'service-booking': {
            title: 'WhatsApp Booking Form',
            desc: 'Every site includes a booking form that sends client details straight to your WhatsApp. No back-and-forth. Clients enquire any time — even at midnight.',
            list: ['Direct-to-Phone Lead Capture', 'Pre-qualifying Form Fields', 'Zero Friction for Clients', 'Automated Message Formatting']
        },
        'service-seo': {
            title: 'Built for Google',
            desc: 'We build your site with the right structure, headings, and page titles so Google can find and index your business from day one.',
            list: ['Proper page titles and headings', 'Clean site structure Google can read', 'Mobile-friendly build', 'Indexed and discoverable from day one']
        },
        'service-maintenance': {
            title: 'Ongoing Maintenance',
            desc: 'You should be focusing on serving your clients, not updating plugins or fixing broken code. We handle 100% of the technical heavy lifting for you every month.',
            list: ['Content & image updates on request', 'Technical support via WhatsApp', 'Domain & hosting guidance', 'Peace of mind — we handle the tech']
        }
    };

    if (serviceTriggers.length > 0 && serviceModal) {
        serviceTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const modalId = trigger.getAttribute('data-modal');
                const data = serviceData[modalId];

                if (data) {
                    let listHtml = data.list.map(item => `<li style="margin-bottom: 10px; color: var(--text-muted);">✓ ${item}</li>`).join('');

                    serviceModalBody.innerHTML = `
                        <h3 style="font-family: var(--font-heading); font-size: 2rem; color: var(--primary); margin-bottom: 15px;">${data.title}</h3>
                        <p style="color: var(--text-main); line-height: 1.6; margin-bottom: 25px;">${data.desc}</p>
                        <h4 style="font-family: var(--font-heading); margin-bottom: 15px;">What's Included:</h4>
                        <ul style="list-style-type: none; padding: 0;">${listHtml}</ul>
                        <a href="#contact" class="btn btn-primary" style="margin-top: 30px; display: inline-block;" onclick="document.getElementById('service-modal-container').classList.remove('active')">Get Started</a>
                    `;
                    serviceModal.classList.add('active');
                }
            });
        });

        if (serviceClose) {
            serviceClose.addEventListener('click', () => {
                serviceModal.classList.remove('active');
            });
        }
    }

    // 15. LOCALIZED GEOLOCATION COPY

    // 16. AUDIO MICRO-INTERACTIONS
    // Create soft click sound synthetically to avoid external asset dependencies
    const playClickSound = (freq = 600, type = 'sine', duration = 0.05) => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            // Quick decay for a "click" or "tick" sound
            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) { /* ignore if audio context blocked */ }
    };

    // Attach sound to interactive elements
    const interactiveEls = document.querySelectorAll('.btn, .faq-question, .dot, .lightbox-trigger');
    interactiveEls.forEach(el => {
        el.addEventListener('click', () => {
            playClickSound(400, 'sine', 0.05); // Thwump
        });
    });

    // 17. ROI CALCULATOR LOGIC
    const viewsSlider = document.getElementById('monthly-views');
    const valueSlider = document.getElementById('client-value');
    const viewsVal = document.getElementById('views-val');
    const valueVal = document.getElementById('value-val');
    const lostRev = document.getElementById('lost-revenue');
    const lostAnn = document.getElementById('lost-annual');

    const calculateROI = () => {
        if (!viewsSlider || !valueSlider) return;

        const views = parseInt(viewsSlider.value);
        const val = parseInt(valueSlider.value);

        // Update labels
        viewsVal.innerText = views.toLocaleString();
        valueVal.innerText = 'LKR ' + val.toLocaleString();

        // Math: 2% of visitors * average value
        const newClients = views * 0.02;
        const monthlyLoss = Math.round(newClients * val);
        const annualLoss = monthlyLoss * 12;

        // Animate numbers (simple quick snap)
        lostRev.innerText = 'LKR ' + monthlyLoss.toLocaleString();
        lostAnn.innerText = 'LKR ' + annualLoss.toLocaleString();

        // Trigger sound if function exists
        if (typeof playClickSound === 'function') {
            playClickSound(300 + (val / 5), 'sine', 0.02);
        }
    };

    if (viewsSlider && valueSlider) {
        viewsSlider.addEventListener('input', calculateROI);
        valueSlider.addEventListener('input', calculateROI);
    }

    // 18. GSAP SCROLL-LINKED ANIMATIONS 
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Parallax Hero Elements
        gsap.to('.hero-title', {
            y: 100, // Move down instead of up
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        // Staggered Service Cards Reveal
        gsap.from('.service-box', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: '.services-list-grid',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        // Portfolio Cards Parallax Overlap
        gsap.from('.portfolio-card', {
            y: 100,
            scale: 0.9,
            opacity: 0,
            duration: 1,
            stagger: 0.3,
            scrollTrigger: {
                trigger: '.portfolio-grid',
                start: 'top 75%',
                end: 'bottom center',
                scrub: 1
            }
        });

        // Abstract Mockup Parallax inside Portfolio
        gsap.to('.abstract-mockup', {
            y: -30,
            ease: 'none',
            scrollTrigger: {
                trigger: '.portfolio-image-wrap',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

});
