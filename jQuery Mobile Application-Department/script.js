/* ========== COLLEGE DEPARTMENT PORTAL - CUSTOM JAVASCRIPT ========== */

/* Initialize on document ready */
$(document).ready(function() {
    
    // Log initialization
    console.log('College Department Portal - Initialized');
    
    // Add smooth page transitions
    setupPageTransitions();
    
    // Add interactive effects
    setupInteractiveEffects();
    
    // Handle mobile menu if needed
    setupMobileOptimizations();
});

/* ========== PAGE TRANSITION EFFECTS ========== */
function setupPageTransitions() {
    // Removed fade animations to allow direct navigation
    // Navigation now works instantly without delays
}

/* ========== INTERACTIVE EFFECTS ========== */
function setupInteractiveEffects() {
    // Animate department cards on hover
    animateDepartmentCards();
}

/* Ripple Effect on Button Click - DISABLED */
function addRippleEffect() {
    // Ripple effect disabled to allow direct navigation
}

/* Animate Department Cards on Load */
function animateDepartmentCards() {
    
    // Stagger animation for cards
    var delay = 0;
    $('.department-card').each(function() {
        $(this).css('animation-delay', (delay * 0.1) + 's');
        delay++;
    });
    
    // Add scale effect on hover
    $('.department-card').on('mouseenter', function() {
        $(this).css({
            'transform': 'scale(1.05) translateY(-10px)',
            'transition': 'all 0.3s ease'
        });
    }).on('mouseleave', function() {
        $(this).css({
            'transform': 'scale(1) translateY(0)',
            'transition': 'all 0.3s ease'
        });
    });
}

/* Button Click Effects - DISABLED */
function addButtonClickEffect() {
    // Button animations disabled to allow direct navigation
}

/* Animate Achievements */
function animateAchievements() {
    
    // Scroll animation for achievements
    $(window).on('scroll', function() {
        $('.achievement-box').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).css('opacity', '1');
                $(this).find('li').each(function(index) {
                    $(this).css({
                        'animation': 'slideInLeft 0.5s ease forwards',
                        'animation-delay': (index * 0.1) + 's'
                    });
                });
            }
        });
    });
}

/* ========== MOBILE OPTIMIZATIONS ========== */
function setupMobileOptimizations() {
    
    // Detect if mobile device
    var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        console.log('Mobile device detected');
        
        // Add touch feedback
        $(document).on('touchstart', '.department-card, .ui-btn', function() {
            $(this).css('opacity', '0.9');
        });
        
        $(document).on('touchend', '.department-card, .ui-btn', function() {
            $(this).css('opacity', '1');
        });
        
        // Prevent double tap zoom on buttons
        $(document).on('click', '.department-card, .ui-btn', function(e) {
            e.preventDefault();
            e.currentTarget.click();
        });
    }
    
    // Handle orientation change
    $(window).on('orientationchange', function() {
        console.log('Orientation changed');
        // Trigger page refresh for proper layout adjustment
        $(document).enhanceWithin();
    });
}

/* ========== UTILITY FUNCTIONS ========== */

/**
 * Toggle visibility of elements
 */
function toggleElement(selector) {
    $(selector).slideToggle(300);
}

/**
 * Scroll to element smoothly
 */
function scrollToElement(selector) {
    $('html, body').animate({
        scrollTop: $(selector).offset().top - 100
    }, 800);
}

/**
 * Show notification toast message
 */
function showNotification(message, type = 'info', duration = 3000) {
    var bgColor = '#667eea';
    
    if (type === 'success') bgColor = '#43e97b';
    if (type === 'error') bgColor = '#f5576c';
    if (type === 'warning') bgColor = '#fa709a';
    
    var notification = $('<div class="notification" style="' +
        'position: fixed; ' +
        'top: 20px; ' +
        'right: 20px; ' +
        'background: ' + bgColor + '; ' +
        'color: white; ' +
        'padding: 15px 20px; ' +
        'border-radius: 6px; ' +
        'z-index: 9999; ' +
        'animation: slideInRight 0.3s ease; ' +
        'box-shadow: 0 4px 12px rgba(0,0,0,0.15);">' +
        message + '</div>');
    
    $('body').append(notification);
    
    setTimeout(function() {
        notification.fadeOut(300, function() {
            $(this).remove();
        });
    }, duration);
}

