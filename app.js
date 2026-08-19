// BiteQR App Core
// Data Management, Routing, Component Rendering, and Interaction Handlers

// ==========================================
// 1. DATA SEEDING & LOCAL STORAGE MANAGER
// ==========================================

const INITIAL_RESTAURANTS = [
  {
    id: "burger-palace",
    name: "Burger Palace",
    tagline: "Gourmet, hand-crafted burgers & artisan shakes",
    description: "Welcome to Burger Palace, where we serve the juiciest, flame-grilled gourmet burgers in town. Made with fresh, locally sourced ingredients and served with love.",
    logo: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=150&h=150&fit=crop&q=80",
    cover: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1000&fit=crop&q=80",
    address: "123 Foodie Blvd, Gourmet District",
    phone: "+1 (555) 123-4567"
  },
  {
    id: "spice-soul",
    name: "Spice & Soul",
    tagline: "Authentic Indian kitchen & tandoor",
    description: "Experience the rich heritage of Indian spices and aromatic herbs. From slow-cooked biryanis to succulent tandoori delights, we bring you the soul of India on a plate.",
    logo: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=150&h=150&fit=crop&q=80",
    cover: "https://images.unsplash.com/photo-1585938338392-50a59970d8ee?w=1000&fit=crop&q=80",
    address: "456 Masala Ave, Curry Town",
    phone: "+1 (555) 987-6543"
  }
];

const INITIAL_CATEGORIES = {
  "burger-palace": ["Starters", "Gourmet Burgers", "Sides", "Shakes"],
  "spice-soul": ["Starters", "Biriyani", "Main Course", "Desserts"]
};

const INITIAL_DISHES = {
  "burger-palace": [
    {
      id: "bp-dish-1",
      name: "Classic Cheeseburger",
      price: 12.99,
      description: "Juicy flame-grilled beef patty with aged cheddar cheese, butter lettuce, tomato, pickles, and our signature burger sauce on a toasted brioche bun.",
      category: "Gourmet Burgers",
      isVeg: false,
      isBestseller: true,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&fit=crop&q=80",
      views: 142
    },
    {
      id: "bp-dish-2",
      name: "Spicy Paneer Crunch",
      price: 11.49,
      description: "Crispy fried cottage cheese patty infused with hot spices, topped with chipotle mayo, cabbage slaw, and pickled jalapeños.",
      category: "Gourmet Burgers",
      isVeg: true,
      isBestseller: false,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=400&fit=crop&q=80",
      views: 98
    },
    {
      id: "bp-dish-3",
      name: "Truffle Parmesan Fries",
      price: 6.49,
      description: "Golden, crispy thin-cut fries tossed in premium black truffle oil, grated parmesan cheese, and fresh parsley. Served with garlic aioli.",
      category: "Sides",
      isVeg: true,
      isBestseller: true,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&fit=crop&q=80",
      views: 210
    },
    {
      id: "bp-dish-4",
      name: "BBQ Chicken Wings",
      price: 8.99,
      description: "Crispy chicken wings tossed in rich, smoky BBQ sauce, served with ranch dressing and celery sticks.",
      category: "Starters",
      isVeg: false,
      isBestseller: false,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&fit=crop&q=80",
      views: 74
    },
    {
      id: "bp-dish-5",
      name: "Double Fudge Milkshake",
      price: 5.99,
      description: "Thick vanilla bean shake blended with chocolate fudge brownies, topped with whipped cream and chocolate curls.",
      category: "Shakes",
      isVeg: true,
      isBestseller: false,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&fit=crop&q=80",
      views: 115
    }
  ],
  "spice-soul": [
    {
      id: "ss-dish-1",
      name: "Paneer Tikka Angare",
      price: 12.99,
      description: "Chunks of fresh cottage cheese marinated in spiced yogurt and grilled in our clay tandoor with onions and bell peppers.",
      category: "Starters",
      isVeg: true,
      isBestseller: true,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&fit=crop&q=80",
      views: 184
    },
    {
      id: "ss-dish-2",
      name: "Butter Chicken Masala",
      price: 15.99,
      description: "Tender tandoori chicken pieces simmered in a silky, creamy tomato gravy enriched with butter, honey, and dried fenugreek leaves.",
      category: "Main Course",
      isVeg: false,
      isBestseller: true,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&fit=crop&q=80",
      views: 312
    },
    {
      id: "ss-dish-3",
      name: "Dum Handi Veg Biryani",
      price: 13.99,
      description: "Aromatic Basmati rice slow-cooked with seasonal vegetables, saffron, mint, and house spices in a sealed clay pot. Served with raita.",
      category: "Biriyani",
      isVeg: true,
      isBestseller: false,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&fit=crop&q=80",
      views: 125
    },
    {
      id: "ss-dish-4",
      name: "Royal Gulab Jamun",
      price: 4.99,
      description: "Traditional soft milk solids dumplings fried and soaked in sweet, warm cardamom and saffron flavored sugar syrup. (2 pieces)",
      category: "Desserts",
      isVeg: true,
      isBestseller: false,
      isAvailable: true,
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&fit=crop&q=80",
      views: 89
    }
  ]
};

const INITIAL_ANALYTICS = {
  "burger-palace": {
    visits: 382,
    updates: [
      { timestamp: Date.now() - 3600000 * 24 * 3, message: "Added 'Truffle Parmesan Fries' to menu" },
      { timestamp: Date.now() - 3600000 * 12, message: "Updated price for Classic Cheeseburger" },
      { timestamp: Date.now() - 3600000 * 2, message: "Marked Double Fudge Milkshake as available" }
    ]
  },
  "spice-soul": {
    visits: 512,
    updates: [
      { timestamp: Date.now() - 3600000 * 24 * 5, message: "Added 'Butter Chicken Masala' to menu" },
      { timestamp: Date.now() - 3600000 * 24, message: "Marked Paneer Tikka Angare as Bestseller" }
    ]
  }
};

