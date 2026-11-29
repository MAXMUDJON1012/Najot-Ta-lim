/**
 * Ecobazar - Organic eCommerce Website (Shopery Figma Template)
 * Exact 1:1 Implementation of node-id=622-101 (Discount Bannar) & 08_Shop 2
 * Using exact images from Telegram Desktop/products
 */

// 1. All 16 Products from Figma 08_Shop 2 (4 Columns × 4 Rows)
// Accurately matched with images from IMAGES/
const productsData = [
  // --- ROW 1 ---
  {
    id: 1,
    name: "Red Tomato",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 18,
    sku: "2,51,591",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (1).png",
    thumbnails: [
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image.png",
      "./IMAGES/Product Image (4).png",
      "./IMAGES/Product Image (8).png"
    ],
    description: "Fresh, juicy, and sun-ripened organic red vine tomatoes. Rich in lycopene, vitamin C, and bursting with authentic garden flavor.",
    brand: "farmary",
    tags: ["Vegetables", "Tomato", "Red", "Healthy", "Salad"]
  },
  {
    id: 2,
    name: "Fresh Mango",
    category: "Fresh Fruit",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 32,
    sku: "2,51,592",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image.png",
    thumbnails: [
      "./IMAGES/Product Image.png",
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image (7).png",
      "./IMAGES/Product Image (4).png"
    ],
    description: "Sweet, fragrant, and tropical fresh ripe mangoes with vibrant golden pulp. Packed with Vitamin A and natural antioxidants.",
    brand: "farmary",
    tags: ["Fresh Fruit", "Fruit", "Mango", "Sweet", "Organic"]
  },
  {
    id: 3,
    name: "Chanise Cabbage",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    modalPrice: 17.28,
    modalOldPrice: 48.00,
    discountPercent: 64,
    rating: 4,
    reviews: 4,
    sku: "2,51,594",
    inStock: true,
    badge: null,
    featured: true, // Row 1, Col 3: Active hover state in Figma design!
    image: "./IMAGES/Product Image (9).png",
    thumbnails: [
      "./IMAGES/Product Image (9).png",
      "./IMAGES/Product Image.png",
      "./IMAGES/Product Image (4).png",
      "./IMAGES/Product Image (8).png"
    ],
    description: "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Crisp, succulent leaves packed with antioxidants, Vitamin C, and essential minerals.",
    brand: "farmary",
    tags: ["Vegetables", "Healthy", "Chinese Cabbage", "Green Cabbage"]
  },
  {
    id: 4,
    name: "Ladies Finger",
    category: "Vegetables",
    price: 14.99,
    originalPrice: 20.99,
    rating: 4,
    reviews: 12,
    sku: "2,51,595",
    inStock: false,
    badge: "Out of Stock", // Row 1, Col 4: Top-left black pill badge in Figma!
    featured: false,
    image: "./IMAGES/Image.png",
    thumbnails: [
      "./IMAGES/Image.png",
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image (4).png",
      "./IMAGES/Product Image (14).png"
    ],
    description: "Fresh and tender organic ladies finger (okra pods). Rich in soluble dietary fiber, folate, and essential minerals.",
    brand: "farmary",
    tags: ["Vegetables", "Okra", "Ladies Finger", "Organic"]
  },

  // --- ROW 2 ---
  {
    id: 5,
    name: "Big Potatos",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 29,
    sku: "2,51,596",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (14).png",
    thumbnails: [
      "./IMAGES/Product Image (14).png",
      "./IMAGES/Product Image.png",
      "./IMAGES/Product Image (4).png",
      "./IMAGES/Product Image (8).png"
    ],
    description: "Naturally grown, nutrient-rich large russet potatoes. Ideal for mashing, baking, roasting, or preparing delicious homemade golden fries.",
    brand: "farmary",
    tags: ["Vegetables", "Root", "Organic", "Potatoes"]
  },
  {
    id: 6,
    name: "Eggplant",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 15,
    sku: "2,51,597",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (13).png",
    thumbnails: [
      "./IMAGES/Product Image (13).png",
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image (4).png",
      "./IMAGES/Product Image (6).png"
    ],
    description: "Deep purple glossy organic eggplants with silky tender flesh. Excellent for roasting, ratatouille, grilling, and gourmet dips.",
    brand: "farmary",
    tags: ["Vegetables", "Eggplant", "Organic"]
  },
  {
    id: 7,
    name: "Fresh Cauliflower",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 21,
    sku: "2,51,598",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (4).png",
    thumbnails: [
      "./IMAGES/Product Image (4).png",
      "./IMAGES/Product Image (9).png",
      "./IMAGES/Product Image (14).png",
      "./IMAGES/Product Image.png"
    ],
    description: "Crisp white florets of organic cauliflower, freshly harvested. Versatile for roasting, steaming, soups, and healthy low-carb meals.",
    brand: "farmary",
    tags: ["Vegetables", "Cauliflower", "Healthy"]
  },
  {
    id: 8,
    name: "Green Apple",
    category: "Fresh Fruit",
    price: 14.99,
    originalPrice: 29.99,
    rating: 4,
    reviews: 38,
    sku: "2,51,599",
    inStock: true,
    badge: "Sale 50%", // Row 2, Col 4: Top-left red pill badge in Figma!
    featured: false,
    image: "./IMAGES/Product Image (7).png",
    thumbnails: [
      "./IMAGES/Product Image (7).png",
      "./IMAGES/Product Image.png",
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image (4).png"
    ],
    description: "Crisp, tart, and refreshing Granny Smith organic green apples. High in dietary fiber and vitamin C, ideal for snacking and baking.",
    brand: "farmary",
    tags: ["Fresh Fruit", "Apple", "Fruit", "Green Apple"]
  },

  // --- ROW 3 ---
  {
    id: 9,
    name: "Red Chili",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 19,
    sku: "2,51,600",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (2).png",
    thumbnails: [
      "./IMAGES/Product Image (2).png",
      "./IMAGES/Product Image (3).png",
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image (5).png"
    ],
    description: "Fiery, aromatic organic red chili peppers. Adds authentic natural heat and vibrant zest to culinary specialties.",
    brand: "farmary",
    tags: ["Vegetables", "Chili", "Red Chili", "Spicy"]
  },
  {
    id: 10,
    name: "Green Capsicum",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 14,
    sku: "2,51,601",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (12).png",
    thumbnails: [
      "./IMAGES/Product Image (12).png",
      "./IMAGES/Product Image (5).png",
      "./IMAGES/Product Image (6).png",
      "./IMAGES/Product Image (3).png"
    ],
    description: "Crisp, crunchy, and mildly sweet fresh green bell peppers. Packed with antioxidants, vitamin C, and dietary fiber.",
    brand: "farmary",
    tags: ["Vegetables", "Capsicum", "Pepper", "Green Pepper"]
  },
  {
    id: 11,
    name: "Green Chili",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 23,
    sku: "2,51,602",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (3).png",
    thumbnails: [
      "./IMAGES/Product Image (3).png",
      "./IMAGES/Product Image (2).png",
      "./IMAGES/Product Image (12).png",
      "./IMAGES/Product Image (6).png"
    ],
    description: "Piquant and lively fresh green chili peppers grown without synthetic pesticides. Perfect for fresh salsas and stir-fries.",
    brand: "farmary",
    tags: ["Vegetables", "Chili", "Green Chili", "Spicy"]
  },
  {
    id: 12,
    name: "Green Cucumber",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 17,
    sku: "2,51,603",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (6).png",
    thumbnails: [
      "./IMAGES/Product Image (6).png",
      "./IMAGES/Product Image (11).png",
      "./IMAGES/Product Image (9).png",
      "./IMAGES/Product Image (1).png"
    ],
    description: "Cool, crisp, and hydrating organic garden cucumbers with thin skins and minimal seeds. Perfect for summer salads and fresh dips.",
    brand: "farmary",
    tags: ["Vegetables", "Cucumber", "Salad", "Fresh"]
  },

  // --- ROW 4 ---
  {
    id: 13,
    name: "Sweetcorn",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 26,
    sku: "2,51,604",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (8).png",
    thumbnails: [
      "./IMAGES/Product Image (8).png",
      "./IMAGES/Product Image (10).png",
      "./IMAGES/Product Image (14).png",
      "./IMAGES/Product Image.png"
    ],
    description: "Sweet golden corn harvested at peak tenderness. Delicious boiled, grilled on the cob, or tossed into fresh garden salads.",
    brand: "farmary",
    tags: ["Vegetables", "Sweetcorn", "Corn"]
  },
  {
    id: 14,
    name: "Green Lettuce",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 31,
    sku: "2,51,605",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (11).png",
    thumbnails: [
      "./IMAGES/Product Image (11).png",
      "./IMAGES/Product Image (9).png",
      "./IMAGES/Product Image (6).png",
      "./IMAGES/Product Image (1).png"
    ],
    description: "Farm-fresh crisp green leaf lettuce, thoroughly washed and tender. The ideal foundation for hearty organic salads and wraps.",
    brand: "farmary",
    tags: ["Vegetables", "Lettuce", "Salad", "Greens"]
  },
  {
    id: 15,
    name: "Red Capsicum",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 24,
    sku: "2,51,606",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (5).png",
    thumbnails: [
      "./IMAGES/Product Image (5).png",
      "./IMAGES/Product Image (12).png",
      "./IMAGES/Product Image (1).png",
      "./IMAGES/Product Image (2).png"
    ],
    description: "Juicy, sweet organic red bell peppers. Delicious raw in salads, roasted with olive oil, or stuffed with whole grains.",
    brand: "farmary",
    tags: ["Vegetables", "Capsicum", "Pepper", "Red Pepper"]
  },
  {
    id: 16,
    name: "Fresh Sweetcorn",
    category: "Vegetables",
    price: 14.99,
    originalPrice: null,
    rating: 4,
    reviews: 28,
    sku: "2,51,607",
    inStock: true,
    badge: null,
    featured: false,
    image: "./IMAGES/Product Image (10).png",
    thumbnails: [
      "./IMAGES/Product Image (10).png",
      "./IMAGES/Product Image (8).png",
      "./IMAGES/Product Image (14).png",
      "./IMAGES/Product Image.png"
    ],
    description: "Plump, juicy sweetcorn ears bursting with natural sweetness. Sourced from certified sustainable organic farms.",
    brand: "farmary",
    tags: ["Vegetables", "Corn", "Sweetcorn"]
  }
];

