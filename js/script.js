// ===== DOM Elements =====
const btnOpen = document.getElementById('btn-open');
const coverPage = document.getElementById('cover-page');
const mainContent = document.getElementById('main-content');
const musicControl = document.getElementById('music-control');
const musicIcon = document.getElementById('music-icon');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const rsvpForm = document.getElementById('rsvp-form');
const wishesList = document.getElementById('wishes-list');
const toastEl = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');
const bottomNav = document.getElementById('bottom-nav');

// ===== State Variables =====
let isMusicPlaying = false;
let ytPlayerReady = false;

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initScrollAnimations();
    initRSVP();
    initLightbox();
    initParticles();
    initActiveNavScroll();
});

// ===== YouTube IFrame API Handling =====
// Attach strictly to window as YouTube API expects it globally
window.onYouTubeIframeAPIReady = function() {
    window.ytPlayer = new YT.Player('player-container', {
        height: '0',
        width: '0',
        videoId: 'xdKD1F_RKkU', 
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'disablekb': 1,
            'loop': 1,
            'playlist': 'xdKD1F_RKkU', // Must repeat video id for loop
            'modestbranding': 1,
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
};

function onPlayerReady(event) {
    ytPlayerReady = true;
    console.log("Audio player is ready");
}

function onPlayerStateChange(event) {
    // If the video somehow ends (loop fails), manually replay
    if (event.data === YT.PlayerState.ENDED) {
        window.ytPlayer.playVideo(); 
    }
}

// ===== Open Invitation & Autoplay Audio =====
btnOpen.addEventListener('click', () => {
    // Hide Cover Page smoothly
    coverPage.classList.add('slide-up');
    
    // Remove element flow after transition
    setTimeout(() => {
        coverPage.classList.add('hidden');
    }, 1000); 
    
    // Show Main Content and Bottom Nav, enable body scrolling
    mainContent.classList.remove('hidden');
    bottomNav.classList.remove('hidden');
    document.body.classList.remove('locked');
    
    // Start Audio
    if (ytPlayerReady && window.ytPlayer && typeof window.ytPlayer.playVideo === 'function') {
        window.ytPlayer.playVideo();
        isMusicPlaying = true;
        musicControl.classList.remove('hidden');
        musicIcon.classList.add('rotate-anim');
        musicIcon.classList.remove('bx-pause-circle', 'paused-anim');
        musicIcon.classList.add('bx-disc'); // maintain disc icon
    } else {
        // Fallback or retry approach if player takes too long to load
        setTimeout(() => {
            if (ytPlayerReady && window.ytPlayer) {
                window.ytPlayer.playVideo();
                isMusicPlaying = true;
                musicControl.classList.remove('hidden');
            }
        }, 1500);
    }
});

// ===== Music Button Control =====
musicControl.addEventListener('click', () => {
    if (!ytPlayerReady || !window.ytPlayer) return;

    if (isMusicPlaying) {
        window.ytPlayer.pauseVideo();
        musicIcon.classList.add('paused-anim');
        isMusicPlaying = false;
    } else {
        window.ytPlayer.playVideo();
        musicIcon.classList.remove('paused-anim');
        isMusicPlaying = true;
    }
});

// ===== Particle Effects (Hero Background) =====
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 25;
    for (let i = 0; i < particleCount; i++) {
        const span = document.createElement('span');
        span.classList.add('particle');
        
        // Randomize sizes, positions, and animation duration
        const size = Math.random() * 5 + 3; // 3px to 8px
        span.style.width = size + 'px';
        span.style.height = size + 'px';
        
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDuration = (Math.random() * 5 + 6) + 's'; // 6s to 11s
        span.style.animationDelay = (Math.random() * 5) + 's';
        
        particlesContainer.appendChild(span);
    }
}

// ===== Bottom Nav Active Scroll Highlight =====
function initActiveNavScroll() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Activate roughly when reading the top third of the section
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
}

// ===== Countdown Timer =====
function initCountdown() {
    const cdDays = document.getElementById("cd-days");
    const cdHours = document.getElementById("cd-hours");
    const cdMins = document.getElementById("cd-mins");
    const cdSecs = document.getElementById("cd-secs");
    
    // Set Target Date
    const countDownDate = new Date("Feb 14, 2028 08:00:00").getTime();

    const interval = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            clearInterval(interval);
            document.getElementById("countdown").innerHTML = "<h3>Acara Sedang Berlangsung / Telah Selesai</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        cdDays.innerText = days.toString().padStart(2, '0');
        cdHours.innerText = hours.toString().padStart(2, '0');
        cdMins.innerText = minutes.toString().padStart(2, '0');
        cdSecs.innerText = seconds.toString().padStart(2, '0');
    }, 1000);
}

