// Smooth scroll to gallery
function scrollToGallery() {
    document.getElementById('love-story').scrollIntoView({ behavior: 'smooth' });
}

// Scroll reveal animations
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Photo Gallery Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');

        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
let visibleImages = [];

function updateVisibleImages() {
    visibleImages = Array.from(galleryItems).filter(item => item.style.display !== 'none');
}

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        updateVisibleImages();
        currentImageIndex = visibleImages.indexOf(item);
        lightboxImg.src = item.querySelector('img').src;
        lightbox.style.display = 'flex';
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightboxPrev.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
    lightboxImg.src = visibleImages[currentImageIndex].querySelector('img').src;
});

lightboxNext.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
    lightboxImg.src = visibleImages[currentImageIndex].querySelector('img').src;
});

// Highlight Slider
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const autoplayToggle = document.querySelector('.autoplay-toggle');

let currentSlide = 0;
let autoplay = false;
let autoplayInterval;

function showSlide(index) {
    slider.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

function toggleAutoplay() {
    autoplay = !autoplay;
    if (autoplay) {
        autoplayInterval = setInterval(nextSlide, 3000);
        autoplayToggle.textContent = 'Stop Autoplay';
    } else {
        clearInterval(autoplayInterval);
        autoplayToggle.textContent = 'Autoplay';
    }
}

// Guest Messages
const messageForm = document.getElementById('message-form');
const messagesDisplay = document.getElementById('messages-display');

let messages = JSON.parse(localStorage.getItem('weddingMessages')) || [];

function displayMessages() {
    messagesDisplay.innerHTML = '';
    messages.forEach(message => {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message';
        messageDiv.innerHTML = `<h4>${message.name}</h4><p>${message.text}</p>`;
        messagesDisplay.appendChild(messageDiv);
    });
}

messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guest-name').value;
    const text = document.getElementById('guest-message').value;

    messages.push({ name, text });
    localStorage.setItem('weddingMessages', JSON.stringify(messages));

    displayMessages();
    messageForm.reset();
});

displayMessages();

// Floating elements following cursor
document.addEventListener('mousemove', (e) => {
    const hearts = document.querySelectorAll('.floating-elements::before, .floating-elements::after');
    hearts.forEach(heart => {
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
    });
});

// Parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
});

// Initialize
revealOnScroll();