/* ============================================
   SOUNDWAVE 2026 - GSAP Animations
   ============================================ */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ============================================
// Custom Cursor
// ============================================
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.1 });
});

function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
}
animateRing();

// Cursor hover effect
document.querySelectorAll('a, button, .lineup-card, .ticket-card, .exp-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});

// ============================================
// Particle System
// ============================================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = ['168,85,247', '236,72,153', '59,130,246'][Math.floor(Math.random() * 3)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.fill();
    }
}

for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(168, 85, 247, ${0.05 * (1 - distance / 120)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateParticles);
}
animateParticles();

// ============================================
// Loader Animation
// ============================================
const loaderTl = gsap.timeline();
const loaderBar = document.querySelector('.loader-bar');
const loaderPercent = document.querySelector('.loader-percent');

loaderTl
    .to(loaderBar, {
        '--width': '100%',
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: function () {
            const progress = Math.round(this.progress() * 100);
            loaderPercent.textContent = progress;
            loaderBar.querySelector('::after') ||
                (loaderBar.style.setProperty('--w', progress + '%'));
        }
    })
    .to('.loader', {
        yPercent: -100,
        duration: 0.8,
        ease: 'power3.inOut',
        delay: 0.3
    })
    .set('.loader', { display: 'none' });

// Manually animate the bar fill
gsap.to({ val: 0 }, {
    val: 100,
    duration: 2,
    ease: 'power2.inOut',
    onUpdate: function () {
        const v = Math.round(this.targets()[0].val);
        loaderPercent.textContent = v;
        const bar = document.querySelector('.loader-bar');
        bar.style.background = `linear-gradient(90deg, var(--primary) 0%, var(--secondary) ${v}%, var(--border) ${v}%)`;
    }
});

// After loader completes, start hero animations
loaderTl.call(() => {
    heroAnimation();
});

// ============================================
// Hero Animation
// ============================================
function heroAnimation() {
    const heroTl = gsap.timeline();

    // Nav slide in
    heroTl.to('.nav', {
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Badge fade in
    heroTl.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.3');

    // Title - no animation, just fade in
    heroTl.to('.hero-title', {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
    }, '-=0.3');

    // Info section
    heroTl.to('.hero-info', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5');

    // CTA buttons
    heroTl.to('.hero-cta-group', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5');

    // Floating elements
    heroTl.to('.hero-float', {
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out'
    }, '-=0.8');

    // Scroll indicator
    heroTl.to('.hero-scroll-indicator', {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
    }, '-=0.3');

    // Continuous floating animation for decorative elements
    gsap.to('.float-1', {
        y: -20,
        rotation: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.float-2', {
        y: 15,
        rotation: -15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.float-3', {
        y: -12,
        rotation: 20,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

// ============================================
// Marquee Animation
// ============================================
const marqueeContent = document.querySelector('.marquee-content');
const marqueeWidth = marqueeContent.offsetWidth;

gsap.to('.marquee-content', {
    x: -marqueeWidth / 2,
    duration: 25,
    repeat: -1,
    ease: 'none'
});

// ============================================
// Scroll Animations
// ============================================

// Section Tags
gsap.utils.toArray('.section-tag').forEach(tag => {
    gsap.from(tag, {
        scrollTrigger: {
            trigger: tag,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power3.out'
    });
});

// Section Titles - reveal animation
gsap.utils.toArray('.title-reveal').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power4.out'
    });
});

// Section Descriptions
gsap.utils.toArray('.section-desc').forEach(desc => {
    gsap.from(desc, {
        scrollTrigger: {
            trigger: desc,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.3,
        ease: 'power3.out'
    });
});

// ============================================
// Lineup Cards Animation
// ============================================
gsap.utils.toArray('.lineup-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out'
    });

    // Parallax on card image
    gsap.to(card.querySelector('.card-img'), {
        scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        y: -30,
        ease: 'none'
    });
});

// Lineup Card 3D Tilt Effect
document.querySelectorAll('.lineup-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            transformPerspective: 1000,
            duration: 0.4,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: 'power2.out'
        });
    });
});

// ============================================
// Experience Cards Animation
// ============================================
gsap.utils.toArray('.exp-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out'
    });
});

// Icon spin on hover
document.querySelectorAll('.exp-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card.querySelector('.exp-icon svg'), {
            rotation: 360,
            duration: 0.6,
            ease: 'power2.out'
        });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.exp-icon svg'), {
            rotation: 0,
            duration: 0.6,
            ease: 'power2.out'
        });
    });
});