// 2. Global State (Exact Figma Header: Cart count 2, Total $57.00)
let cart = [
  { product: productsData[0], quantity: 2 },
  { product: productsData[2], quantity: 1 }
];
let wishlist = [productsData[2].id];
let activeCategory = "All";
let searchQuery = "";
let currentModalProduct = null;
let currentModalQty = 5; // Figma Quick View modal has quantity stepper set to 5!

// 3. Initialization
document.addEventListener("DOMContentLoaded", () => {
  initCountdownTimer();
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  initEventListeners();
});

// 4. Countdown Timer (Figma: 00 : 02 : 18 : 46)
function initCountdownTimer() {
  let days = 0, hours = 2, minutes = 18, seconds = 46;
  const daysEl = document.getElementById("timer-days");
  const hoursEl = document.getElementById("timer-hours");
  const minsEl = document.getElementById("timer-mins");
  const secsEl = document.getElementById("timer-secs");

  function update() {
    if (seconds > 0) {
      seconds--;
    } else {
      seconds = 59;
      if (minutes > 0) {
        minutes--;
      } else {
        minutes = 59;
        if (hours > 0) {
          hours--;
        } else {
          hours = 23;
          if (days > 0) days--;
        }
      }
    }

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  }

  setInterval(update, 1000);
}

