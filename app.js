// ShopElite - main app logic

(function () {
  "use strict";

  //  (saved to localStorage first time)
  var itemsList = [
    {
      id: 1, name: "Wireless Over-Ear Headphones",
      category: "Audio", price: 249.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      badge: "new", rating: 4.8, reviews: 342,
      description: "Premium noise-cancelling headphones with 30h battery."
    },
    {
      id: 2, name: "Minimal Leather Watch",
      category: "Accessories", price: 189.00, oldPrice: 249.00,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      badge: "sale", rating: 4.6, reviews: 218,
      description: "Classic timepiece with genuine Italian leather strap."
    },
    {
      id: 3, name: "Smart Fitness Tracker",
      category: "Wearables", price: 129.99,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80",
      badge: "hot", rating: 4.5, reviews: 587,
      description: "Heart rate, sleep tracking, and 7-day battery life."
    },
    {
      id: 4, name: "Premium Sunglasses",
      category: "Accessories", price: 159.00,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
      badge: null, rating: 4.7, reviews: 164,
      description: "UV-400 protection with titanium frame."
    },
    {
      id: 5, name: "Urban Backpack Pro",
      category: "Bags", price: 89.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
      badge: "new", rating: 4.4, reviews: 302,
      description: "Water-resistant, 15\" laptop compartment, USB charging port."
    },
    {
      id: 6, name: "Portable Bluetooth Speaker",
      category: "Audio", price: 79.99, oldPrice: 109.99,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
      badge: "sale", rating: 4.3, reviews: 438,
      description: "Waterproof IPX7 speaker with rich 360° sound."
    },
    {
      id: 7, name: "Running Shoes Elite",
      category: "Footwear", price: 179.00,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
      badge: "hot", rating: 4.9, reviews: 612,
      description: "Ultra-light foam, responsive cushioning for max performance."
    },
    {
      id: 8, name: "Mechanical Keyboard RGB",
      category: "Tech", price: 149.99,
      image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80",
      badge: null, rating: 4.6, reviews: 289,
      description: "Hot-swappable switches, per-key RGB, aluminum body."
    },
    {
      id: 9, name: "Leather Crossbody Bag",
      category: "Bags", price: 119.00,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      badge: "new", rating: 4.5, reviews: 175,
      description: "Handcrafted genuine leather with adjustable strap."
    },
    {
      id: 10, name: "Smart Home Speaker",
      category: "Tech", price: 199.00, oldPrice: 279.00,
      image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&q=80",
      badge: "sale", rating: 4.7, reviews: 456,
      description: "Voice assistant, Hi-Fi audio, multi-room support."
    },
    {
      id: 11, name: "Canvas Sneakers Classic",
      category: "Footwear", price: 69.99,
      image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80",
      badge: null, rating: 4.3, reviews: 821,
      description: "Timeless design, durable canvas, rubber sole."
    },
    {
      id: 12, name: "Wireless Earbuds Pro",
      category: "Audio", price: 159.99,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&q=80",
      badge: "hot", rating: 4.8, reviews: 534,
      description: "Active noise cancellation, 24h total battery, IPX5."
    }
  ];

  // slider 
  var sliderInfo = [
    {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80",
      badge: "NEW COLLECTION",
      title: "Premium Tech & Lifestyle",
      subtitle: "Discover curated products that define luxury and innovation."
    },
    {
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=80",
      badge: "TRENDING NOW",
      title: "Style Redefined",
      subtitle: "Explore the latest in fashion and accessories for the modern you."
    },
    {
      image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=1400&q=80",
      badge: "LIMITED OFFER",
      title: "Up to 40% Off",
      subtitle: "Grab exclusive deals on premium brands before they're gone."
    }
  ];

 
  var storage = {
    get: function (key) {
      try { return JSON.parse(localStorage.getItem(key)); }
      catch (e) { return null; }
    },
    set: function (key, val) {
      localStorage.setItem(key, JSON.stringify(val));
    },
    remove: function (key) {
      localStorage.removeItem(key);
    }
  };

  // save products to localStorage if not there yet
  if (!storage.get("products")) storage.set("products", itemsList);

  // app state
  let cart = storage.get("cart") || [];
  let users = storage.get("users") || [];
  let loggedIn = storage.get("loggedInUser") || null;
  let activeFilter = "all"; // remember which filter is on

  // shortcuts for DOM stuff
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // toast notifications
  function toast(msg, type) {
    type = type || "info";
    var box = $("#toastContainer");
    var el = document.createElement("div");
    el.className = "toast " + type;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () { el.classList.add("toast-exit"); }, 2600);
    setTimeout(function () { el.remove(); }, 3000);
  }

  // navbar scroll effect
  window.addEventListener("scroll", function () {
    var nav = $("#navbar");
    if (window.scrollY > 40) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // mobile 
  $("#hamburger").addEventListener("click", function () {
    $("#navLinks").classList.toggle("open");
  });

  // close mobile menu when clicking a link
  $$(".nav-link").forEach(function (link) {
    link.addEventListener("click", () => {
      $("#navLinks").classList.remove("open");
    });
  });

  // --- slider stuff ---
  let currentSlide = 0;
  let sliderTimer;

  function startSlider() {
    var track = $("#sliderTrack");
    var dotsBox = $("#sliderDots");

    sliderInfo.forEach(function (s, i) {
      // create each slide
      var slide = document.createElement("div");
      slide.className = "slider-slide";
      slide.style.backgroundImage = "url('" + s.image + "')";
      track.appendChild(slide);

      // create dot button
      var dot = document.createElement("button");
      dot.className = "slider-dot" + (i === 0 ? " active" : "");
      dot.addEventListener("click", function () { goTo(i); });
      dotsBox.appendChild(dot);
    });

    changeSlideText(0);
    autoPlay();
  }

  function goTo(index) {
    currentSlide = index;
    var track = $("#sliderTrack");
    track.style.transform = "translateX(-" + (index * 100) + "%)";
    $$(".slider-dot").forEach(function (d, i) {
      d.classList.toggle("active", i === index);
    });
    changeSlideText(index);
  }

  function changeSlideText(index) {
    var s = sliderInfo[index];
    var content = $("#sliderContent");
    content.style.animation = "none";
    void content.offsetWidth; 
    $(".slider-badge").textContent = s.badge;
    $(".slider-title").textContent = s.title;
    $(".slider-subtitle").textContent = s.subtitle;
    // restart animations
    content.querySelectorAll("[class]").forEach(function (el) {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });
  }

  const nextSlide = () => goTo((currentSlide + 1) % sliderInfo.length);
  const prevSlide = () => goTo((currentSlide - 1 + sliderInfo.length) % sliderInfo.length);

  function autoPlay() {
    sliderTimer = setInterval(nextSlide, 5000);
  }

  function restartAutoPlay() {
    clearInterval(sliderTimer);
    autoPlay();
  }

  $("#sliderNext").addEventListener("click", function () { nextSlide(); restartAutoPlay(); });
  $("#sliderPrev").addEventListener("click", function () { prevSlide(); restartAutoPlay(); });

  // --- products ---
  function loadProducts() {
    return storage.get("products") || itemsList;
  }

  function getCats() {
    var categories = [...new Set(loadProducts().map(p => p.category))];
    return ["all", ...categories];
  }


  function createFilters() {
    var bar = $("#filterBar");
    bar.innerHTML = "";
    getCats().forEach(function (cat) {
      var btn = document.createElement("button");
      btn.className = "filter-btn" + (cat === "all" ? " active" : "");
      btn.dataset.category = cat;
      btn.textContent = cat === "all" ? "All" : cat;
      btn.addEventListener("click", function () {
        $$(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = cat;
        showProducts(cat);
      });
      bar.appendChild(btn);
    });
  }

  // generate star rating html
  function getStars(rating) {
    var result = "";
    for (var i = 1; i <= 5; i++) {
      result += i <= Math.round(rating) ? "★" : "☆";
    }
    return result;
  }

  // display the products grid
  function showProducts(filter) {
    filter = filter || "all";
    var grid = $("#productsGrid");
    grid.innerHTML = "";
    var products = loadProducts().filter(function (p) {
      return filter === "all" || p.category === filter;
    });

    products.forEach(function (p) {
      var card = document.createElement("div");
      card.className = "product-card";

      var badgeHTML = p.badge
        ? '<span class="product-badge badge-' + p.badge + '">' + p.badge.toUpperCase() + '</span>'
        : "";

      var oldPriceHTML = p.oldPrice
        ? '<span class="old-price">$' + p.oldPrice.toFixed(2) + '</span>'
        : "";

      card.innerHTML = `
        <div class="product-img-wrap">
          ${badgeHTML}
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="product-actions">
            <button class="product-action-btn quick-view-btn" data-id="${p.id}" title="Quick View">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <button class="product-action-btn" title="Add to Wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${getStars(p.rating)}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
          <div class="product-bottom">
            <div class="product-price">${oldPriceHTML}$${p.price.toFixed(2)}</div>
            <button class="add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // add to cart buttons
    $$(".add-to-cart-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        addToCart(Number(btn.dataset.id));
      });
    });

    // clicking a card opens the detail view
    $$(".product-card").forEach(function (card) {
      card.style.cursor = "pointer";
      card.addEventListener("click", function (e) {
        // don't trigger if they clicked add-to-cart or wishlist
        if (e.target.closest(".add-to-cart-btn") || e.target.closest(".product-action-btn:not(.quick-view-btn)")) return;
        var id = card.querySelector(".add-to-cart-btn").dataset.id;
        showItemDetail(Number(id));
      });
    });

    // quick view buttons
    $$(".quick-view-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        showItemDetail(Number(btn.dataset.id));
      });
    });
  }

  // --- product detail view (SPA style) ---
  function showItemDetail(id) {
    var product = loadProducts().find(p => p.id === id);
    if (!product) return;

    // hide the grid and filters, show detail
    $("#productsGrid").classList.add("hidden");
    $("#filterBar").classList.add("hidden");
    var detailBox = $("#productDetail");
    detailBox.classList.remove("hidden");

    var badgeHTML = product.badge
      ? '<span class="product-badge badge-' + product.badge + '">' + product.badge.toUpperCase() + '</span>'
      : "";

    var oldPriceHTML = product.oldPrice
      ? '<span class="old-price">$' + product.oldPrice.toFixed(2) + '</span>'
      : "";

    detailBox.innerHTML = `
      <button class="back-to-products-btn" id="backBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        Back to Products
      </button>
      <div class="detail-content">
        <div class="detail-image-wrap">
          ${badgeHTML}
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="detail-info">
          <span class="detail-category">${product.category}</span>
          <h2 class="detail-name">${product.name}</h2>
          <div class="detail-rating">
            <span class="stars">${getStars(product.rating)}</span>
            <span class="rating-count">(${product.reviews} reviews)</span>
          </div>
          <p class="detail-desc">${product.description}</p>
          <div class="detail-price-row">
            <div class="detail-price">${oldPriceHTML}$${product.price.toFixed(2)}</div>
          </div>
          <div class="detail-actions">
            <button class="btn btn-primary detail-add-cart" data-id="${product.id}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;

    // scroll up so they see the detail
    window.scrollTo({ top: $("#products").offsetTop - 90, behavior: "smooth" });

    // back button
    $("#backBtn").addEventListener("click", goBackToProducts);

    // add to cart from detail page
    detailBox.querySelector(".detail-add-cart").addEventListener("click", function () {
      addToCart(product.id);
    });
  }

  // go back to the products grid
  function goBackToProducts() {
    $("#productDetail").classList.add("hidden");
    $("#productsGrid").classList.remove("hidden");
    $("#filterBar").classList.remove("hidden");
  }

  // --- cart logic ---
  function addToCart(productId) {
    var product = loadProducts().find(p => p.id === productId);
    if (!product) return;

    var existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
    }
    saveCart();
    showCart();
    toast(product.name + " added to cart", "success");

    // little bump animation on the count
    var countEl = $("#cartCount");
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    countEl.classList.add("bump");
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    showCart();
  }

  function changeQty(productId, delta) {
    var item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productId);
      return;
    }
    saveCart();
    showCart();
  }

  function saveCart() {
    storage.set("cart", cart);
    refreshCartBadge();
  }

  function refreshCartBadge() {
    var total = cart.reduce((sum, i) => sum + i.qty, 0);
    $("#cartCount").textContent = total;
  }

  const calcTotal = () => cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // render the cart sidebar
  function showCart() {
    var container = $("#cartItems");
    var emptyEl = $("#cartEmpty");
    var footer = $("#cartFooter");

    // remove old items
    container.querySelectorAll(".cart-item").forEach(el => el.remove());

    if (cart.length === 0) {
      emptyEl.style.display = "flex";
      footer.style.display = "none";
      return;
    }

    emptyEl.style.display = "none";
    footer.style.display = "block";

    cart.forEach(function (item) {
      var div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div class="cart-item-img"><img src="${item.image}" alt="${item.name}" /></div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" title="Remove">&times;</button>
      `;
      container.appendChild(div);
    });

    // update total
    $("#cartTotal").textContent = "$" + calcTotal().toFixed(2);

    // qty buttons
    container.querySelectorAll(".qty-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        changeQty(Number(btn.dataset.id), Number(btn.dataset.delta));
      });
    });

    // remove buttons
    container.querySelectorAll(".cart-item-remove").forEach(function (btn) {
      btn.addEventListener("click", function () {
        removeFromCart(Number(btn.dataset.id));
      });
    });
  }

  // open/close cart sidebar
  function openCart() {
    $("#cartSidebar").classList.add("open");
    $("#cartOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    $("#cartSidebar").classList.remove("open");
    $("#cartOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  $("#cartBtn").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartOverlay").addEventListener("click", closeCart);

  $("#checkoutBtn").addEventListener("click", function () {
    if (!loggedIn) {
      closeCart();
      openAuth();
      toast("Please sign in to checkout", "info");
      return;
    }
    toast("Order placed successfully! 🎉", "success");
    cart = [];
    saveCart();
    showCart();
    closeCart();
  });

  // --- auth / login stuff ---
  function openAuth() {
    if (loggedIn) showProfile();
    $("#authModal").classList.add("open");
    $("#authOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAuth() {
    $("#authModal").classList.remove("open");
    $("#authOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  function showProfile() {
    $("#loginForm").classList.add("hidden");
    $("#signupForm").classList.add("hidden");
    $(".auth-tabs").classList.add("hidden");
    $("#authProfile").classList.remove("hidden");
    $("#profileName").textContent = loggedIn.name;
    $("#profileEmail").textContent = loggedIn.email;
    $("#profileAvatar").textContent = loggedIn.name.charAt(0).toUpperCase();
  }

  function showLoginForm() {
    $("#loginForm").classList.remove("hidden");
    $("#signupForm").classList.add("hidden");
    $(".auth-tabs").classList.remove("hidden");
    $("#authProfile").classList.add("hidden");
    $("#loginTab").classList.add("active");
    $("#signupTab").classList.remove("active");
  }

  function showSignupForm() {
    $("#loginForm").classList.add("hidden");
    $("#signupForm").classList.remove("hidden");
    $(".auth-tabs").classList.remove("hidden");
    $("#authProfile").classList.add("hidden");
    $("#signupTab").classList.add("active");
    $("#loginTab").classList.remove("active");
  }

  // tab clicks
  $("#loginTab").addEventListener("click", showLoginForm);
  $("#signupTab").addEventListener("click", showSignupForm);
  $("#userBtn").addEventListener("click", openAuth);
  $("#closeAuth").addEventListener("click", closeAuth);
  $("#authOverlay").addEventListener("click", closeAuth);

  // signup handler
  $("#signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#signupName").value.trim();
    var email = $("#signupEmail").value.trim().toLowerCase();
    var pass = $("#signupPassword").value;

    if (users.find(u => u.email === email)) {
      $("#signupError").textContent = "An account with this email already exists.";
      return;
    }
    var user = { name: name, email: email, password: pass };
    users.push(user);
    storage.set("users", users);

    loggedIn = { name: name, email: email };
    storage.set("loggedInUser", loggedIn);

    $("#signupError").textContent = "";
    showProfile();
    refreshAuthUI();
    updateUserUI();
    toast("Welcome, " + name + "! 🎉", "success");
  });

  // login handler
  $("#loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("#loginEmail").value.trim().toLowerCase();
    var pass = $("#loginPassword").value;

    var user = users.find(u => u.email === email && u.password === pass);
    if (!user) {
      $("#loginError").textContent = "Invalid email or password.";
      return;
    }
    loggedIn = { name: user.name, email: user.email };
    storage.set("loggedInUser", loggedIn);

    $("#loginError").textContent = "";
    showProfile();
    refreshAuthUI();
    updateUserUI();
    toast("Welcome back, " + user.name + "!", "success");
  });

  // logout
  $("#logoutBtn").addEventListener("click", function () {
    loggedIn = null;
    storage.remove("loggedInUser");
    closeAuth();
    showLoginForm();
    refreshAuthUI();
    updateUserUI();
    toast("You have signed out.", "info");
  });

  function refreshAuthUI() {
    // could update navbar icon or show username later
  }

  function updateUserUI() {
    var user = storage.get("loggedInUser");
    var el = document.getElementById("welcomeMsg");
    if (user) {
      el.innerText = "Welcome, " + user.name;
    } else {
      el.innerText = "";
    }
  }

  // newsletter form
  $("#newsletterForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = e.target.querySelector("input").value;
    toast("Subscribed with " + email + "!", "success");
    e.target.reset();
  });

  // --- start everything ---
  function startApp() {
    startSlider();
    createFilters();
    showProducts();
    showCart();
    refreshCartBadge();
    updateUserUI();

    // if already logged in, show the profile in the auth modal
    if (loggedIn) {
      showProfile();
    }
  }

  document.addEventListener("DOMContentLoaded", startApp);
})();
