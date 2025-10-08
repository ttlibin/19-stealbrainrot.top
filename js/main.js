// Main JavaScript for Steal Brainrot Online Website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initScrollAnimations();
    initFAQ();
    initSmoothScrolling();
    initGameIntegration();
    initSEOOptimizations();
});

// Navigation Functions
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('scroll-reveal');
        observer.observe(section);
    });
    
    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.classList.add('scroll-reveal');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe reason cards
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach((card, index) => {
        card.classList.add('scroll-reveal');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
}

// FAQ Functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Game Integration
function initGameIntegration() {
    const gameIframe = document.querySelector('.game-iframe');
    const gameContainer = document.querySelector('.game-container');
    
    if (gameIframe && gameContainer) {
        // Add loading state - but don't show game until user clicks PLAY NOW
        gameIframe.addEventListener('load', function() {
            // Don't automatically show the game - wait for user interaction
            console.log('Game loaded but not shown until user clicks PLAY NOW');
        });
        
        // Handle iframe focus
        gameIframe.addEventListener('click', function() {
            this.style.border = '2px solid #ff6b6b';
        });
        
        // Add game integration analytics
        trackGameInteraction('iframe_loaded');
    }
}

// SEO Optimizations
function initSEOOptimizations() {
    // Track page views
    trackPageView();
    
    // Add structured data
    addStructuredData();
    
    // Optimize images
    optimizeImages();
    
    // Add meta tags dynamically
    addDynamicMetaTags();
}

// Analytics and Tracking
function trackPageView() {
    // Google Analytics or other tracking
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: 'Steal Brainrot Online - Ultimate Gaming Experience',
            page_location: window.location.href
        });
    }
}

function trackGameInteraction(action) {
    // Track game interactions
    if (typeof gtag !== 'undefined') {
        gtag('event', 'game_interaction', {
            event_category: 'game',
            event_label: action,
            value: 1
        });
    }
}

// Structured Data for SEO
function addStructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "VideoGame",
        "name": "Steal Brainrot Online",
        "description": "Play Steal Brainrot Online - the ultimate multiplayer heist game where you collect rare Brainrot memes, steal from other players, and build your wealth.",
        "url": "https://stealbrainrot.top",
        "genre": "Multiplayer Heist Game",
        "gamePlatform": "Web Browser",
        "operatingSystem": "HTML5",
        "applicationCategory": "Game",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "9.1",
            "ratingCount": "460892"
        },
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Playme"
        },
        "datePublished": "2025-08-01",
        "dateModified": "2025-10-01"
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
}

// Image Optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading="lazy" for better performance
        img.setAttribute('loading', 'lazy');
        
        // Add error handling
        img.addEventListener('error', function() {
            this.style.display = 'none';
        });
    });
}

// Dynamic Meta Tags
function addDynamicMetaTags() {
    // Add dynamic meta tags based on content
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.content = "Play Steal Brainrot Online - the ultimate multiplayer heist game where you collect rare Brainrot memes, steal from other players, and build your wealth. Experience Tralalero Tralala and Cappuccino Assassino characters in this addictive browser game.";
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance Optimizations
function optimizePerformance() {
    // Lazy load images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // Track errors if needed
});

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Start Game Function
function startGame() {
    const gameWrapper = document.querySelector('.game-iframe-wrapper');
    const gameIframe = document.querySelector('.game-iframe');
    const playOverlay = document.querySelector('.play-now-overlay');
    
    if (gameWrapper && gameIframe) {
        // Add game-started class to hide the button
        gameWrapper.classList.add('game-started');
        
        // Hide the overlay and show the iframe
        if (playOverlay) {
            playOverlay.style.display = 'none';
        }
        
        // Show the iframe with smooth transition
        gameIframe.style.opacity = '1';
        gameIframe.style.pointerEvents = 'auto'; // Enable interaction
        gameIframe.style.zIndex = '2'; // Lower z-index to not cover background
        
        // Focus on the iframe
        setTimeout(() => {
            gameIframe.focus();
        }, 300);
        
        // Optional: Scroll to game if needed
        gameWrapper.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Legacy scrollToGame function for compatibility
function scrollToGame() {
    const gameContainer = document.querySelector('.game-container');
    if (gameContainer) {
        gameContainer.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Make functions globally available
window.startGame = startGame;
window.scrollToGame = scrollToGame;

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initScrollAnimations,
        initFAQ,
        initSmoothScrolling,
        initGameIntegration,
        initSEOOptimizations,
        scrollToGame,
        startGame
    };
}
