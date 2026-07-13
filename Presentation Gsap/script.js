document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP ScrollTrigger Plugin securely
    gsap.registerPlugin(ScrollTrigger);

    // Initialization Callbacks
    initPreloader();
    initCustomCursor();
    initGlobalScrollProgress();
    generateGoldParticles();
    initGsapTimelines();
    initThreeDTilt();
    initIngredientsAccordion();
});

/* ==========================================================================
   PRELOADER ENGINE
   ========================================================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const line = document.querySelector('.preloader-line');
    
    // Simulate real asset computation track loading
    let tl = gsap.timeline();
    tl.to(line, {
        width: "100%",
        duration: 2.5,
        ease: "power2.inOut"
    });
    tl.to(preloader, {
        opacity: 0,
        y: "-100%",
        duration: 1.2,
        ease: "power4.inOut",
        onComplete: () => {
            preloader.style.display = 'none';
            // Trigger Hero Cinematic sequence right as preloader leaves
            triggerHeroReveal();
        }
    });
}

/* ==========================================================================
   CUSTOM CURSOR SYSTEM
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const glow = document.getElementById('customCursorGlow');
    
    window.addEventListener('mousemove', (e) => {
        // Core structural mapping tracking mouse pointer coordinates
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.05 });
        gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.15 });
    });

    // Capture luxury link interactions to adjust visual states
    const highTierTargets = document.querySelectorAll('a, button, .accordion-item, .product-card');
    highTierTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            glow.classList.add('custom-cursor-hover');
            gsap.to(glow, { width: 65, height: 65, duration: 0.3 });
        });
        target.addEventListener('mouseleave', () => {
            glow.classList.remove('custom-cursor-hover');
            gsap.to(glow, { width: 40, height: 40, duration: 0.3 });
        });
    });
}

/* ==========================================================================
   GLOBAL SCROLL ENGINE TRACKING
   ========================================================================== */
function initGlobalScrollProgress() {
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
        
        // Handle Sticky Navbar Transformation Switch
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });
}

/* ==========================================================================
   GENERATION OF CINEMATIC PARTICLES
   ========================================================================== */
function generateGoldParticles() {
    const container = document.getElementById('heroParticles');
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('gold-particle');
        
        // Random scaling vectors and positioning configurations
        const size = Math.random() * 5 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.6 + 0.1;

        container.appendChild(particle);

        // Slow organic spatial drifting animation loops
        gsap.to(particle, {
            y: Math.random() * -120 - 40,
            x: Math.random() * 40 - 20,
            duration: Math.random() * 6 + 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 2
        });
    }
}

/* ==========================================================================
   CINEMATIC HERO REVEAL TRIGGER
   ========================================================================== */
function triggerHeroReveal() {
    let heroTl = gsap.timeline();

    // Soft architectural fade-in from absolute void setup
    heroTl.fromTo("#hero", { opacity: 0 }, { opacity: 1, duration: 1 });
    
    // Split text simulation letter-by-letter reveal vector
    const titleEl = document.getElementById('heroTitle');
    const titleText = titleEl.innerHTML;
    
    heroTl.from(".hero-tagline", { opacity: 0, y: 15, duration: 0.8, ease: "power2.out" }, "-=0.5");
    
    // Smooth Scale Up Product Reveal
    heroTl.fromTo("#heroBottle", 
        { scale: 0.4, opacity: 0, rotationY: -90 }, 
        { scale: 1, opacity: 1, rotationY: 0, duration: 2.2, ease: "power3.out" }, 
        "-=0.6"
    );

    heroTl.from(".hero-desc", { opacity: 0, y: 20, duration: 1, ease: "power2.out" }, "-=1.2");
    heroTl.from(".hero-cta-group", { opacity: 0, y: 20, duration: 0.8, ease: "power2.out" }, "-=0.9");
    
    // Activate dynamic tracking for ambient backlighting parallax updates
    window.addEventListener('mousemove', runMouseParallax);
}

function runMouseParallax(e) {
    const bottle = document.getElementById('heroBottleWrap');
    const glow = document.querySelector('.hero-bg-glow');
    
    const xForce = (e.clientX - window.innerWidth / 2) / 45;
    const yForce = (e.clientY - window.innerHeight / 2) / 45;

    gsap.to(bottle, { rotateY: xForce, rotateX: -yForce, duration: 0.6, ease: "power1.out" });
    gsap.to(glow, { x: xForce * 1.5, y: yForce * 1.5, duration: 0.8, ease: "power1.out" });
}

/* ==========================================================================
   GSAP ENGINE CORE SCROLL ANIMATION SYSTEMS
   ========================================================================== */
