// Dummy Product Data (Prices in Philippine Peso)
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 4999,
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 11199,
        description: "Advanced fitness tracking, heart rate monitoring, and smartphone notifications.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        rating: 4.8,
        reviews: 256
    },
    {
        id: 3,
        name: "Laptop Backpack",
        category: "Fashion",
        price: 2799,
        description: "Durable water-resistant backpack with dedicated laptop compartment up to 15.6 inches.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
        rating: 4.3,
        reviews: 89
    },
    {
        id: 4,
        name: "Leather Wallet",
        category: "Fashion",
        price: 1959,
        description: "Genuine leather bifold wallet with RFID protection and multiple card slots.",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop",
        rating: 4.6,
        reviews: 174
    },
    {
        id: 5,
        name: "Coffee Maker",
        category: "Home & Living",
        price: 4479,
        description: "Programmable coffee maker with thermal carafe and auto-brew timer.",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
        rating: 4.4,
        reviews: 203
    },
    {
        id: 6,
        name: "Desk Lamp",
        category: "Home & Living",
        price: 2239,
        description: "LED desk lamp with adjustable brightness and color temperature settings.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
        rating: 4.7,
        reviews: 145
    },
    {
        id: 7,
        name: "Skincare Set",
        category: "Beauty",
        price: 3639,
        description: "Complete 5-piece skincare routine with cleanser, toner, serum, moisturizer, and sunscreen.",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop",
        rating: 4.9,
        reviews: 312
    },
    {
        id: 8,
        name: "Hair Dryer",
        category: "Beauty",
        price: 3079,
        description: "Professional ionic hair dryer with multiple heat and speed settings.",
        image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 167
    },
    {
        id: 9,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 3919,
        description: "Portable waterproof speaker with 360° sound and 12-hour playtime.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
        rating: 4.6,
        reviews: 198
    },
    {
        id: 10,
        name: "Running Shoes",
        category: "Fashion",
        price: 4999,
        description: "Lightweight running shoes with responsive cushioning and breathable mesh upper.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        rating: 4.8,
        reviews: 432
    },
    {
        id: 11,
        name: "Yoga Mat",
        category: "Home & Living",
        price: 1679,
        description: "Non-slip exercise mat with extra cushioning for yoga, pilates, and stretching.",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
        rating: 4.7,
        reviews: 276
    },
    {
        id: 12,
        name: "Makeup Brush Set",
        category: "Beauty",
        price: 2519,
        description: "Professional 12-piece makeup brush set with synthetic bristles and carrying case.",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=500&fit=crop",
        rating: 4.8,
        reviews: 189
    },
    {
        id: 13,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 1399,
        description: "Ergonomic wireless mouse with adjustable DPI and long battery life.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
        rating: 4.4,
        reviews: 156
    },
    {
        id: 14,
        name: "Sunglasses",
        category: "Fashion",
        price: 3359,
        description: "UV protection polarized sunglasses with classic aviator design.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 223
    },
    {
        id: 15,
        name: "Candle Set",
        category: "Home & Living",
        price: 1959,
        description: "Set of 3 scented soy candles with natural essential oils and 40-hour burn time each.",
        image: "https://images.unsplash.com/photo-1602874801006-e869d7d8b8c7?w=500&h=500&fit=crop",
        rating: 4.9,
        reviews: 341
    },
    {
        id: 16,
        name: "Face Serum",
        category: "Beauty",
        price: 2239,
        description: "Anti-aging vitamin C serum with hyaluronic acid for radiant, youthful skin.",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop",
        rating: 4.7,
        reviews: 267
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    displayFeaturedProducts();
    displayAllProducts();
    updateCartUI();
    setupEventListeners();
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart sidebar controls
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);

    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Product modal controls
    document.getElementById('closeModal').addEventListener('click', closeProductModal);
    document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target.id === 'productModal') {
            closeProductModal();
        }
    });

    // Checkout form
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);

    // Search input enter key
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });

    // Smooth scroll for navbar links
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
}

