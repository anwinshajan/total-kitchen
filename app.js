// Total Kitchen App Logic
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mock Data ---
    const categories = [
        { id: 'cake', name: 'Cake', icon: 'fa-birthday-cake' },
        { id: 'fish-meat', name: 'Fish & Meat', icon: 'fa-fish' },
        { id: 'rice', name: 'Rice', icon: 'fa-bowl-rice' },
        { id: 'flour', name: 'Flour', icon: 'fa-wheat-awn' },
        { id: 'frozen', name: 'Frozen', icon: 'fa-snowflake' },
        { id: 'cooking-oil', name: 'Cooking Oils', icon: 'fa-bottle-droplet' },
        { id: 'pickles', name: 'Pickles & Sauces', icon: 'fa-jar' },
        { id: 'pulses', name: 'Pulses & Dal', icon: 'fa-seedling' },
        { id: 'snacks', name: 'Snacks & Sweets', icon: 'fa-cookie' },
        { id: 'spices', name: 'Spices & Masalas', icon: 'fa-pepper-hot' },
        { id: 'tea-coffee', name: 'Tea & Coffee', icon: 'fa-mug-hot' },
        { id: 'utensils', name: 'Kitchen Utensils', icon: 'fa-utensils' }
    ];

    const products = [
        { id: 1, name: 'Premium Matta Rice', category: 'rice', price: 12.99, originalPrice: 15.00, weight: '5kg', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600', isBestSeller: true },
        { id: 2, name: 'Ajmi Coconut Oil', category: 'cooking-oil', price: 8.49, originalPrice: 9.99, weight: '1L', image: 'https://images.unsplash.com/photo-1610418525860-311413a936a2?auto=format&fit=crop&q=80&w=600', isBestSeller: true },
        { id: 3, name: 'Rich Plum Cake', category: 'cake', price: 14.50, originalPrice: 16.00, weight: '800g', image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=600', isBestSeller: true },
        { id: 4, name: 'Kashmiri Chilli Powder', category: 'spices', price: 4.99, originalPrice: null, weight: '250g', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600', isBestSeller: true },
        { id: 5, name: 'Fresh King Fish (Seer Fish)', category: 'fish-meat', price: 18.99, originalPrice: 22.00, weight: '1kg', image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&q=80&w=600', isBestSeller: false },
        { id: 6, name: 'Kerala Banana Chips', category: 'snacks', price: 3.50, originalPrice: 4.00, weight: '200g', image: 'https://images.unsplash.com/photo-1600958172960-91a54f92ce5b?auto=format&fit=crop&q=80&w=600', isBestSeller: true },
        { id: 7, name: 'Traditional Mango Pickle', category: 'pickles', price: 5.20, originalPrice: null, weight: '400g', image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&q=80&w=600', isBestSeller: false },
        { id: 8, name: 'Toor Dal (Pigeon Pea)', category: 'pulses', price: 2.99, originalPrice: null, weight: '1kg', image: 'https://images.unsplash.com/photo-1585935327663-9562dc629bc4?auto=format&fit=crop&q=80&w=600', isBestSeller: false },
        { id: 9, name: 'Munnar Tea Dust', category: 'tea-coffee', price: 6.50, originalPrice: 7.50, weight: '500g', image: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&q=80&w=600', isBestSeller: false },
        { id: 10, name: 'Frozen Grated Coconut', category: 'frozen', price: 2.50, originalPrice: null, weight: '400g', image: 'https://plus.unsplash.com/premium_photo-1669830500155-25e16b9d628d?auto=format&fit=crop&q=80&w=600', isBestSeller: false },
    ];

    let cart = [];

    // --- DOM Elements ---
    const els = {
        navLinks: document.querySelectorAll('[data-page]'),
        pages: document.querySelectorAll('.page-view'),
        mobileMenuBtn: document.getElementById('mobile-menu-btn'),
        mainNav: document.getElementById('main-nav'),
        cartBtn: document.getElementById('cart-btn'),
        cartDrawer: document.getElementById('cart-drawer'),
        cartOverlay: document.getElementById('cart-overlay'),
        closeCartBtn: document.getElementById('closeCartBtn'),
        cartCountElements: document.querySelectorAll('.cart-count'),
        categoryGrid: document.getElementById('category-grid'),
        bestSellers: document.getElementById('best-sellers'),
        mainProductGrid: document.getElementById('main-product-grid'),
        shopCategoriesFilter: document.getElementById('shop-categories-filter'),
        cartItemsContainer: document.getElementById('cart-items'),
        cartSubtotalVal: document.getElementById('cart-subtotal-val'),
        cartShippingNotice: document.getElementById('cart-shipping-notice'),
        goCheckoutBtn: document.getElementById('go-checkout-btn'),
        checkoutItems: document.getElementById('checkout-items'),
        checkoutSubtotal: document.getElementById('checkout-subtotal'),
        checkoutShipping: document.getElementById('checkout-shipping'),
        checkoutTotal: document.getElementById('checkout-total'),
        checkoutDiscount: document.getElementById('checkout-discount'),
        discountRow: document.getElementById('discount-row'),
        applyPromoBtn: document.getElementById('apply-promo'),
        promoInput: document.getElementById('promo-input'),
        promoMessage: document.getElementById('promo-message'),
        mobileFilterBtn: document.getElementById('mobile-filter-btn'),
        shopSidebar: document.getElementById('shop-sidebar'),
        mobileSearchBtn: document.getElementById('mobile-search-btn'),
        mobileSearchContainer: document.getElementById('mobile-search-container')
    };

    // --- Initialization ---
    function init() {
        renderCategories();
        renderProducts(products.filter(p => p.isBestSeller), els.bestSellers);
        renderProducts(products, els.mainProductGrid);
        renderShopFilters();
        setupEventListeners();
        updateCartUI();
    }

    // --- State Management ---
    window.app = {
        navigateTo: (pageId) => {
            els.pages.forEach(p => p.classList.remove('active'));
            els.navLinks.forEach(l => l.classList.remove('active'));
            
            const targetPage = document.getElementById(`page-${pageId}`);
            if (targetPage) targetPage.classList.add('active');
            
            els.navLinks.forEach(l => {
                if(l.dataset.page === pageId) l.classList.add('active');
            });
            window.scrollTo(0,0);

            if(pageId === 'checkout') {
                renderCheckout();
                closeCart();
            }
        },
        addToCart: (productId) => {
            const product = products.find(p => p.id === productId);
            if(!product) return;

            const existing = cart.find(item => item.id === productId);
            if(existing) {
                existing.qty += 1;
            } else {
                cart.push({ ...product, qty: 1 });
            }
            updateCartUI();
            openCart();
        },
        updateCartQty: (productId, delta) => {
            const item = cart.find(p => p.id === productId);
            if(!item) return;
            item.qty += delta;
            if(item.qty <= 0) {
                cart = cart.filter(p => p.id !== productId);
            }
            updateCartUI();
        },
        removeFromCart: (productId) => {
            cart = cart.filter(p => p.id !== productId);
            updateCartUI();
        }
    };

    // --- Render Functions ---
    function renderCategories() {
        if(!els.categoryGrid) return;
        els.categoryGrid.innerHTML = categories.map(c => `
            <div class="category-item" onclick="app.navigateTo('shop')">
                <div class="category-icon-wrapper">
                    <i class="fas ${c.icon}"></i>
                </div>
                <span class="category-name">${c.name}</span>
            </div>
        `).join('');
    }

    function renderShopFilters() {
        if(!els.shopCategoriesFilter) return;
        els.shopCategoriesFilter.innerHTML = `
            <li><a href="#" class="active">All Categories</a></li>
            ${categories.map(c => `<li><a href="#">${c.name}</a></li>`).join('')}
        `;
    }

    function createProductCardHTML(p) {
        const discountBadge = p.originalPrice 
            ? `<div class="discount-badge">${Math.round((1 - p.price/p.originalPrice)*100)}% OFF</div>` 
            : '';
            
        const priceHTML = p.originalPrice 
            ? `<span class="current-price">£${p.price.toFixed(2)}</span><span class="original-price">£${p.originalPrice.toFixed(2)}</span>`
            : `<span class="current-price">£${p.price.toFixed(2)}</span>`;

        return `
            <div class="product-card">
                ${discountBadge}
                <div class="product-image-container">
                    <img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${categories.find(c => c.id === p.category)?.name || 'Grocery'}</span>
                    <h3 class="product-title">${p.name}</h3>
                    <p class="product-weight">${p.weight}</p>
                    <div class="product-price-row">
                        ${priceHTML}
                    </div>
                    <button class="add-to-cart-btn" onclick="app.addToCart(${p.id})">
                        <i class="fas fa-shopping-basket"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    }

    function renderProducts(productList, container) {
        if(!container) return;
        container.innerHTML = productList.map(createProductCardHTML).join('');
    }

    function updateCartUI() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const count = cart.reduce((sum, item) => sum + item.qty, 0);

        els.cartCountElements.forEach(el => el.textContent = count);
        els.cartSubtotalVal.textContent = `£${subtotal.toFixed(2)}`;

        // Free shipping logic for top bar
        const threshold = 15;
        if(subtotal === 0) {
            els.cartShippingNotice.innerHTML = `Spend <strong>£15.00</strong> more for Free Delivery!`;
        } else if (subtotal < threshold) {
            els.cartShippingNotice.innerHTML = `Spend <strong>£${(threshold - subtotal).toFixed(2)}</strong> more for Free Delivery!`;
        } else {
            els.cartShippingNotice.innerHTML = `You've got <strong>Free Delivery!</strong> 🎉`;
        }

        if(cart.length === 0) {
            els.cartItemsContainer.innerHTML = `<div style="text-align:center; padding: 40px 0; color: #888;">Your basket is empty.</div>`;
        } else {
            els.cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-actions">
                            <h4 class="cart-item-title">${item.name}</h4>
                            <button class="remove-item-btn" onclick="app.removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
                        </div>
                        <p class="cart-item-price">£${item.price.toFixed(2)}</p>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="app.updateCartQty(${item.id}, -1)">-</button>
                            <input type="text" class="qty-input" value="${item.qty}" readonly>
                            <button class="qty-btn" onclick="app.updateCartQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        if(document.getElementById('page-checkout').classList.contains('active')) {
            renderCheckout();
        }
    }

    let appliedDiscount = 0;
    function renderCheckout() {
        if(cart.length === 0) {
            els.checkoutItems.innerHTML = `<p>Your cart is empty. <a href="#" onclick="app.navigateTo('shop')">Go back to shop.</a></p>`;
            return;
        }

        els.checkoutItems.innerHTML = cart.map(item => `
            <div class="checkout-item">
                <div class="checkout-item-img">
                    <img src="${item.image}" alt="${item.name}">
                    <span class="checkout-item-qty">${item.qty}</span>
                </div>
                <div class="checkout-item-info">
                    <h4 class="checkout-item-title">${item.name}</h4>
                </div>
                <div class="checkout-item-price">£${(item.price * item.qty).toFixed(2)}</div>
            </div>
        `).join('');

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        let shipping = subtotal >= 15 ? 0 : 3.99; // Standard £3.99 shipping
        const total = subtotal - appliedDiscount + shipping;

        els.checkoutSubtotal.textContent = `£${subtotal.toFixed(2)}`;
        els.checkoutShipping.textContent = shipping === 0 ? 'Free' : `£${shipping.toFixed(2)}`;
        els.checkoutTotal.textContent = `£${Math.max(0, total).toFixed(2)}`;
        
        if(appliedDiscount > 0) {
            els.discountRow.style.display = 'flex';
            els.checkoutDiscount.textContent = `-£${appliedDiscount.toFixed(2)}`;
        } else {
            els.discountRow.style.display = 'none';
        }
    }

    // --- UI Interactions ---
    function openCart() {
        els.cartDrawer.classList.add('active');
        els.cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeCart() {
        els.cartDrawer.classList.remove('active');
        els.cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function setupEventListeners() {
        els.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                app.navigateTo(e.target.dataset.page);
                els.mainNav.classList.remove('active');
            });
        });

        els.cartBtn.addEventListener('click', openCart);
        document.getElementById('close-cart-btn')?.addEventListener('click', closeCart);
        els.cartOverlay.addEventListener('click', closeCart);

        els.goCheckoutBtn.addEventListener('click', () => {
             app.navigateTo('checkout');
        });

        els.mobileMenuBtn.addEventListener('click', () => {
            els.mainNav.classList.toggle('active');
        });

        els.mobileSearchBtn.addEventListener('click', () => {
            const isVisible = els.mobileSearchContainer.style.display === 'block';
            els.mobileSearchContainer.style.display = isVisible ? 'none' : 'block';
        });

        if(els.mobileFilterBtn) {
            els.mobileFilterBtn.addEventListener('click', () => {
                els.shopSidebar.classList.add('active');
                els.cartOverlay.classList.add('active'); // Reuse overlay for modal
            });
            document.getElementById('close-sidebar-btn')?.addEventListener('click', () => {
                els.shopSidebar.classList.remove('active');
                els.cartOverlay.classList.remove('active');
            });
            els.cartOverlay.addEventListener('click', () => {
                els.shopSidebar.classList.remove('active');
            });
        }

        // Checkout Promo logic
        els.applyPromoBtn.addEventListener('click', () => {
            const code = els.promoInput.value.trim().toUpperCase();
            if(code === 'TOTAL10') {
                const subT = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
                appliedDiscount = subT * 0.1; // 10% off
                els.promoMessage.innerHTML = `<span style="color: var(--color-green);"><i class="fas fa-check-circle"></i> 10% discount applied!</span>`;
                renderCheckout();
            } else if (code) {
                els.promoMessage.innerHTML = `<span style="color: red;"><i class="fas fa-times-circle"></i> Invalid code</span>`;
            }
        });

        // Payment Option Toggle
        document.querySelectorAll('.payment-option input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
                e.target.closest('.payment-option').classList.add('selected');
                
                const detailsContainer = document.querySelector('.card-details-container');
                if(e.target.value === 'card') {
                    detailsContainer.style.display = 'block';
                } else {
                    detailsContainer.style.display = 'none';
                }
            });
        });
    }

    // Start
    init();
});