function initGsapTimelines() {
    
    /* ----------------------------------------------------------------------
       APPLE-STYLE SCROLL STORY CONTAINER PINNING & TRANSLATIONS
       ---------------------------------------------------------------------- */
    const storyContainer = document.querySelector('.scroll-story-section');
    const storyBottleSpace = document.getElementById('storyBottleSpace');
    const mainHeroBottle = document.getElementById('heroBottle');

    // Duplicate/Teleport structural clone of bottle architecture directly into fixed scene context frame
    const clonedBottle = mainHeroBottle.cloneNode(true);
    clonedBottle.id = "storyContextBottle";
    storyBottleSpace.appendChild(clonedBottle);

    const masterStoryTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".story-pin-trigger",
            start: "top top",
            end: "+=350%", // Extended timeline depth mapping scroll density
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
                // Dynamically update text block panels visibility indexes based on scrub step bounds
                const progress = self.progress;
                const panels = document.querySelectorAll('.story-panel');
                
                panels.forEach(p => p.classList.remove('active'));
                
                if (progress < 0.25) panels[0].classList.add('active');
                else if (progress >= 0.25 && progress < 0.50) panels[1].classList.add('active');
                else if (progress >= 0.50 && progress < 0.75) panels[2].classList.add('active');
                else if (progress >= 0.75) panels[3].classList.add('active');
            }
        }
    });

    // SCENE 1: Camera zoom and initialization environment activation
    masterStoryTl.fromTo("#storyContextBottle", 
        { scale: 0.9, y: 100, rotateY: 0 }, 
        { scale: 1.3, y: 0, rotateY: 180, duration: 1.5, ease: "none" }
    );
    masterStoryTl.to("#storyMist", { opacity: 0.8, duration: 0.8 }, "-=1.2");

    // SCENE 2: Displace bottle laterally to bring forward contextual ingredients arrays
    masterStoryTl.to("#storyContextBottle", { x: "-30%", rotateY: 360, scale: 1.1, duration: 2, ease: "none" });
    masterStoryTl.to("#ingredientScatter", { opacity: 1, duration: 1 }, "-=1.5");
    masterStoryTl.to(".ing-item", { 
        y: () => Math.random() * -60 - 20, 
        rotation: () => Math.random() * 45, 
        stagger: 0.15, 
        duration: 2 
    }, "-=1.8");

    // SCENE 3: Open cap animation, mutate fluid metric scale vectors
    masterStoryTl.to("#storyContextBottle .bottle-cap", { y: -80, opacity: 0, rotateX: 45, duration: 1.5, ease: "power2.out" });
    masterStoryTl.to("#storyContextBottle .liquid-fluid", { height: "35%", duration: 1.5 }, "-=1.0");

    // SCENE 4: Luxury resolution state transition
    masterStoryTl.to("#storyContextBottle", { x: "0%", y: -30, scale: 1.0, rotateY: 720, duration: 2, ease: "none" });
    masterStoryTl.to("#ingredientScatter", { opacity: 0, duration: 0.8 }, "-=1.5");
    masterStoryTl.to("#storyMist", { background: "radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(0,0,0,0) 70%)", duration: 1.5 }, "-=1");

    /* ----------------------------------------------------------------------
       PERFUME COLLECTION PRODUCT CARDS STAGGER
       ---------------------------------------------------------------------- */
    gsap.from(".product-card", {
        scrollTrigger: {
            trigger: ".collection-section",
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 80,
        stagger: 0.25,
        duration: 1.2,
        ease: "power4.out"
    });

    /* ----------------------------------------------------------------------
       IMMERSIVE EXPERIENCE EXPERIMENTAL ENGINE SMOKE & LIGHT
       ---------------------------------------------------------------------- */
    gsap.fromTo("#expFog", 
        { x: "-20%" }, 
        { 
            x: "20%", 
            scrollTrigger: {
                trigger: ".experience-section",
                scrub: 2,
                start: "top bottom",
                end: "bottom top"
            } 
        }
    );

    /* ----------------------------------------------------------------------
       HORIZONTAL SCROLL GALLERY TRACKING SETUP
       ---------------------------------------------------------------------- */
    const horizontalTrack = document.getElementById('horizontalTrack');
    
    gsap.to(horizontalTrack, {
        x: () => -(horizontalTrack.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: "#horizontalTrigger",
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + horizontalTrack.scrollWidth,
            invalidateOnRefresh: true
        }
    });
}

/* ==========================================================================
   3D TILT INTERACTIVE PRODUCT MATRIX
   ========================================================================== */
function initThreeDTilt() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top; 
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            // Calculate rotational forces down to fractional offsets
            const tiltX = (yc - y) / 10;
            const tiltY = -(xc - x) / 10;
            
            gsap.to(card, {
                rotateX: tiltX,
                rotateY: tiltY,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.6,
                ease: "power4.out",
                overwrite: "auto"
            });
        });
    });
}

/* ==========================================================================
   EDITORIAL INGREDIENTS ACCORDION TABS
   ========================================================================== */
function initIngredientsAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    const visuals = document.querySelectorAll('.ingredient-visual');

    items.forEach(item => {
        item.addEventListener('click', () => {
            items.forEach(i => i.classList.remove('active'));
            visuals.forEach(v => v.classList.remove('active'));

            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Subtle editorial bounce accent transition inside content frame
            gsap.fromTo(document.getElementById(targetId).querySelector('.visual-caption'),
                { x: -10, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
            );
        });
    });
}