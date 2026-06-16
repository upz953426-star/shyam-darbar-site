/* ==========================================================================
   SHYAM DARBAR RESTAURANT & BANQUET HALL - APP LOGIC
   ========================================================================== */

// Menu Database
const MENU_DATA = [
    // [MAIN COURSE - VEGETARIAN]
    {
        id: 'paneer-tikka-masala',
        name: 'Paneer Tikka Masala',
        category: 'main-course',
        price: 225,
        desc: 'Grilled cottage cheese cubes in an aromatic, rich, and spicy tomato-onion gravy.',
        featured: false,
        image: 'paneer_tikka_masala.png'
    },
    {
        id: 'butter-paneer-masala',
        name: 'Butter Paneer Masala',
        category: 'main-course',
        price: 250,
        desc: 'Soft paneer cubes simmered in a smooth, creamy, and mildly sweet tomato butter gravy.',
        featured: true,
        image: 'butter_paneer_masala.png'
    },
    {
        id: 'kadhai-paneer',
        name: 'Kadhai Paneer',
        category: 'main-course',
        price: 235,
        desc: 'Paneer cooked with bell peppers, onions, and freshly ground kadhai spices in a rich gravy.',
        featured: false,
        image: 'kadhai_paneer.png'
    },
    {
        id: 'paneer-lababdar',
        name: 'Paneer Lababdar',
        category: 'main-course',
        price: 285,
        desc: 'Luxurious North Indian gravy with grated and cubed paneer, cream, and cashews.',
        featured: false,
        image: 'paneer_lababdar.png'
    },
    {
        id: 'shyam-darbar-special-paneer',
        name: 'Shyam Darbar Special Paneer',
        category: 'main-course',
        price: 350,
        desc: 'Our chef\'s signature preparation featuring stuffed paneer slices in an opulent, velvety gravy.',
        featured: true,
        image: 'special_paneer.png'
    },
    {
        id: 'dal-fry',
        name: 'Dal Fry',
        category: 'main-course',
        price: 155,
        desc: 'Yellow lentils tempered with cumin, garlic, onions, tomatoes, and red chillies.',
        featured: false,
        image: 'dal_fry.png'
    },
    {
        id: 'dal-makhani',
        name: 'Dal Makhani',
        category: 'main-course',
        price: 265,
        desc: 'Slow-cooked black lentils and red kidney beans, enriched with butter, cream, and traditional spices.',
        featured: true,
        image: 'dal_makhani.png'
    },
    {
        id: 'malai-kofta',
        name: 'Malai Kofta',
        category: 'main-course',
        price: 270,
        desc: 'Delicate cottage cheese and potato dumplings stuffed with dry fruits, served in a rich cashew gravy.',
        featured: true,
        image: 'malai_kofta.png'
    },

    // [BREADS]
    {
        id: 'plain-tandoori-roti',
        name: 'Plain Tandoori Roti',
        category: 'breads',
        price: 15,
        desc: 'Traditional wheat flour bread baked in a hot clay tandoor.',
        featured: false,
        image: 'plain_tandoori_roti.png'
    },
    {
        id: 'butter-tandoori-roti',
        name: 'Butter Tandoori Roti',
        category: 'breads',
        price: 20,
        desc: 'Tandoori roti brushed generously with fresh, melted butter.',
        featured: false,
        image: 'butter_tandoori_roti.png'
    },
    {
        id: 'butter-naan',
        name: 'Butter Naan',
        category: 'breads',
        price: 45,
        desc: 'Soft, leavened fine flour bread baked in tandoor and glazed with premium butter.',
        featured: false,
        image: 'butter_naan.png'
    },
    {
        id: 'garlic-naan',
        name: 'Garlic Naan',
        category: 'breads',
        price: 50,
        desc: 'Leavened bread infused with fresh garlic pieces, baked to perfection and buttered.',
        featured: false,
        image: 'garlic_naan.png'
    },
    {
        id: 'lachha-paratha',
        name: 'Lachha Paratha',
        category: 'breads',
        price: 45,
        desc: 'Multi-layered flaky whole wheat bread cooked in the tandoor with butter layers.',
        featured: false,
        image: 'lachha_paratha.png'
    },

    // [CHINESE & NOODLES]
    {
        id: 'hakka-noodles',
        name: 'Hakka Noodles',
        category: 'chinese',
        price: 170,
        desc: 'Classic stir-fried noodles cooked with crunchy vegetables and light soy sauce.',
        featured: false,
        image: 'hakka_noodles.png'
    },
    {
        id: 'schezwan-noodles',
        name: 'Schezwan Noodles',
        category: 'chinese',
        price: 170,
        desc: 'Fiery noodles tossed with mixed vegetables and our house-made spicy Schezwan sauce.',
        featured: false,
        image: 'schezwan_noodles.png'
    },
    {
        id: 'veg-noodles',
        name: 'Veg Noodles',
        category: 'chinese',
        price: 155,
        desc: 'Stir-fried noodles loaded with healthy greens, seasoned with aromatic spices.',
        featured: false,
        image: 'veg_noodles.png'
    },
    {
        id: 'chilli-paneer-dry',
        name: 'Chilli Paneer Dry',
        category: 'chinese',
        price: 240,
        desc: 'Wok-tossed paneer cubes with bell peppers, onions, green chillies, and savory Chinese sauces.',
        featured: false,
        image: 'chilli_paneer_dry.png'
    },
    {
        id: 'veg-manchurian-gravy',
        name: 'Veg Manchurian Gravy',
        category: 'chinese',
        price: 195,
        desc: 'Delectable vegetable dumplings simmered in a tangy, spicy ginger-garlic Manchurian gravy.',
        featured: false,
        image: 'veg_manchurian_gravy.png'
    },

    // [SOUTH INDIAN & STARTERS]
    {
        id: 'masala-dosa',
        name: 'Masala Dosa',
        category: 'starters',
        price: 105,
        desc: 'Crispy fermented rice-lentil crepe stuffed with aromatic, spiced potato mash, served with sambhar and chutney.',
        featured: false,
        image: 'masala_dosa.png'
    },
    {
        id: 'paneer-dosa',
        name: 'Paneer Dosa',
        category: 'starters',
        price: 145,
        desc: 'Golden crispy dosa filled with a savory shredded cottage cheese filling.',
        featured: false,
        image: 'paneer_dosa.png'
    },
    {
        id: 'hara-bhara-kebab',
        name: 'Hara Bhara Kebab',
        category: 'starters',
        price: 190,
        desc: 'Deep-fried spinach, green peas, and potato patties seasoned with Indian spices.',
        featured: false,
        image: 'hara_bhara_kebab.png'
    },
    {
        id: 'dahi-kebab',
        name: 'Dahi Kebab',
        category: 'starters',
        price: 245,
        desc: 'Creamy, melt-in-the-mouth shallow fried kebabs made of hung curd, paneer, and mild spices.',
        featured: true,
        image: 'dahi_kebab.png'
    },

    // [SPECIAL THALIS & MEALS]
    {
        id: 'mini-thali',
        name: 'Mini Thali',
        category: 'thalis',
        price: 235,
        desc: 'A complete balanced meal of Dal Fry, choice of Roti/Naan, dry Aloo Matar curry, salad, and papad.',
        featured: false,
        image: 'mini_thali.png'
    },
    {
        id: 'special-thali',
        name: 'Shyam Darbar Special Thali',
        category: 'thalis',
        price: 300,
        desc: 'Royal Feast: Dal Makhani, Butter Paneer Masala, Mix Veg, 2 Tandoori Roti, 1 Butter Naan, 1 Missi Roti, Matar Pulao, Boondi Raita, Salad, Papad, Pickle, and 1pc Gulab Jamun.',
        featured: true,
        image: 'special_thali.png'
    },
    {
        id: 'chole-bhature-meal',
        name: 'Chole Bhature Meal',
        category: 'thalis',
        price: 165,
        desc: 'A classic North Indian combo of spicy chickpea curry (Chole) and two fluffy, golden fried breads (Bhature).',
        featured: false,
        image: 'chole_bhature_meal.png'
    },

    // [DESSERTS & DRINKS]
    {
        id: 'gulab-jamun',
        name: 'Gulab Jamun',
        category: 'desserts',
        price: 35,
        desc: 'Warm, sweet milk-solid dumplings soaked in cardamom-flavored sugar syrup (1 Pc).',
        featured: false,
        image: 'gulab_jamun.png'
    },
    {
        id: 'butterscotch-ice-cream',
        name: 'Butterscotch Ice Cream',
        category: 'desserts',
        price: 80,
        desc: 'Creamy butterscotch flavored premium ice cream with crunchy praline nuts.',
        featured: false,
        image: 'butterscotch_ice_cream.png'
    },
    {
        id: 'chef-special-lassi',
        name: 'Chef Special Lassi',
        category: 'desserts',
        price: 95,
        desc: 'Thick, rich churned yogurt sweet drink, flavored with cardamom, saffron, and nuts.',
        featured: false,
        image: 'chef_special_lassi.png'
    },
    {
        id: 'mango-rapture-mocktail',
        name: 'Mango Rapture Mocktail',
        category: 'desserts',
        price: 210,
        desc: 'A refreshing tropical mocktail featuring ripe mango pulp, citrus soda, and mint leaves.',
        featured: true,
        image: 'mango_rapture_mocktail.png'
    }
];

