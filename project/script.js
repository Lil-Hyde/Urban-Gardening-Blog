// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    updateCartCount();
    updateAuthButtons();
});

function initializePage() {
    // Initialize FAQ
    initializeFAQ();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize forms
    initializeForms();
    
    // Initialize cart display if on cart page
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
    
    // Initialize drag and drop for garden planner
    initializeDragAndDrop();
}

// Mobile menu functionality
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
}

// FAQ functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                item.classList.toggle('active');
            });
        }
    });
}

// Form handling
function initializeForms() {
    // Newsletter forms
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', handleNewsletterSubmit);
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignupSubmit);
    }
}

// Newsletter submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate newsletter subscription
    showNotification('Thank you for subscribing to our newsletter!', 'success');
    e.target.reset();
}

// Contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showNotification('Your message has been sent successfully! We\'ll get back to you soon.', 'success');
    e.target.reset();
}

// Login form submission
function handleLoginSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate login
    const user = {
        id: Date.now(),
        email: data.email,
        name: data.email.split('@')[0]
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    currentUser = user;
    
    showNotification('Welcome back! You have been logged in successfully.', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Signup form submission
function handleSignupSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    if (data.password !== data.confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    // Simulate account creation
    const user = {
        id: Date.now(),
        email: data.email,
        name: data.fullname,
        zipcode: data.zipcode
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    currentUser = user;
    
    showNotification('Account created successfully! Welcome to Urban Garden Hub.', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Cart functionality
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1,
            image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=300'
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} added to cart!`, 'success');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
    showNotification('Item removed from cart', 'success');
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        displayCartItems();
    }
}

function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
    showNotification('Cart cleared', 'success');
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some great gardening products to get started!</p>
                <a href="blog.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        updateCartSummary();
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>High quality gardening product</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    const subtotalElement = document.getElementById('cart-subtotal');
    const shippingElement = document.getElementById('cart-shipping');
    const taxElement = document.getElementById('cart-tax');
    const totalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = `$${shipping.toFixed(2)}`;
    if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        checkoutBtn.onclick = () => {
            if (cart.length > 0) {
                showNotification('Checkout functionality would be implemented here!', 'info');
            }
        };
    }
}

// Interactive Tools
function calculateSunlight() {
    const hours = document.getElementById('sunlight-hours').value;
    const result = document.getElementById('sunlight-result');
    
    if (!result) return;
    
    let recommendation = '';
    if (hours >= 6) {
        recommendation = 'Full Sun: Perfect for tomatoes, peppers, and most vegetables!';
    } else if (hours >= 4) {
        recommendation = 'Partial Sun: Great for lettuce, herbs, and leafy greens.';
    } else {
        recommendation = 'Low Light: Try shade-tolerant plants like spinach and kale.';
    }
    
    result.innerHTML = `
        <div style="padding: 1rem; background: #e8f5e8; border-radius: 8px; margin-top: 1rem;">
            <strong>Result:</strong> ${recommendation}
        </div>
    `;
}

function generatePlantingSchedule() {
    const zipCode = document.getElementById('zip-code').value;
    const plantType = document.getElementById('plant-type').value;
    const result = document.getElementById('planting-schedule');
    
    if (!zipCode || !plantType || !result) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const schedules = {
        tomatoes: {
            indoor: 'Start seeds indoors 6-8 weeks before last frost',
            outdoor: 'Transplant outdoors 2-3 weeks after last frost',
            harvest: 'Harvest begins 75-85 days after planting'
        },
        lettuce: {
            indoor: 'Start seeds indoors 4-6 weeks before last frost',
            outdoor: 'Direct sow 2-4 weeks before last frost',
            harvest: 'Harvest begins 45-65 days after planting'
        },
        herbs: {
            indoor: 'Start seeds indoors 6-10 weeks before last frost',
            outdoor: 'Transplant outdoors after last frost',
            harvest: 'Harvest begins 60-90 days after planting'
        },
        peppers: {
            indoor: 'Start seeds indoors 8-10 weeks before last frost',
            outdoor: 'Transplant outdoors 3-4 weeks after last frost',
            harvest: 'Harvest begins 80-90 days after planting'
        },
        carrots: {
            indoor: 'Not recommended for indoor starting',
            outdoor: 'Direct sow 2-3 weeks before last frost',
            harvest: 'Harvest begins 70-80 days after planting'
        }
    };
    
    const schedule = schedules[plantType];
    
    result.innerHTML = `
        <div style="background: #f8f9fa; border-radius: 12px; padding: 1.5rem; margin-top: 1rem;">
            <h4 style="color: #2d5a27; margin-bottom: 1rem;">Planting Schedule for ${plantType.charAt(0).toUpperCase() + plantType.slice(1)} (ZIP: ${zipCode})</h4>
            <div style="display: grid; gap: 1rem;">
                <div style="background: white; padding: 1rem; border-radius: 8px; border-left: 4px solid #6b8e23;">
                    <strong>Indoor Starting:</strong> ${schedule.indoor}
                </div>
                <div style="background: white; padding: 1rem; border-radius: 8px; border-left: 4px solid #6b8e23;">
                    <strong>Outdoor Planting:</strong> ${schedule.outdoor}
                </div>
                <div style="background: white; padding: 1rem; border-radius: 8px; border-left: 4px solid #6b8e23;">
                    <strong>Harvest Time:</strong> ${schedule.harvest}
                </div>
            </div>
        </div>
    `;
}

function calculateSoilPH() {
    const currentPH = document.getElementById('current-ph').value;
    const targetPlant = document.getElementById('target-plant').value;
    const result = document.getElementById('ph-result');
    
    if (!currentPH || !targetPlant || !result) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const targetRanges = {
        tomatoes: { min: 6.0, max: 6.8, name: 'Tomatoes' },
        lettuce: { min: 6.0, max: 7.0, name: 'Lettuce' },
        herbs: { min: 6.0, max: 7.5, name: 'Herbs' },
        peppers: { min: 6.0, max: 6.8, name: 'Peppers' },
        carrots: { min: 6.0, max: 6.8, name: 'Carrots' }
    };
    
    const target = targetRanges[targetPlant];
    const current = parseFloat(currentPH);
    
    let recommendation = '';
    if (current < target.min) {
        recommendation = `Your soil is too acidic. Add lime to raise pH by ${(target.min - current).toFixed(1)} points.`;
    } else if (current > target.max) {
        recommendation = `Your soil is too alkaline. Add sulfur or compost to lower pH by ${(current - target.max).toFixed(1)} points.`;
    } else {
        recommendation = `Perfect! Your soil pH is ideal for ${target.name}.`;
    }
    
    result.innerHTML = `
        <div style="background: #f8f9fa; border-radius: 12px; padding: 1.5rem; margin-top: 1rem;">
            <h4 style="color: #2d5a27; margin-bottom: 1rem;">pH Analysis for ${target.name}</h4>
            <div style="background: white; padding: 1rem; border-radius: 8px; border-left: 4px solid #6b8e23;">
                <strong>Current pH:</strong> ${current}<br>
                <strong>Target Range:</strong> ${target.min} - ${target.max}<br>
                <strong>Recommendation:</strong> ${recommendation}
            </div>
        </div>
    `;
}

function calculateWateringSchedule() {
    const containerSize = document.getElementById('container-size').value;
    const plantNeeds = document.getElementById('plant-water-needs').value;
    const climate = document.getElementById('climate-zone').value;
    const result = document.getElementById('watering-schedule');
    
    if (!containerSize || !plantNeeds || !climate || !result) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const schedules = {
        'small-high-hot': 'Water daily, check soil moisture twice daily',
        'small-high-moderate': 'Water every 1-2 days, check soil daily',
        'small-high-cool': 'Water every 2-3 days, check soil every 2 days',
        'small-medium-hot': 'Water every 2 days, check soil daily',
        'small-medium-moderate': 'Water every 2-3 days, check soil every 2 days',
        'small-medium-cool': 'Water every 3-4 days, check soil every 3 days',
        'small-low-hot': 'Water every 3-4 days, check soil every 3 days',
        'small-low-moderate': 'Water every 4-5 days, check soil every 4 days',
        'small-low-cool': 'Water weekly, check soil every 5 days',
        'medium-high-hot': 'Water every 1-2 days, check soil daily',
        'medium-high-moderate': 'Water every 2-3 days, check soil every 2 days',
        'medium-high-cool': 'Water every 3-4 days, check soil every 3 days',
        'medium-medium-hot': 'Water every 2-3 days, check soil every 2 days',
        'medium-medium-moderate': 'Water every 3-4 days, check soil every 3 days',
        'medium-medium-cool': 'Water every 4-5 days, check soil every 4 days',
        'medium-low-hot': 'Water every 4-5 days, check soil every 4 days',
        'medium-low-moderate': 'Water every 5-6 days, check soil every 5 days',
        'medium-low-cool': 'Water weekly, check soil every 6 days',
        'large-high-hot': 'Water every 2-3 days, check soil every 2 days',
        'large-high-moderate': 'Water every 3-4 days, check soil every 3 days',
        'large-high-cool': 'Water every 4-5 days, check soil every 4 days',
        'large-medium-hot': 'Water every 3-4 days, check soil every 3 days',
        'large-medium-moderate': 'Water every 4-5 days, check soil every 4 days',
        'large-medium-cool': 'Water every 5-6 days, check soil every 5 days',
        'large-low-hot': 'Water every 5-6 days, check soil every 5 days',
        'large-low-moderate': 'Water weekly, check soil every 6 days',
        'large-low-cool': 'Water every 1-2 weeks, check soil weekly'
    };
    
    const scheduleKey = `${containerSize}-${plantNeeds}-${climate}`;
    const schedule = schedules[scheduleKey];
    
    result.innerHTML = `
        <div style="background: #f8f9fa; border-radius: 12px; padding: 1.5rem; margin-top: 1rem;">
            <h4 style="color: #2d5a27; margin-bottom: 1rem;">Watering Schedule</h4>
            <div style="background: white; padding: 1rem; border-radius: 8px; border-left: 4px solid #6b8e23;">
                <strong>Recommendation:</strong> ${schedule}
                <br><br>
                <strong>Tips:</strong>
                <ul style="margin-top: 0.5rem;">
                    <li>Always check soil moisture before watering</li>
                    <li>Water deeply but less frequently</li>
                    <li>Adjust schedule based on weather conditions</li>
                    <li>Morning watering is generally best</li>
                </ul>
            </div>
        </div>
    `;
}

// Garden Planner
function createGardenGrid() {
    const width = document.getElementById('garden-width').value;
    const height = document.getElementById('garden-height').value;
    const gridContainer = document.getElementById('garden-grid');
    
    if (!width || !height || !gridContainer) {
        showNotification('Please enter valid dimensions', 'error');
        return;
    }
    
    gridContainer.style.gridTemplateColumns = `repeat(${width}, 1fr)`;
    gridContainer.innerHTML = '';
    
    for (let i = 0; i < width * height; i++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.addEventListener('click', () => clearCell(cell));
        gridContainer.appendChild(cell);
    }
}

function clearCell(cell) {
    cell.className = 'grid-cell';
    cell.textContent = '';
}

function initializeDragAndDrop() {
    const plantItems = document.querySelectorAll('.plant-item');
    const gridContainer = document.getElementById('garden-grid');
    
    plantItems.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', item.dataset.plant);
        });
    });
    
    if (gridContainer) {
        gridContainer.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        gridContainer.addEventListener('drop', (e) => {
            e.preventDefault();
            const plantType = e.dataTransfer.getData('text/plain');
            const cell = e.target;
            
            if (cell.classList.contains('grid-cell')) {
                cell.className = `grid-cell planted ${plantType}`;
                cell.textContent = plantType.charAt(0).toUpperCase();
            }
        });
    }
}

function clearGarden() {
    const gridCells = document.querySelectorAll('.grid-cell');
    gridCells.forEach(cell => {
        cell.className = 'grid-cell';
        cell.textContent = '';
    });
    showNotification('Garden cleared', 'success');
}

function saveGardenPlan() {
    const gridCells = document.querySelectorAll('.grid-cell');
    const plan = Array.from(gridCells).map(cell => {
        const planted = cell.classList.contains('planted');
        return {
            planted: planted,
            plantType: planted ? cell.classList[2] : null
        };
    });
    
    localStorage.setItem('gardenPlan', JSON.stringify(plan));
    showNotification('Garden plan saved successfully!', 'success');
}

// Resource downloads
function downloadResource(resourceId) {
    const resources = {
        'planting-checklist': 'Monthly_Planting_Checklist.pdf',
        'pest-control': 'Pest_Control_Guide.pdf',
        'seed-starting': 'Seed_Starting_Guide.pdf',
        'watering-schedule': 'Watering_Schedule_Template.xlsx',
        'garden-layout': 'Garden_Layout_Planner.pdf',
        'harvest-journal': 'Harvest_Tracking_Journal.pdf',
        'maintenance-schedule': 'Garden_Maintenance_Schedule.pdf'
    };
    
    const filename = resources[resourceId];
    if (filename) {
        // Simulate download
        showNotification(`Downloading ${filename}...`, 'success');
        
        // Create a temporary link to simulate download
        const link = document.createElement('a');
        link.href = '#';
        link.download = filename;
        link.click();
    }
}

// Authentication
function updateAuthButtons() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;
    
    if (currentUser) {
        authButtons.innerHTML = `
            <span style="margin-right: 1rem; color: var(--neutral-700);">Welcome, ${currentUser.name}!</span>
            <button onclick="logout()" class="btn btn-outline">Logout</button>
        `;
    } else {
        authButtons.innerHTML = `
            <a href="login.html" class="btn btn-outline">Login</a>
            <a href="signup.html" class="btn btn-primary">Sign Up</a>
        `;
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    showNotification('You have been logged out successfully.', 'success');
    updateAuthButtons();
    
    // Redirect to home page if on protected page
    if (window.location.pathname.includes('login') || window.location.pathname.includes('signup')) {
        window.location.href = 'index.html';
    }
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        z-index: 10000;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.tool-card, .article-card, .testimonial-card, .team-member, .value-card, .resource-card').forEach(el => {
    observer.observe(el);
});

// Load saved garden plan
function loadGardenPlan() {
    const savedPlan = localStorage.getItem('gardenPlan');
    if (savedPlan) {
        const plan = JSON.parse(savedPlan);
        const gridCells = document.querySelectorAll('.grid-cell');
        
        plan.forEach((cellData, index) => {
            if (gridCells[index] && cellData.planted) {
                gridCells[index].className = `grid-cell planted ${cellData.plantType}`;
                gridCells[index].textContent = cellData.plantType.charAt(0).toUpperCase();
            }
        });
    }
}

// Initialize garden plan loading
setTimeout(loadGardenPlan, 1000);