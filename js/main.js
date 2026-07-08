document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Sophisticated Initial Entrance Animation
    const tlLoader = gsap.timeline();
    
    // 1. Fade in logo
    tlLoader.to('.loader-logo', {
        opacity: 1,
        y: -10,
        duration: 1,
        ease: 'power2.out'
    })
    // 2. Hold logo, then fade it out
    .to('.loader-logo', {
        opacity: 0,
        y: -20,
        duration: 0.8,
        delay: 0.5,
        ease: 'power2.in'
    })
    // 3. Slide the loader up and reveal hero image
    .to('.loader', {
        yPercent: -100,
        duration: 1.2,
        ease: 'power4.inOut'
    })
    // 4. Hero image zoom out effect
    .fromTo('.hero-img', 
        { scale: 1.2, filter: 'brightness(0.5)' },
        { scale: 1, filter: 'brightness(1)', duration: 2, ease: 'power3.out' },
        "-=1"
    )
    // 5. Staggered fade up for hero text
    .fromTo('.hero-title', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
        "-=1.5"
    );

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (simplified for now)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animations for Text Reveals
    gsap.utils.toArray('.text-reveal').forEach(section => {
        gsap.fromTo(section.children, 
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Scroll Animations for Images
    gsap.utils.toArray('.img-reveal').forEach(imgWrapper => {
        gsap.fromTo(imgWrapper,
            { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
            {
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                duration: 1.5,
                ease: 'power3.inOut',
                scrollTrigger: {
                    trigger: imgWrapper,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Subtile image parallax
        const img = imgWrapper.querySelector('img');
        if (img) {
            gsap.fromTo(img,
                { scale: 1.1 },
                {
                    scale: 1,
                    duration: 1.5,
                    ease: 'power3.inOut',
                    scrollTrigger: {
                        trigger: imgWrapper,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
    });

    // Services Grid Fade Up
    gsap.utils.toArray('.fade-up').forEach(card => {
        gsap.fromTo(card,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Horizontal Scroll for Gallery
    const galleryTrack = document.querySelector('.gallery-track');
    if (galleryTrack) {
        // Calculate the total width to scroll
        const getScrollAmount = () => -(galleryTrack.scrollWidth - window.innerWidth + 100);

        const tween = gsap.to(galleryTrack, {
            x: getScrollAmount,
            ease: "none"
        });

        ScrollTrigger.create({
            trigger: ".gallery-wrapper",
            start: "top 20%",
            end: () => `+=${getScrollAmount() * -1}`,
            pin: true,
            animation: tween,
            scrub: 1,
            invalidateOnRefresh: true,
            markers: false
        });
    }

    // Modal Logic
    const modal = document.getElementById('contactModal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.querySelector('.close-btn');

    if (openBtn && modal && closeBtn) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent scrolling
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close on outside click
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});