// 5. Render Products (Exact 4 Columns × 4 Rows = 16 Cards)
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = productsData.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch = q === "" ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(q))) ||
      (p.description && p.description.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const countEl = document.getElementById("product-count");
  if (countEl) countEl.textContent = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px;">
        <p style="font-size: 16px; color: #666; margin-bottom: 8px;">No products found.</p>
        <span style="color: #00B207; font-size: 14px; cursor: pointer;" onclick="resetFilters()">Reset search and filters</span>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isWishlisted = wishlist.includes(p.id);
    const isFeatured = p.featured;

    let badgeHtml = "";
    if (p.badge === "Sale 50%") {
      badgeHtml = `<span class="badge-pill badge-sale">Sale 50%</span>`;
    } else if (p.badge === "Out of Stock" || !p.inStock) {
      badgeHtml = `<span class="badge-pill badge-out">Out of Stock</span>`;
    }

    // Figma stars: 4 orange stars + 1 gray star
    const starsHtml = `
      <span style="color: #FF8A00;">★</span>
      <span style="color: #FF8A00;">★</span>
      <span style="color: #FF8A00;">★</span>
      <span style="color: #FF8A00;">★</span>
      <span style="color: #CCCCCC;">★</span>
    `;

    return `
      <div class="product-card ${isFeatured ? 'featured-active' : ''}">
        <div class="card-badges">${badgeHtml}</div>

        <div class="card-hover-actions">
          <button class="action-circle-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id})" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWishlisted ? '#00B207' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
          <button class="action-circle-btn" onclick="openQuickView(${p.id})" title="Quick View">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </button>
        </div>

        <div class="prod-img-box" onclick="openQuickView(${p.id})">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>

        <div class="prod-details">
          <h3 class="prod-title" onclick="openQuickView(${p.id})">${p.name}</h3>
          
          <div class="prod-price-row">
            <span class="current-price">$${p.price.toFixed(2)}</span>
            ${p.originalPrice ? `<span class="old-price">$${p.originalPrice.toFixed(2)}</span>` : ''}
          </div>

          <div class="prod-bottom-row">
            <div class="star-rating">${starsHtml}</div>
            
            <button class="add-cart-bag-btn" ${!p.inStock ? 'disabled' : ''} onclick="addToCart(${p.id})" title="${p.inStock ? 'Add to Cart' : 'Out of Stock'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// 6. Quick View Modal (Dynamic Product Switching on Thumbnail Click)
function selectModalProduct(productId) {
  const p = productsData.find(item => item.id === productId);
  if (!p) return;

  currentModalProduct = p;

  // 1. Update Title
  const titleEl = document.getElementById("modal-prod-title");
  if (titleEl) {
    titleEl.textContent = p.name === "Chanise Cabbage" ? "Chinese Cabbage" : p.name;
  }

  // 2. Update Stock Badge
  const stockEl = document.getElementById("modal-prod-stock");
  if (stockEl) {
    if (p.inStock) {
      stockEl.textContent = "In Stock";
      stockEl.className = "badge-stock";
      stockEl.style.backgroundColor = "rgba(32, 181, 38, 0.2)";
      stockEl.style.color = "#2C742F";
    } else {
      stockEl.textContent = "Out of Stock";
      stockEl.className = "badge-stock";
      stockEl.style.backgroundColor = "#1A1A1A";
      stockEl.style.color = "#FFFFFF";
    }
  }

  // 3. Update Rating Stars & Reviews
  const starsEl = document.getElementById("modal-prod-stars");
  if (starsEl) {
    starsEl.innerHTML = Array.from({ length: 5 }, (_, i) => 
      `<span style="color: ${i < p.rating ? '#FF8A00' : '#CCCCCC'}">★</span>`
    ).join("");
  }
  const reviewsEl = document.getElementById("modal-prod-reviews");
  if (reviewsEl) {
    reviewsEl.textContent = `${p.reviews} Review`;
  }

  // 4. Update SKU
  const skuEl = document.getElementById("modal-prod-sku");
  if (skuEl) skuEl.textContent = p.sku;

  // 5. Update Price & Discounts
  const priceEl = document.getElementById("modal-prod-price");
  const curPrice = p.modalPrice ? p.modalPrice : p.price;
  if (priceEl) priceEl.textContent = `$${curPrice.toFixed(2)}`;

  const oldPriceEl = document.getElementById("modal-prod-oldprice");
  const oldVal = p.modalOldPrice ? p.modalOldPrice : p.originalPrice;
  if (oldPriceEl) {
    if (oldVal) {
      oldPriceEl.textContent = `$${oldVal.toFixed(2)}`;
      oldPriceEl.style.display = "inline";
    } else {
      oldPriceEl.style.display = "none";
    }
  }

  const discountEl = document.getElementById("modal-prod-discount");
  const discPercent = p.discountPercent || (p.badge === "Sale 50%" ? 50 : null);
  if (discountEl) {
    if (discPercent) {
      discountEl.textContent = `${discPercent}% Off`;
      discountEl.style.display = "inline-block";
    } else {
      discountEl.style.display = "none";
    }
  }

  // 6. Update Description
  const descEl = document.getElementById("modal-prod-desc");
  if (descEl) descEl.textContent = p.description;

  // 7. Update Brand
  const brandEl = document.getElementById("modal-prod-brand");
  if (brandEl) brandEl.textContent = p.brand;

  // 8. Update Category & Tags
  const catEl = document.getElementById("modal-prod-cat");
  if (catEl) catEl.textContent = p.category;

  const tagsEl = document.getElementById("modal-prod-tags");
  if (tagsEl) tagsEl.textContent = p.tags.join(" ");

  // 9. Update Wishlist state
  const modalWishBtn = document.getElementById("modal-wish-btn");
  if (modalWishBtn) {
    if (wishlist.includes(p.id)) {
      modalWishBtn.classList.add("active");
    } else {
      modalWishBtn.classList.remove("active");
    }
  }

  // 10. Update Main Image with smooth transition
  const mainImg = document.getElementById("modal-main-img");
  if (mainImg) {
    mainImg.src = p.image;
    mainImg.alt = p.name;
  }

  // 11. Highlight active thumbnail
  document.querySelectorAll(".thumb-btn").forEach(b => {
    if (b.dataset.productId == p.id) {
      b.classList.add("active");
    } else {
      b.classList.remove("active");
    }
  });

  // 12. Update Add to Cart Button state
  const addCartBtn = document.querySelector(".modal-add-cart-btn");
  if (addCartBtn) {
    if (p.inStock) {
      addCartBtn.disabled = false;
      addCartBtn.style.opacity = "1";
      addCartBtn.style.cursor = "pointer";
      addCartBtn.innerHTML = `Add to Cart 🛒`;
    } else {
      addCartBtn.disabled = true;
      addCartBtn.style.opacity = "0.5";
      addCartBtn.style.cursor = "not-allowed";
      addCartBtn.innerHTML = `Out of Stock`;
    }
  }
}

function openQuickView(productId) {
  const p = productsData.find(item => item.id === productId) || productsData[2];
  if (!p) return;

  // Choose 4 distinct products for the thumbnail strip, including the current product
  const otherProducts = productsData.filter(item => item.id !== p.id);
  const modalThumbProducts = [p, otherProducts[0], otherProducts[1], otherProducts[2]];

  const thumbsContainer = document.getElementById("modal-thumbs-container");
  if (thumbsContainer) {
    thumbsContainer.innerHTML = modalThumbProducts.map(prod => `
      <button class="thumb-btn ${prod.id === p.id ? 'active' : ''}" 
              data-product-id="${prod.id}" 
              onclick="selectModalProduct(${prod.id})" 
              title="${prod.name}">
        <img src="${prod.image}" alt="${prod.name}">
      </button>
    `).join("");
  }

  currentModalQty = 5; // Default quantity stepper set to 5
  const qtyInput = document.getElementById("modal-qty-val");
  if (qtyInput) qtyInput.value = currentModalQty;

  // Update all product information
  selectModalProduct(p.id);

  document.getElementById("quickview-modal").classList.add("active");
}

function changeModalThumb(src, btn) {
  const found = productsData.find(item => item.image === src || (item.thumbnails && item.thumbnails.includes(src)));
  if (found) {
    selectModalProduct(found.id);
  } else {
    const mainImg = document.getElementById("modal-main-img");
    if (mainImg) mainImg.src = src;
    document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
  }
}

function closeQuickView() {
  document.getElementById("quickview-modal").classList.remove("active");
}

function adjustModalQty(delta) {
  currentModalQty = Math.max(1, currentModalQty + delta);
  document.getElementById("modal-qty-val").value = currentModalQty;
}

function addModalToCart() {
  if (currentModalProduct) {
    addToCart(currentModalProduct.id, currentModalQty);
    closeQuickView();
  }
}

function toggleModalWishlist() {
  if (currentModalProduct) {
    toggleWishlist(currentModalProduct.id);
    const modalWishBtn = document.getElementById("modal-wish-btn");
    if (wishlist.includes(currentModalProduct.id)) {
      modalWishBtn.classList.add("active");
    } else {
      modalWishBtn.classList.remove("active");
    }
  }
}

// 7. Cart Engine
function addToCart(productId, qty = 1) {
  const p = productsData.find(item => item.id === productId);
  if (!p) return;

  if (!p.inStock) {
    showToast(`${p.name} is out of stock!`, "info");
    return;
  }

  const existing = cart.find(item => item.product.id === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ product: p, quantity: qty });
  }

  updateCartUI();
  showToast(`Added ${qty} × ${p.name} to your cart!`, "success");
}

function updateCartQty(productId, qty) {
  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }
  const item = cart.find(it => it.product.id === productId);
  if (item) {
    item.quantity = qty;
    updateCartUI();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(it => it.product.id !== productId);
  updateCartUI();
  showToast("Item removed from cart.", "info");
}

function updateCartUI() {
  const count = cart.reduce((acc, it) => acc + it.quantity, 0);
  const subtotal = cart.reduce((sum, it) => sum + (it.product.price * it.quantity), 0);

  // Header badges (Figma: count: 2, total: $57.00)
  const cartBadge = document.getElementById("cart-badge-count");
  if (cartBadge) cartBadge.textContent = count;

  const cartTotal = document.getElementById("cart-total-price");
  if (cartTotal) cartTotal.textContent = `$${subtotal.toFixed(2)}`;

  // Cart Drawer
  const drawerItems = document.getElementById("drawer-cart-items");
  const drawerCount = document.getElementById("drawer-cart-count");
  const drawerSubtotal = document.getElementById("drawer-subtotal");
  const drawerTotal = document.getElementById("drawer-grandtotal");
  const freeShipText = document.getElementById("free-shipping-text");
  const progressFill = document.getElementById("free-shipping-fill");

  if (drawerCount) drawerCount.textContent = count;

  const threshold = 50.0;
  const freeShipLeft = Math.max(0, threshold - subtotal);
  const percent = Math.min(100, (subtotal / threshold) * 100);

  if (progressFill) progressFill.style.width = `${percent}%`;
  if (freeShipText) {
    if (freeShipLeft > 0) {
      freeShipText.innerHTML = `Add <strong style="color:#00B207">$${freeShipLeft.toFixed(2)}</strong> more for Free Shipping!`;
    } else {
      freeShipText.innerHTML = `<strong style="color:#00B207">Congratulations! You unlocked Free Shipping! 🎉</strong>`;
    }
  }

  if (drawerSubtotal) drawerSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (drawerTotal) drawerTotal.textContent = `$${(subtotal + (freeShipLeft === 0 ? 0 : 5.0)).toFixed(2)}`;

  if (drawerItems) {
    if (cart.length === 0) {
      drawerItems.innerHTML = `
        <div style="text-align: center; padding: 48px 16px;">
          <p style="color: #808080; margin-bottom: 16px;">Your cart is empty.</p>
          <button class="banner-cta" style="padding: 10px 24px; font-size: 13px;" onclick="closeCartDrawer()">Start Shopping</button>
        </div>
      `;
    } else {
      drawerItems.innerHTML = cart.map(it => `
        <div class="cart-item-row">
          <img src="${it.product.image}" alt="${it.product.name}">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${it.product.name}</h4>
            <div class="cart-item-price">$${it.product.price.toFixed(2)} × ${it.quantity} = <strong>$${(it.product.price * it.quantity).toFixed(2)}</strong></div>
            <div class="qty-stepper" style="display:inline-flex; transform: scale(0.85); transform-origin: left center;">
              <button class="qty-btn" onclick="updateCartQty(${it.product.id}, ${it.quantity - 1})">-</button>
              <span style="padding: 0 8px; font-weight: 600;">${it.quantity}</span>
              <button class="qty-btn" onclick="updateCartQty(${it.product.id}, ${it.quantity + 1})">+</button>
            </div>
          </div>
          <button onclick="removeFromCart(${it.product.id})" style="color: #999; padding: 6px;" title="Remove">✕</button>
        </div>
      `).join("");
    }
  }
}

// 8. Wishlist Engine
function toggleWishlist(productId) {
  const p = productsData.find(item => item.id === productId);
  if (!p) return;

  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast(`Removed ${p.name} from wishlist.`, "info");
  } else {
    wishlist.push(productId);
    showToast(`Added ${p.name} to wishlist!`, "success");
  }

  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  const wishBadge = document.getElementById("wishlist-badge-count");
  if (wishBadge) wishBadge.textContent = wishlist.length;

  const drawerWishItems = document.getElementById("drawer-wishlist-items");
  if (!drawerWishItems) return;

  if (wishlist.length === 0) {
    drawerWishItems.innerHTML = `
      <div style="text-align: center; padding: 48px 16px;">
        <p style="color: #808080;">Your wishlist is empty.</p>
      </div>
    `;
    return;
  }

  const wishProducts = productsData.filter(p => wishlist.includes(p.id));
  drawerWishItems.innerHTML = wishProducts.map(p => `
    <div class="cart-item-row">
      <img src="${p.image}" alt="${p.name}">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${p.name}</h4>
        <div class="cart-item-price" style="color: #2C742F; font-weight: 600;">$${p.price.toFixed(2)}</div>
        <button onclick="addToCart(${p.id}); toggleWishlist(${p.id});" style="font-size: 12px; color: #00B207; font-weight: 600;">Move to Cart →</button>
      </div>
      <button onclick="toggleWishlist(${p.id})" style="color: #999; padding: 6px;">✕</button>
    </div>
  `).join("");
}

// 9. Drawers & Modals Control
function openCartDrawer() {
  document.getElementById("cart-drawer").classList.add("active");
}
function closeCartDrawer() {
  document.getElementById("cart-drawer").classList.remove("active");
}
function openWishlistDrawer() {
  document.getElementById("wishlist-drawer").classList.add("active");
}
function closeWishlistDrawer() {
  document.getElementById("wishlist-drawer").classList.remove("active");
}

function openCheckoutModal() {
  closeCartDrawer();
  document.getElementById("checkout-modal").classList.add("active");
}
function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.remove("active");
}

function submitCheckout(e) {
  e.preventDefault();
  alert("Thank you! Your order #ECO-89412 has been successfully placed!");
  cart = [];
  updateCartUI();
  closeCheckoutModal();
}

// 10. Filters & Search
function setCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
  if (el) el.classList.add("active");
  renderProducts();
}

function handleSearch(e) {
  searchQuery = (e && e.target) ? e.target.value.trim() : "";
  renderProducts();
}

function executeSearch() {
  const sInput = document.getElementById("search-input");
  if (sInput) {
    searchQuery = sInput.value.trim();
  }
  renderProducts();
}

function resetFilters() {
  activeCategory = "All";
  searchQuery = "";
  const sInput = document.getElementById("search-input");
  if (sInput) sInput.value = "";
  document.querySelectorAll(".cat-pill").forEach((p, idx) => {
    if (idx === 0) p.classList.add("active");
    else p.classList.remove("active");
  });
  renderProducts();
}

function subscribeNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById("nl-email-input");
  if (input && input.value) {
    showToast(`Thank you for subscribing with ${input.value}!`, "success");
    input.value = "";
  }
}

// 11. Toast Utility
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✓' : 'ℹ'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// 12. Event Listeners
function initEventListeners() {
  const sInput = document.getElementById("search-input");
  if (sInput) {
    sInput.addEventListener("input", handleSearch);
  }
}