/**
 * Track page analytics
 */
function trackPageView(pageName) {
    console.log('Page View: ' + pageName);
    // Can be extended to send data to analytics service
}

/* ========== PAGE SPECIFIC INITIALIZATION ========== */

// Home page initialization
$(document).on('pageshow', '#homePage', function() {
    trackPageView('Home');
    console.log('Home page loaded');
});

// IT Department page initialization
$(document).on('pageshow', '#itDeptPage', function() {
    trackPageView('IT Department');
    console.log('IT Department page loaded');
});

// COMP Department page initialization
$(document).on('pageshow', '#compDeptPage', function() {
    trackPageView('COMP Department');
    console.log('COMP Department page loaded');
});

// ETC Department page initialization
$(document).on('pageshow', '#etcDeptPage', function() {
    trackPageView('ETC Department');
    console.log('ETC Department page loaded');
});

// MECH Department page initialization
$(document).on('pageshow', '#mechDeptPage', function() {
    trackPageView('MECH Department');
    console.log('MECH Department page loaded');
});

// ELECT Department page initialization
$(document).on('pageshow', '#electDeptPage', function() {
    trackPageView('ELECT Department');
    console.log('ELECT Department page loaded');
});

/* ========== ANIMATION KEYFRAMES ========== */
/*
 * Note: Keyframes are defined in styles.css
 * The following animations are available:
 * - fadeIn: Fade in and slide up
 * - slideInLeft: Slide in from left
 * - slideInRight: Slide in from right
 */

/* ========== EVENT LISTENERS ========== */

// Back button handling
$(document).on('click', '.ui-btn-left', function() {
    console.log('Back button clicked');
});

// Handle external links
$(document).on('click', 'a[href^="http"]', function(e) {
    e.preventDefault();
    var url = $(this).attr('href');
    window.open(url, '_blank');
});

/* ========== DEBUG MODE ========== */

// Uncomment to enable debug logging
var DEBUG_MODE = false;

function debug(message, data = null) {
    if (DEBUG_MODE) {
        if (data) {
            console.log('%c[DEBUG] ' + message, 'color: #667eea; font-weight: bold;', data);
        } else {
            console.log('%c[DEBUG] ' + message, 'color: #667eea; font-weight: bold;');
        }
    }
}

/* ========== ACCESSIBILITY ENHANCEMENTS ========== */

// Keyboard navigation support
$(document).on('keydown', function(e) {
    // Escape key to close modals/go back
    if (e.keyCode === 27) {
        console.log('Escape key pressed');
    }
    
    // Tab key for focus management
    if (e.keyCode === 9) {
        debug('Tab key pressed for navigation');
    }
});

// Skip to main content link
$('a[href="#main"]').on('click', function(e) {
    e.preventDefault();
    scrollToElement('[role="main"]');
});

/* ========== PERFORMANCE MONITORING ========== */

// Log performance metrics
$(window).on('load', function() {
    if (window.performance && window.performance.timing) {
        var perfData = window.performance.timing;
        var pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page Load Time: ' + pageLoadTime + 'ms');
        debug('Page Load Performance', perfData);
    }
});

/* ========== RESPONSIVE BEHAVIOR ========== */

// Handle window resize
var resizeTimer;
$(window).on('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        console.log('Window resized - Width: ' + $(window).width() + 'px, Height: ' + $(window).height() + 'px');
        
        // Refresh jQuery Mobile elements
        $(document).enhanceWithin();
    }, 250);
});

/* ========== FORM HANDLING (For Future Use) ========== */

function validateForm(formId) {
    var form = $('#' + formId);
    var isValid = true;
    
    form.find('input, textarea, select').each(function() {
        if ($(this).attr('required') && !$(this).val()) {
            $(this).css('border-color', '#f5576c');
            isValid = false;
        } else {
            $(this).css('border-color', '');
        }
    });
    
    return isValid;
}

function submitForm(formId) {
    if (validateForm(formId)) {
        showNotification('Form submitted successfully!', 'success');
        debug('Form submitted: ' + formId);
        // Submit logic here
    } else {
        showNotification('Please fill all required fields', 'error');
    }
}

/* ========== INITIALIZATION COMPLETE ========== */

console.log('%c College Department Portal Ready! ', 'background: #667eea; color: white; padding: 5px 10px; border-radius: 3px; font-weight: bold;');
