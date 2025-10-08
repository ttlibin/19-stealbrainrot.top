// Game Integration JavaScript for Steal Brainrot Online

class GameIntegration {
    constructor() {
        this.iframe = null;
        this.gameLoaded = false;
        this.gameStarted = false;
        this.analytics = new GameAnalytics();
        this.init();
    }

    init() {
        this.setupIframe();
        this.setupEventListeners();
        this.setupGameControls();
        this.setupPerformanceMonitoring();
    }

    setupIframe() {
        this.iframe = document.querySelector('.game-iframe');
        if (!this.iframe) {
            console.warn('Game iframe not found');
            return;
        }

        // Configure iframe attributes
        this.iframe.setAttribute('allow', 'fullscreen; autoplay; microphone; camera');
        this.iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-presentation');
        
        // Add loading states
        this.iframe.addEventListener('load', () => this.onGameLoad());
        this.iframe.addEventListener('error', () => this.onGameError());
    }

    setupEventListeners() {
        // Track iframe interactions
        this.iframe?.addEventListener('click', () => this.trackInteraction('iframe_click'));
        this.iframe?.addEventListener('focus', () => this.trackInteraction('iframe_focus'));
        
        // Track game section visibility
        this.setupIntersectionObserver();
        
        // Track user engagement
        this.setupEngagementTracking();
    }

    setupGameControls() {
        // Add keyboard shortcuts for game
        document.addEventListener('keydown', (e) => {
            if (this.isGameFocused()) {
                this.handleGameKeyboard(e);
            }
        });

        // Add touch controls for mobile
        this.setupTouchControls();
    }

    setupPerformanceMonitoring() {
        // Monitor iframe performance
        if (this.iframe) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.name.includes('iframe')) {
                        this.analytics.trackPerformance(entry);
                    }
                }
            });
            observer.observe({ entryTypes: ['measure', 'navigation'] });
        }
    }

    onGameLoad() {
        this.gameLoaded = true;
        this.analytics.trackEvent('game_loaded');
        
        // Don't automatically show the game - wait for user to click PLAY NOW
        console.log('Game loaded but not shown until user clicks PLAY NOW');
        
        // Show game controls info
        this.showGameControls();
        
        // Track successful load
        this.analytics.trackEvent('game_load_success');
    }

    onGameError() {
        this.analytics.trackEvent('game_load_error');
        this.showErrorMessage();
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.analytics.trackEvent('game_section_viewed');
                }
            });
        }, { threshold: 0.5 });

        const gameSection = document.querySelector('.game-section');
        if (gameSection) {
            observer.observe(gameSection);
        }
    }

    setupEngagementTracking() {
        let engagementStart = Date.now();
        let isEngaged = false;

        // Track mouse movement over game area
        const gameContainer = document.querySelector('.game-container');
        if (gameContainer) {
            gameContainer.addEventListener('mouseenter', () => {
                if (!isEngaged) {
                    isEngaged = true;
                    engagementStart = Date.now();
                    this.analytics.trackEvent('game_engagement_start');
                }
            });

            gameContainer.addEventListener('mouseleave', () => {
                if (isEngaged) {
                    const engagementTime = Date.now() - engagementStart;
                    this.analytics.trackEvent('game_engagement_end', { duration: engagementTime });
                    isEngaged = false;
                }
            });
        }
    }

    handleGameKeyboard(e) {
        // Handle game-specific keyboard shortcuts
        switch(e.key) {
            case 'F11':
                this.toggleFullscreen();
                break;
            case 'Escape':
                this.exitFullscreen();
                break;
            case 'F':
                this.toggleFullscreen();
                break;
        }
    }

    setupTouchControls() {
        // Add touch gesture support for mobile
        let touchStartX = 0;
        let touchStartY = 0;

        document.addEventListener('touchstart', (e) => {
            if (this.isGameFocused()) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            }
        });

        document.addEventListener('touchend', (e) => {
            if (this.isGameFocused()) {
                const touchEndX = e.changedTouches[0].clientX;
                const touchEndY = e.changedTouches[0].clientY;
                
                const deltaX = touchEndX - touchStartX;
                const deltaY = touchEndY - touchStartY;
                
                if (Math.abs(deltaX) > 50 || Math.abs(deltaY) > 50) {
                    this.analytics.trackEvent('game_touch_gesture', {
                        deltaX,
                        deltaY
                    });
                }
            }
        });
    }

    isGameFocused() {
        return document.activeElement === this.iframe;
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.iframe.requestFullscreen().then(() => {
                this.analytics.trackEvent('game_fullscreen_enter');
            });
        } else {
            document.exitFullscreen().then(() => {
                this.analytics.trackEvent('game_fullscreen_exit');
            });
        }
    }

    exitFullscreen() {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
    }

    showGameControls() {
        const controlsInfo = document.querySelector('.game-info');
        if (controlsInfo) {
            controlsInfo.style.opacity = '1';
            controlsInfo.style.transform = 'translateY(0)';
        }
    }

    showErrorMessage() {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'game-error-message';
        errorMessage.innerHTML = `
            <div class="error-content">
                <h3>Game Loading Error</h3>
                <p>Sorry, there was an issue loading the game. Please try refreshing the page.</p>
                <button onclick="location.reload()" class="btn btn-primary">Refresh Page</button>
            </div>
        `;
        
        const gameContainer = document.querySelector('.game-container');
        if (gameContainer) {
            gameContainer.appendChild(errorMessage);
        }
    }

    trackInteraction(action) {
        this.analytics.trackEvent('game_interaction', { action });
    }

    // Public methods for external use
    startGame() {
        if (this.gameLoaded) {
            this.gameStarted = true;
            this.analytics.trackEvent('game_started');
        }
    }

    pauseGame() {
        if (this.gameStarted) {
            this.analytics.trackEvent('game_paused');
        }
    }

    resumeGame() {
        if (this.gameStarted) {
            this.analytics.trackEvent('game_resumed');
        }
    }
}

// Game Analytics Class
class GameAnalytics {
    constructor() {
        this.events = [];
        this.sessionStart = Date.now();
    }

    trackEvent(eventName, data = {}) {
        const event = {
            name: eventName,
            data: data,
            timestamp: Date.now(),
            sessionTime: Date.now() - this.sessionStart
        };

        this.events.push(event);
        
        // Send to analytics service
        this.sendToAnalytics(event);
        
        // Log for debugging
        console.log('Game Analytics:', event);
    }

    trackPerformance(entry) {
        this.trackEvent('performance_metric', {
            name: entry.name,
            duration: entry.duration,
            startTime: entry.startTime
        });
    }

    sendToAnalytics(event) {
        // Send to Google Analytics or other analytics service
        if (typeof gtag !== 'undefined') {
            gtag('event', event.name, {
                event_category: 'game',
                event_label: JSON.stringify(event.data),
                value: 1
            });
        }
    }

    getSessionData() {
        return {
            sessionDuration: Date.now() - this.sessionStart,
            totalEvents: this.events.length,
            events: this.events
        };
    }
}

// Initialize game integration when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.gameIntegration = new GameIntegration();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GameIntegration, GameAnalytics };
}
