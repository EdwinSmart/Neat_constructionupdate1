// ===== Global Variables =====
let currentSlide = 0;
let autoSlideInterval;
let productsData = [];
let currentFilter = 'all';

// ===== DOM Elements =====
const carouselSlides = document.getElementById('carouselSlides');
const carouselDots = document.getElementById('carouselDots');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', function() {
    initializeCarousel();
    initializeMobileMenu();
    loadProducts();
    setupPageNavigation();
    initializeGallery();
    initializeProjects();
});

// ===== Carousel Functions =====
function initializeCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(index);
        carouselDots.appendChild(dot);
    });

    // Set first slide as active
    if (slides.length > 0) {
        slides[0].classList.add('active');
    }

    // Auto-advance carousel
    startAutoSlide();
}

function nextSlide() {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
    resetAutoSlide();
}

function previousSlide() {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
    resetAutoSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoSlide();
}

function updateCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// ===== Mobile Menu =====
function initializeMobileMenu() {
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== Page Navigation =====
function setupPageNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.getAttribute('data-page');
            navigateTo(pageName);
        });
    });
}

function navigateTo(pageName) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
        window.scrollTo(0, 0);
    }

    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
}

// ===== Products =====
function loadProducts() {
    // Sample products data
    productsData = [
        {
            id: 1,
            name: 'Premium Hollow Pots',
            category: 'hollow-pots',
            image: 'hollowpot1.jpeg',
            description: 'Lightweight and durable hollow pots for construction',
            specs: ['Dimensions: 400x200x200mm', 'Weight: 8kg', 'Compressive Strength: 3.5 N/mm²']
        },
        {
            id: 2,
            name: 'Standard Hollow Pots',
            category: 'hollow-pots',
            image: 'hollowpot2.jpeg',
            description: 'Cost-effective hollow pots for residential construction',
            specs: ['Dimensions: 350x200x200mm', 'Weight: 6.5kg', 'Compressive Strength: 3.0 N/mm²']
        },
        {
            id: 3,
            name: 'Heavy Duty Hollow Blocks',
            category: 'hollow-blocks',
            image: 'hollowpot3.jpeg',
            description: 'Strong hollow blocks for commercial applications',
            specs: ['Dimensions: 450x225x225mm', 'Weight: 12kg', 'Compressive Strength: 4.5 N/mm²']
        },
        {
            id: 4,
            name: 'Standard Hollow Blocks',
            category: 'hollow-blocks',
            image: 'hollowblock1.jpeg',
            description: 'Reliable hollow blocks for general construction',
            specs: ['Dimensions: 400x200x200mm', 'Weight: 10kg', 'Compressive Strength: 4.0 N/mm²']
        },
        {
            id: 5,
            name: 'Premium Solid Blocks',
            category: 'solid-blocks',
            image: 'hollowblock2.jpeg',
            description: 'Maximum strength solid blocks for demanding projects',
            specs: ['Dimensions: 450x225x225mm', 'Weight: 18kg', 'Compressive Strength: 6.0 N/mm²']
        },
        {
            id: 6,
            name: 'Standard Solid Blocks',
            category: 'solid-blocks',
            image: 'hollowblock3.jpeg',
            description: 'Reliable solid blocks for structural applications',
            specs: ['Dimensions: 400x200x200mm', 'Weight: 15kg', 'Compressive Strength: 5.5 N/mm²']
        }
    ];

    renderFeaturedProducts();
    renderAllProducts();
}

function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = productsData.slice(0, 3);
    container.innerHTML = featured.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-specs">
                    ${product.specs.map(spec => `<div>${spec}</div>`).join('')}
                </div>
                <button class="product-btn" onclick="navigateTo('products')">View Details</button>
            </div>
        </div>
    `).join('');
}

function renderAllProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;

    const filtered = currentFilter === 'all' 
        ? productsData 
        : productsData.filter(p => p.category === currentFilter);

    container.innerHTML = filtered.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-specs">
                    ${product.specs.map(spec => `<div>${spec}</div>`).join('')}
                </div>
                <button class="product-btn" onclick="openWhatsApp('${product.name}')">
                    <i class="fab fa-whatsapp"></i> Buy on WhatsApp
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts(category) {
    currentFilter = category;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    renderAllProducts();
}

function openWhatsApp(productName) {
    const message = `Hi, I'm interested in ${productName}. Can you provide more information and pricing?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/254738999923?text=${encodedMessage}`, '_blank');
}

// ===== Gallery =====
function initializeGallery() {
    const container = document.getElementById('galleryGrid');
    if (!container) return;

    const galleryImages = [
        'gallery1.jpg',
        'gallery2.jpg', 'gallery3.jpg',
        'gallery4.jpg', 'gallery5.jpg', 'gallery6.jpg', 'gallery7.jpg', 'gallery8.jpg', 'gallery8.jpg', 'gallery9.jpg', 'gallery10.jpg'
    ];

    container.innerHTML = galleryImages.map(image => `
        <div class="gallery-item">
            <img src="${image}" alt="Gallery Image">
        </div>
    `).join('');
}

// ===== Projects =====
function initializeProjects() {
    const container = document.getElementById('projectsGrid');
    if (!container) return;

    const projects = [
        {
            title: 'Residential Complex',
            date: 'Completed - 2023',
            image: 'project1.jpg',
            description: 'Large-scale residential complex using our premium hollow blocks'
        },
        {
            title: 'Residential Development',
            date: 'Completed - 2023',
            image: 'project2.jpg',
            description: 'Modern residential development featuring our solid blocks'
        },
        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project3.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },
        {
            title: 'Housing facility',
            date: 'Completed - 2022',
            image: 'project4.jpg',
            description: 'Modern Housing facility constructed with our materials'
        },
        {
            title: 'Housing facility',
            date: 'Completed - 2023',
            image: 'project5.jpg',
            description: 'Advanced Housing facility with our reliable construction materials'
        },
        {
            title: 'Housing facility',
            date: 'In Progress - 2024',
            image: 'project6.jpg',
            description: 'Modern Housing facility featuring premium construction solutions'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project7.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project8.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project9.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project10.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project11.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project12.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },        {
            title: 'Housing facility',
            date: 'In Progress - 2026',
            image: 'project13.jpg',
            description: 'State-of-the-art Housing facility using our heavy-duty blocks'
        },
    ];

    container.innerHTML = projects.map(project => `
        <div class="project-card">
            <img src="${project.image}" alt="${project.title}" class="project-image">
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-date">${project.date}</p>
                <p class="project-description">${project.description}</p>
            </div>
        </div>
    `).join('');
}

// ===== Contact Form =====
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
