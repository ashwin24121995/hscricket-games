// HSCricket Gaming Website - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initScrollToTop();
    initGameModals();
    initNavigation();
});

// Scroll to Top Functionality
function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-to-top');
    
    if (!scrollBtn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Auto-scroll to top on page load
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});

// Game Modal Functionality
function initGameModals() {
    const playButtons = document.querySelectorAll('.btn-play');
    const modal = document.getElementById('gameModal');
    const closeBtn = document.querySelector('.close-btn');

    if (!modal) return;

    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const gameUrl = this.getAttribute('data-game-url');
            const gameName = this.getAttribute('data-game-name');
            
            if (gameUrl) {
                openGameModal(gameUrl, gameName);
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeGameModal);
    }

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeGameModal();
        }
    });
}

function openGameModal(gameUrl, gameName) {
    const modal = document.getElementById('gameModal');
    const modalTitle = document.querySelector('.modal-header h2');
    const modalBody = document.querySelector('.modal-body');

    if (modal && modalTitle && modalBody) {
        modalTitle.textContent = gameName;
        modalBody.innerHTML = `<iframe src="${gameUrl}" allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>`;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeGameModal() {
    const modal = document.getElementById('gameModal');
    const modalBody = document.querySelector('.modal-body');
    
    if (modal && modalBody) {
        modal.classList.remove('show');
        modalBody.innerHTML = '';
        document.body.style.overflow = 'auto';
    }
}

// Navigation Functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            window.scrollTo(0, 0);
        });
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Keyboard shortcut to close modal (ESC key)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeGameModal();
    }
});

// Add loading state to buttons
document.querySelectorAll('.btn-play').forEach(button => {
    button.addEventListener('click', function() {
        const originalText = this.textContent;
        this.textContent = 'Loading...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = originalText;
            this.disabled = false;
        }, 2000);
    });
});

// Prevent multiple modal opens
let modalOpen = false;

function isModalOpen() {
    return modalOpen;
}

function setModalOpen(state) {
    modalOpen = state;
}

// Update modal state
const modal = document.getElementById('gameModal');
if (modal) {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (modal.classList.contains('show')) {
                setModalOpen(true);
            } else {
                setModalOpen(false);
            }
        });
    });

    observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
}

// Console message
console.log('HSCricket Gaming Portal - Loaded Successfully');
console.log('Version: 1.0 | Date: January 13, 2026');
