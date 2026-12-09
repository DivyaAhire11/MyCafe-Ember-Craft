    const menuData = [
      { id: 1, name: "Truffle Double Smash", category: "burgers", price: 1244, rating: "4.9", tag: "Best Seller", desc: "Two seared Angus patties, aged gruyere, black truffle aioli, caramelized shallots on brioche.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
      { id: 2, name: "Smoky Bacon BBQ Burger", category: "burgers", price: 1120, rating: "4.8", tag: "Popular", desc: "Applewood smoked bacon, sharp cheddar, crispy onion strings, house bourbon BBQ glaze.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80" },
      { id: 3, name: "Classic Ember Cheeseburger", category: "burgers", price: 995, rating: "4.7", tag: "Classic", desc: "Flame-grilled patty, American cheese, dill pickles, vine tomato, shredded lettuce, Ember sauce.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80" },
      { id: 4, name: "Diavola Wood-Fired Pizza", category: "pizza", price: 1370, rating: "4.9", tag: "Chef's Pick", desc: "San Marzano tomatoes, fior di latte, spicy Calabrian salami, hot honey drizzle, fresh basil.", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
      { id: 5, name: "Margherita Bufala Pizza", category: "pizza", price: 1204, rating: "4.8", tag: "Vegetarian", desc: "Crushed plum tomatoes, buffalo mozzarella, cold-pressed olive oil, sweet basil leaves.", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80" },
      { id: 6, name: "Nashville Hot Crunch", category: "chicken", price: 1100, rating: "4.9", tag: "Spicy", desc: "Buttermilk-brined crispy chicken thigh, cayenne chili oil, creamy coleslaw, house pickles.", img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80" },
      { id: 7, name: "Honey Butter Crispy Tenders", category: "chicken", price: 1038, rating: "4.8", tag: "Crispy", desc: "Five hand-breaded golden tenders glazed with wildflower honey butter and ranch dip.", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80" },
      { id: 8, name: "Rosemary Truffle Fries", category: "sides", price: 580, rating: "4.9", tag: "Side", desc: "Double-cooked skin-on fries tossed with shaved parmesan, fresh rosemary, and white truffle oil.", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" },
      { id: 9, name: "Salted Caramel Bean Shake", category: "drinks", price: 540, rating: "4.9", tag: "Sweet", desc: "Madagascar vanilla bean gelato spun with house sea-salt caramel and whipped cream.", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80" },
      { id: 10, name: "Smoky Jalapeño Melt", category: "burgers", price: 1080, rating: "4.8", tag: "Spicy", desc: "Flame-grilled beef, smoked pepper jack, charred jalapeños, and creamy chipotle sauce on a toasted brioche bun.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
      { id: 11, name: "Crispy Mushroom Swiss Burger", category: "burgers", price: 1035, rating: "4.7", tag: "Fan Favorite", desc: "A juicy beef patty topped with Swiss cheese, crispy mushrooms, and roasted garlic aioli.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80" },
      { id: 12, name: "Roasted Garlic Garden Pizza", category: "pizza", price: 1280, rating: "4.8", tag: "Vegetarian", desc: "Wood-fired crust topped with roasted garlic, seasonal vegetables, mozzarella, and fresh herbs.", img: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80" },
      { id: 13, name: "Four-Cheese Ember Pizza", category: "pizza", price: 1340, rating: "4.9", tag: "Cheese Lover", desc: "A golden wood-fired crust layered with mozzarella, gorgonzola, parmesan, and creamy ricotta.", img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80" },
      { id: 14, name: "Crispy Buttermilk Chicken Sandwich", category: "chicken", price: 1060, rating: "4.8", tag: "Popular", desc: "Crispy buttermilk chicken, crunchy slaw, dill pickles, and pepper mayo on a soft toasted bun.", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80" },
      { id: 15, name: "Sweet Chili Chicken Wings", category: "chicken", price: 990, rating: "4.7", tag: "Shareable", desc: "Crispy wings tossed in a sticky sweet-chili glaze and served with cool ranch dip.", img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80" },
      { id: 16, name: "Loaded Cheddar Fries", category: "sides", price: 640, rating: "4.8", tag: "Loaded", desc: "Crisp golden fries smothered in warm cheddar sauce, scallions, and smoky house seasoning.", img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=600&q=80" },
      { id: 17, name: "Crispy Onion Rings", category: "sides", price: 520, rating: "4.6", tag: "Crunchy", desc: "Thick-cut sweet onions in a light seasoned batter, fried crisp and served with Ember dip.", img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=80" },
      { id: 18, name: "Classic Chocolate Fudge Shake", category: "drinks", price: 560, rating: "4.8", tag: "Rich & Creamy", desc: "Chocolate gelato blended with fudge sauce and finished with whipped cream.", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80" },
      { id: 19, name: "Strawberry Cream Shake", category: "drinks", price: 550, rating: "4.7", tag: "Made Fresh", desc: "Fresh strawberries blended with vanilla gelato and topped with a swirl of cream.", img: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=600&q=80" }
    ];

    let cart = loadCart();
    let promoApplied = false;
    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    let activeCategory = menuData.some(item => item.category === requestedCategory)
      ? requestedCategory
      : "all";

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
      if (!menuGrid || !searchInput || !menuResultsStatus) return;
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
              <strong class="price">${formatINR(item.price)}</strong>
              <button class="btn btn-primary btn-sm add-to-cart-btn" type="button" data-add-to-cart="${item.id}" aria-label="Add ${item.name} to cart">Add to cart</button>
            </div>
          </div>
        </article>
      `).join("");
    }

    function setActiveCategory(category, scrollToMenu = false) {
      if (category !== "all" && !menuData.some(item => item.category === category)) return;

      activeCategory = category;
      document.querySelectorAll(".pill").forEach(button => {
        const isActive = button.getAttribute("data-filter") === activeCategory;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      renderMenu();

      if (scrollToMenu) {
        const menuSection = document.getElementById("menu");
        if (menuSection) menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    document.querySelectorAll(".pill").forEach(btn => {
      btn.addEventListener("click", () => {
        setActiveCategory(btn.getAttribute("data-filter"));
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderMenu);
    if (menuGrid) {
      menuGrid.addEventListener("click", event => {
        const button = event.target.closest("[data-add-to-cart]");
        if (!button) return;
        addToCart(Number(button.dataset.addToCart), button);
      });
    }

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
            ? { id: 99, name: "Signature Burger Promo Meal", price: 1576 }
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

    function formatINR(amount) {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }).format(amount);
    }

    function getCartTotals(items = cart) {
      const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
      const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
      return { subtotal, discount, total: subtotal - discount };
    }

    function createOrderId() {
      if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
        throw new Error("Secure order ID generation is unavailable.");
      }

      const bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
      return `EC-${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`.toUpperCase();
    }

    function saveOrder(order) {
      const storedOrders = localStorage.getItem("emberOrders");
      const orders = storedOrders === null ? [] : JSON.parse(storedOrders);
      if (!Array.isArray(orders)) {
        throw new Error("Saved order data is not in the expected format.");
      }

      orders.push(order);
      localStorage.setItem("emberOrders", JSON.stringify(orders));

      const savedOrders = JSON.parse(localStorage.getItem("emberOrders"));
      const savedOrder = Array.isArray(savedOrders)
        ? savedOrders.find(item => item.id === order.id)
        : null;
      if (!savedOrder || JSON.stringify(savedOrder) !== JSON.stringify(order)) {
        throw new Error("The order could not be verified after saving.");
      }

      return savedOrder;
    }

    function renderOrderConfirmation(order) {
      document.getElementById("confirmedOrderId").textContent = order.id;
      const paymentLabels = { "not-paid": "Not paid" };
      document.getElementById("confirmedPaymentStatus").textContent =
        paymentLabels[order.paymentStatus] || "Status unavailable";
      document.getElementById("confirmedPaymentNote").textContent =
        order.paymentStatus === "not-paid"
          ? "No payment was collected at checkout."
          : "Payment details are not available.";
      document.getElementById("confirmedOrderSubtotal").textContent = formatINR(order.subtotal);
      document.getElementById("confirmedOrderTotal").textContent = formatINR(order.total);
      document.getElementById("confirmedOrderEstimate").textContent =
        Number.isFinite(order.estimatedMinutes) && order.estimatedMinutes > 0
          ? `${order.estimatedMinutes} minutes`
          : "No estimate is available yet. The café will confirm your pickup or delivery time.";

      const discountRow = document.getElementById("confirmedOrderDiscountRow");
      discountRow.hidden = order.discount <= 0;
      if (order.discount > 0) {
        document.getElementById("confirmedOrderDiscount").textContent = `-${formatINR(order.discount)}`;
      }

      const itemList = document.getElementById("confirmedOrderItems");
      itemList.replaceChildren(...order.items.map(item => {
        const row = document.createElement("li");
        row.className = "confirmed-order-item";

        const description = document.createElement("span");
        description.textContent = `${item.qty} × ${item.name}`;
        const lineTotal = document.createElement("strong");
        lineTotal.textContent = formatINR(item.price * item.qty);
        row.append(description, lineTotal);
        return row;
      }));

      const statusLabels = {
        confirmed: "Order Confirmed",
        preparing: "Preparing",
        ready: "Ready for Pickup / Out for Delivery",
        delivered: "Delivered"
      };
      const currentStatus = Object.prototype.hasOwnProperty.call(statusLabels, order.status)
        ? order.status
        : null;
      const currentStep = Object.keys(statusLabels).indexOf(currentStatus);
      document.getElementById("currentOrderStatus").textContent =
        currentStatus ? statusLabels[currentStatus] : "Status unavailable";
      document.querySelectorAll("[data-order-step]").forEach((step, index) => {
        step.classList.toggle("is-complete", index < currentStep);
        step.classList.toggle("is-active", index === currentStep);
        if (index === currentStep) {
          step.setAttribute("aria-current", "step");
        } else {
          step.removeAttribute("aria-current");
        }
      });

      const confirmation = document.getElementById("orderConfirmation");
      confirmation.hidden = false;
      document.body.classList.add("order-confirmation-open");
      document.getElementById("orderConfirmationTitle").focus();
    }

    function createOrderRecord() {
      const totals = getCartTotals();
      return {
        id: createOrderId(),
        createdAt: new Date().toISOString(),
        items: cart.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
        ...totals,
        status: "confirmed",
        paymentStatus: "not-paid",
        estimatedMinutes: null
      };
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
        cart.push({ id: 99, name: "Signature Burger Promo Meal", price: 1576, qty: 1 });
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
        subtotalEl.textContent = formatINR(0);
        totalEl.textContent = formatINR(0);
        discountRow.style.display = "none";
        return;
      }

      container.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span>${formatINR(item.price * item.qty)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" data-cart-action="decrease" data-cart-id="${item.id}" aria-label="Decrease ${item.name} quantity">-</button>
            <span aria-label="Quantity ${item.qty}">${item.qty}</span>
            <button type="button" data-cart-action="increase" data-cart-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
            <button type="button" class="remove-cart-item" data-cart-action="remove" data-cart-id="${item.id}" aria-label="Remove ${item.name} from cart">Remove</button>
          </div>
        </div>
      `).join("");

      const { subtotal, discount, total } = getCartTotals();

      subtotalEl.textContent = formatINR(subtotal);
      if (promoApplied) {
        discountRow.style.display = "flex";
        discountEl.textContent = `-${formatINR(discount)}`;
      } else {
        discountRow.style.display = "none";
      }
      totalEl.textContent = formatINR(total);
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
      const checkoutError = document.getElementById("checkoutError");
      checkoutError.textContent = "";

      let savedOrder;
      try {
        savedOrder = saveOrder(createOrderRecord());
      } catch (error) {
        console.error("Checkout failed because the order could not be saved.", error);
        checkoutError.textContent = "We couldn't save your order. Your cart is unchanged. Please try again.";
        return;
      }

      cart = [];
      promoApplied = false;
      updateCartUI();
      closeCart();
      renderOrderConfirmation(savedOrder);
    });

    document.getElementById("trackOrderBtn").addEventListener("click", () => {
      const orderId = document.getElementById("confirmedOrderId").textContent;
      try {
        const savedOrders = JSON.parse(localStorage.getItem("emberOrders"));
        const savedOrder = Array.isArray(savedOrders)
          ? savedOrders.find(order => order.id === orderId)
          : null;
        if (!savedOrder) {
          document.querySelector(".tracking-note").textContent =
            "This saved order could not be found on this device.";
          return;
        }

        renderOrderConfirmation(savedOrder);
        const progress = document.getElementById("orderProgress");
        progress.scrollIntoView({ behavior: "smooth", block: "center" });
        progress.focus({ preventScroll: true });
      } catch (error) {
        console.error("Could not load the saved order status.", error);
        document.querySelector(".tracking-note").textContent =
          "The saved order status is temporarily unavailable.";
      }
    });

    document.getElementById("continueShoppingBtn").addEventListener("click", () => {
      document.getElementById("orderConfirmation").hidden = true;
      document.body.classList.remove("order-confirmation-open");
      if (menuGrid) {
        const menuSection = document.getElementById("menu");
        if (menuSection) menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
        menuGrid.focus({ preventScroll: true });
      } else {
        window.location.href = "menu.html";
      }
    });

    document.addEventListener("keydown", event => {
      const confirmation = document.getElementById("orderConfirmation");
      if (confirmation.hidden || event.key !== "Tab") return;

      const buttons = confirmation.querySelectorAll("button:not(:disabled)");
      const firstButton = buttons[0];
      const lastButton = buttons[buttons.length - 1];
      const title = document.getElementById("orderConfirmationTitle");
      if (event.shiftKey && (document.activeElement === firstButton || document.activeElement === title)) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault();
        firstButton.focus();
      }
    });

    // Forms
    const reservationForm = document.getElementById("reservationForm");
    if (reservationForm) {
      reservationForm.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("resName").value;
        const date = document.getElementById("resDate").value;
        const time = document.getElementById("resTime").value;
        const guests = document.getElementById("resGuests").value;
        const formattedDate = new Intl.DateTimeFormat("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date(`${date}T00:00:00`));
        document.getElementById("reservationFeedback").textContent =
          `Thank you, ${name}! Your table for ${guests} guests is booked for ${formattedDate} at ${time}. Please visit us at ${time} as reserved. We look forward to welcoming you!`;
        e.target.reset();
      });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", e => {
        e.preventDefault();
        document.getElementById("contactFeedback").textContent = "Thank you! Our team will respond within 2 hours.";
        e.target.reset();
      });
    }

    const newsletterForm = document.getElementById("newsletterForm");
    if (newsletterForm) {
      newsletterForm.addEventListener("submit", e => {
        e.preventDefault();
        showToast("Subscribed! Check your inbox for your ₹415 voucher.");
        e.target.reset();
      });
    }

    // Mobile Nav Toggle
    const mobileToggle = document.getElementById("mobileToggle");
    const navLinks = document.getElementById("navLinks");
    if (mobileToggle && navLinks) {
      mobileToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
      });
    }

    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-links a").forEach(link => {
      if (new URL(link.href).pathname === currentPath) {
        link.setAttribute("aria-current", "page");
      }
    });

    // Countdown Timer
    const countdownHours = document.getElementById("cdHours");
    const countdownMinutes = document.getElementById("cdMins");
    const countdownSeconds = document.getElementById("cdSecs");
    if (countdownHours && countdownMinutes && countdownSeconds) {
      let totalSeconds = 8 * 3600 + 42 * 60 + 19;
      setInterval(() => {
        if (totalSeconds <= 0) totalSeconds = 8 * 3600;
        totalSeconds--;
        const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
        const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
        const s = String(totalSeconds % 60).padStart(2, "0");
        countdownHours.textContent = h;
        countdownMinutes.textContent = m;
        countdownSeconds.textContent = s;
      }, 1000);
    }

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
            if (document.hidden && error.name === "AbortError") return;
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
    const reservationDate = document.getElementById("resDate");
    if (reservationDate) reservationDate.valueAsDate = new Date();
    updateCartUI();
    if (menuGrid) setActiveCategory(activeCategory);
    startGalleryVideoSequence();
