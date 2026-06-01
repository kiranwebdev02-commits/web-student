/* CodeVerse Academy - Main Interactions Engine */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial State & Configuration
    initPreloader();
    initTheme();
    initStickyNavbar();
    initMobileNav();
    initScrollProgress();
    initActiveNavHighlight();
    initBackToTop();
    initCodeCopy();
    initAccordion();
    initParticles();
    initTypingEffect();
    initSearchFilter();
    
    // 2. Global Progress Tracking Configuration
    initProgressTracker();
});

// --- Loader System ---
function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";
            }, 300);
        });
    }
}

// --- Theme Toggler (Dark/Light Mode) ---
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (!themeBtn) return;
    
    const applyTheme = (theme) => {
        if (theme === "light") {
            document.body.classList.add("light-theme");
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.classList.remove("light-theme");
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    };

    // Check saved state or system default
    const savedTheme = localStorage.getItem("codeverse_theme") || "dark";
    applyTheme(savedTheme);

    themeBtn.addEventListener("click", () => {
        const currentTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
        localStorage.setItem("codeverse_theme", currentTheme);
        applyTheme(currentTheme);
    });
}

// --- Sticky Header Scroll Styling ---
function initStickyNavbar() {
    const navbar = document.querySelector(".navbar-custom");
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger immediately to check page reload state
}

// --- Mobile Navigation Hamburguer ---
function initMobileNav() {
    const burgerBtn = document.querySelector(".hamburger-custom");
    const navMenu = document.querySelector(".nav-menu-custom");
    if (!burgerBtn || !navMenu) return;

    burgerBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navMenu.classList.toggle("open");
        burgerBtn.querySelector("i").classList.toggle("fa-bars");
        burgerBtn.querySelector("i").classList.toggle("fa-times");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (navMenu.classList.contains("open") && !navMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
            navMenu.classList.remove("open");
            burgerBtn.querySelector("i").classList.add("fa-bars");
            burgerBtn.querySelector("i").classList.remove("fa-times");
        }
    });

    // Close menu when clicking a mobile nav link
    const navLinks = document.querySelectorAll(".nav-link-custom");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            burgerBtn.querySelector("i").classList.add("fa-bars");
            burgerBtn.querySelector("i").classList.remove("fa-times");
        });
    });
}

// --- Top Scroll Indicator Progress Bar ---
function initScrollProgress() {
    const bar = document.querySelector(".scroll-progress-bar");
    if (!bar) return;

    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (totalHeight === 0) return;
        const scrolled = (window.scrollY / totalHeight) * 100;
        bar.style.width = scrolled + "%";
    });
}

// --- Dynamic Menu Element Active Highlighting ---
function initActiveNavHighlight() {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-link-custom");

    navLinks.forEach(link => {
        const linkHref = link.getAttribute("href");
        if (linkHref === currentPath || (currentPath === "" && linkHref === "index.html")) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// --- Back To Top Actions ---
function initBackToTop() {
    const bttBtn = document.getElementById("back-to-top-btn");
    if (!bttBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            bttBtn.classList.add("visible");
        } else {
            bttBtn.classList.remove("visible");
        }
    });

    bttBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// --- Clipboard Code Copy Mechanism ---
function initCodeCopy() {
    const copyBtns = document.querySelectorAll(".sandbox-copy-btn");
    
    copyBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const preBlock = btn.closest(".code-sandbox-mockup").querySelector("code");
            if (!preBlock) return;

            // Copy text content minus tags
            const textToCopy = preBlock.innerText;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const icon = btn.querySelector("i");
                const originalHtml = btn.innerHTML;
                
                btn.innerHTML = '<i class="fas fa-check text-success"></i> Copied!';
                btn.classList.add("text-white");
                
                setTimeout(() => {
                    btn.innerHTML = originalHtml;
                    btn.classList.remove("text-white");
                }, 2000);
            }).catch(err => {
                console.error("Copy failed: ", err);
            });
        });
    });
}

// --- Interactive Collapsible Accordion (FAQ & CheatSheets) ---
function initAccordion() {
    const headers = document.querySelectorAll(".faq-header");
    
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.closest(".faq-item");
            const isActive = item.classList.contains("active");
            
            // Toggle active class
            item.classList.toggle("active");
            
            // Auto close sibling elements
            const siblings = item.parentNode.querySelectorAll(".faq-item");
            siblings.forEach(sibling => {
                if (sibling !== item) {
                    sibling.classList.remove("active");
                }
            });
        });
    });
}

