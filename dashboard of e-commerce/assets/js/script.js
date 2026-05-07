/**
 * E-Commerce Dashboard - JavaScript File
 * Handles search functionality, product filtering, cart management, and dynamic UI interactions
 */

// ========================================
// SAMPLE PRODUCTS DATA
// ========================================

const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        category: 'Electronics',
        price: 6640,
        originalPrice: 10780,
        description: 'Premium sound quality with noise cancellation',
        icon: '🎧',
        discount: 38,
        rating: 4.5
    },
    {
        id: 2,
        name: 'Running Shoes',
        category: 'Fashion',
        price: 7470,
        originalPrice: 12440,
        description: 'Comfortable and durable running footwear',
        icon: '👟',
        discount: 40,
        rating: 4.7
    },
    {
        id: 3,
        name: 'Laptop Stand',
        category: 'Electronics',
        price: 4150,
        originalPrice: 6640,
        description: 'Adjustable ergonomic laptop stand',
        icon: '💻',
        discount: 37,
        rating: 4.3
    },
    {
        id: 4,
        name: 'Smart Watch',
        category: 'Electronics',
        price: 16600,
        originalPrice: 24890,
        description: 'Advanced fitness tracking smartwatch',
        icon: '⌚',
        discount: 33,
        rating: 4.8
    },
    {
        id: 5,
        name: 'Gaming Mouse',
        category: 'Gaming',
        price: 4150,
        originalPrice: 8300,
        description: 'High precision gaming mouse with RGB lights',
        icon: '🖱️',
        discount: 50,
        rating: 4.6
    },
    {
        id: 6,
        name: 'USB-C Cable',
        category: 'Electronics',
        price: 1080,
        originalPrice: 2070,
        description: 'Fast charging and data transfer cable',
        icon: '🔌',
        discount: 48,
        rating: 4.4
    }
];

// ========================================
// CART MANAGEMENT
// ========================================

let cart = [];

/**
 * Add product to cart
 * @param {number} productId - ID of product to add
 */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    // Update UI
    updateCartBadge();
    updateCartSummary();
    showToast(`${product.name} added to cart!`);
}

/**
 * Update cart badge count
 */
function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
}

/**
 * Update cart summary section
 */
