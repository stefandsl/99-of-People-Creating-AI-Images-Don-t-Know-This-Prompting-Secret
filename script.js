// Presentation Navigation System
class PresentationController {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.chapters = document.querySelectorAll('.chapter');
        this.currentSlideElement = document.querySelector('.current-slide');
        this.totalSlidesElement = document.querySelector('.total-slides');
        
        // Build array of actual slide numbers that exist
        this.slideNumbers = Array.from(this.slides).map(slide => parseInt(slide.dataset.slide)).sort((a, b) => a - b);
        this.currentSlideIndex = 0; // Index in slideNumbers array
        this.totalSlides = this.slideNumbers.length;

        this.init();
    }

    init() {
        // Set total slides count
        this.totalSlidesElement.textContent = this.totalSlides;

        // Add keyboard navigation
        this.addKeyboardNavigation();

        // Add touch/swipe support for mobile
        this.addTouchSupport();

        // Add chapter click navigation
        this.addChapterNavigation();

        // Hide chapters that have no slides
        this.updateChapterVisibility();

        // Initialize first available slide
        if (this.slideNumbers.length > 0) {
            this.goToSlide(this.slideNumbers[0]);
        }
    }

    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Prevent default arrow key scrolling
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
                e.preventDefault();
            }

            switch(e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ':
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                case 'ArrowUp':
                    this.previousSlide();
                    break;
                case 'Home':
                    this.goToSlide(this.slideNumbers[0]);
                    break;
                case 'End':
                    this.goToSlide(this.slideNumbers[this.slideNumbers.length - 1]);
                    break;
                case 'Escape':
                    this.toggleFullscreen();
                    break;
            }

            // Number keys 1-9 for quick navigation to slide index (not slide number)
            if (e.key >= '1' && e.key <= '9') {
                const slideIndex = parseInt(e.key) - 1; // Convert to 0-based index
                if (slideIndex < this.slideNumbers.length) {
                    this.goToSlide(this.slideNumbers[slideIndex]);
                }
            }
        });
    }

    addTouchSupport() {
        let touchStartX = 0;
        let touchEndX = 0;
        let touchStartY = 0;
        let touchEndY = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        });

        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            this.handleSwipe();
        });

        this.handleSwipe = () => {
            const swipeThreshold = 50;
            const diffX = touchEndX - touchStartX;
            const diffY = touchEndY - touchStartY;

            // Horizontal swipe
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > swipeThreshold) {
                if (diffX > 0) {
                    this.previousSlide();
                } else {
                    this.nextSlide();
                }
            }
            // Vertical swipe
            else if (Math.abs(diffY) > swipeThreshold) {
                if (diffY > 0) {
                    this.previousSlide();
                } else {
                    this.nextSlide();
                }
            }
        };
    }

    addChapterNavigation() {
        this.chapters.forEach((chapter) => {
            chapter.addEventListener('click', () => {
                const chapterNum = parseInt(chapter.dataset.chapter);
                const firstSlideOfChapter = this.findFirstSlideOfChapter(chapterNum);
                if (firstSlideOfChapter) {
                    this.goToSlide(firstSlideOfChapter);
                }
            });
        });
    }

    findFirstSlideOfChapter(chapterNum) {
        // Find all slides in this chapter and get the first one (lowest slide number)
        const chapterSlides = Array.from(this.slides)
            .filter(slide => parseInt(slide.dataset.chapter) === chapterNum)
            .map(slide => parseInt(slide.dataset.slide))
            .sort((a, b) => a - b);
        
        return chapterSlides.length > 0 ? chapterSlides[0] : null;
    }

    updateChapterVisibility() {
        // Hide chapters that have no slides
        this.chapters.forEach(chapter => {
            const chapterNum = parseInt(chapter.dataset.chapter);
            const hasSlides = Array.from(this.slides).some(slide => 
                parseInt(slide.dataset.chapter) === chapterNum
            );
            
            if (!hasSlides) {
                chapter.style.display = 'none';
            } else {
                chapter.style.display = '';
            }
        });
    }

    nextSlide() {
        if (this.currentSlideIndex < this.slideNumbers.length - 1) {
            this.currentSlideIndex++;
            this.goToSlide(this.slideNumbers[this.currentSlideIndex]);
        } else {
            // Loop back to first slide
            this.currentSlideIndex = 0;
            this.goToSlide(this.slideNumbers[this.currentSlideIndex]);
        }
    }

    previousSlide() {
        if (this.currentSlideIndex > 0) {
            this.currentSlideIndex--;
            this.goToSlide(this.slideNumbers[this.currentSlideIndex]);
        } else {
            // Loop to last slide
            this.currentSlideIndex = this.slideNumbers.length - 1;
            this.goToSlide(this.slideNumbers[this.currentSlideIndex]);
        }
    }

    goToSlide(slideNumber) {
        // Validate that slide exists
        if (!this.slideNumbers.includes(slideNumber)) {
            console.warn(`Slide ${slideNumber} does not exist`);
            return;
        }

        // Remove active class from current slide
        this.slides.forEach(slide => slide.classList.remove('active'));

        // Add active class to new slide
        const newSlide = document.querySelector(`[data-slide="${slideNumber}"]`);
        if (newSlide) {
            newSlide.classList.add('active');

            // Update current slide tracking
            this.currentSlideIndex = this.slideNumbers.indexOf(slideNumber);
            this.currentSlideElement.textContent = this.currentSlideIndex + 1; // Display 1-based index for user

            // Update chapter progress
            this.updateChapterProgress(newSlide);

            // Add animation to nav indicator
            this.animateNavIndicator();

            // Trigger any slide-specific animations
            this.triggerSlideAnimations(newSlide);
        }
    }

    updateChapterProgress(slide) {
        const slideChapter = parseInt(slide.dataset.chapter);

        // Remove active class from all chapters
        this.chapters.forEach(chapter => chapter.classList.remove('active'));

        // Add active class to current chapter
        const currentChapter = document.querySelector(`[data-chapter="${slideChapter}"]`);
        if (currentChapter) {
            currentChapter.classList.add('active');
        }
    }

    animateNavIndicator() {
        const indicator = document.querySelector('.nav-indicator');
        indicator.style.animation = 'none';
        setTimeout(() => {
            indicator.style.animation = 'pulse 0.3s ease';
        }, 10);
    }

    triggerSlideAnimations(slide) {
        // Reset animations for elements within the slide
        const animatedElements = slide.querySelectorAll('.reveal-text, .use-case, .step, .recap-step');
        animatedElements.forEach((el, index) => {
            el.style.animation = 'none';
            setTimeout(() => {
                el.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s both`;
            }, 100);
        });
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new PresentationController();

    // Add visual feedback for keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            flashKeyHint('right');
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            flashKeyHint('left');
        }
    });

    function flashKeyHint(direction) {
        const hints = document.querySelectorAll('.key-hint');
        const hint = direction === 'right' ? hints[1] : hints[0];

        hint.style.color = '#ffeb3b';
        hint.style.transform = 'scale(1.3)';
        hint.style.textShadow = '0 0 20px rgba(255, 235, 59, 0.8)';

        setTimeout(() => {
            hint.style.color = '';
            hint.style.transform = '';
            hint.style.textShadow = '';
        }, 200);
    }

    // Add loading indicator removal
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // Add progress bar (optional)
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        bottom: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        transition: width 0.3s ease;
        z-index: 1001;
    `;
    document.body.appendChild(progressBar);

    // Update progress bar on slide change
    const updateProgressBar = () => {
        const progress = ((presentation.currentSlideIndex + 1) / presentation.totalSlides) * 100;
        progressBar.style.width = `${progress}%`;
    };

    // Override goToSlide to update progress bar
    const originalGoToSlide = presentation.goToSlide.bind(presentation);
    presentation.goToSlide = function(slideNumber) {
        originalGoToSlide(slideNumber);
        updateProgressBar();
    };

    // Initialize progress bar
    updateProgressBar();

    // Add help overlay toggle with '?' key
    document.addEventListener('keydown', (e) => {
        if (e.key === '?') {
            toggleHelp();
        }
    });

    function toggleHelp() {
        let helpOverlay = document.querySelector('.help-overlay');

        if (!helpOverlay) {
            helpOverlay = document.createElement('div');
            helpOverlay.className = 'help-overlay';
            helpOverlay.innerHTML = `
                <div class="help-content">
                    <h3>Keyboard Shortcuts</h3>
                    <div class="help-grid">
                        <div><kbd>→</kbd> / <kbd>↓</kbd> / <kbd>Space</kbd></div><div>Next slide</div>
                        <div><kbd>←</kbd> / <kbd>↑</kbd></div><div>Previous slide</div>
                        <div><kbd>1-9</kbd></div><div>Jump to slide</div>
                        <div><kbd>Home</kbd></div><div>First slide</div>
                        <div><kbd>End</kbd></div><div>Last slide</div>
                        <div><kbd>Esc</kbd></div><div>Toggle fullscreen</div>
                        <div><kbd>?</kbd></div><div>Toggle help</div>
                    </div>
                    <p class="help-close">Press any key to close</p>
                </div>
            `;

            helpOverlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(10, 10, 10, 0.95);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                backdrop-filter: blur(10px);
            `;

            const helpContent = helpOverlay.querySelector('.help-content');
            helpContent.style.cssText = `
                background: #1a1a1a;
                padding: 40px;
                border-radius: 20px;
                border: 2px solid #333;
                max-width: 500px;
                color: white;
            `;

            const helpGrid = helpOverlay.querySelector('.help-grid');
            helpGrid.style.cssText = `
                display: grid;
                grid-template-columns: 1fr 2fr;
                gap: 15px;
                margin: 20px 0;
            `;

            const kbds = helpOverlay.querySelectorAll('kbd');
            kbds.forEach(kbd => {
                kbd.style.cssText = `
                    background: #333;
                    padding: 5px 10px;
                    border-radius: 5px;
                    font-family: monospace;
                    color: #ffeb3b;
                `;
            });

            const helpClose = helpOverlay.querySelector('.help-close');
            helpClose.style.cssText = `
                text-align: center;
                color: #888;
                margin-top: 20px;
                font-size: 14px;
            `;

            document.body.appendChild(helpOverlay);

            // Close on any key press
            const closeHelp = (e) => {
                e.preventDefault();
                helpOverlay.remove();
                document.removeEventListener('keydown', closeHelp);
            };

            setTimeout(() => {
                document.addEventListener('keydown', closeHelp);
            }, 100);
        } else {
            helpOverlay.remove();
        }
    }
});

// Performance optimization - Preload next/previous slides
class SlidePreloader {
    constructor() {
        this.preloadImages();
    }

    preloadImages() {
        const imagePaths = [
            'examples/real-estate-input.jpg',
            'examples/real-estate-modern.jpg',
            'examples/real-estate-classic.jpg',
            'examples/real-estate-minimal.jpg',
            'examples/linkedin-tech.jpg',
            'examples/linkedin-creative.jpg',
            'examples/linkedin-professional.jpg'
        ];

        imagePaths.forEach(path => {
            const img = new Image();
            img.src = path;
        });
    }
}

// Initialize preloader
new SlidePreloader();