// Initialize Store
class Store {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem("biteqr_restaurants")) {
      localStorage.setItem("biteqr_restaurants", JSON.stringify(INITIAL_RESTAURANTS));
      localStorage.setItem("biteqr_categories", JSON.stringify(INITIAL_CATEGORIES));
      localStorage.setItem("biteqr_dishes", JSON.stringify(INITIAL_DISHES));
      localStorage.setItem("biteqr_analytics", JSON.stringify(INITIAL_ANALYTICS));
      localStorage.setItem("biteqr_users", JSON.stringify([
        { username: "burger", password: "123", restaurantId: "burger-palace" },
        { username: "spice", password: "123", restaurantId: "spice-soul" }
      ]));
    }
    
    this.restaurants = JSON.parse(localStorage.getItem("biteqr_restaurants"));
    this.categories = JSON.parse(localStorage.getItem("biteqr_categories"));
    this.dishes = JSON.parse(localStorage.getItem("biteqr_dishes"));
    this.analytics = JSON.parse(localStorage.getItem("biteqr_analytics"));
    this.users = JSON.parse(localStorage.getItem("biteqr_users"));
    this.currentUser = JSON.parse(sessionStorage.getItem("biteqr_current_user")) || null;
  }

  save() {
    localStorage.setItem("biteqr_restaurants", JSON.stringify(this.restaurants));
    localStorage.setItem("biteqr_categories", JSON.stringify(this.categories));
    localStorage.setItem("biteqr_dishes", JSON.stringify(this.dishes));
    localStorage.setItem("biteqr_analytics", JSON.stringify(this.analytics));
    localStorage.setItem("biteqr_users", JSON.stringify(this.users));
  }

  getRestaurant(id) {
    return this.restaurants.find(r => r.id === id);
  }

  getRestaurantCategories(id) {
    return this.categories[id] || [];
  }

  getRestaurantDishes(id) {
    return this.dishes[id] || [];
  }

  getRestaurantAnalytics(id) {
    return this.analytics[id] || { visits: 0, updates: [] };
  }

  login(username, password) {
    const user = this.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (user) {
      this.currentUser = user;
      sessionStorage.setItem("biteqr_current_user", JSON.stringify(user));
      return user;
    }
    return null;
  }

  logout() {
    this.currentUser = null;
    sessionStorage.removeItem("biteqr_current_user");
  }

  register(restaurantName, username, password) {
    // Generate unique slug
    const id = restaurantName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    if (this.restaurants.some(r => r.id === id) || this.users.some(u => u.username === username)) {
      return { success: false, error: "Restaurant Name or Username already exists!" };
    }

    const newRestaurant = {
      id,
      name: restaurantName,
      tagline: "Welcome to our Digital Menu!",
      description: `Delicious meals fresh and cooked to order at ${restaurantName}. Scan, explore, and enjoy our dynamic QR menu options!`,
      logo: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&h=150&fit=crop&q=80",
      cover: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1000&fit=crop&q=80",
      address: "Main Street, Gourmet City",
      phone: "+1 (555) 000-0000"
    };

    this.restaurants.push(newRestaurant);
    this.categories[id] = ["Starters", "Main Course", "Beverages"];
    this.dishes[id] = [
      {
        id: `${id}-seed-1`,
        name: "Chef's Signature Salad",
        price: 9.99,
        description: "Fresh garden greens tossed with walnuts, feta, olives, and a light balsamic vinaigrette dressing.",
        category: "Starters",
        isVeg: true,
        isBestseller: true,
        isAvailable: true,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&fit=crop&q=80",
        views: 0
      }
    ];
    this.analytics[id] = {
      visits: 0,
      updates: [{ timestamp: Date.now(), message: "Restaurant Registered & Digital Menu Activated" }]
    };
    this.users.push({ username, password, restaurantId: id });
    
    this.save();
    return { success: true, restaurantId: id };
  }

  updateProfile(id, profileData) {
    const rest = this.getRestaurant(id);
    if (rest) {
      Object.assign(rest, profileData);
      this.logUpdate(id, "Updated restaurant profile and details");
      this.save();
      return true;
    }
    return false;
  }

  logUpdate(restaurantId, message) {
    if (!this.analytics[restaurantId]) {
      this.analytics[restaurantId] = { visits: 0, updates: [] };
    }
    this.analytics[restaurantId].updates.unshift({
      timestamp: Date.now(),
      message
    });
    // Keep last 15 updates
    if (this.analytics[restaurantId].updates.length > 15) {
      this.analytics[restaurantId].updates.pop();
    }
  }

  incrementVisits(id) {
    if (!this.analytics[id]) {
      this.analytics[id] = { visits: 0, updates: [] };
    }
    this.analytics[id].visits++;
    this.save();
  }

  incrementDishView(restaurantId, dishId) {
    const dishes = this.getRestaurantDishes(restaurantId);
    const dish = dishes.find(d => d.id === dishId);
    if (dish) {
      dish.views = (dish.views || 0) + 1;
      this.save();
    }
  }

  addCategory(restaurantId, categoryName) {
    if (!this.categories[restaurantId]) {
      this.categories[restaurantId] = [];
    }
    if (this.categories[restaurantId].includes(categoryName)) return false;
    this.categories[restaurantId].push(categoryName);
    this.logUpdate(restaurantId, `Created category: '${categoryName}'`);
    this.save();
    return true;
  }

  editCategory(restaurantId, oldName, newName) {
    const cats = this.categories[restaurantId];
    const index = cats.indexOf(oldName);
    if (index !== -1 && !cats.includes(newName)) {
      cats[index] = newName;
      // Update categories in dishes too
      const dishes = this.getRestaurantDishes(restaurantId);
      dishes.forEach(d => {
        if (d.category === oldName) d.category = newName;
      });
      this.logUpdate(restaurantId, `Renamed category '${oldName}' to '${newName}'`);
      this.save();
      return true;
    }
    return false;
  }

  deleteCategory(restaurantId, categoryName) {
    const cats = this.categories[restaurantId];
    const index = cats.indexOf(categoryName);
    if (index !== -1) {
      cats.splice(index, 1);
      // Remove or move dishes
      this.dishes[restaurantId] = this.dishes[restaurantId].filter(d => d.category !== categoryName);
      this.logUpdate(restaurantId, `Deleted category: '${categoryName}' along with its dishes`);
      this.save();
      return true;
    }
    return false;
  }

  addDish(restaurantId, dishData) {
    if (!this.dishes[restaurantId]) {
      this.dishes[restaurantId] = [];
    }
    const newDish = {
      id: `${restaurantId}-dish-${Date.now()}`,
      views: 0,
      ...dishData
    };
    this.dishes[restaurantId].push(newDish);
    this.logUpdate(restaurantId, `Added new dish: '${newDish.name}'`);
    this.save();
    return newDish;
  }

  editDish(restaurantId, dishId, dishData) {
    const dishes = this.getRestaurantDishes(restaurantId);
    const index = dishes.findIndex(d => d.id === dishId);
    if (index !== -1) {
      const oldName = dishes[index].name;
      dishes[index] = { ...dishes[index], ...dishData };
      this.logUpdate(restaurantId, `Modified dish: '${oldName}'`);
      this.save();
      return true;
    }
    return false;
  }

  deleteDish(restaurantId, dishId) {
    const dishes = this.getRestaurantDishes(restaurantId);
    const index = dishes.findIndex(d => d.id === dishId);
    if (index !== -1) {
      const name = dishes[index].name;
      dishes.splice(index, 1);
      this.logUpdate(restaurantId, `Deleted dish: '${name}'`);
      this.save();
      return true;
    }
    return false;
  }
}

const store = new Store();

// ==========================================
// 2. HELPER UTILITIES & COMMON COMPONENTS
// ==========================================

// Global Notification Toasts
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let icon = "fa-check-circle";
  if (type === "error") icon = "fa-exclamation-circle";
  if (type === "warning") icon = "fa-triangle-exclamation";
  
  toast.innerHTML = `
    <i class="fas ${icon}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  // Trigger Slide In
  setTimeout(() => toast.classList.add("show"), 10);

  // Auto Dismiss after 3s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Convert files to Base64 String for Offline storage
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

// ==========================================
// 3. ROUTER STATE
// ==========================================

const Router = {
  routes: {},
  
  add(route, handler) {
    this.routes[route] = handler;
  },

  navigate(hash) {
    window.location.hash = hash;
  },

  resolve() {
    const hash = window.location.hash || "#";
    const appContainer = document.getElementById("app");
    
    // Clear dynamic templates/events
    appContainer.innerHTML = "";

    // Exact Match Route
    if (this.routes[hash]) {
      this.routes[hash]();
      window.scrollTo(0, 0);
      return;
    }

    // Dynamic Parameterized Routes (e.g. #/menu/burger-palace or #/admin/burger-palace)
    let matched = false;
    for (const route in this.routes) {
      if (route.includes("/:")) {
        const routeParts = route.split("/");
        const hashParts = hash.split("/");
        
        if (routeParts.length === hashParts.length && routeParts[0] === hashParts[0] && routeParts[1] === hashParts[1]) {
          const paramName = routeParts[2].substring(1); // remove ":"
          const paramValue = hashParts[2];
          
          this.routes[route](paramValue);
          matched = true;
          window.scrollTo(0, 0);
          break;
        }
      }
    }

    if (!matched) {
      // Default to landing
      this.navigate("#");
    }
  }
};

// Listen to Hash Changes
window.addEventListener("hashchange", () => Router.resolve());
window.addEventListener("load", () => Router.resolve());


// ==========================================
// 4. RENDERING VIEWS / PAGES
// ==========================================

// --- Landing Page ---
Router.add("#", () => {
  const app = document.getElementById("app");
  app.innerHTML = `
    <header class="navbar">
      <div class="nav-container">
        <a href="#" class="logo-brand"><i class="fas fa-qrcode logo-icon"></i> BiteQR</a>
        <div class="nav-actions">
          <a href="#/login" class="btn btn-outline">Sign In</a>
          <a href="#/register" class="btn btn-primary">Create Menu</a>
        </div>
      </div>
    </header>
    
    <main class="landing-main">
      <section class="hero-section">
        <div class="hero-content">
          <span class="badge-highlight">App-free Digital Menu Platform</span>
          <h1>Turn Your Physical Menu Into A <span>Beautiful QR Menu</span></h1>
          <p>Provide contact-free menus to your guests in seconds. No apps to download. Fully custom branding, instant updates, and real-time menu analytics.</p>
          <div class="hero-actions">
            <a href="#/register" class="btn btn-lg btn-primary">Get Started Free <i class="fas fa-arrow-right icon-right"></i></a>
            <a href="#/menu/burger-palace" class="btn btn-lg btn-secondary"><i class="fas fa-mobile-alt icon-left"></i> View Live Demo</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="phone-mockup-wrapper">
            <div class="phone-notch"></div>
            <iframe src="${window.location.href.split('#')[0]}#/menu/burger-palace" class="phone-iframe"></iframe>
          </div>
          <div class="hero-qr-badge">
            <i class="fas fa-qrcode"></i>
            <div>
              <p>Scan to Try Demo</p>
              <small>Point camera at screen</small>
            </div>
          </div>
        </div>
      </section>

      <section class="features-section">
        <h2>Built Specially for Fast-Growing Restaurants</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feat-icon"><i class="fas fa-mobile-screen"></i></div>
            <h3>App-Free Mobile Menu</h3>
            <p>Customers scan the QR code and see your customized menu instantly in their mobile browser.</p>
          </div>
          <div class="feature-card">
            <div class="feat-icon"><i class="fas fa-bolt"></i></div>
            <h3>Instant Price & Stock Updates</h3>
            <p>Update a price or toggle availability. Changes go live immediately on customers' phones.</p>
          </div>
          <div class="feature-card">
            <div class="feat-icon"><i class="fas fa-chart-bar"></i></div>
            <h3>Simple Analytics</h3>
            <p>Understand your popular dishes, category demand, and track total menu visit counts.</p>
          </div>
          <div class="feature-card">
            <div class="feat-icon"><i class="fas fa-pen-nib"></i></div>
            <h3>Bestseller Badges & Info</h3>
            <p>Promote special dishes with high-conversion 'Bestseller' and 'Veg / Non-Veg' indicators.</p>
          </div>
        </div>
      </section>

      <section class="demo-showcase">
        <h2>Explore Preloaded Demo Restaurants</h2>
        <p>Check out our preloaded mock menus to see how the system operates from both sides!</p>
        <div class="demo-grid">
          <div class="demo-card">
            <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&fit=crop&q=80" alt="Burger Palace">
            <div class="demo-card-body">
              <h3>Burger Palace</h3>
              <p>Gourmet burgers, sides, and shakes</p>
              <div class="demo-card-actions">
                <a href="#/menu/burger-palace" class="btn btn-sm btn-secondary">Customer Menu</a>
                <a href="#/admin/burger-palace" class="btn btn-sm btn-outline">Admin Panel <small>(login: burger / 123)</small></a>
              </div>
            </div>
          </div>
          <div class="demo-card">
            <img src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&fit=crop&q=80" alt="Spice & Soul">
            <div class="demo-card-body">
              <h3>Spice & Soul</h3>
              <p>Tantalizing and rich Indian kitchen</p>
              <div class="demo-card-actions">
                <a href="#/menu/spice-soul" class="btn btn-sm btn-secondary">Customer Menu</a>
                <a href="#/admin/spice-soul" class="btn btn-sm btn-outline">Admin Panel <small>(login: spice / 123)</small></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="landing-footer">
      <p>&copy; 2026 BiteQR. Made with ❤️ for modern dining.</p>
    </footer>
  `;
});

// --- Register Page ---
Router.add("#/register", () => {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="auth-wrapper">
      <div class="auth-card">
        <a href="#" class="auth-logo"><i class="fas fa-qrcode"></i> BiteQR</a>
        <h2>Create Your Digital Menu</h2>
        <p>Register in less than a minute and generate your first QR code.</p>
        
        <form id="register-form" class="auth-form">
          <div class="form-group">
            <label for="restaurant-name">Restaurant / Café Name</label>
            <input type="text" id="restaurant-name" placeholder="e.g. Sizzling Wok" required>
          </div>
          <div class="form-group">
            <label for="username">Admin Username</label>
            <input type="text" id="username" placeholder="e.g. sizzlingwok" required>
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" required>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Create Free Account</button>
        </form>
        
        <p class="auth-switch">Already have an account? <a href="#/login">Sign In</a></p>
      </div>
    </div>
  `;

  document.getElementById("register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("restaurant-name").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const result = store.register(name, username, password);
    if (result.success) {
      showToast("Account created successfully!");
      // Log them in automatically
      store.login(username, password);
      Router.navigate(`#/admin/${result.restaurantId}`);
    } else {
      showToast(result.error, "error");
    }
  });
});