// App State
let cart = {}; // Tracks { id: quantity }
let currentFilter = 'all';
let currentSearch = '';
let activeReviewIndex = 0;

// WhatsApp configuration
const CONTACT_PHONE = '917232926918'; // Shyam Darbar business phone

// DOM Elements
const header = document.querySelector('.main-header');
const menuToggleBtn = document.getElementById('menu-toggle-btn');
const navLinksMenu = document.getElementById('nav-links-menu');
const navLinks = document.querySelectorAll('.nav-link');
const menuGrid = document.getElementById('menu-items-grid');
const searchInput = document.getElementById('menu-search-input');
const filterTabs = document.querySelectorAll('.filter-tab');

// Floating Cart Elements
const orderBar = document.getElementById('order-bar');
const cartItemCount = document.getElementById('cart-item-count');
const cartSubtotalDisplay = document.getElementById('cart-subtotal-display');
const btnToggleCartDetails = document.getElementById('btn-toggle-cart-details');
const btnCheckoutWhatsapp = document.getElementById('btn-checkout-whatsapp');

// Cart Modal Elements
const cartModal = document.getElementById('cart-modal');
const btnCloseCartModal = document.getElementById('btn-close-cart-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartModalTotal = document.getElementById('cart-modal-total');
const btnCheckoutWhatsappModal = document.getElementById('btn-checkout-whatsapp-modal');

// Banquet Cost Estimator Elements
const packageRadios = document.getElementsByName('banquet-package');
const guestSlider = document.getElementById('guest-slider');
const guestCountVal = document.getElementById('guest-count-val');
const estBaseTotal = document.getElementById('est-base-total');
const estServiceCharge = document.getElementById('est-service-charge');
const estFinalBudget = document.getElementById('est-final-budget');
const btnInquireBanquet = document.getElementById('btn-inquire-banquet');

// Review Carousel Elements
const reviewCarousel = document.getElementById('review-carousel');
const reviewSlides = document.querySelectorAll('.testimonial-slide');
const reviewDots = document.querySelectorAll('#carousel-dots-nav .dot');

// Reservation Form Elements
const reservationForm = document.getElementById('reservation-form');

/* ==========================================================================
   INITIALIZER & GLOBAL EVENT LISTENERS
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    // 1. Render Menu Items
    renderMenu();

    // 2. Set Up Banquet Calculator
    updateBanquetEstimate();

    // 3. Setup Testimonial Carousel Auto-play
    startCarouselAutoPlay();

    // 4. Set dynamic reservation min date to today
    const dateInput = document.getElementById('form-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
});

// Window Scroll Effects
window.addEventListener('scroll', () => {
    // Sticky header glass background change
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Scroll Spy: navigation link highlighting
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // offset

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });
});

// Mobile Nav Toggle
menuToggleBtn.addEventListener('click', () => {
    menuToggleBtn.classList.toggle('active');
    navLinksMenu.classList.toggle('active');
});

// Close Mobile Menu on Nav link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggleBtn.classList.remove('active');
        navLinksMenu.classList.remove('active');
    });
});

/* ==========================================================================
   MENU FILTER & SEARCH ENGINE
   ========================================================================== */
filterTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        filterTabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.category;
        renderMenu();
    });
});

searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase().trim();
    renderMenu();
});

// Category food image mapping
const CATEGORY_IMAGES = {
    'main-course': 'paneer_dish.png',
    'breads': 'breads_dish.png',
    'chinese': 'chinese_dish.png',
    'starters': 'dosa_dish.png',
    'thalis': 'special_thali.png',
    'desserts': 'dessert_dish.png'
};

function renderMenu() {
    menuGrid.innerHTML = '';
    
    // Filter & Search Logic
    const filteredItems = MENU_DATA.filter(item => {
        const matchesCategory = (currentFilter === 'all' || item.category === currentFilter);
        const matchesSearch = (item.name.toLowerCase().includes(currentSearch) || item.desc.toLowerCase().includes(currentSearch));
        return matchesCategory && matchesSearch;
    });

    if (filteredItems.length === 0) {
        menuGrid.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1; padding: 40px 0;">
                <p style="font-size: 1.1rem; opacity: 0.7;">No dishes match your search. Try another query!</p>
            </div>
        `;
        return;
    }

    filteredItems.forEach(item => {
        const inCartQty = cart[item.id] || 0;
        const card = document.createElement('div');
        card.className = `menu-card ${item.featured ? 'featured-item' : ''}`;
        card.setAttribute('data-id', item.id);
        
        let actionMarkup = '';
        if (inCartQty > 0) {
            actionMarkup = `
                <div class="card-qty-control">
                    <button class="qty-btn minus" onclick="updateItemQty('${item.id}', -1)">−</button>
                    <span class="qty-num">${inCartQty}</span>
                    <button class="qty-btn plus" onclick="updateItemQty('${item.id}', 1)">+</button>
                </div>
            `;
        } else {
            actionMarkup = `
                <button class="btn-add-menu" onclick="updateItemQty('${item.id}', 1)">Add to Order</button>
            `;
        }

        const foodImage = item.image || CATEGORY_IMAGES[item.category] || 'special_thali.png';

        card.innerHTML = `
            <div class="menu-card-img-wrap">
                <img src="${foodImage}" alt="${item.name}" class="menu-card-img" loading="lazy">
                ${item.featured ? '<span class="featured-ribbon">Recommended</span>' : ''}
            </div>
            <div class="menu-card-content">
                <div>
                    <div class="menu-card-header">
                        <div class="veg-indicator" title="Pure Veg Item">
                            <div class="veg-dot"></div>
                        </div>
                        <span class="menu-item-price">₹${item.price}</span>
                    </div>
                    <h3 class="menu-item-title">${item.name}</h3>
                    <p class="menu-item-desc">${item.desc}</p>
                </div>
                <div class="menu-card-actions">
                    ${actionMarkup}
                </div>
            </div>
        `;
        
        menuGrid.appendChild(card);
    });
}

/* ==========================================================================
   CART STATE & ORDER BUILDER SYSTEM
   ========================================================================== */
function updateItemQty(itemId, change) {
    const item = MENU_DATA.find(i => i.id === itemId);
    if (!item) return;

    if (!cart[itemId]) {
        cart[itemId] = 0;
    }

    cart[itemId] += change;

    if (cart[itemId] <= 0) {
        delete cart[itemId];
    }

    // Refresh menu cards to reflect quantity change
    renderMenu();
    updateCartUI();
    renderCartModalItems();
}

function updateCartUI() {
    let totalItems = 0;
    let subtotal = 0;

    Object.keys(cart).forEach(itemId => {
        const item = MENU_DATA.find(i => i.id === itemId);
        if (item) {
            totalItems += cart[itemId];
            subtotal += item.price * cart[itemId];
        }
    });

    // Toggle Order bar visibility
    if (totalItems > 0) {
        orderBar.classList.add('visible');
        cartItemCount.textContent = `${totalItems} Item${totalItems > 1 ? 's' : ''} Selected`;
        cartSubtotalDisplay.textContent = `Subtotal: ₹${subtotal}`;
    } else {
        orderBar.classList.remove('visible');
        cartModal.classList.remove('open');
    }
}

// Render Cart items list in Modal
function renderCartModalItems() {
    cartItemsContainer.innerHTML = '';
    let subtotal = 0;

    const cartKeys = Object.keys(cart);
    
    if (cartKeys.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; opacity: 0.7; padding: 20px 0;">Your cart is empty.</p>`;
        cartModalTotal.textContent = `₹0`;
        return;
    }

    cartKeys.forEach(itemId => {
        const item = MENU_DATA.find(i => i.id === itemId);
        if (item) {
            const qty = cart[itemId];
            const itemCost = item.price * qty;
            subtotal += itemCost;

            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">₹${item.price} each</span>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateItemQty('${itemId}', -1)">−</button>
                    <span class="cart-item-qty">${qty}</span>
                    <button class="qty-btn" onclick="updateItemQty('${itemId}', 1)">+</button>
                    <button class="cart-item-remove" onclick="updateItemQty('${itemId}', -${qty})" title="Remove item">×</button>
                </div>
            `;
            cartItemsContainer.appendChild(row);
        }
    });

    cartModalTotal.textContent = `₹${subtotal}`;
}

// Toggle Cart details modal
btnToggleCartDetails.addEventListener('click', () => {
    renderCartModalItems();
    cartModal.classList.toggle('open');
});

btnCloseCartModal.addEventListener('click', () => {
    cartModal.classList.remove('open');
});

// Close cart modal when clicking outside content container
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('open');
    }
});

// WhatsApp Checkout logic
btnCheckoutWhatsapp.addEventListener('click', () => {
    triggerWhatsAppCheckout();
});

btnCheckoutWhatsappModal.addEventListener('click', () => {
    triggerWhatsAppCheckout();
});

function triggerWhatsAppCheckout() {
    let orderText = `*NEW ORDER - SHYAM DARBAR RESTAURANT*\n`;
    orderText += `=========================\n`;
    
    let subtotal = 0;
    Object.keys(cart).forEach(itemId => {
        const item = MENU_DATA.find(i => i.id === itemId);
        if (item) {
            const qty = cart[itemId];
            const cost = item.price * qty;
            subtotal += cost;
            orderText += `• ${item.name} x ${qty} = ₹${cost}\n`;
        }
    });

    orderText += `=========================\n`;
    orderText += `*Total Amount:* ₹${subtotal}\n\n`;
    orderText += `_Please confirm my order and let me know the preparation time. Thank you!_`;

    const encodedText = encodeURIComponent(orderText);
    const whatsappUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodedText}`;
    
    // Open in new window
    window.open(whatsappUrl, '_blank');
}

/* ==========================================================================
   BANQUET COST ESTIMATOR
   ========================================================================== */
if (guestSlider) {
    guestSlider.addEventListener('input', (e) => {
        guestCountVal.textContent = `${e.target.value} guests`;
        updateBanquetEstimate();
    });
}

// Add click listener to all banquet package radios
packageRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        updateBanquetEstimate();
    });
});