// --- Canvas Technology Drift Particles System ---
function initParticles() {
    const canvas = document.getElementById("hero-particles");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    const symbols = ["<>", "{}", "[]", "$", "JS", "CSS", "PY", "React", "HTML", "PHP", "&&", "||", "=>"];

    const resizeCanvas = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.fontSize = Math.floor(Math.random() * 12) + 10;
            this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
            this.alpha = Math.random() * 0.2 + 0.1;
            this.rotation = Math.random() * Math.PI;
            this.rotationSpeed = (Math.random() - 0.5) * 0.005;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;

            // Bounce or wrap edges
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            // Dynamic color handling depending on body theme class
            const isLight = document.body.classList.contains("light-theme");
            ctx.fillStyle = isLight 
                ? `rgba(29, 78, 216, ${this.alpha})` // slate blue
                : `rgba(6, 182, 212, ${this.alpha})`; // neon cyan
            ctx.font = `500 ${this.fontSize}px 'Fira Code', monospace`;
            ctx.fillText(this.symbol, 0, 0);
            ctx.restore();
        }
    }

    // Spawn initial particles
    const particleCount = Math.min(Math.floor(canvas.width / 30), 40);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    };
    animate();
}

// --- Typing Hero Headline Animation ---
function initTypingEffect() {
    const el = document.getElementById("typing-text");
    if (!el) return;

    const phrases = ["Master Web Development", "Build Modern Applications", "Code Futuristic Interfaces", "Become a Professional Engineer"];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
        const currentPhrase = phrases[phraseIdx];
        if (isDeleting) {
            el.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 50;
        } else {
            el.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 120;
        }

        if (!isDeleting && charIdx === currentPhrase.length) {
            // Stop at complete phrase, pause, then delete
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    };

    setTimeout(type, 1000);
}

