// Product Database
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        category: "smartphones",
        price: 999,
        description: "Latest flagship smartphone with A17 Pro chip",
        emoji: "📱"
    },
    {
        id: 2,
        name: "MacBook Pro 16",
        category: "laptops",
        price: 2499,
        description: "Powerful laptop with M3 Max chip",
        emoji: "💻"
    },
    {
        id: 3,
        name: "AirPods Pro",
        category: "audio",
        price: 249,
        description: "Premium wireless earbuds with ANC",
        emoji: "🎧"
    },
    {
        id: 4,
        name: "Samsung Galaxy S24",
        category: "smartphones",
        price: 899,
        description: "Flagship Android smartphone with AI features",
        emoji: "📱"
    },
    {
        id: 5,
        name: "Dell XPS 15",
        category: "laptops",
        price: 1799,
        description: "Premium Windows laptop with InfinityEdge display",
        emoji: "💻"
    },
    {
        id: 6,
        name: "Magic Mouse",
        category: "accessories",
        price: 79,
        description: "Wireless rechargeable mouse",
        emoji: "🖱️"
    },
    {
        id: 7,
        name: "Sony WH-1000XM5",
        category: "audio",
        price: 399,
        description: "Industry-leading noise canceling headphones",
        emoji: "🎧"
    },
    {
        id: 8,
        name: "iPad Air",
        category: "smartphones",
        price: 599,
        description: "Powerful tablet with M1 chip",
        emoji: "📱"
    },
    {
        id: 9,
        name: "Lenovo ThinkPad X1",
        category: "laptops",
        price: 1599,
        description: "Business laptop with legendary keyboard",
        emoji: "💻"
    },
    {
        id: 10,
        name: "USB-C Hub",
        category: "accessories",
        price: 49,
        description: "7-in-1 USB-C multiport adapter",
        emoji: "🔌"
    },
    {
        id: 11,
        name: "Pixel 8 Pro",
        category: "smartphones",
        price: 999,
        description: "Google's flagship with advanced AI camera",
        emoji: "📱"
    },
    {
        id: 12,
        name: "JBL Flip 6",
        category: "audio",
        price: 129,
        description: "Portable Bluetooth speaker",
        emoji: "🔊"
    }
];

// State Management
let cart = [];
let filteredProducts = [...products];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    displayProducts(filteredProducts);
    updateCartCount();
    attachEventListeners();
});

// Event Listeners
function attachEventListeners() {
    // Cart icon
    document.getElementById('cartIcon').addEventListener('click', openCart);
    
    // Close cart
    document.getElementById('closeCart').addEventListener('click', closeCart);
    
    // Clear cart
    document.getElementById('clearCart').addEventListener('click', clearCart);
    
    // Checkout
    document.getElementById('checkout').addEventListener('click', checkout);
    
    // Search
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('searchInput').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Filters
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('priceFilter').addEventListener('change', applyFilters);
    document.getElementById('sortFilter').addEventListener('change', applyFilters);
    
    // Close modal on outside click
    document.getElementById('cartModal').addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') closeCart();
    });
}

// Display Products
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    
    if (productsToDisplay.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 3rem; color: #6b7280;">No products found matching your criteria.</p>';
        return;
    }
    
    grid.innerHTML = productsToDisplay.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Search Functionality
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    applyFilters();
}

// Filter Functionality
function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    
    let filtered = [...filteredProducts];
    
    // Category filter
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(p => p.category === categoryFilter);
    }
    
    // Price filter
    if (priceFilter !== 'all') {
        if (priceFilter === '0-500') {
            filtered = filtered.filter(p => p.price < 500);
        } else if (priceFilter === '500-1000') {
            filtered = filtered.filter(p => p.price >= 500 && p.price < 1000);
        } else if (priceFilter === '1000-2000') {
            filtered = filtered.filter(p => p.price >= 1000 && p.price < 2000);
        } else if (priceFilter === '2000+') {
            filtered = filtered.filter(p => p.price >= 2000);
        }
    }
    
    // Sort
    if (sortFilter === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortFilter === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortFilter === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    displayProducts(filtered);
}

// Cart Functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            displayCart();
        }
    }
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartCount();
        displayCart();
        showNotification('Cart cleared!');
    }
}

function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        updateCartSummary();
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">$${item.price}</p>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function openCart() {
    displayCart();
    document.getElementById('cartModal').classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1;
    alert(`Thank you for your purchase!\nTotal: $${total.toFixed(2)}\n\nThis is a demo - no actual payment processed.`);
    cart = [];
    saveCart();
    updateCartCount();
    closeCart();
}

// Local Storage Functions
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animations to CSS dynamically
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