function updateBanquetEstimate() {
    if (!guestSlider) return;

    const guests = parseInt(guestSlider.value);
    
    // Find selected package rate
    let plateRate = 235; // Default rate
    packageRadios.forEach(r => {
        if (r.checked) {
            plateRate = parseInt(r.value);
        }
    });

    const baseCost = guests * plateRate;
    
    // Service setup charge: 15% of food total (minimum ₹3,000)
    const serviceCharge = Math.max(3000, Math.round(baseCost * 0.15));
    const totalCost = baseCost + serviceCharge;

    // Display formatted results in Indian currency style
    estBaseTotal.textContent = `₹${baseCost.toLocaleString('en-IN')}`;
    estServiceCharge.textContent = `₹${serviceCharge.toLocaleString('en-IN')}`;
    estFinalBudget.textContent = `₹${totalCost.toLocaleString('en-IN')}`;
}

// Handle Banquet cost calculator inquire button
btnInquireBanquet.addEventListener('click', () => {
    const guests = guestSlider.value;
    let packageName = 'Mini Thali Package';
    let packageCost = 235;

    packageRadios.forEach(r => {
        if (r.checked) {
            packageCost = r.value;
            packageName = parseInt(r.value) === 300 ? 'Special Thali Package' : 'Mini Thali Package';
        }
    });

    const estimateValue = estFinalBudget.textContent;

    let inquiryText = `*BANQUET HALL BOOKING INQUIRY - SHYAM DARBAR*\n`;
    inquiryText += `=========================\n`;
    inquiryText += `• *Estimated Guests:* ${guests}\n`;
    inquiryText += `• *Menu Package:* ${packageName} (₹${packageCost}/plate)\n`;
    inquiryText += `• *Budget Estimate:* ${estimateValue}\n`;
    inquiryText += `=========================\n`;
    inquiryText += `I would like to inquire about booking availability and custom menu details. Please reach out to me.`;

    const encodedInquiry = encodeURIComponent(inquiryText);
    const whatsappInquiryUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodedInquiry}`;
    window.open(whatsappInquiryUrl, '_blank');
});

/* ==========================================================================
   TESTIMONIALS CAROUSEL
   ========================================================================== */
let carouselTimer = null;

function startCarouselAutoPlay() {
    carouselTimer = setInterval(() => {
        let nextIndex = activeReviewIndex + 1;
        if (nextIndex >= reviewSlides.length) {
            nextIndex = 0;
        }
        showReviewSlide(nextIndex);
    }, 6000);
}

function showReviewSlide(index) {
    activeReviewIndex = index;

    // Shift Carousel wrapper translateX offset
    // Slide index offsets: 0%, -33.333%, -66.666%
    const translateOffset = index * -33.333;
    reviewCarousel.style.transform = `translateX(${translateOffset}%)`;

    // Toggle active slide class
    reviewSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });

    // Toggle dot active states
    reviewDots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });
}

// Click dot to navigate manually
reviewDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        const targetIndex = parseInt(e.target.dataset.index);
        
        // Reset autoplay timer
        clearInterval(carouselTimer);
        showReviewSlide(targetIndex);
        startCarouselAutoPlay();
    });
});

/* ==========================================================================
   RESERVATION & INQUIRY FORM SUBMISSION
   ========================================================================== */
reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value;
    const phone = document.getElementById('form-phone').value;
    const date = document.getElementById('form-date').value;
    const bookingType = document.getElementById('form-type').value;
    const specs = document.getElementById('form-message').value;

    let bookingTypeText = 'Table Reservation';
    if (bookingType === 'banquet') {
        bookingTypeText = 'Banquet Hall Reservation';
    } else if (bookingType === 'catering') {
        bookingTypeText = 'Bulk Party Catering';
    }

    let msg = `*RESERVATION REQUEST - SHYAM DARBAR*\n`;
    msg += `=========================\n`;
    msg += `• *Name:* ${name}\n`;
    msg += `• *Phone:* ${phone}\n`;
    msg += `• *Date:* ${date}\n`;
    msg += `• *Booking Type:* ${bookingTypeText}\n`;
    if (specs.trim()) {
        msg += `• *Special Requests:* ${specs}\n`;
    }
    msg += `=========================\n`;
    msg += `Please confirm availability. Thank you!`;

    const encodedMsg = encodeURIComponent(msg);
    const reservationUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodedMsg}`;
    
    // Open WhatsApp URL to finalize
    window.open(reservationUrl, '_blank');

    // Reset Form
    reservationForm.reset();
    alert("Thank you! Your inquiry details have been parsed. Directing you to WhatsApp to finalize reservation.");
});