// ============================================
// Countdown
// ============================================
const eventDate = new Date('2026-08-15T15:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = eventDate - now;

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Animate number changes
    const updateNumber = (el, value) => {
        const formatted = String(value).padStart(2, '0');
        if (el.textContent !== formatted) {
            gsap.to(el, {
                textContent: formatted,
                duration: 0.3,
                snap: { textContent: 1 },
                ease: 'power2.out'
            });
            gsap.fromTo(el, { scale: 1.1 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
        }
    };

    updateNumber(daysEl, days);
    updateNumber(hoursEl, hours);
    updateNumber(minutesEl, minutes);
    updateNumber(secondsEl, seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Countdown scroll animation
gsap.from('.countdown-item', {
    scrollTrigger: {
        trigger: '.countdown-section',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    y: 40,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
});

// ============================================
// Ticket Cards Animation
// ============================================
gsap.utils.toArray('.ticket-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: '.tickets-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'back.out(1.2)'
    });
});

// Ticket card hover glow
document.querySelectorAll('.ticket-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
            radial-gradient(circle at ${x}px ${y}px, rgba(168, 85, 247, 0.08), transparent 50%),
            var(--bg-card)
        `;
    });

    card.addEventListener('mouseleave', () => {
        card.style.background = card.classList.contains('featured')
            ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.05), rgba(236, 72, 153, 0.03))'
            : 'var(--bg-card)';
    });
});

// Combo section
gsap.from('.tickets-combo', {
    scrollTrigger: {
        trigger: '.tickets-combo',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out'
});

// ============================================
// Venue Animation
// ============================================
gsap.from('.venue-map-placeholder', {
    scrollTrigger: {
        trigger: '.venue-content',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    x: -60,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
});

gsap.utils.toArray('.venue-detail-item').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: '.venue-details',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        x: 60,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.15,
        ease: 'power3.out'
    });
});

// ============================================
// FAQ Animation & Interaction
// ============================================
document.querySelectorAll('.faq-item').forEach((item, i) => {
    // Scroll animation
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 30,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power3.out'
    });

    // Click toggle
    const question = item.querySelector('.faq-question');
    const faqIcon = item.querySelector('.faq-icon');
    const faqAnswer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all others and rotate their icons back
        document.querySelectorAll('.faq-item').forEach(other => {
            if (other !== item) {
                other.classList.remove('active');
                gsap.to(other.querySelector('.faq-icon'), {
                    rotation: 0,
                    duration: 0.3,
                    ease: 'back.out'
                });
                const otherAnswer = other.querySelector('.faq-answer');
                gsap.to(otherAnswer, {
                    maxHeight: 0,
                    opacity: 0,
                    paddingTop: 0,
                    paddingBottom: 0,
                    duration: 0.3,
                    ease: 'power2.out',
                    onComplete: () => {
                        otherAnswer.setAttribute('hidden', '');
                    }
                });
            }
        });

        if (!isActive) {
            item.classList.add('active');
            // Rotate + to X
            gsap.to(faqIcon, {
                rotation: 45,
                duration: 0.3,
                ease: 'back.out'
            });
            // Show and animate answer
            faqAnswer.removeAttribute('hidden');
            gsap.from(faqAnswer, {
                maxHeight: 0,
                opacity: 0,
                paddingTop: 0,
                paddingBottom: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
            gsap.to(faqAnswer, {
                maxHeight: faqAnswer.scrollHeight,
                opacity: 1,
                paddingTop: 24,
                paddingBottom: 24,
                duration: 0.4,
                ease: 'power2.out'
            });
        } else {
            item.classList.remove('active');
            // Rotate X back to +
            gsap.to(faqIcon, {
                rotation: 0,
                duration: 0.3,
                ease: 'back.out'
            });
            // Hide answer
            gsap.to(faqAnswer, {
                maxHeight: 0,
                opacity: 0,
                paddingTop: 0,
                paddingBottom: 0,
                duration: 0.3,
                ease: 'power2.out',
                onComplete: () => {
                    faqAnswer.setAttribute('hidden', '');
                }
            });
        }
    });
});

// ============================================
// Final CTA Animation
// ============================================
gsap.from('.final-cta-content', {
    scrollTrigger: {
        trigger: '.final-cta',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    y: 60,
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: 'power3.out'
});

// Pulsing CTA button
gsap.to('.final-cta .btn-primary', {
    boxShadow: '0 0 60px rgba(168, 85, 247, 0.4), 0 0 120px rgba(236, 72, 153, 0.2)',
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ============================================
// Smooth Scroll Parallax
// ============================================
gsap.utils.toArray('.hero-gradient-1, .hero-gradient-2, .hero-gradient-3').forEach((el, i) => {
    gsap.to(el, {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: (i + 1) * 100,
        ease: 'none'
    });
});

// ============================================
// Magnetic Buttons
// ============================================
document.querySelectorAll('.btn, .nav-cta, .ticket-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
        });
    });
});

// ============================================
// Nav background on scroll
// ============================================
ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
        if (self.direction === 1) {
            gsap.to('.nav', { backdropFilter: 'blur(30px)', background: 'rgba(10, 10, 15, 0.9)', duration: 0.3 });
        } else {
            gsap.to('.nav', { backdropFilter: 'blur(20px)', background: 'rgba(10, 10, 15, 0.7)', duration: 0.3 });
        }
    }
});

// ============================================
// Active Nav Tab on Scroll (Scroll Spy)
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

sections.forEach(section => {
    const sectionId = section.getAttribute('id');

    ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            // Remove active from all
            navLinks.forEach(link => link.classList.remove('active'));
            // Add active to current
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                gsap.to(activeLink, {
                    color: 'var(--primary)',
                    textShadow: '0 0 10px rgba(168, 85, 247, 0.6)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
                activeLink.classList.add('active');
            }
        },
        onEnterBack: () => {
            // Remove active from all
            navLinks.forEach(link => link.classList.remove('active'));
            // Add active to current
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                gsap.to(activeLink, {
                    color: 'var(--primary)',
                    textShadow: '0 0 10px rgba(168, 85, 247, 0.6)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
                activeLink.classList.add('active');
            }
        }
    });
});

// ============================================
// Stagger animation for footer
// ============================================
gsap.from('.footer-col', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
    },
    y: 30,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power3.out'
});
