    const menuData = [
      { id: 1, name: "Truffle Double Smash", category: "burgers", price: 14.99, rating: "4.9", tag: "Best Seller", desc: "Two seared Angus patties, aged gruyere, black truffle aioli, caramelized shallots on brioche.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
      { id: 2, name: "Smoky Bacon BBQ Burger", category: "burgers", price: 13.49, rating: "4.8", tag: "Popular", desc: "Applewood smoked bacon, sharp cheddar, crispy onion strings, house bourbon BBQ glaze.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80" },
      { id: 3, name: "Classic Ember Cheeseburger", category: "burgers", price: 11.99, rating: "4.7", tag: "Classic", desc: "Flame-grilled patty, American cheese, dill pickles, vine tomato, shredded lettuce, Ember sauce.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80" },
      { id: 4, name: "Diavola Wood-Fired Pizza", category: "pizza", price: 16.50, rating: "4.9", tag: "Chef's Pick", desc: "San Marzano tomatoes, fior di latte, spicy Calabrian salami, hot honey drizzle, fresh basil.", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
      { id: 5, name: "Margherita Bufala Pizza", category: "pizza", price: 14.50, rating: "4.8", tag: "Vegetarian", desc: "Crushed plum tomatoes, buffalo mozzarella, cold-pressed olive oil, sweet basil leaves.", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80" },
      { id: 6, name: "Nashville Hot Crunch", category: "chicken", price: 13.25, rating: "4.9", tag: "Spicy", desc: "Buttermilk-brined crispy chicken thigh, cayenne chili oil, creamy coleslaw, house pickles.", img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80" },
      { id: 7, name: "Honey Butter Crispy Tenders", category: "chicken", price: 12.50, rating: "4.8", tag: "Crispy", desc: "Five hand-breaded golden tenders glazed with wildflower honey butter and ranch dip.", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80" },
      { id: 8, name: "Rosemary Truffle Fries", category: "sides", price: 6.99, rating: "4.9", tag: "Side", desc: "Double-cooked skin-on fries tossed with shaved parmesan, fresh rosemary, and white truffle oil.", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" },
      { id: 9, name: "Salted Caramel Bean Shake", category: "drinks", price: 6.50, rating: "4.9", tag: "Sweet", desc: "Madagascar vanilla bean gelato spun with house sea-salt caramel and whipped cream.", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80" }
    ];

    let cart = loadCart();
    let promoApplied = false;
    let activeCategory = "all";

    const menuGrid = document.getElementById("menuGrid");
    const searchInput = document.getElementById("menuSearchInput");
    const menuResultsStatus = document.getElementById("menuResultsStatus");

    document.querySelectorAll("[data-category-count]").forEach(count => {
      const category = count.getAttribute("data-category-count");
      const total = category === "all"
        ? menuData.length
        : menuData.filter(item => item.category === category).length;
      count.textContent = `${total} ${total === 1 ? "Dish" : "Dishes"}`;
    });

    function renderMenu() {
      const query = searchInput.value.toLowerCase().trim();
      const filtered = menuData.filter(item => {
        const matchesCat = activeCategory === "all" || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        menuGrid.innerHTML = `<p class="empty-menu-message">No dishes match your filter. Try another category or search.</p>`;
        menuResultsStatus.textContent = "No matching dishes.";
        return;
      }

      menuResultsStatus.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"}.`;
      menuGrid.innerHTML = filtered.map(item => `
        <article class="menu-card">
          <div class="menu-card-img">
            <span class="menu-badge">${item.tag}</span>
            <img src="${item.img}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3>${item.name}</h3>
              <span class="rating">${item.rating} Rating</span>
            </div>
            <p>${item.desc}</p>
            <div class="menu-card-footer">
              <strong class="price">$${item.price.toFixed(2)}</strong>
              <button class="btn btn-primary btn-sm add-to-cart-btn" type="button" data-add-to-cart="${item.id}" aria-label="Add ${item.name} to cart">Add to cart</button>
            </div>
          </div>
        </article>
      `).join("");
    }

    function setActiveCategory(category, scrollToMenu = false) {
      if (category !== "all" && !menuData.some(item => item.category === category)) return;

      activeCategory = category;
      document.querySelectorAll(".category-card, .pill").forEach(button => {
        const isActive = button.getAttribute("data-filter") === activeCategory;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      renderMenu();

      if (scrollToMenu) {
        document.getElementById("menu").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    document.querySelectorAll(".category-card, .pill").forEach(btn => {
      btn.addEventListener("click", () => {
        setActiveCategory(btn.getAttribute("data-filter"), btn.classList.contains("category-card"));
      });
    });

    searchInput.addEventListener("input", renderMenu);
    menuGrid.addEventListener("click", event => {
      const button = event.target.closest("[data-add-to-cart]");
      if (!button) return;
      addToCart(Number(button.dataset.addToCart), button);
    });

    // Cart logic
    function loadCart() {
      try {
        const savedCart = JSON.parse(localStorage.getItem("emberCart"));
        if (!Array.isArray(savedCart)) return [];

        return savedCart.reduce((validItems, savedItem) => {
          if (!savedItem || !Number.isInteger(savedItem.id) || !Number.isInteger(savedItem.qty) || savedItem.qty < 1) {
            return validItems;
          }

          const product = savedItem.id === 99
            ? { id: 99, name: "Signature Burger Promo Meal", price: 18.99 }
            : menuData.find(item => item.id === savedItem.id);

          if (product) {
            validItems.push({ ...product, qty: Math.min(savedItem.qty, 99) });
          }
          return validItems;
        }, []);
      } catch {
        return [];
      }
    }

    function saveCart() {
      try {
        localStorage.setItem("emberCart", JSON.stringify(cart));
      } catch {
        // The cart remains usable when browser storage is unavailable.
      }
    }

    function addToCart(id, button = null) {
      const product = menuData.find(p => p.id === id);
      if (!product) return;
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      updateCartUI();
      showToast(`Added "${product.name}" to cart!`);
      openCart();

      if (button) {
        button.textContent = "Added";
        button.disabled = true;
        setTimeout(() => {
          button.textContent = "Add to cart";
          button.disabled = false;
        }, 900);
      }
    }

    function addPromoBundle() {
      const existing = cart.find(item => item.id === 99);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id: 99, name: "Signature Burger Promo Meal", price: 18.99, qty: 1 });
      }
      updateCartUI();
      openCart();
      showToast("Weekend Burger Meal added!");
    }

    function changeQty(id, delta) {
      const idx = cart.findIndex(item => item.id === id);
      if (idx === -1) return;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      updateCartUI();
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      updateCartUI();
      showToast("Item removed from cart.");
    }

    function updateCartUI() {
      const countEl = document.getElementById("cartCount");
      const container = document.getElementById("cartItemsContainer");
      const subtotalEl = document.getElementById("cartSubtotal");
      const discountRow = document.getElementById("discountRow");
      const discountEl = document.getElementById("cartDiscount");
      const totalEl = document.getElementById("cartTotal");

      const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
      countEl.textContent = totalItems;
      document.getElementById("openCartBtn").setAttribute(
        "aria-label",
        `Open cart with ${totalItems} ${totalItems === 1 ? "item" : "items"}`
      );
      saveCart();

      if (cart.length === 0) {
        container.innerHTML = `<p class="empty-cart-msg">Your cart is currently empty.</p>`;
        subtotalEl.textContent = "$0.00";
        totalEl.textContent = "$0.00";
        discountRow.style.display = "none";
        return;
      }

      container.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span>$${(item.price * item.qty).toFixed(2)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" data-cart-action="decrease" data-cart-id="${item.id}" aria-label="Decrease ${item.name} quantity">-</button>
            <span aria-label="Quantity ${item.qty}">${item.qty}</span>
            <button type="button" data-cart-action="increase" data-cart-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
            <button type="button" class="remove-cart-item" data-cart-action="remove" data-cart-id="${item.id}" aria-label="Remove ${item.name} from cart">Remove</button>
          </div>
        </div>
      `).join("");

      const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const discount = promoApplied ? subtotal * 0.2 : 0;
      const grandTotal = subtotal - discount;

      subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
      if (promoApplied) {
        discountRow.style.display = "flex";
        discountEl.textContent = `-$${discount.toFixed(2)}`;
      } else {
        discountRow.style.display = "none";
      }
      totalEl.textContent = `$${grandTotal.toFixed(2)}`;
    }

    // Drawer open/close
    const cartDrawer = document.getElementById("cartDrawer");
    const cartBackdrop = document.getElementById("cartBackdrop");
    let cartReturnFocus = null;

    function openCart() {
      cartReturnFocus = document.activeElement;
      cartDrawer.classList.add("open");
      cartBackdrop.classList.add("open");
      cartDrawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("cart-open");
      document.getElementById("closeCartBtn").focus();
    }
    function closeCart() {
      cartDrawer.classList.remove("open");
      cartBackdrop.classList.remove("open");
      cartDrawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("cart-open");
      if (cartReturnFocus && typeof cartReturnFocus.focus === "function") {
        cartReturnFocus.focus();
      }
    }

    document.getElementById("openCartBtn").addEventListener("click", openCart);
    document.getElementById("closeCartBtn").addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);
    document.getElementById("cartItemsContainer").addEventListener("click", event => {
      const button = event.target.closest("[data-cart-action]");
      if (!button) return;
      const id = Number(button.dataset.cartId);
      const action = button.dataset.cartAction;
      if (action === "decrease") changeQty(id, -1);
      if (action === "increase") changeQty(id, 1);
      if (action === "remove") removeFromCart(id);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
    });

    document.getElementById("applyPromoBtn").addEventListener("click", () => {
      const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
      if (code === "EMBER20") {
        promoApplied = true;
        updateCartUI();
        showToast("20% Discount Applied!");
      } else {
        showToast("Invalid promo code. Try EMBER20.");
      }
    });

    document.getElementById("checkoutBtn").addEventListener("click", () => {
      if (cart.length === 0) return showToast("Add items before checking out!");
      cart = [];
      promoApplied = false;
      updateCartUI();
      closeCart();
      showToast("Order placed! Preparing your meal now.");
    });

    // Forms
    document.getElementById("reservationForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("resName").value;
      const date = document.getElementById("resDate").value;
      const time = document.getElementById("resTime").value;
      document.getElementById("reservationFeedback").textContent = `Table confirmed for ${name} on ${date} at ${time}!`;
      e.target.reset();
    });

    document.getElementById("contactForm").addEventListener("submit", e => {
      e.preventDefault();
      document.getElementById("contactFeedback").textContent = "Thank you! Our team will respond within 2 hours.";
      e.target.reset();
    });

    document.getElementById("newsletterForm").addEventListener("submit", e => {
      e.preventDefault();
      showToast("Subscribed! Check your inbox for your $5 voucher.");
      e.target.reset();
    });

    // Mobile Nav Toggle
    document.getElementById("mobileToggle").addEventListener("click", () => {
      document.getElementById("navLinks").classList.toggle("open");
    });

    // Countdown Timer
    let totalSeconds = 8 * 3600 + 42 * 60 + 19;
    setInterval(() => {
      if (totalSeconds <= 0) totalSeconds = 8 * 3600;
      totalSeconds--;
      const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
      const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
      const s = String(totalSeconds % 60).padStart(2, "0");
      document.getElementById("cdHours").textContent = h;
      document.getElementById("cdMins").textContent = m;
      document.getElementById("cdSecs").textContent = s;
    }, 1000);

    function showToast(msg) {
      const toast = document.getElementById("toastNotification");
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    }

    function startGalleryVideoSequence() {
      const videos = Array.from(document.querySelectorAll(".gallery-grid video"));
      if (videos.length === 0) return;

      const failedVideos = new Set();
      let activeVideoIndex = 0;

      function playVideo(index) {
        if (failedVideos.has(index)) {
          if (failedVideos.size === videos.length) return;
          playVideo((index + 1) % videos.length);
          return;
        }

        activeVideoIndex = index;
        const video = videos[index];
        video.muted = true;
        const playback = video.play();
        if (playback) {
          playback.catch(error => {
            console.error(`Unable to play gallery video ${index + 1}.`, error);
            failedVideos.add(index);
            if (failedVideos.size < videos.length) {
              playVideo((index + 1) % videos.length);
            }
          });
        }
      }

      videos.forEach((video, index) => {
        video.addEventListener("ended", () => {
          playVideo((index + 1) % videos.length);
        });
      });

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          videos[activeVideoIndex].pause();
        } else {
          playVideo(activeVideoIndex);
        }
      });

      if (!document.hidden) playVideo(activeVideoIndex);
    }

    // Set default date for reservation
    document.getElementById("resDate").valueAsDate = new Date();
    updateCartUI();
    renderMenu();
    startGalleryVideoSequence();
