// Performance Monitoring and Analytics for CodeFusion Studio
// Core Web Vitals, User Interactions, and Performance Metrics

class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.observers = {};
        this.init();
    }

    init() {
        this.setupWebVitals();
        this.setupPerformanceObserver();
        this.setupUserInteractions();
        this.setupErrorTracking();
        this.setupResourceTiming();
    }

    // Core Web Vitals Monitoring
    setupWebVitals() {
        // Largest Contentful Paint (LCP)
        if ('PerformanceObserver' in window) {
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.metrics.lcp = lastEntry.startTime;
                this.logMetric('LCP', lastEntry.startTime);
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // First Input Delay (FID)
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.metrics.fid = entry.processingStart - entry.startTime;
                    this.logMetric('FID', this.metrics.fid);
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });

            // Cumulative Layout Shift (CLS)
            let clsValue = 0;
            const clsObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                        this.metrics.cls = clsValue;
                        this.logMetric('CLS', clsValue);
                    }
                });
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });

            // First Contentful Paint (FCP)
            const fcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const firstEntry = entries[0];
                this.metrics.fcp = firstEntry.startTime;
                this.logMetric('FCP', firstEntry.startTime);
            });
            fcpObserver.observe({ entryTypes: ['first-contentful-paint'] });
        }
    }

    // Performance Observer for Navigation Timing
    setupPerformanceObserver() {
        if ('PerformanceObserver' in window) {
            const navigationObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (entry.entryType === 'navigation') {
                        this.metrics.navigation = {
                            domContentLoaded: entry.domContentLoadedEventEnd - entry.domContentLoadedEventStart,
                            loadComplete: entry.loadEventEnd - entry.loadEventStart,
                            domInteractive: entry.domInteractive,
                            domComplete: entry.domComplete
                        };
                        this.logMetric('Navigation', this.metrics.navigation);
                    }
                });
            });
            navigationObserver.observe({ entryTypes: ['navigation'] });
        }
    }

    // User Interaction Tracking
    setupUserInteractions() {
        // Track clicks
        document.addEventListener('click', (e) => {
            this.trackInteraction('click', {
                element: e.target.tagName,
                className: e.target.className,
                id: e.target.id,
                text: e.target.textContent?.substring(0, 50)
            });
        });

        // Track form submissions
        document.addEventListener('submit', (e) => {
            this.trackInteraction('form_submit', {
                formId: e.target.id,
                formAction: e.target.action
            });
        });

        // Track scroll depth
        let maxScrollDepth = 0;
        window.addEventListener('scroll', this.throttle(() => {
            const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
            if (scrollDepth > maxScrollDepth) {
                maxScrollDepth = scrollDepth;
                this.trackInteraction('scroll_depth', { depth: maxScrollDepth });
            }
        }, 1000));

        // Track time on page
        let startTime = Date.now();
        window.addEventListener('beforeunload', () => {
            const timeOnPage = Date.now() - startTime;
            this.trackInteraction('time_on_page', { duration: timeOnPage });
        });
    }

    // Error Tracking
    setupErrorTracking() {
        // JavaScript errors
        window.addEventListener('error', (e) => {
            this.trackError('javascript', {
                message: e.message,
                filename: e.filename,
                lineno: e.lineno,
                colno: e.colno
            });
        });

        // Promise rejections
        window.addEventListener('unhandledrejection', (e) => {
            this.trackError('promise', {
                reason: e.reason?.toString() || 'Unknown error'
            });
        });

        // Resource loading errors
        window.addEventListener('error', (e) => {
            if (e.target !== window) {
                this.trackError('resource', {
                    type: e.target.tagName,
                    src: e.target.src || e.target.href,
                    message: 'Resource failed to load'
                });
            }
        }, true);
    }

    // Resource Timing
    setupResourceTiming() {
        if ('PerformanceObserver' in window) {
            const resourceObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (entry.initiatorType === 'img' || entry.initiatorType === 'css' || entry.initiatorType === 'script') {
                        this.trackResource(entry);
                    }
                });
            });
            resourceObserver.observe({ entryTypes: ['resource'] });
        }
    }

    // Utility Functions
    throttle(func, limit) {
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

    // Logging Functions
    logMetric(name, value) {
        console.log(`📊 ${name}:`, value);
        this.sendToAnalytics('metric', { name, value });
    }

    trackInteraction(type, data) {
        console.log(`👆 ${type}:`, data);
        this.sendToAnalytics('interaction', { type, data });
    }

    trackError(type, data) {
        console.error(`❌ ${type} error:`, data);
        this.sendToAnalytics('error', { type, data });
    }

    trackResource(entry) {
        const data = {
            name: entry.name,
            type: entry.initiatorType,
            duration: entry.duration,
            size: entry.transferSize
        };
        console.log(`📦 Resource:`, data);
        this.sendToAnalytics('resource', data);
    }

    // Send data to analytics (replace with your analytics service)
    sendToAnalytics(eventType, data) {
        // Example: Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventType, {
                custom_parameter: JSON.stringify(data)
            });
        }

        // Example: Custom analytics endpoint
        // fetch('/api/analytics', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({
        //         event: eventType,
        //         data: data,
        //         timestamp: Date.now(),
        //         url: window.location.href,
        //         userAgent: navigator.userAgent
        //     })
        // }).catch(console.error);

        // Store locally for debugging
        if (!this.analyticsData) {
            this.analyticsData = [];
        }
        this.analyticsData.push({
            event: eventType,
            data: data,
            timestamp: Date.now()
        });
    }

    // Get performance summary
    getPerformanceSummary() {
        return {
            webVitals: {
                lcp: this.metrics.lcp,
                fid: this.metrics.fid,
                cls: this.metrics.cls,
                fcp: this.metrics.fcp
            },
            navigation: this.metrics.navigation,
            interactions: this.analyticsData?.filter(item => item.event === 'interaction') || [],
            errors: this.analyticsData?.filter(item => item.event === 'error') || []
        };
    }

    // Export data for analysis
    exportData() {
        const data = {
            url: window.location.href,
            timestamp: Date.now(),
            userAgent: navigator.userAgent,
            performance: this.getPerformanceSummary(),
            analytics: this.analyticsData || []
        };

        // Create downloadable file
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `performance-data-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize performance monitoring
const performanceMonitor = new PerformanceMonitor();

// Make available globally for debugging
window.performanceMonitor = performanceMonitor;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceMonitor;
}