// ===== Scroll Animations (Intersection Observer) =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target); // Animate only once per element
            }
        });
    }, observerOptions);

    const animatedEls = document.querySelectorAll('.animate-fade-in, .animate-slide-up, .animate-slide-left, .animate-slide-right');
    animatedEls.forEach(el => observer.observe(el));
}

// ===== Lightbox Gallery Functions =====
function initLightbox() {
    window.openLightbox = function(src) {
        lightboxImg.src = src;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // lock scroll
    }

    window.closeLightbox = function() {
        lightbox.classList.add('hidden');
        setTimeout(() => { lightboxImg.src = ""; }, 300); // clear after fadeout
        document.body.style.overflow = 'auto'; // unlock scroll
    }

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && !lightbox.classList.contains('hidden')) {
            closeLightbox();
        }
    });
}

// ===== Digital Gift / Copy Clipboard =====
window.copyToClipboard = function(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast("Nomor rekening berhasil disalin");
        }).catch(err => {
            console.error("Gagal menyalin text: ", err);
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
};

function fallbackCopy(text) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showToast("Nomor rekening berhasil disalin");
}

function showToast(msg) {
    toastMsg.innerText = msg;
    toastEl.classList.remove('hidden');
    
    // Trigger animation via small delay
    setTimeout(() => { toastEl.classList.add('toast-show'); }, 10);
    
    // Hide toast after 3s
    setTimeout(() => {
        toastEl.classList.remove('toast-show');
        setTimeout(() => { toastEl.classList.add('hidden'); }, 400); // wait for CSS transform
    }, 3000);
}

// ===== RSVP Form & LocalStorage Logic =====
function initRSVP() {
    const STORAGE_KEY = 'wedding_wishes';

    // Initial Load
    function loadWishes() {
        let wishes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        renderWishes(wishes);
    }

    // Render Data to DOM
    function renderWishes(wishes) {
        wishesList.innerHTML = '';
        
        if (wishes.length === 0) {
            wishesList.innerHTML = '<p style="color:#888; text-align:center; padding:1rem 0;">Belum ada ucapan. Jadilah yang pertama memberikan doa restu.</p>';
            return;
        }

        // Render newest first
        wishes.slice().reverse().forEach(item => {
            const div = document.createElement('div');
            div.className = 'wish-item';
            
            const statusClass = item.status === 'Hadir' ? 'status-hadir' : 'status-tidak';
            
            div.innerHTML = `
                <div class="wish-header">
                    <span class="wish-name">${sanitizeHTML(item.name)}</span>
                    <span class="wish-status ${statusClass}">${sanitizeHTML(item.status)}</span>
                </div>
                <span class="wish-date">${new Date(item.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB</span>
                <p class="wish-message">${sanitizeHTML(item.message)}</p>
            `;
            wishesList.appendChild(div);
        });
    }

    // Handle Validation UI
    function clearValidationErrors() {
        document.querySelectorAll('.form-group').forEach(el => el.classList.remove('has-error'));
    }

    // Form Submit Event
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearValidationErrors();
        
        // Get values
        const nameInput = document.getElementById('name');
        const statusInput = document.getElementById('attendance');
        const messageInput = document.getElementById('message');
        
        let isValid = true;

        if (!nameInput.value.trim()) {
            nameInput.parentElement.classList.add('has-error');
            isValid = false;
        }
        if (!statusInput.value) {
            statusInput.parentElement.classList.add('has-error');
            isValid = false;
        }
        if (!messageInput.value.trim()) {
            messageInput.parentElement.classList.add('has-error');
            isValid = false;
        }

        if (!isValid) return; // Halt submission
        
        // Create new object
        const newWish = {
            id: Date.now(),
            name: nameInput.value.trim(),
            status: statusInput.value,
            message: messageInput.value.trim(),
            date: new Date().toISOString()
        };
        
        // Get existing and push
        let wishes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        wishes.push(newWish);
        
        // Save back
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
        
        // Update UI
        renderWishes(wishes);
        
        // Reset form
        rsvpForm.reset();
        
        // Notify User
        showToast("Terima kasih atas doa dan kehadiran Anda!");
    });

    // Helper: basic sanitization script to prevent XSS manually
    function sanitizeHTML(str) {
        let temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    }

    // Call load on init
    loadWishes();
}
