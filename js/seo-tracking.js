// SEO Tracking and Optimization JavaScript

class SEOTracker {
    constructor() {
        this.pageLoadTime = 0;
        this.userEngagement = {
            scrollDepth: 0,
            timeOnPage: 0,
            clicks: 0,
            interactions: 0
        };
        this.keywordDensity = {};
        this.init();
    }

    init() {
        this.trackPageLoad();
        this.trackUserEngagement();
        this.trackScrollDepth();
        this.trackClicks();
        this.trackKeywordDensity();
        this.trackContentPerformance();
        this.setupStructuredData();
    }

    trackPageLoad() {
        window.addEventListener('load', () => {
            this.pageLoadTime = performance.now();
            this.trackEvent('page_load_time', {
                loadTime: this.pageLoadTime,
                url: window.location.href
            });
        });
    }

    trackUserEngagement() {
        let startTime = Date.now();
        let isActive = true;

        // Track time on page
        setInterval(() => {
            if (isActive) {
                this.userEngagement.timeOnPage = Date.now() - startTime;
            }
        }, 1000);

        // Track user activity
        document.addEventListener('click', () => {
            this.userEngagement.clicks++;
            this.trackEvent('user_click', {
                totalClicks: this.userEngagement.clicks
            });
        });

        document.addEventListener('scroll', () => {
            this.userEngagement.interactions++;
        });

        // Track visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                isActive = false;
                this.trackEvent('user_inactive', {
                    timeOnPage: this.userEngagement.timeOnPage
                });
            } else {
                isActive = true;
                startTime = Date.now();
                this.trackEvent('user_active');
            }
        });
    }

    trackScrollDepth() {
        let maxScroll = 0;
        const scrollThresholds = [25, 50, 75, 90, 100];
        const reachedThresholds = new Set();

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = Math.round((scrollTop / docHeight) * 100);

            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                this.userEngagement.scrollDepth = maxScroll;

                // Track scroll milestones
                scrollThresholds.forEach(threshold => {
                    if (scrollPercent >= threshold && !reachedThresholds.has(threshold)) {
                        reachedThresholds.add(threshold);
                        this.trackEvent('scroll_depth', {
                            depth: threshold,
                            totalDepth: maxScroll
                        });
                    }
                });
            }
        });
    }

    trackClicks() {
        // Track clicks on important elements
        const importantElements = [
            '.btn-primary',
            '.nav-link',
            '.game-iframe',
            '.faq-question',
            '.feature-card',
            '.reason-card'
        ];

        importantElements.forEach(selector => {
            document.addEventListener('click', (e) => {
                if (e.target.matches(selector) || e.target.closest(selector)) {
                    this.trackEvent('important_element_click', {
                        element: selector,
                        text: e.target.textContent?.trim() || e.target.closest(selector)?.textContent?.trim()
                    });
                }
            });
        });
    }

    trackKeywordDensity() {
        // Analyze keyword density for SEO
        const content = document.body.textContent.toLowerCase();
        const keywords = [
            'steal brainrot',
            'steal brainrot online',
            'brainrot memes',
            'tralalero tralala',
            'cappuccino assassino',
            'multiplayer heist game',
            'browser game',
            'html5 game',
            'unity webgl'
        ];

        keywords.forEach(keyword => {
            const regex = new RegExp(keyword.replace(/\s+/g, '\\s+'), 'gi');
            const matches = content.match(regex);
            const count = matches ? matches.length : 0;
            const density = (count / content.split(' ').length) * 100;

            this.keywordDensity[keyword] = {
                count: count,
                density: density.toFixed(2)
            };
        });

        this.trackEvent('keyword_density_analysis', this.keywordDensity);
    }

    trackContentPerformance() {
        // Track content section performance
        const sections = [
            'hero',
            'game-section',
            'what-is-section',
            'features-section',
            'guide-section',
            'why-play-section',
            'faq-section'
        ];

        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId.replace('-section', ''));
            if (section) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.trackEvent('section_viewed', {
                                section: sectionId,
                                timeOnPage: this.userEngagement.timeOnPage
                            });
                        }
                    });
                }, { threshold: 0.5 });

                observer.observe(section);
            }
        });
    }

    setupStructuredData() {
        // Add dynamic structured data
        this.addGameStructuredData();
        this.addOrganizationStructuredData();
        this.addBreadcrumbStructuredData();
    }

    addGameStructuredData() {
        const gameData = {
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

        this.addStructuredDataScript(gameData);
    }

    addOrganizationStructuredData() {
        const organizationData = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "stealbrainrot.top",
            "url": "https://stealbrainrot.top",
            "description": "The ultimate destination for Steal Brainrot Online - the fast-paced multiplayer heist game",
            "sameAs": [
                "https://stealbrainrot.top"
            ]
        };

        this.addStructuredDataScript(organizationData);
    }

    addBreadcrumbStructuredData() {
        const breadcrumbData = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://stealbrainrot.top"
                },
                {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Steal Brainrot Online",
                    "item": "https://stealbrainrot.top#game"
                }
            ]
        };

        this.addStructuredDataScript(breadcrumbData);
    }

    addStructuredDataScript(data) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
    }

    trackEvent(eventName, data = {}) {
        // Send to analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                event_category: 'seo_tracking',
                event_label: JSON.stringify(data),
                value: 1
            });
        }

        // Log for debugging
        console.log('SEO Tracking:', eventName, data);
    }

    // Public methods
    getSEOData() {
        return {
            pageLoadTime: this.pageLoadTime,
            userEngagement: this.userEngagement,
            keywordDensity: this.keywordDensity,
            url: window.location.href,
            title: document.title,
            description: document.querySelector('meta[name="description"]')?.content
        };
    }

    generateSEOReport() {
        const data = this.getSEOData();
        return {
            performance: {
                pageLoadTime: data.pageLoadTime,
                scrollDepth: data.userEngagement.scrollDepth,
                timeOnPage: data.userEngagement.timeOnPage,
                interactions: data.userEngagement.interactions
            },
            content: {
                keywordDensity: data.keywordDensity,
                title: data.title,
                description: data.description
            },
            engagement: {
                clicks: data.userEngagement.clicks,
                scrollDepth: data.userEngagement.scrollDepth,
                timeOnPage: data.userEngagement.timeOnPage
            }
        };
    }
}

// Initialize SEO tracking when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.seoTracker = new SEOTracker();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SEOTracker };
}
