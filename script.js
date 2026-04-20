/* ============================================
   firas>dev - JavaScript
   ============================================ */

// ============================================
// 1. Language System
// ============================================

const languageSystem = {
    currentLang: localStorage.getItem('language') || 'ar',
    
    translations: {
        ar: {
            'home': 'الرئيسية',
            'overflow': 'Overflow',
            'viewport': 'Viewport',
            'media-queries': 'Media Queries',
            'search-placeholder': 'ابحث في الموقع...',
            'scroll-to-top': 'العودة للأعلى',
            'theme-toggle': 'تبديل الوضع',
        },
        en: {
            'home': 'Home',
            'overflow': 'Overflow',
            'viewport': 'Viewport',
            'media-queries': 'Media Queries',
            'search-placeholder': 'Search the site...',
            'scroll-to-top': 'Back to Top',
            'theme-toggle': 'Toggle Theme',
        }
    },

    init() {
        this.applyLanguage(this.currentLang);
        this.setupLanguageSwitchers();
    },

    applyLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Update all elements with data attributes
        document.querySelectorAll('[data-ar][data-en]').forEach(element => {
            const text = lang === 'ar' ? element.dataset.ar : element.dataset.en;
            if (element.tagName === 'INPUT') {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        });

        // Update placeholders
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.placeholder = lang === 'ar' ? 'ابحث في الموقع...' : 'Search the site...';
        }

        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === lang) {
                btn.classList.add('active');
            }
        });

        // Update navigation active state
        this.updateActiveNav();
    },

    setupLanguageSwitchers() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                this.applyLanguage(lang);
            });
        });
    },

    updateActiveNav() {
        const currentSection = this.getCurrentSection();
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === currentSection) {
                link.classList.add('active');
            }
        });
    },

    getCurrentSection() {
        const scrollPosition = window.scrollY + 100;
        const sections = document.querySelectorAll('.section');
        
        for (let section of sections) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                return section.id;
            }
        }
        return 'home';
    }
};

// ============================================
// 2. Theme System
// ============================================

const themeSystem = {
    currentTheme: localStorage.getItem('theme') || 'light',

    init() {
        this.applyTheme(this.currentTheme);
        this.setupThemeToggle();
    },

    applyTheme(theme) {
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update theme toggle button state
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.title = theme === 'dark' ? 'تبديل للوضع الفاتح' : 'تبديل للوضع الليلي';
        }
    },

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
                this.applyTheme(newTheme);
            });
        }
    },

    toggle() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
    }
};

// ============================================
// 3. Search System
// ============================================

const searchSystem = {
    searchData: [
        {
            title: 'Overflow - ما هي خاصية Overflow؟',
            content: 'خاصية overflow تتحكم في كيفية التعامل مع المحتوى الذي يتجاوز حدود العنصر',
            section: 'overflow'
        },
        {
            title: 'Overflow - قيم Overflow الأساسية',
            content: 'visible, hidden, scroll, auto - القيم الأساسية لخاصية overflow',
            section: 'overflow'
        },
        {
            title: 'Viewport Meta Tag - أساس التصميم المتجاوب',
            content: 'meta name viewport content width=device-width initial-scale=1',
            section: 'viewport'
        },
        {
            title: 'Media Queries - الكود الاستثنائي للتجاوب السريع',
            content: 'Media Queries هي قواعد CSS تطبق أنماط مختلفة بناءً على خصائص الجهاز',
            section: 'media-queries'
        },
        {
            title: 'Media Queries - نقاط التوقف',
            content: 'Breakpoints: Mobile, Tablet, Desktop, Large Desktop',
            section: 'media-queries'
        },
        {
            title: 'Responsive Design - التصميم المتجاوب',
            content: 'دليلك الشامل لفهم التصميم المتجاوب والتعامل مع جميع أحجام الشاشات',
            section: 'home'
        }
    ],

    init() {
        this.setupSearchInput();
        this.setupSearchModal();
    },

    setupSearchInput() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(searchInput.value);
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.performSearch(searchInput.value);
            });
        }
    },

    setupSearchModal() {
        const searchModal = document.getElementById('searchModal');
        const searchModalClose = document.getElementById('searchModalClose');

        if (searchModalClose) {
            searchModalClose.addEventListener('click', () => {
                this.closeSearchModal();
            });
        }

        if (searchModal) {
            searchModal.addEventListener('click', (e) => {
                if (e.target === searchModal) {
                    this.closeSearchModal();
                }
            });
        }

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSearchModal();
            }
        });
    },

    performSearch(query) {
        const results = this.searchData.filter(item => {
            const searchQuery = query.toLowerCase();
            return item.title.toLowerCase().includes(searchQuery) ||
                   item.content.toLowerCase().includes(searchQuery);
        });

        this.displaySearchResults(results);
        this.openSearchModal();
    },

    displaySearchResults(results) {
        const searchResults = document.getElementById('searchResults');
        if (!searchResults) return;

        if (results.length === 0) {
            searchResults.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <p style="color: var(--secondary-color);">
                        ${languageSystem.currentLang === 'ar' ? 'لم يتم العثور على نتائج' : 'No results found'}
                    </p>
                </div>
            `;
            return;
        }

        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" onclick="searchSystem.navigateToSection('${result.section}')">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-text">${result.content}</div>
            </div>
        `).join('');
    },

    openSearchModal() {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            searchModal.classList.add('active');
        }
    },

    closeSearchModal() {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            searchModal.classList.remove('active');
        }
    },

    navigateToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
            this.closeSearchModal();
        }
    }
};