// --- Instant Search & Filter Dashboard Cards ---
function initSearchFilter() {
    // 1. Tech page search filter
    const techSearch = document.getElementById("tech-search-input");
    if (techSearch) {
        techSearch.addEventListener("input", (e) => {
            const val = e.target.value.toLowerCase().trim();
            const cards = document.querySelectorAll(".tech-card");
            
            cards.forEach(card => {
                const title = card.querySelector(".tech-card-title").textContent.toLowerCase();
                const desc = card.querySelector(".tech-card-description").textContent.toLowerCase();
                if (title.includes(val) || desc.includes(val)) {
                    card.closest(".tech-grid-item").style.display = "block";
                } else {
                    card.closest(".tech-grid-item").style.display = "none";
                }
            });
        });
    }

    // 2. Global Navbar Search filter
    const globalSearch = document.getElementById("global-search-input");
    if (globalSearch) {
        globalSearch.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                const query = globalSearch.value.toLowerCase().trim();
                if (query === "") return;
                
                // If we are on index.html, search tech cards. Otherwise, redirect to index.html with a query param.
                const isHome = window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/");
                if (isHome) {
                    const cardsSection = document.getElementById("technologies-section");
                    if (cardsSection) {
                        cardsSection.scrollIntoView({ behavior: "smooth" });
                        const techSearchBox = document.getElementById("tech-search-input");
                        if (techSearchBox) {
                            techSearchBox.value = query;
                            // Trigger input event
                            techSearchBox.dispatchEvent(new Event("input"));
                        }
                    }
                } else {
                    window.location.href = `index.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }

    // Load URL search parameters on Home page
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get("search");
    if (searchParam && (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/"))) {
        setTimeout(() => {
            const cardsSection = document.getElementById("technologies-section");
            const techSearchBox = document.getElementById("tech-search-input");
            if (cardsSection && techSearchBox) {
                cardsSection.scrollIntoView({ behavior: "smooth" });
                techSearchBox.value = searchParam;
                techSearchBox.dispatchEvent(new Event("input"));
            }
        }, 500);
    }

    // Category Grid Buttons Filter (Homepage & Projects Page)
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from siblings
            btn.parentNode.querySelector(".filter-btn.active").classList.remove("active");
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-filter");
            const items = document.querySelectorAll(".filterable-item");
            
            items.forEach(item => {
                const itemCategory = item.getAttribute("data-category");
                if (category === "all" || itemCategory === category || itemCategory.split(" ").includes(category)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}

// --- Global Academy Learning Progress Tracker System ---
const COURSE_CHECKBOXES_DATABASE = {
    "html": ["html-1", "html-2", "html-3"],
    "css": ["css-1", "css-2", "css-3"],
    "js": ["js-1", "js-2", "js-3"],
    "bootstrap": ["bootstrap-1", "bootstrap-2", "bootstrap-3"],
    "jquery": ["jquery-1", "jquery-2", "jquery-3"],
    "php": ["php-1", "php-2", "php-3"],
    "mysql": ["mysql-1", "mysql-2", "mysql-3"],
    "python": ["python-1", "python-2", "python-3"],
    "react": ["react-1", "react-2", "react-3"],
    "node": ["node-1", "node-2", "node-3"],
    "apis": ["apis-1", "apis-2", "apis-3"],
    "scraping": ["scraping-1", "scraping-2", "scraping-3"],
    "git": ["git-1", "git-2", "git-3"]
};

function initProgressTracker() {
    // 1. Connect stateful checkboxes on specific tech detail pages
    const checkInputs = document.querySelectorAll(".lesson-check-input");
    
    // Determine active tech page context (e.g. html.html -> 'html')
    const path = window.location.pathname.split("/").pop();
    const techKey = path.split(".")[0];
    
    if (COURSE_CHECKBOXES_DATABASE[techKey] && checkInputs.length > 0) {
        // Load existing checkbox states
        const savedProgress = JSON.parse(localStorage.getItem("codeverse_progress")) || {};
        
        checkInputs.forEach((input, index) => {
            const boxId = `${techKey}-${index + 1}`;
            input.setAttribute("id", boxId);
            
            if (savedProgress[boxId]) {
                input.checked = true;
            }
            
            input.addEventListener("change", () => {
                const latestProgress = JSON.parse(localStorage.getItem("codeverse_progress")) || {};
                latestProgress[boxId] = input.checked;
                localStorage.setItem("codeverse_progress", JSON.stringify(latestProgress));
                
                // Recalculate and update interface progress counters
                updateAcademyProgress();
            });
        });
    }

    // 2. Perform initial paint of progress indicators
    updateAcademyProgress();
}

function updateAcademyProgress() {
    const savedProgress = JSON.parse(localStorage.getItem("codeverse_progress")) || {};
    
    // Count total boxes vs completed boxes
    let totalLessonsCount = 0;
    let completedLessonsCount = 0;
    
    // Map indicating if each specific technology is 100% completed
    const techCompletionMap = {};
    
    Object.keys(COURSE_CHECKBOXES_DATABASE).forEach(tech => {
        const lessonList = COURSE_CHECKBOXES_DATABASE[tech];
        let completedForThisTech = 0;
        
        lessonList.forEach(lessonId => {
            totalLessonsCount++;
            if (savedProgress[lessonId]) {
                completedLessonsCount++;
                completedForThisTech++;
            }
        });
        
        // Mark as completed only if all lessons for this tech are checked
        techCompletionMap[tech] = completedForThisTech === lessonList.length;
    });

    const completionPercentage = totalLessonsCount > 0 
        ? Math.round((completedLessonsCount / totalLessonsCount) * 100) 
        : 0;

    // A. Update Navbar progress text
    const navText = document.getElementById("nav-progress-text");
    if (navText) {
        navText.textContent = `${completionPercentage}%`;
    }

    // B. Update Homepage card badges (check circles for 100% completed tech)
    Object.keys(techCompletionMap).forEach(tech => {
        const badge = document.getElementById(`check-${tech}`);
        if (badge) {
            if (techCompletionMap[tech]) {
                badge.classList.add("completed");
            } else {
                badge.classList.remove("completed");
            }
        }
    });

    // C. Update Homepage Main Progress dashboard
    const fill = document.getElementById("large-progress-fill");
    const countLabel = document.getElementById("large-progress-count");
    const percentLabel = document.getElementById("large-progress-percent");
    const completedTechCountLabel = document.getElementById("completed-tech-count");

    if (fill) fill.style.width = `${completionPercentage}%`;
    if (countLabel) countLabel.textContent = `${completedLessonsCount} / ${totalLessonsCount}`;
    if (percentLabel) percentLabel.textContent = `${completionPercentage}%`;
    
    if (completedTechCountLabel) {
        let completedTechs = 0;
        Object.values(techCompletionMap).forEach(val => {
            if (val) completedTechs++;
        });
        completedTechCountLabel.textContent = completedTechs;
    }
}