// --- Login Page ---
Router.add("#/login", () => {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="auth-wrapper">
      <div class="auth-card">
        <a href="#" class="auth-logo"><i class="fas fa-qrcode"></i> BiteQR</a>
        <h2>Welcome Back</h2>
        <p>Access your menu builder and real-time statistics.</p>
        
        <form id="login-form" class="auth-form">
          <div class="form-group">
            <label for="username">Username</label>
            <input type="text" id="username" placeholder="e.g. burger" required>
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" required>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Sign In</button>
        </form>
        
        <div class="demo-hint-box">
          <p>💡 <strong>Quick Demo Credentials:</strong></p>
          <p>• Username: <code>burger</code> | Password: <code>123</code></p>
          <p>• Username: <code>spice</code> | Password: <code>123</code></p>
        </div>
        
        <p class="auth-switch">New to BiteQR? <a href="#/register">Create Account</a></p>
      </div>
    </div>
  `;

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const user = store.login(username, password);
    if (user) {
      showToast(`Welcome back, ${user.username}!`);
      Router.navigate(`#/admin/${user.restaurantId}`);
    } else {
      showToast("Invalid username or password", "error");
    }
  });
});

// --- Customer Menu Page (Mobile Optimized) ---
Router.add("#/menu/:id", (restaurantId) => {
  const restaurant = store.getRestaurant(restaurantId);
  if (!restaurant) {
    document.getElementById("app").innerHTML = `
      <div class="error-container">
        <i class="fas fa-exclamation-triangle error-icon"></i>
        <h2>Menu Not Found</h2>
        <p>The digital menu you are looking for does not exist or has been removed.</p>
        <a href="#" class="btn btn-primary">Return Home</a>
      </div>
    `;
    return;
  }

  // Increment Visited Analytics (simulate unique page view per session)
  const sessionKey = `visited_${restaurantId}`;
  if (!sessionStorage.getItem(sessionKey)) {
    store.incrementVisits(restaurantId);
    sessionStorage.setItem(sessionKey, "true");
  }

  const app = document.getElementById("app");
  
  // Render Mobile Menu Shell
  app.innerHTML = `
    <div class="mobile-menu-wrapper">
      <!-- Restaurant Cover & Profile Section -->
      <div class="menu-hero" style="background-image: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.85)), url('${restaurant.cover}')">
        <div class="menu-hero-overlay">
          <div class="menu-restaurant-info">
            <div class="logo-name-row">
              <img src="${restaurant.logo}" alt="${restaurant.name} Logo" class="menu-restaurant-logo">
              <div class="restaurant-text-details">
                <h1 class="menu-restaurant-name">${restaurant.name}</h1>
                <p class="menu-restaurant-tagline">${restaurant.tagline}</p>
              </div>
            </div>
            <div class="restaurant-meta-pills">
              <span><i class="fas fa-location-dot"></i> ${restaurant.address.split(',')[0]}</span>
              <span><i class="fas fa-phone"></i> ${restaurant.phone}</span>
              <span class="rating-pill"><i class="fas fa-star text-gold"></i> 4.8</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Sticky Menu Controls -->
      <div class="menu-controls-sticky">
        <!-- Search bar -->
        <div class="menu-search-box">
          <i class="fas fa-search search-icon"></i>
          <input type="text" id="menu-search" placeholder="Search dishes, drinks, desserts...">
          <button id="clear-search" class="clear-search-btn" style="display:none"><i class="fas fa-times"></i></button>
        </div>

        <!-- Filter toggles -->
        <div class="menu-filter-bar">
          <button id="filter-veg" class="pill-btn veg-pill-btn">
            <span class="indicator veg-indicator"></span> Veg Only
          </button>
          <button id="filter-bestseller" class="pill-btn bestseller-pill-btn">
            <i class="fas fa-fire"></i> Bestsellers
          </button>
        </div>

        <!-- Category Scrolling Pill Bar -->
        <div class="categories-scroll-wrapper">
          <div class="categories-scroll-container" id="category-scroll-container">
            <!-- Dynamic Category Pills -->
          </div>
        </div>
      </div>

      <!-- Menu Food Items Content -->
      <div class="menu-items-section" id="menu-items-content">
        <!-- Dynamic Items Grouped by Categories -->
      </div>

      <!-- Small Brand Footer -->
      <div class="menu-footer">
        <p>Menu managed digitally with <strong>BiteQR</strong></p>
        <p class="footer-subtext">Scan. View. Order.</p>
      </div>
    </div>

    <!-- Dish Details Modal -->
    <div id="dish-detail-modal" class="modal-backdrop" style="display:none">
      <div class="dish-detail-card animate-slide-up">
        <button class="close-modal-btn" id="close-dish-modal"><i class="fas fa-times"></i></button>
        <img id="modal-dish-img" src="" alt="Dish Image" class="modal-dish-image">
        <div class="modal-dish-body">
          <div class="modal-dish-title-row">
            <h2 id="modal-dish-name"></h2>
            <span id="modal-dish-price" class="modal-dish-price"></span>
          </div>
          <div class="modal-dish-tags">
            <span id="modal-dish-type-badge"></span>
            <span id="modal-dish-bestseller-badge" class="badge-tag bestseller-badge" style="display:none"><i class="fas fa-fire"></i> Bestseller</span>
          </div>
          <p id="modal-dish-desc" class="modal-dish-desc"></p>
        </div>
      </div>
    </div>
  `;

  // Dynamic Data Bindings & Event handlers
  const categories = store.getRestaurantCategories(restaurantId);
  const dishes = store.getRestaurantDishes(restaurantId);

  let activeFilters = {
    search: "",
    vegOnly: false,
    bestsellerOnly: false
  };

  // Render Category Pills
  const pillContainer = document.getElementById("category-scroll-container");
  
  function renderCategoryPills() {
    // Filter out categories that don't have dishes matching current search/filters
    const visibleCategories = categories.filter(cat => {
      const catDishes = dishes.filter(d => d.category === cat);
      return catDishes.some(d => matchesFilters(d));
    });

    if (visibleCategories.length === 0) {
      pillContainer.innerHTML = `<span class="no-cats-msg">No categories match your filters</span>`;
      return;
    }

    pillContainer.innerHTML = visibleCategories.map((cat, idx) => `
      <button class="cat-scroll-pill ${idx === 0 ? 'active' : ''}" data-category="${cat}">
        ${cat}
      </button>
    `).join("");

    // Setup smooth scrolling event listeners on pills
    document.querySelectorAll(".cat-scroll-pill").forEach(pill => {
      pill.addEventListener("click", (e) => {
        const cat = e.currentTarget.getAttribute("data-category");
        
        // Active styling
        document.querySelectorAll(".cat-scroll-pill").forEach(p => p.classList.remove("active"));
        e.currentTarget.classList.add("active");

        // Scroll to corresponding heading
        const element = document.getElementById(`cat-section-${cat.replace(/\s+/g, "-")}`);
        if (element) {
          const stickyHeaderOffset = 185; // Height of the sticky menu controls
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - stickyHeaderOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      });
    });
  }

  // Helper checking if a dish satisfies filters
  function matchesFilters(dish) {
    if (activeFilters.vegOnly && !dish.isVeg) return false;
    if (activeFilters.bestsellerOnly && !dish.isBestseller) return false;
    if (activeFilters.search) {
      const q = activeFilters.search.toLowerCase();
      const matchName = dish.name.toLowerCase().includes(q);
      const matchDesc = dish.description.toLowerCase().includes(q);
      const matchCat = dish.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    return true;
  }

  // Render Dish Items Grouped by Categories
  const itemsContainer = document.getElementById("menu-items-content");

  function renderDishes() {
    let html = "";
    let emptyFlag = true;

    categories.forEach(cat => {
      const catDishes = dishes.filter(d => d.category === cat && matchesFilters(d));
      if (catDishes.length === 0) return; // skip empty sections
      
      emptyFlag = false;
      const sectionId = `cat-section-${cat.replace(/\s+/g, "-")}`;
      
      html += `
        <div class="category-block" id="${sectionId}">
          <h2 class="category-heading">${cat} <span class="item-count">(${catDishes.length})</span></h2>
          <div class="food-items-grid">
      `;

      catDishes.forEach(dish => {
        const vegClass = dish.isVeg ? "veg" : "non-veg";
        const vegIcon = dish.isVeg ? "fa-circle veg-dot" : "fa-caret-up non-veg-dot";
        const availabilityOverlay = dish.isAvailable ? "" : `
          <div class="dish-unavailable-overlay">
            <span>Sold Out</span>
          </div>
        `;

        html += `
          <div class="food-card ${dish.isAvailable ? '' : 'unavailable-card'}" data-dish-id="${dish.id}">
            ${availabilityOverlay}
            <div class="food-card-img-wrapper">
              <img src="${dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&fit=crop&q=80'}" alt="${dish.name}" class="food-card-img" loading="lazy">
              ${dish.isBestseller && dish.isAvailable ? '<span class="card-badge-bestseller"><i class="fas fa-fire"></i> Best</span>' : ''}
            </div>
            <div class="food-card-details">
              <div class="food-card-title-row">
                <span class="diet-badge ${vegClass}"><i class="fas ${vegIcon}"></i></span>
                <h3 class="food-card-name">${dish.name}</h3>
              </div>
              <p class="food-card-desc">${dish.description}</p>
              <div class="food-card-footer">
                <span class="food-card-price">$${Number(dish.price).toFixed(2)}</span>
                ${dish.isAvailable ? '<button class="view-dish-btn">View <i class="fas fa-chevron-right"></i></button>' : ''}
              </div>
            </div>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    if (emptyFlag) {
      itemsContainer.innerHTML = `
        <div class="menu-empty-state">
          <i class="fas fa-search-minus empty-icon"></i>
          <h3>No items found</h3>
          <p>Try refining your search or filters.</p>
        </div>
      `;
    } else {
      itemsContainer.innerHTML = html;
      
      // Hook click events to food cards for expanding modal details
      document.querySelectorAll(".food-card").forEach(card => {
        card.addEventListener("click", (e) => {
          const dishId = e.currentTarget.getAttribute("data-dish-id");
          const dish = dishes.find(d => d.id === dishId);
          if (dish && dish.isAvailable) {
            // Register analytics view
            store.incrementDishView(restaurantId, dishId);
            openDishModal(dish);
          }
        });
      });
    }
  }

  // Modal Handlers
  const modal = document.getElementById("dish-detail-modal");
  
  function openDishModal(dish) {
    document.getElementById("modal-dish-img").src = dish.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&fit=crop&q=80";
    document.getElementById("modal-dish-name").textContent = dish.name;
    document.getElementById("modal-dish-price").textContent = `$${Number(dish.price).toFixed(2)}`;
    document.getElementById("modal-dish-desc").textContent = dish.description;
    
    // Veg Indicator Badge
    const typeBadge = document.getElementById("modal-dish-type-badge");
    if (dish.isVeg) {
      typeBadge.className = "diet-badge-text veg-text";
      typeBadge.innerHTML = `<i class="fas fa-circle"></i> Pure Vegetarian`;
    } else {
      typeBadge.className = "diet-badge-text non-veg-text";
      typeBadge.innerHTML = `<i class="fas fa-caret-up"></i> Non-Vegetarian`;
    }

    // Bestseller Badge
    const bestBadge = document.getElementById("modal-dish-bestseller-badge");
    bestBadge.style.display = dish.isBestseller ? "inline-flex" : "none";

    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // disable background scrolling
  }

  function closeDishModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  document.getElementById("close-dish-modal").addEventListener("click", closeDishModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeDishModal();
  });

  // Filter Triggering
  const searchInput = document.getElementById("menu-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const vegBtn = document.getElementById("filter-veg");
  const bestsellerBtn = document.getElementById("filter-bestseller");

  searchInput.addEventListener("input", (e) => {
    activeFilters.search = e.target.value;
    clearSearchBtn.style.display = e.target.value ? "block" : "none";
    renderDishes();
    renderCategoryPills();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    activeFilters.search = "";
    clearSearchBtn.style.display = "none";
    renderDishes();
    renderCategoryPills();
  });

  vegBtn.addEventListener("click", () => {
    activeFilters.vegOnly = !activeFilters.vegOnly;
    vegBtn.classList.toggle("active", activeFilters.vegOnly);
    renderDishes();
    renderCategoryPills();
  });

  bestsellerBtn.addEventListener("click", () => {
    activeFilters.bestsellerOnly = !activeFilters.bestsellerOnly;
    bestsellerBtn.classList.toggle("active", activeFilters.bestsellerOnly);
    renderDishes();
    renderCategoryPills();
  });

  // Initial Draw
  renderCategoryPills();
  renderDishes();

  // Scroll spy to highlight active category pill based on scroll position
  window.addEventListener("scroll", () => {
    const fromTop = window.scrollY + 200; // Offset corresponding to sticky top area
    const categorySections = document.querySelectorAll(".category-block");
    let currentActive = null;

    categorySections.forEach(section => {
      if (section.offsetTop <= fromTop) {
        currentActive = section;
      }
    });

    if (currentActive) {
      const catName = currentActive.id.replace("cat-section-", "").replace(/-/g, " ");
      document.querySelectorAll(".cat-scroll-pill").forEach(pill => {
        const isMatch = pill.getAttribute("data-category").toLowerCase().replace(/\s+/g, "") === catName.toLowerCase().replace(/\s+/g, "");
        if (isMatch) {
          pill.classList.add("active");
          // Horizontal scrolling container self-adjusting to show active pill
          const container = document.getElementById("category-scroll-container");
          const containerScrollLeft = container.scrollLeft;
          const containerWidth = container.clientWidth;
          const pillOffsetLeft = pill.offsetLeft;
          const pillWidth = pill.clientWidth;
          
          if (pillOffsetLeft < containerScrollLeft || (pillOffsetLeft + pillWidth) > (containerScrollLeft + containerWidth)) {
            container.scrollTo({
              left: pillOffsetLeft - (containerWidth / 2) + (pillWidth / 2),
              behavior: "smooth"
            });
          }
        } else {
          pill.classList.remove("active");
        }
      });
    }
  });
});

// --- Admin Dashboard Page ---
Router.add("#/admin/:id", (restaurantId) => {
  // Authentication check
  if (!store.currentUser || store.currentUser.restaurantId !== restaurantId) {
    showToast("Access Denied! Please Log In.", "error");
    Router.navigate("#/login");
    return;
  }

  const restaurant = store.getRestaurant(restaurantId);
  const app = document.getElementById("app");

  // Render Admin Dashboard Shell
  app.innerHTML = `
    <div class="admin-wrapper">
      <!-- Admin Sidebar -->
      <aside class="admin-sidebar">
        <div class="sidebar-logo">
          <i class="fas fa-qrcode"></i> BiteQR
        </div>
        <div class="sidebar-user">
          <img src="${restaurant.logo}" alt="Logo" class="sidebar-avatar">
          <div class="sidebar-user-details">
            <h3>${restaurant.name}</h3>
            <span class="user-role">Administrator</span>
          </div>
        </div>
        <nav class="sidebar-nav">
          <button class="nav-tab-btn active" data-tab="analytics"><i class="fas fa-chart-line"></i> Dashboard Overview</button>
          <button class="nav-tab-btn" data-tab="categories"><i class="fas fa-tags"></i> Category Manager</button>
          <button class="nav-tab-btn" data-tab="dishes"><i class="fas fa-utensils"></i> Dish Manager</button>
          <button class="nav-tab-btn" data-tab="profile"><i class="fas fa-store"></i> Restaurant Profile</button>
          <button class="nav-tab-btn" data-tab="qr-gen"><i class="fas fa-qrcode"></i> QR Code & Poster</button>
        </nav>
        <div class="sidebar-footer">
          <a href="#/menu/${restaurantId}" target="_blank" class="btn btn-outline btn-block mb-10"><i class="fas fa-external-link-alt"></i> View Digital Menu</a>
          <button id="admin-logout" class="btn btn-danger btn-block"><i class="fas fa-sign-out-alt"></i> Log Out</button>
        </div>
      </aside>

      <!-- Admin Main Area -->
      <main class="admin-main">
        <header class="admin-header">
          <div class="header-title-col">
            <span class="breadcrumb">Admin Portal</span>
            <h1 id="admin-title">Dashboard Overview</h1>
          </div>
          <div class="header-actions-col">
            <span class="date-today"><i class="far fa-calendar"></i> ${new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          </div>
        </header>

        <!-- Admin Content Dynamic Tabs -->
        <div class="admin-tab-content" id="admin-content-pane">
          <!-- Dynamic Content Loads Here -->
        </div>
      </main>
    </div>

    <!-- Modals for CRUD -->
    <div id="admin-modal" class="modal-backdrop" style="display:none">
      <!-- Loaded dynamically via scripts -->
    </div>
  `;

  // Log Out Handler
  document.getElementById("admin-logout").addEventListener("click", () => {
    store.logout();
    showToast("Logged out successfully");
    Router.navigate("#");
  });

  // Tab Navigation Handling
  const tabs = document.querySelectorAll(".nav-tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      tabs.forEach(t => t.classList.remove("active"));
      e.currentTarget.classList.add("active");
      
      const tabName = e.currentTarget.getAttribute("data-tab");
      document.getElementById("admin-title").textContent = e.currentTarget.innerText.trim();
      renderTab(tabName);
    });
  });

  // Initial Load Tab
  renderTab("analytics");

  // Router for tabs inside Admin Pane
  function renderTab(tabName) {
    const pane = document.getElementById("admin-content-pane");
    pane.innerHTML = ""; // Clear

    if (tabName === "analytics") {
      renderAnalyticsTab(pane);
    } else if (tabName === "categories") {
      renderCategoriesTab(pane);
    } else if (tabName === "dishes") {
      renderDishesTab(pane);
    } else if (tabName === "profile") {
      renderProfileTab(pane);
    } else if (tabName === "qr-gen") {
      renderQrTab(pane);
    }
  }

  // --- 1. Analytics Tab ---
  function renderAnalyticsTab(container) {
    const anaData = store.getRestaurantAnalytics(restaurantId);
    const dishes = store.getRestaurantDishes(restaurantId);
    const categories = store.getRestaurantCategories(restaurantId);

    // Calc Popular Categories by viewing items in them
    const catViews = {};
    categories.forEach(c => catViews[c] = 0);
    dishes.forEach(d => {
      if (catViews[d.category] !== undefined) {
        catViews[d.category] += (d.views || 0);
      }
    });

    const popularCats = Object.entries(catViews)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    // Calc popular dishes
    const popularDishes = [...dishes]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5);

    container.innerHTML = `
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon purple"><i class="fas fa-eye"></i></div>
          <div class="stat-value">${anaData.visits || 0}</div>
          <div class="stat-label">Total Menu Visits</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green"><i class="fas fa-utensils"></i></div>
          <div class="stat-value">${dishes.length}</div>
          <div class="stat-label">Total Menu Dishes</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon orange"><i class="fas fa-tags"></i></div>
          <div class="stat-value">${categories.length}</div>
          <div class="stat-label">Active Categories</div>
        </div>
      </div>

      <div class="analytics-grid">
        <!-- Popular Dishes Card -->
        <div class="panel-card">
          <div class="panel-header">
            <h2><i class="fas fa-fire text-orange"></i> Most Viewed Dishes</h2>
            <small>Ranked by menu clicks</small>
          </div>
          <div class="panel-body">
            ${popularDishes.length === 0 ? '<p class="empty-text">No dish views recorded yet.</p>' : `
              <ul class="analytics-list">
                ${popularDishes.map((dish, i) => `
                  <li>
                    <span class="rank-badge">${i + 1}</span>
                    <img src="${dish.image}" alt="${dish.name}" class="list-dish-avatar">
                    <div class="list-details">
                      <h4>${dish.name}</h4>
                      <small>${dish.category}</small>
                    </div>
                    <div class="list-stat">
                      <strong>${dish.views || 0}</strong> views
                    </div>
                  </li>
                `).join("")}
              </ul>
            `}
          </div>
        </div>

        <!-- Popular Categories Card -->
        <div class="panel-card">
          <div class="panel-header">
            <h2><i class="fas fa-chart-pie text-purple"></i> Popular Categories</h2>
            <small>Aggregate views in category</small>
          </div>
          <div class="panel-body">
            ${popularCats.length === 0 ? '<p class="empty-text">No data available.</p>' : `
              <ul class="analytics-list">
                ${popularCats.map(([catName, views]) => `
                  <li>
                    <div class="list-details">
                      <h4>${catName}</h4>
                      <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${Math.min(100, (views / (anaData.visits || 1)) * 100)}%"></div>
                      </div>
                    </div>
                    <div class="list-stat">
                      <strong>${views}</strong> views
                    </div>
                  </li>
                `).join("")}
              </ul>
            `}
          </div>
        </div>
      </div>

      <!-- Recent Updates Panel -->
      <div class="panel-card mt-20">
        <div class="panel-header">
          <h2><i class="fas fa-history text-grey"></i> Recent Menu Updates</h2>
          <small>Activity log</small>
        </div>
        <div class="panel-body">
          <ul class="updates-timeline">
            ${(anaData.updates || []).length === 0 ? '<li class="empty-text">No recent updates.</li>' : anaData.updates.map(u => `
              <li>
                <span class="timeline-time">${new Date(u.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(u.timestamp).toLocaleDateString()}</span>
                <span class="timeline-message">${u.message}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  // --- 2. Categories Tab ---
  function renderCategoriesTab(container) {
    const cats = store.getRestaurantCategories(restaurantId);

    container.innerHTML = `
      <div class="panel-card max-600">
        <div class="panel-header header-with-action">
          <h2>Manage Menu Categories</h2>
          <button id="add-cat-btn" class="btn btn-sm btn-primary"><i class="fas fa-plus"></i> Add Category</button>
        </div>
        <div class="panel-body">
          <ul class="admin-crud-list" id="categories-crud-list">
            ${cats.length === 0 ? '<p class="empty-text">No categories created yet. Create one to begin adding dishes!</p>' : cats.map(cat => `
              <li class="crud-list-item" data-category="${cat}">
                <div class="item-info">
                  <i class="fas fa-grip-lines drag-grip text-light-grey"></i>
                  <strong>${cat}</strong>
                </div>
                <div class="item-actions">
                  <button class="btn-icon edit-cat-trigger" title="Rename Category"><i class="fas fa-edit"></i></button>
                  <button class="btn-icon btn-icon-danger delete-cat-trigger" title="Delete Category"><i class="fas fa-trash-alt"></i></button>
                </div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>
    `;

    // Modal Form for category operations
    const modalEl = document.getElementById("admin-modal");

    // Add Category Click
    document.getElementById("add-cat-btn").addEventListener("click", () => {
      modalEl.innerHTML = `
        <div class="modal-card animate-slide-up">
          <button class="close-modal-btn" id="close-admin-modal"><i class="fas fa-times"></i></button>
          <h2>Add New Category</h2>
          <form id="cat-form" class="mt-20">
            <div class="form-group">
              <label for="cat-name-input">Category Name</label>
              <input type="text" id="cat-name-input" placeholder="e.g. Desserts, Pizza, Mocktails" required>
            </div>
            <div class="modal-actions mt-20">
              <button type="button" class="btn btn-outline" id="cancel-cat">Cancel</button>
              <button type="submit" class="btn btn-primary">Create Category</button>
            </div>
          </form>
        </div>
      `;
      modalEl.style.display = "flex";

      const closeFunc = () => modalEl.style.display = "none";
      document.getElementById("close-admin-modal").addEventListener("click", closeFunc);
      document.getElementById("cancel-cat").addEventListener("click", closeFunc);

      document.getElementById("cat-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const newCat = document.getElementById("cat-name-input").value.trim();
        if (store.addCategory(restaurantId, newCat)) {
          showToast(`Category '${newCat}' created!`);
          closeFunc();
          renderCategoriesTab(container);
        } else {
          showToast("Category name already exists!", "error");
        }
      });
    });

    // Event delegation for Edit and Delete buttons on categories
    document.getElementById("categories-crud-list").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      
      const itemEl = e.target.closest(".crud-list-item");
      const catName = itemEl.getAttribute("data-category");

      // Edit Category (Rename)
      if (btn.classList.contains("edit-cat-trigger")) {
        modalEl.innerHTML = `
          <div class="modal-card animate-slide-up">
            <button class="close-modal-btn" id="close-admin-modal"><i class="fas fa-times"></i></button>
            <h2>Rename Category</h2>
            <form id="cat-rename-form" class="mt-20">
              <div class="form-group">
                <label for="cat-rename-input">Category Name</label>
                <input type="text" id="cat-rename-input" value="${catName}" required>
              </div>
              <div class="modal-actions mt-20">
                <button type="button" class="btn btn-outline" id="cancel-cat">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        `;
        modalEl.style.display = "flex";

        const closeFunc = () => modalEl.style.display = "none";
        document.getElementById("close-admin-modal").addEventListener("click", closeFunc);
        document.getElementById("cancel-cat").addEventListener("click", closeFunc);

        document.getElementById("cat-rename-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const newName = document.getElementById("cat-rename-input").value.trim();
          if (store.editCategory(restaurantId, catName, newName)) {
            showToast("Category renamed!");
            closeFunc();
            renderCategoriesTab(container);
          } else {
            showToast("Category rename failed (already exists or invalid)", "error");
          }
        });
      }

      // Delete Category
      if (btn.classList.contains("delete-cat-trigger")) {
        modalEl.innerHTML = `
          <div class="modal-card animate-slide-up">
            <button class="close-modal-btn" id="close-admin-modal"><i class="fas fa-times"></i></button>
            <h2>Delete Category?</h2>
            <p class="mt-10">Are you sure you want to delete the category <strong>"${catName}"</strong>?</p>
            <p class="danger-highlight"><i class="fas fa-triangle-exclamation"></i> Warning: This will delete ALL dishes inside this category permanently!</p>
            <div class="modal-actions mt-20">
              <button type="button" class="btn btn-outline" id="cancel-delete">Cancel</button>
              <button type="button" class="btn btn-danger" id="confirm-delete">Yes, Delete All</button>
            </div>
          </div>
        `;
        modalEl.style.display = "flex";

        const closeFunc = () => modalEl.style.display = "none";
        document.getElementById("close-admin-modal").addEventListener("click", closeFunc);
        document.getElementById("cancel-delete").addEventListener("click", closeFunc);

        document.getElementById("confirm-delete").addEventListener("click", () => {
          if (store.deleteCategory(restaurantId, catName)) {
            showToast(`Deleted category: '${catName}'`);
            closeFunc();
            renderCategoriesTab(container);
          }
        });
      }
    });
  }

  // --- 3. Dishes Tab ---
  function renderDishesTab(container) {
    const categories = store.getRestaurantCategories(restaurantId);
    const dishes = store.getRestaurantDishes(restaurantId);

    if (categories.length === 0) {
      container.innerHTML = `
        <div class="alert-box warning-alert max-600">
          <i class="fas fa-exclamation-triangle"></i>
          <div>
            <h3>No Categories Found</h3>
            <p>You must create at least one category before adding dishes. Please navigate to the Category Manager tab.</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="panel-card">
        <div class="panel-header header-with-action">
          <h2>Manage Dishes Menu</h2>
          <button id="add-dish-btn" class="btn btn-sm btn-primary"><i class="fas fa-plus"></i> Add New Dish</button>
        </div>
        <div class="panel-body">
          <!-- Filter Group by Category -->
          <div class="dish-tabs-row" id="dish-cat-filters">
            <button class="dish-filter-tab active" data-filter="all">All Items (${dishes.length})</button>
            ${categories.map(cat => {
              const count = dishes.filter(d => d.category === cat).length;
              return `<button class="dish-filter-tab" data-filter="${cat}">${cat} (${count})</button>`;
            }).join("")}
          </div>

          <!-- Dishes Table/List View -->
          <div class="admin-dishes-wrapper mt-20">
            <table class="admin-dishes-table" id="dishes-data-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Veg / Non-veg</th>
                  <th>Status</th>
                  <th>Bestseller</th>
                  <th class="text-right">Actions</th>
                </tr>
              </thead>
              <tbody id="dishes-table-body">
                <!-- Rendered dynamically -->
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Inner render function for dishes rows
    function renderDishesRows(filter = "all") {
      const tbody = document.getElementById("dishes-table-body");
      const filteredDishes = filter === "all" ? dishes : dishes.filter(d => d.category === filter);

      if (filteredDishes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="table-empty-msg">No dishes found in this category. Click 'Add New Dish' to create.</td></tr>`;
        return;
      }

      tbody.innerHTML = filteredDishes.map(dish => {
        const vegLabel = dish.isVeg ? `<span class="veg-badge-sm"><i class="fas fa-circle"></i> Veg</span>` : `<span class="non-veg-badge-sm"><i class="fas fa-caret-up"></i> Non-veg</span>`;
        const availabilityToggle = `
          <label class="switch-container">
            <input type="checkbox" class="dish-available-toggle" data-dish-id="${dish.id}" ${dish.isAvailable ? 'checked' : ''}>
            <span class="switch-slider"></span>
          </label>
        `;
        const bestsellerToggle = `
          <label class="switch-container">
            <input type="checkbox" class="dish-bestseller-toggle" data-dish-id="${dish.id}" ${dish.isBestseller ? 'checked' : ''}>
            <span class="switch-slider orange"></span>
          </label>
        `;

        return `
          <tr data-dish-id="${dish.id}">
            <td class="td-dish-info">
              <img src="${dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&fit=crop&q=80'}" alt="${dish.name}" class="table-dish-thumbnail">
              <div class="table-dish-text">
                <span class="dish-name">${dish.name}</span>
                <span class="dish-desc">${dish.description.substring(0, 60)}${dish.description.length > 60 ? '...' : ''}</span>
              </div>
            </td>
            <td><span class="table-cat-badge">${dish.category}</span></td>
            <td class="font-bold">$${Number(dish.price).toFixed(2)}</td>
            <td>${vegLabel}</td>
            <td>
              <div class="toggle-flex">
                ${availabilityToggle}
                <span class="status-label">${dish.isAvailable ? 'Available' : 'Unavailable'}</span>
              </div>
            </td>
            <td>
              <div class="toggle-flex">
                ${bestsellerToggle}
                <span class="status-label">${dish.isBestseller ? 'Yes' : 'No'}</span>
              </div>
            </td>
            <td class="text-right">
              <button class="btn-icon edit-dish-trigger" title="Edit"><i class="fas fa-edit"></i></button>
              <button class="btn-icon btn-icon-danger delete-dish-trigger" title="Delete"><i class="fas fa-trash-alt"></i></button>
            </td>
          </tr>
        `;
      }).join("");
    }

    // Initial load
    renderDishesRows();

    // Hook tab switches
    const catFilters = document.querySelectorAll(".dish-filter-tab");
    catFilters.forEach(tab => {
      tab.addEventListener("click", (e) => {
        catFilters.forEach(t => t.classList.remove("active"));
        e.currentTarget.classList.add("active");
        renderDishesRows(e.currentTarget.getAttribute("data-filter"));
      });
    });

    const modalEl = document.getElementById("admin-modal");

    // Modal Form Builder for Dish creation/editing
    function showDishFormModal(editingDish = null) {
      const isEdit = !!editingDish;
      const modalTitle = isEdit ? "Edit Dish Details" : "Add New Dish";

      modalEl.innerHTML = `
        <div class="modal-card modal-card-lg animate-slide-up">
          <button class="close-modal-btn" id="close-admin-modal"><i class="fas fa-times"></i></button>
          <h2>${modalTitle}</h2>
          
          <form id="dish-editor-form" class="mt-20">
            <div class="form-grid">
              <div class="form-group grid-span-2">
                <label for="dish-name">Dish Name *</label>
                <input type="text" id="dish-name" value="${isEdit ? editingDish.name : ''}" placeholder="e.g. Crispy Honey Chilli Potato" required>
              </div>

              <div class="form-group">
                <label for="dish-category">Category *</label>
                <select id="dish-category" required>
                  ${categories.map(cat => `<option value="${cat}" ${isEdit && editingDish.category === cat ? 'selected' : ''}>${cat}</option>`).join("")}
                </select>
              </div>

              <div class="form-group">
                <label for="dish-price">Price ($) *</label>
                <input type="number" step="0.01" min="0" id="dish-price" value="${isEdit ? editingDish.price : ''}" placeholder="0.00" required>
              </div>

              <div class="form-group grid-span-2">
                <label for="dish-description">Short Description *</label>
                <textarea id="dish-description" rows="3" placeholder="Describe the ingredients, cooking method, flavor, size..." required>${isEdit ? editingDish.description : ''}</textarea>
              </div>

              <div class="form-group grid-span-2">
                <label>Food Item Photo</label>
                <div class="image-uploader-wrapper">
                  <div class="image-uploader-preview" id="image-upload-preview" style="background-image: url('${isEdit && editingDish.image ? editingDish.image : ''}')">
                    ${isEdit && editingDish.image ? '' : '<i class="fas fa-camera"></i><p>Upload Photo</p>'}
                  </div>
                  <div class="image-uploader-controls">
                    <input type="file" id="dish-image-file" accept="image/*">
                    <p class="file-limits">JPEG, PNG. Recommended 800x600 px.</p>
                  </div>
                </div>
              </div>

              <div class="checkbox-row grid-span-2">
                <label class="checkbox-container">
                  <input type="checkbox" id="dish-is-veg" ${isEdit && editingDish.isVeg ? 'checked' : (!isEdit ? 'checked' : '')}>
                  <span class="checkbox-checkmark"></span>
                  <strong>Vegetarian</strong> (Green badge)
                </label>

                <label class="checkbox-container">
                  <input type="checkbox" id="dish-is-bestseller" ${isEdit && editingDish.isBestseller ? 'checked' : ''}>
                  <span class="checkbox-checkmark"></span>
                  <strong>Bestseller / Recommended</strong> (Fire indicator)
                </label>

                <label class="checkbox-container">
                  <input type="checkbox" id="dish-is-available" ${isEdit && !editingDish.isAvailable ? '' : 'checked'}>
                  <span class="checkbox-checkmark"></span>
                  <strong>Available in Stock</strong> (Toggle display on menu)
                </label>
              </div>
            </div>

            <div class="modal-actions mt-20">
              <button type="button" class="btn btn-outline" id="cancel-dish-form">Cancel</button>
              <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Create Dish'}</button>
            </div>
          </form>
        </div>
      `;

      modalEl.style.display = "flex";

      const closeFunc = () => modalEl.style.display = "none";
      document.getElementById("close-admin-modal").addEventListener("click", closeFunc);
      document.getElementById("cancel-dish-form").addEventListener("click", closeFunc);

      // Handle Image File Previews (converts to base64 immediately for local persistence)
      let selectedImageBase64 = isEdit ? editingDish.image : "";
      const fileInput = document.getElementById("dish-image-file");
      const previewDiv = document.getElementById("image-upload-preview");

      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (file) {
          if (file.size > 2 * 1024 * 1024) {
            showToast("File size too large! Choose an image under 2MB.", "error");
            fileInput.value = "";
            return;
          }
          try {
            selectedImageBase64 = await fileToBase64(file);
            previewDiv.innerHTML = "";
            previewDiv.style.backgroundImage = `url('${selectedImageBase64}')`;
            showToast("Image loaded successfully!");
          } catch (err) {
            showToast("Failed to process image file", "error");
          }
        }
      });

      // Submit Form
      document.getElementById("dish-editor-form").addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("dish-name").value.trim();
        const category = document.getElementById("dish-category").value;
        const price = parseFloat(document.getElementById("dish-price").value);
        const description = document.getElementById("dish-description").value.trim();
        const isVeg = document.getElementById("dish-is-veg").checked;
        const isBestseller = document.getElementById("dish-is-bestseller").checked;
        const isAvailable = document.getElementById("dish-is-available").checked;

        // Default placeholder image if none selected
        const image = selectedImageBase64 || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&fit=crop&q=80";

        const dishData = { name, category, price, description, isVeg, isBestseller, isAvailable, image };

        if (isEdit) {
          store.editDish(restaurantId, editingDish.id, dishData);
          showToast(`Successfully modified: '${name}'`);
        } else {
          store.addDish(restaurantId, dishData);
          showToast(`Successfully created: '${name}'`);
        }

        closeFunc();
        // Redraw whole dishes view tab
        renderDishesTab(container);
      });
    }

    // Add Dish Form Trigger
    document.getElementById("add-dish-btn").addEventListener("click", () => {
      showDishFormModal();
    });

    // Table Event Delegations for Actions & Live Toggles
    document.getElementById("dishes-table-body").addEventListener("click", (e) => {
      const el = e.target;
      const row = el.closest("tr");
      if (!row) return;

      const dishId = row.getAttribute("data-dish-id");
      const dish = dishes.find(d => d.id === dishId);
      if (!dish) return;

      // Edit Button
      if (el.closest(".edit-dish-trigger")) {
        showDishFormModal(dish);
        return;
      }

      // Delete Button
      if (el.closest(".delete-dish-trigger")) {
        modalEl.innerHTML = `
          <div class="modal-card animate-slide-up">
            <button class="close-modal-btn" id="close-admin-modal"><i class="fas fa-times"></i></button>
            <h2>Delete Dish?</h2>
            <p class="mt-10">Are you sure you want to delete the dish <strong>"${dish.name}"</strong> permanently?</p>
            <div class="modal-actions mt-20">
              <button type="button" class="btn btn-outline" id="cancel-delete">Cancel</button>
              <button type="button" class="btn btn-danger" id="confirm-delete">Yes, Delete</button>
            </div>
          </div>
        `;
        modalEl.style.display = "flex";

        const closeFunc = () => modalEl.style.display = "none";
        document.getElementById("close-admin-modal").addEventListener("click", closeFunc);
        document.getElementById("cancel-delete").addEventListener("click", closeFunc);

        document.getElementById("confirm-delete").addEventListener("click", () => {
          if (store.deleteDish(restaurantId, dishId)) {
            showToast(`Deleted dish: '${dish.name}'`);
            closeFunc();
            renderDishesTab(container);
          }
        });
        return;
      }

      // Live Toggles (Checkbox handlers)
      if (el.classList.contains("dish-available-toggle")) {
        const isChecked = el.checked;
        store.editDish(restaurantId, dishId, { isAvailable: isChecked });
        row.querySelector("td:nth-child(5) .status-label").textContent = isChecked ? "Available" : "Unavailable";
        row.classList.toggle("unavailable-card", !isChecked);
        showToast(`Stock updated for: '${dish.name}'`);
      }

      if (el.classList.contains("dish-bestseller-toggle")) {
        const isChecked = el.checked;
        store.editDish(restaurantId, dishId, { isBestseller: isChecked });
        row.querySelector("td:nth-child(6) .status-label").textContent = isChecked ? "Yes" : "No";
        showToast(`Bestseller status updated for: '${dish.name}'`);
      }
    });
  }

  // --- 4. Restaurant Profile Tab ---
  function renderProfileTab(container) {
    container.innerHTML = `
      <form id="profile-editor-form" class="panel-card max-800">
        <div class="panel-header">
          <h2>Edit Public Details</h2>
          <small>Changes appear instantly on the customer's scanned view.</small>
        </div>
        <div class="panel-body">
          <div class="form-grid">
            <div class="form-group grid-span-2">
              <label for="prof-name">Restaurant/Café Name *</label>
              <input type="text" id="prof-name" value="${restaurant.name}" required>
            </div>

            <div class="form-group grid-span-2">
              <label for="prof-tagline">Catchy Tagline *</label>
              <input type="text" id="prof-tagline" value="${restaurant.tagline}" placeholder="e.g. Hand-rolled pizza & craft sodas" required>
            </div>

            <div class="form-group grid-span-2">
              <label for="prof-desc">Long Profile Description *</label>
              <textarea id="prof-desc" rows="4" placeholder="Briefly describe your restaurant story, cuisine highlights, or special hours..." required>${restaurant.description}</textarea>
            </div>

            <div class="form-group">
              <label for="prof-phone">Phone Number *</label>
              <input type="text" id="prof-phone" value="${restaurant.phone}" required>
            </div>

            <div class="form-group">
              <label for="prof-address">Short Location/City *</label>
              <input type="text" id="prof-address" value="${restaurant.address}" required>
            </div>

            <div class="form-group">
              <label>Restaurant Logo Icon</label>
              <div class="profile-image-row">
                <img src="${restaurant.logo}" alt="Logo" id="logo-preview-img" class="prof-preview-thumbnail logo-circle">
                <div>
                  <input type="file" id="prof-logo-file" accept="image/*">
                  <p class="file-limits">Square size under 1MB.</p>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Cover Hero Photo</label>
              <div class="profile-image-row">
                <img src="${restaurant.cover}" alt="Cover" id="cover-preview-img" class="prof-preview-thumbnail">
                <div>
                  <input type="file" id="prof-cover-file" accept="image/*">
                  <p class="file-limits">Landscape image under 2MB.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="panel-footer text-right">
          <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Save Profile Details</button>
        </div>
      </form>
    `;

    // Handle File inputs base64 conversions
    let logoBase64 = restaurant.logo;
    let coverBase64 = restaurant.cover;

    const logoInput = document.getElementById("prof-logo-file");
    const coverInput = document.getElementById("prof-cover-file");

    logoInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          logoBase64 = await fileToBase64(file);
          document.getElementById("logo-preview-img").src = logoBase64;
          showToast("Logo image updated in preview");
        } catch (err) {
          showToast("Logo file read error", "error");
        }
      }
    });

    coverInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          coverBase64 = await fileToBase64(file);
          document.getElementById("cover-preview-img").src = coverBase64;
          showToast("Cover image updated in preview");
        } catch (err) {
          showToast("Cover file read error", "error");
        }
      }
    });

    // Form Save
    document.getElementById("profile-editor-form").addEventListener("submit", (e) => {
      e.preventDefault();
      
      const updatedData = {
        name: document.getElementById("prof-name").value.trim(),
        tagline: document.getElementById("prof-tagline").value.trim(),
        description: document.getElementById("prof-desc").value.trim(),
        phone: document.getElementById("prof-phone").value.trim(),
        address: document.getElementById("prof-address").value.trim(),
        logo: logoBase64,
        cover: coverBase64
      };

      if (store.updateProfile(restaurantId, updatedData)) {
        showToast("Profile details updated successfully!");
        // Reload sidebar visual instantly
        document.querySelector(".sidebar-user h3").textContent = updatedData.name;
        document.querySelector(".sidebar-avatar").src = updatedData.logo;
      } else {
        showToast("Error updating profile", "error");
      }
    });
  }

  // --- 5. QR Code Generator Tab ---
  function renderQrTab(container) {
    const menuUrl = `${window.location.href.split('#')[0]}#/menu/${restaurantId}`;

    container.innerHTML = `
      <div class="qr-gen-grid">
        <!-- Live Generation Display -->
        <div class="panel-card text-center qr-display-card">
          <div class="panel-header">
            <h2>Generated Menu QR Code</h2>
            <p>Ready to print and display on tables, windows, or counters</p>
          </div>
          <div class="panel-body flex-center-col">
            <div id="admin-qr-container" class="qr-frame"></div>
            <div class="qr-url-readout mt-20">
              <span class="url-label">Unique Menu Link:</span>
              <a href="${menuUrl}" target="_blank" class="url-text">${menuUrl} <i class="fas fa-external-link-alt"></i></a>
            </div>
            <div class="qr-actions mt-20">
              <button id="download-qr-btn" class="btn btn-primary"><i class="fas fa-download"></i> Download QR Code (PNG)</button>
              <button id="print-poster-btn" class="btn btn-outline"><i class="fas fa-print"></i> Print Poster</button>
            </div>
          </div>
        </div>

        <!-- Design Guidelines and Poster Mockup -->
        <div class="panel-card">
          <div class="panel-header">
            <h2>Customer Dining Poster Template</h2>
            <p>Pre-formatted template ready for your restaurant tables</p>
          </div>
          <div class="panel-body">
            <!-- Mini Poster Preview Container -->
            <div class="poster-preview-border" id="poster-print-region">
              <div class="poster-wrapper">
                <h1 class="poster-header">SCAN TO VIEW MENU</h1>
                <div class="poster-separator"></div>
                <img src="${restaurant.logo}" alt="Logo" class="poster-logo">
                <h2 class="poster-rest-name">${restaurant.name}</h2>
                <p class="poster-rest-desc">${restaurant.tagline}</p>
                <div id="poster-qr-container" class="poster-qr-frame"></div>
                <p class="poster-instructions">1. Open camera on your mobile phone<br>2. Point at QR code & tap notification link<br>3. Explore our dishes instantly!</p>
                <span class="poster-footer">Powered by BiteQR.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Wait a brief moment to ensure container elements exist in DOM before drawing QR Code
    setTimeout(() => {
      // Clear containers in case multiple instances created
      const qrel1 = document.getElementById("admin-qr-container");
      const qrel2 = document.getElementById("poster-qr-container");
      if (!qrel1 || !qrel2) return;

      qrel1.innerHTML = "";
      qrel2.innerHTML = "";

      // Render Admin Dashboard Main QR Code
      const qr1 = new QRCode(qrel1, {
        text: menuUrl,
        width: 220,
        height: 220,
        colorDark: "#111111",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });

      // Render Mini Poster QR Code
      const qr2 = new QRCode(qrel2, {
        text: menuUrl,
        width: 160,
        height: 160,
        colorDark: "#111111",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });

      // Download QR Code Handler
      document.getElementById("download-qr-btn").addEventListener("click", () => {
        // qrcode.js builds an image tags inside container. If it doesn't load immediately we query first img tag.
        const qrImage = qrel1.querySelector("img");
        if (qrImage && qrImage.src) {
          const link = document.createElement("a");
          link.href = qrImage.src;
          link.download = `${restaurantId}-menu-qr.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast("QR code downloaded successfully!");
        } else {
          // If canvas fallback exists
          const qrCanvas = qrel1.querySelector("canvas");
          if (qrCanvas) {
            const link = document.createElement("a");
            link.href = qrCanvas.toDataURL("image/png");
            link.download = `${restaurantId}-menu-qr.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast("QR code downloaded successfully!");
          } else {
            showToast("Failed to generate download. Please try again.", "error");
          }
        }
      });

      // Print Poster Handler
      document.getElementById("print-poster-btn").addEventListener("click", () => {
        // Open Print Window
        const printContent = document.getElementById("poster-print-region").innerHTML;
        const printWindow = window.open("", "_blank", "width=800,height=900");
        
        printWindow.document.write(`
          <html>
            <head>
              <title>Print Menu Poster - ${restaurant.name}</title>
              <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
              <style>
                body {
                  margin: 0;
                  padding: 40px;
                  background-color: #ffffff;
                  font-family: 'Inter', sans-serif;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  height: 100vh;
                }
                .poster-wrapper {
                  border: 8px double #111111;
                  padding: 50px 30px;
                  width: 500px;
                  text-align: center;
                  box-sizing: border-box;
                  background-color: #ffffff;
                }
                .poster-header {
                  font-family: 'Outfit', sans-serif;
                  font-size: 32px;
                  font-weight: 800;
                  letter-spacing: 2px;
                  margin: 0 0 10px 0;
                  color: #111111;
                }
                .poster-separator {
                  width: 80px;
                  height: 4px;
                  background-color: #111111;
                  margin: 0 auto 30px auto;
                }
                .poster-logo {
                  width: 90px;
                  height: 90px;
                  border-radius: 50%;
                  object-fit: cover;
                  border: 3px solid #111111;
                  margin-bottom: 15px;
                }
                .poster-rest-name {
                  font-family: 'Outfit', sans-serif;
                  font-size: 28px;
                  font-weight: 600;
                  margin: 0 0 5px 0;
                  color: #111111;
                }
                .poster-rest-desc {
                  font-size: 16px;
                  color: #555555;
                  margin: 0 0 30px 0;
                  font-style: italic;
                }
                .poster-qr-frame {
                  display: inline-block;
                  padding: 15px;
                  border: 2px solid #111111;
                  background: #ffffff;
                  margin-bottom: 30px;
                }
                .poster-instructions {
                  font-size: 15px;
                  line-height: 1.6;
                  color: #333333;
                  margin: 0 0 40px 0;
                  text-align: left;
                  padding-left: 20px;
                  display: inline-block;
                }
                .poster-footer {
                  display: block;
                  font-size: 13px;
                  color: #888888;
                  border-top: 1px solid #eeeeee;
                  padding-top: 15px;
                  font-weight: 500;
                }
                @media print {
                  body { padding: 0; }
                  .poster-wrapper { border: 8px double #000000; width: 100%; height: 100vh; display: flex; flex-direction: column; justify-content: center; }
                }
              </style>
            </head>
            <body>
              <div class="poster-wrapper">
                ${printContent}
              </div>
              <script>
                // Auto trigger print after images have loaded
                window.onload = function() {
                  window.print();
                  setTimeout(function() { window.close(); }, 500);
                }
              </script>
            </body>
          </html>
        `);
        
        printWindow.document.close();
      });

    }, 100);
  }

});