// ============================================
// 4. Navigation System
// ============================================

const navigationSystem = {
    init() {
        this.setupNavLinks();
        this.setupMobileMenu();
        this.setupScrollListener();
    },

    setupNavLinks() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.dataset.section;
                const section = document.getElementById(sectionId);
                
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                    this.closeMobileMenu();
                }
            });
        });
    },

    setupMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const navMenu = document.querySelector('.nav-menu');

        if (mobileMenuToggle) {
            mobileMenuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                this.updateMobileMenuIcon();
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.header-container')) {
                this.closeMobileMenu();
            }
        });
    },

    closeMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
            this.updateMobileMenuIcon();
        }
    },

    updateMobileMenuIcon() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        if (mobileMenuToggle) {
            const spans = mobileMenuToggle.querySelectorAll('span');
            const isActive = document.querySelector('.nav-menu').classList.contains('active');
            
            if (isActive) {
                spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    },

    setupScrollListener() {
        window.addEventListener('scroll', () => {
            languageSystem.updateActiveNav();
        });
    }
};

// ============================================
// 5. Scroll to Top Button
// ============================================

const scrollToTopSystem = {
    init() {
        this.setupScrollListener();
        this.setupButton();
    },

    setupScrollListener() {
        window.addEventListener('scroll', () => {
            this.updateButtonVisibility();
        });
    },

    setupButton() {
        const scrollToTopBtn = document.getElementById('scrollToTop');
        if (scrollToTopBtn) {
            scrollToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    },

    updateButtonVisibility() {
        const scrollToTopBtn = document.getElementById('scrollToTop');
        if (scrollToTopBtn) {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        }
    }
};

// ============================================
// 6. Intersection Observer for Animations
// ============================================

const animationSystem = {
    init() {
        this.setupIntersectionObserver();
    },

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-up').forEach(element => {
            observer.observe(element);
        });
    }
};

// ============================================
// 7. Responsive SVG Interaction
// ============================================

const svgInteractionSystem = {
    init() {
        this.setupSVGInteractions();
    },

    setupSVGInteractions() {
        const svg = document.querySelector('.responsive-svg');
        if (svg) {
            svg.addEventListener('mouseover', (e) => {
                if (e.target.classList.contains('device')) {
                    e.target.style.opacity = '0.8';
                }
            });

            svg.addEventListener('mouseout', (e) => {
                if (e.target.classList.contains('device')) {
                    e.target.style.opacity = '1';
                }
            });
        }
    }
};

// ============================================
// 8. Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all systems
    languageSystem.init();
    themeSystem.init();
    searchSystem.init();
    navigationSystem.init();
    scrollToTopSystem.init();
    animationSystem.init();
    svgInteractionSystem.init();

    // Log initialization
    console.log('✅ firas>dev - All systems initialized');
    console.log('Current Language:', languageSystem.currentLang);
    console.log('Current Theme:', themeSystem.currentTheme);
});

// ============================================
// 9. Utility Functions
// ============================================

// Smooth scroll helper
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Get current viewport width
function getViewportWidth() {
    return Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
}

// Check if device is mobile
function isMobileDevice() {
    return getViewportWidth() < 640;
}

// Check if device is tablet
function isTabletDevice() {
    const width = getViewportWidth();
    return width >= 640 && width < 1024;
}

// Check if device is desktop
function isDesktopDevice() {
    return getViewportWidth() >= 1024;
}

// ============================================
// 10. Event Listeners for Dynamic Content
// ============================================

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
    // Update any responsive logic here if needed
    console.log('Window resized - Viewport width:', getViewportWidth());
});

// Handle visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page is hidden');
    } else {
        console.log('Page is visible');
    }
});

// ============================================
// 11. Performance Optimization
// ============================================

// Lazy load images if needed
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// 12. Accessibility Enhancements
// ============================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Alt + H for Home
    if (e.altKey && e.key === 'h') {
        smoothScroll('#home');
    }
    // Alt + O for Overflow
    if (e.altKey && e.key === 'o') {
        smoothScroll('#overflow');
    }
    // Alt + V for Viewport
    if (e.altKey && e.key === 'v') {
        smoothScroll('#viewport');
    }
    // Alt + M for Media Queries
    if (e.altKey && e.key === 'm') {
        smoothScroll('#media-queries');
    }
});

// ============================================
// 13. Analytics Helper (Optional)
// ============================================

const analyticsHelper = {
    trackEvent(eventName, eventData = {}) {
        console.log(`📊 Event: ${eventName}`, eventData);
        // Add your analytics code here
    },

    trackPageView(pageName) {
        console.log(`📄 Page View: ${pageName}`);
        // Add your analytics code here
    }
};

// Track initial page view
analyticsHelper.trackPageView('home');