function updateCartSummary() {
    const cartTable = document.getElementById('cartTable');
    
    if (cart.length === 0) {
        cartTable.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Cart is empty</td></tr>';
        updateCartTotals(0, 0, 0);
        return;
    }

    let html = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        html += `
            <tr>
                <td>${item.name}</td>
                <td>
                    <div class="input-group" style="max-width: 100px;">
                        <button class="btn btn-sm btn-outline-secondary" onclick="decrementQuantity(${item.id})">-</button>
                        <input type="text" class="form-control form-control-sm text-center" value="${item.quantity}" readonly>
                        <button class="btn btn-sm btn-outline-secondary" onclick="incrementQuantity(${item.id})">+</button>
                    </div>
                </td>
                <td>₹${item.price}</td>
                <td>
                    <strong>₹${itemTotal}</strong>
                    <button class="btn btn-sm btn-danger ms-2" onclick="removeFromCart(${item.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    cartTable.innerHTML = html;
    updateCartTotals(subtotal);
}

/**
 * Increment product quantity
 * @param {number} productId - Product ID
 */
function incrementQuantity(productId) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity++;
        updateCartSummary();
    }
}

/**
 * Decrement product quantity
 * @param {number} productId - Product ID
 */
function decrementQuantity(productId) {
    const item = cart.find(p => p.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCartSummary();
    }
}

/**
 * Remove product from cart
 * @param {number} productId - Product ID
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartBadge();
    updateCartSummary();
    showToast('Item removed from cart');
}

/**
 * Update cart totals
 * @param {number} subtotal - Cart subtotal
 */
function updateCartTotals(subtotal) {
    const shipping = subtotal > 0 ? (subtotal > 4150 ? 0 : 200) : 0;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = subtotal.toFixed(0);
    document.getElementById('shipping').textContent = shipping.toFixed(0);
    document.getElementById('tax').textContent = tax.toFixed(0);
    document.getElementById('total').textContent = total.toFixed(0);
}

// ========================================
// SEARCH AND FILTER FUNCTIONALITY
// ========================================

/**
 * Generate product cards HTML
 * @param {Array} productsToDisplay - Array of products to display
 */
function generateProductCards(productsToDisplay) {
    const container = document.getElementById('productsContainer');
    
    if (productsToDisplay.length === 0) {
        container.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No products found. Try a different search.</p></div>';
        return;
    }

    let html = '';
    productsToDisplay.forEach(product => {
        html += `
            <div class="col-12 col-sm-6 col-md-6 col-lg-4 col-xl-3">
                <div class="product-card">
                    <div class="product-image">
                        ${product.icon}
                        <span class="product-badge">-${product.discount}%</span>
                    </div>
                    <div class="product-details">
                        <h5 class="product-name">${product.name}</h5>
                        <p class="product-description">${product.description}</p>
                        <div class="product-rating">
                            <div>
                                ${generateStars(product.rating)}
                                <span class="text-muted">(${product.rating})</span>
                            </div>
                        </div>
                        <div class="product-price">
                            ₹${product.price}
                            <span class="original-price">₹${product.originalPrice}</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn-add-cart" onclick="addToCart(${product.id})">
                                <i class="bi bi-cart-plus me-1"></i>Add to Cart
                            </button>
                            <button class="btn-wishlist" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                                <i class="bi bi-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

/**
 * Generate star rating HTML
 * @param {number} rating - Rating value
 * @returns {string} HTML stars
 */
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="bi bi-star-fill"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="bi bi-star-half"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="bi bi-star"></i>';
    }

    return stars;
}

/**
 * Filter products based on search query
 */
function filterProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchInput === '') {
        generateProductCards(products);
        return;
    }

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchInput) ||
        product.description.toLowerCase().includes(searchInput) ||
        product.category.toLowerCase().includes(searchInput)
    );

    generateProductCards(filteredProducts);
}

/**
 * Add product to wishlist
 * @param {number} productId - Product ID
 */
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showToast(`${product.name} added to wishlist!`);
    }
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 */
function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInUp 0.3s ease;
    `;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInUp 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// ACTIVE NAV LINK HIGHLIGHTING
// ========================================

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }

    // Escape to blur search
    if (e.key === 'Escape') {
        document.getElementById('searchInput').blur();
    }
});

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Generate initial product cards
    generateProductCards(products);

    // Setup search input listener
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', filterProducts);
    searchInput.addEventListener('keyup', filterProducts);

    // Initialize cart
    updateCartBadge();
    updateCartSummary();

    // Add hover effect to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
        });
    });

    // Add click effect to buttons
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });

    console.log('Dashboard initialized successfully!');
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

/**
 * Get total cart items
 * @returns {number} Total items in cart
 */
function getTotalCartItems() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Get total cart value
 * @returns {number} Total cart value
 */
function getTotalCartValue() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

/**
 * Clear entire cart
 */
function clearCart() {
    cart = [];
    updateCartBadge();
    updateCartSummary();
    showToast('Cart cleared!');
}

/**
 * Export cart data (for demonstration)
 * @returns {Object} Cart data object
 */
function exportCartData() {
    return {
        items: cart,
        total: getTotalCartValue(),
        itemCount: getTotalCartItems()
    };
}

/**
 * Apply discount code
 * @param {string} code - Discount code
 * @returns {boolean} Whether discount was applied
 */
function applyDiscountCode(code) {
    const discountCodes = {
        'SAVE10': 0.1,
        'SAVE20': 0.2,
        'WELCOME5': 0.05
    };

    if (discountCodes[code.toUpperCase()]) {
        showToast(`Discount code ${code} applied!`);
        return true;
    } else {
        showToast('Invalid discount code');
        return false;
    }
}