// Display Featured Products
function displayFeaturedProducts() {
    const featuredProductsGrid = document.getElementById('featuredProductsGrid');
    const featuredProducts = products.slice(0, 8);

    featuredProductsGrid.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Display All Products
function displayAllProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Format price in PHP
function formatPrice(price) {
    return `₱${price.toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

// Create Product Card HTML
function createProductCard(product) {
    return `
        <div class="product-card" onclick="openProductDetail(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description.substring(0, 60)}...</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Open Product Detail Modal
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const productDetail = document.getElementById('productDetail');
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    productDetail.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        <div class="product-detail-info">
            <div class="product-detail-category">${product.category}</div>
            <h2>${product.name}</h2>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="reviews-count">(${product.reviews} reviews)</span>
            </div>
            <div class="product-detail-price">${formatPrice(product.price)}</div>
            <p class="product-detail-description">${product.description}</p>
            <button class="btn btn-primary btn-block" onclick="addToCart(${product.id}); closeProductModal();">
                Add to Cart
            </button>
        </div>
    `;

    document.getElementById('productModal').classList.add('active');
}

// Close Product Modal
function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showNotification('Product added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Cart Quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    updateCartCount();
    updateCartSidebar();
}

// Update Cart Count Badge
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update Cart Sidebar
function updateCartSidebar() {
    const cartItems = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        cartSubtotal.textContent = '₱0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span class="cart-item-quantity">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = formatPrice(subtotal);
}

// Open Cart Sidebar
function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
}

// Close Cart Sidebar
function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
}

// Search Products
function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;

    let filteredProducts = products;

    // Apply search filter
    if (searchInput) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchInput) ||
            product.description.toLowerCase().includes(searchInput)
        );
    }

    // Apply category filter
    if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }

    // Apply price filter
    if (priceFilter !== 'all') {
        if (priceFilter === '0-2500') {
            filteredProducts = filteredProducts.filter(product => product.price < 2500);
        } else if (priceFilter === '2500-5000') {
            filteredProducts = filteredProducts.filter(product => product.price >= 2500 && product.price < 5000);
        } else if (priceFilter === '5000-10000') {
            filteredProducts = filteredProducts.filter(product => product.price >= 5000 && product.price < 10000);
        } else if (priceFilter === '10000+') {
            filteredProducts = filteredProducts.filter(product => product.price >= 10000);
        }
    }

    displayFilteredProducts(filteredProducts);
}

// Apply Filters
function applyFilters() {
    searchProducts();
}

// Display Filtered Products
function displayFilteredProducts(filteredProducts) {
    const productsGrid = document.getElementById('productsGrid');

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="empty-cart"><p>No products found</p></div>';
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

// Filter by Category (from category cards)
function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    applyFilters();
    scrollToShop();
}

// Scroll to Shop Section
function scrollToShop() {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// Go to Checkout
function goToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    closeCart();

    // Hide main content sections
    document.querySelector('.hero').style.display = 'none';
    document.querySelector('.promo-banner').style.display = 'none';
    document.querySelector('.categories').style.display = 'none';
    document.querySelector('.featured-products').style.display = 'none';
    document.querySelector('.shop-section').style.display = 'none';
    document.querySelector('.orders-section').style.display = 'none';

    // Show checkout page
    document.getElementById('checkoutPage').classList.add('active');

    // Update checkout summary
    updateCheckoutSummary();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close Checkout and Return to Shop
function closeCheckout() {
    // Show main content sections
    document.querySelector('.hero').style.display = 'block';
    document.querySelector('.promo-banner').style.display = 'block';
    document.querySelector('.categories').style.display = 'block';
    document.querySelector('.featured-products').style.display = 'block';
    document.querySelector('.shop-section').style.display = 'block';
    document.querySelector('.orders-section').style.display = 'block';

    // Hide checkout page
    document.getElementById('checkoutPage').classList.remove('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update Checkout Summary
function updateCheckoutSummary() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const shippingFee = document.getElementById('shippingFee');
    const checkoutTotal = document.getElementById('checkoutTotal');

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-details">
                    <span>Qty: ${item.quantity}</span>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 150;
    const total = subtotal + shipping;

    checkoutSubtotal.textContent = formatPrice(subtotal);
    shippingFee.textContent = formatPrice(shipping);
    checkoutTotal.textContent = formatPrice(total);
}

// Handle Checkout Form Submission
function handleCheckout(e) {
    e.preventDefault();

    // Generate random order ID
    const orderId = 'ORD-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 10000).toString().padStart(4, '0');

    // Show success modal
    document.getElementById('orderId').textContent = orderId;
    document.getElementById('successModal').classList.add('active');

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();

    // Reset form
    document.getElementById('checkoutForm').reset();
}

// Close Success Modal
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    closeCheckout();
}

// Show Notification (Simple)
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;

    // Add to DOM
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
});
