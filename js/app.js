const currency = new Intl.NumberFormat("en-MW", {
  style: "currency",
  currency: "MWK",
  currencyDisplay: "code",
  maximumFractionDigits: 0
});

const state = {
  role: "admin",
  route: "dashboard",
  selectedRole: "admin",
  sidebarCollapsed: false,
  orderDraft: [],
  modalMode: null,
  modalRecordId: null
};

const stockItems = [
  { id: 1, name: "Ribeye Steak", category: "Meat", price: 18500, quantity: 22 },
  { id: 2, name: "Chicken Breast", category: "Meat", price: 8500, quantity: 8 },
  { id: 3, name: "Atlantic Salmon", category: "Seafood", price: 22000, quantity: 0 },
  { id: 4, name: "Arborio Rice", category: "Dry Goods", price: 3500, quantity: 46 },
  { id: 5, name: "Roma Tomatoes", category: "Produce", price: 1800, quantity: 14 },
  { id: 6, name: "Baby Spinach", category: "Produce", price: 2500, quantity: 6 },
  { id: 7, name: "Olive Oil", category: "Pantry", price: 14000, quantity: 18 },
  { id: 8, name: "Mozzarella", category: "Dairy", price: 6500, quantity: 11 },
  { id: 9, name: "Fresh Basil", category: "Herbs", price: 1500, quantity: 5 },
  { id: 10, name: "Penne Pasta", category: "Dry Goods", price: 3200, quantity: 37 }
];

const users = [
  { id: 1, name: "Amelia Grant", email: "amelia@stthomas.test", role: "Admin", status: "Active" },
  { id: 2, name: "Noah Silva", email: "noah@stthomas.test", role: "Chef", status: "Active" },
  { id: 3, name: "Maya Patel", email: "maya@stthomas.test", role: "Chef", status: "Inactive" },
  { id: 4, name: "Ethan Brooks", email: "ethan@stthomas.test", role: "Admin", status: "Active" }
];

const expenses = [
  { id: 1, date: "2026-07-21", name: "Produce Restock", amount: 420000, description: "Greens, tomatoes, herbs" },
  { id: 2, date: "2026-07-22", name: "Seafood Delivery", amount: 780000, description: "Salmon and prawns" },
  { id: 3, date: "2026-07-24", name: "Cleaning Supplies", amount: 160000, description: "Kitchen sanitation pack" },
  { id: 4, date: "2026-07-25", name: "Dry Goods", amount: 310000, description: "Rice, pasta, flour" }
];

const menuItems = [
  { id: 1, name: "Ribeye Dinner", price: 32000, uses: [{ stockId: 1, qty: 1 }, { stockId: 5, qty: 1 }] },
  { id: 2, name: "Chicken Alfredo", price: 18000, uses: [{ stockId: 2, qty: 1 }, { stockId: 10, qty: 1 }, { stockId: 8, qty: 1 }] },
  { id: 3, name: "Salmon Plate", price: 28500, uses: [{ stockId: 3, qty: 1 }, { stockId: 6, qty: 1 }] },
  { id: 4, name: "Margherita Pasta", price: 14500, uses: [{ stockId: 5, qty: 1 }, { stockId: 8, qty: 1 }, { stockId: 9, qty: 1 }] },
  { id: 5, name: "Risotto Verde", price: 20500, uses: [{ stockId: 4, qty: 1 }, { stockId: 6, qty: 1 }, { stockId: 7, qty: 1 }] }
];

const orders = [
  { id: 1, time: "10:15 AM", item: "Chicken Alfredo", quantity: 4, total: 72000 },
  { id: 2, time: "11:05 AM", item: "Ribeye Dinner", quantity: 2, total: 64000 },
  { id: 3, time: "12:30 PM", item: "Risotto Verde", quantity: 3, total: 61500 },
  { id: 4, time: "01:10 PM", item: "Margherita Pasta", quantity: 5, total: 72500 }
];

const notifications = [
  { id: 1, type: "danger", title: "Low Stock Items", message: "Spinach, basil, and chicken need attention.", icon: "bi-exclamation-triangle" },
  { id: 2, type: "success", title: "Successful Report Submission", message: "Yesterday's chef report was submitted.", icon: "bi-check2-circle" },
  { id: 3, type: "info", title: "Stock Updated", message: "Olive oil quantity was adjusted.", icon: "bi-arrow-repeat" },
  { id: 4, type: "warning", title: "New Expense Added", message: "Seafood delivery expense was recorded.", icon: "bi-receipt" }
];

const navItems = {
  admin: [
    { route: "dashboard", label: "Dashboard", icon: "bi-speedometer2" },
    { route: "stock", label: "Stock Management", icon: "bi-box-seam" },
    { route: "users", label: "Users", icon: "bi-people" },
    { route: "expenses", label: "Expenses", icon: "bi-cash-stack" },
    { route: "reports", label: "Weekly Reports", icon: "bi-graph-up-arrow" },
    { route: "settings", label: "Settings", icon: "bi-gear" },
    { route: "logout", label: "Logout", icon: "bi-box-arrow-right", danger: true }
  ],
  chef: [
    { route: "dashboard", label: "Dashboard", icon: "bi-speedometer2" },
    { route: "orders", label: "Customer Orders", icon: "bi-receipt-cutoff" },
    { route: "sales", label: "Daily Sales", icon: "bi-clipboard2-data" },
    { route: "logout", label: "Logout", icon: "bi-box-arrow-right", danger: true }
  ]
};

const pageTitles = {
  dashboard: "Dashboard",
  stock: "Stock Management",
  users: "User Management",
  expenses: "Expense Management",
  reports: "Weekly Reports",
  settings: "Settings",
  orders: "Customer Orders",
  sales: "Daily Sales Report"
};

const pageFiles = {
  admin: {
    dashboard: "admin-dashboard.html",
    stock: "admin-stock.html",
    users: "admin-users.html",
    expenses: "admin-expenses.html",
    reports: "admin-reports.html",
    settings: "admin-settings.html",
    logout: "index.html"
  },
  chef: {
    dashboard: "chef-dashboard.html",
    orders: "chef-orders.html",
    sales: "chef-sales.html",
    logout: "index.html"
  }
};

const loginPage = document.querySelector("#loginPage");
const appShell = document.querySelector("#appShell");
const sidebar = document.querySelector("#sidebar");
const sidebarNav = document.querySelector("#sidebarNav");
const sidebarOverlay = document.querySelector("#sidebarOverlay");
const content = document.querySelector("#content");
const pageTitle = document.querySelector("#pageTitle");
const pageRole = document.querySelector("#pageRole");
const roleLabel = document.querySelector("#roleLabel");
const profileName = document.querySelector("#profileName");
const profileInitials = document.querySelector("#profileInitials");
const notificationBadge = document.querySelector("#notificationBadge");
const globalSearch = document.querySelector("#globalSearch");
const recordModalEl = document.querySelector("#recordModal");
const recordForm = document.querySelector("#recordForm");
const recordModalTitle = document.querySelector("#recordModalTitle");
const recordModalBody = document.querySelector("#recordModalBody");
const recordModal = recordModalEl ? new bootstrap.Modal(recordModalEl) : null;

document.querySelectorAll(".role-choice").forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedRole = button.dataset.role;
    document.querySelectorAll(".role-choice").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#email").value = state.selectedRole === "admin" ? "admin@stthomas.test" : "chef@stthomas.test";
  });
});

document.querySelector("#loginForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  startSession(state.selectedRole);
});

document.querySelector("#sidebarToggle")?.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 900px)").matches) {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
    return;
  }

  state.sidebarCollapsed = !state.sidebarCollapsed;
  sidebar.classList.toggle("collapsed", state.sidebarCollapsed);
});

sidebarOverlay?.addEventListener("click", closeMobileSidebar);

document.body.addEventListener("click", (event) => {
  const navButton = event.target.closest("[data-route]");
  if (navButton) {
    event.preventDefault();
    const route = navButton.dataset.route;
    if (route === "logout") {
      logout();
      return;
    }
    navigate(route);
  }

  if (event.target.closest(".js-logout")) {
    logout();
  }
});

globalSearch?.addEventListener("input", () => {
  if (state.route === "stock") {
    const search = document.querySelector("#stockSearch");
    if (search) search.value = globalSearch.value;
    renderStockTable();
  }
  if (state.route === "users") {
    const search = document.querySelector("#userSearch");
    if (search) search.value = globalSearch.value;
    renderUsersTable();
  }
  if (state.route === "expenses") {
    const search = document.querySelector("#expenseSearch");
    if (search) search.value = globalSearch.value;
    renderExpensesTable();
  }
});

recordForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveModalRecord();
});

if (appShell) {
  initAppPage();
}

function startSession(role) {
  window.location.href = role === "admin" ? pageFiles.admin.dashboard : pageFiles.chef.dashboard;
}

function initAppPage() {
  const pageRoleValue = document.body.dataset.role || "admin";
  const pageRouteValue = document.body.dataset.page || "dashboard";

  state.role = pageRoleValue;
  state.route = pageRouteValue;
  pageTitle.textContent = pageTitles[state.route] || "Dashboard";
  roleLabel.textContent = state.role === "admin" ? "Admin" : "Chef";
  pageRole.textContent = state.role === "admin" ? "Admin workspace" : "Chef workspace";
  profileName.textContent = state.role === "admin" ? "Admin User" : "Chef User";
  profileInitials.textContent = state.role === "admin" ? "AD" : "CH";
  if (globalSearch) globalSearch.value = "";
  renderNav();
  renderRoute();
}

function logout() {
  window.location.href = "index.html";
}

function closeMobileSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
}

function renderNav() {
  sidebarNav.innerHTML = `
    <div class="nav-section-label">Menu</div>
    ${navItems[state.role].map((item) => `
      <a class="nav-link-app ${item.danger ? "danger" : ""} ${state.route === item.route ? "active" : ""}" href="${pageHref(item.route)}" data-route="${item.route}">
        <i class="bi ${item.icon}"></i>
        <span class="nav-text">${item.label}</span>
      </a>
    `).join("")}
  `;
}

function navigate(route, instant = false) {
  const href = pageHref(route);
  if (href) {
    window.location.href = href;
    return;
  }

  state.route = route;
  pageTitle.textContent = pageTitles[route] || "Dashboard";
  renderNav();
  closeMobileSidebar();
  if (instant) {
    renderRoute();
    return;
  }
  showSkeleton();
  window.setTimeout(renderRoute, 260);
}

function pageHref(route) {
  return pageFiles[state.role]?.[route] || "";
}

function renderRoute() {
  const renderers = {
    admin: {
      dashboard: renderAdminDashboard,
      stock: renderStockManagement,
      users: renderUserManagement,
      expenses: renderExpenseManagement,
      reports: renderReports,
      settings: renderSettings
    },
    chef: {
      dashboard: renderChefDashboard,
      orders: renderCustomerOrders,
      sales: renderDailySales,
      settings: renderSettings
    }
  };

  const renderer = renderers[state.role][state.route] || renderers[state.role].dashboard;
  content.innerHTML = renderer();
  bindRouteEvents();
  notificationBadge.textContent = notifications.length;
}

function showSkeleton() {
  content.innerHTML = `
    <div class="page-grid">
      <div class="skeleton-grid">
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
      </div>
      <div class="panel">
        <div class="skeleton-line w-50 mb-3"></div>
        <div class="skeleton-line w-100 mb-2"></div>
        <div class="skeleton-line w-75 mb-2"></div>
        <div class="skeleton-line w-90"></div>
      </div>
    </div>
  `;
}

function bindRouteEvents() {
  if (state.route === "stock") {
    document.querySelector("#addStockBtn")?.addEventListener("click", () => openStockModal());
    document.querySelector("#stockSearch")?.addEventListener("input", renderStockTable);
    document.querySelector("#stockFilter")?.addEventListener("change", renderStockTable);
    document.querySelector("#stockTable")?.addEventListener("click", handleStockAction);
  }

  if (state.route === "users") {
    document.querySelector("#addAdminBtn")?.addEventListener("click", () => openUserModal("Admin"));
    document.querySelector("#addChefBtn")?.addEventListener("click", () => openUserModal("Chef"));
    document.querySelector("#userSearch")?.addEventListener("input", renderUsersTable);
    document.querySelector("#roleFilter")?.addEventListener("change", renderUsersTable);
    document.querySelector("#usersTable")?.addEventListener("click", handleUserAction);
  }

  if (state.route === "expenses") {
    document.querySelector("#addExpenseBtn")?.addEventListener("click", () => openExpenseModal());
    document.querySelector("#expenseSearch")?.addEventListener("input", renderExpensesTable);
    document.querySelector("#expensesTable")?.addEventListener("click", handleExpenseAction);
  }

  if (state.route === "reports") {
    document.querySelector("#downloadPdfBtn")?.addEventListener("click", () => showToast("PDF download prepared for preview", "info"));
    document.querySelector("#printBtn")?.addEventListener("click", () => showToast("Print preview requested", "info"));
  }

  if (state.route === "orders") {
    document.querySelector("#addOrderItemBtn")?.addEventListener("click", addDraftItem);
    document.querySelector("#orderDraftTable")?.addEventListener("click", handleDraftAction);
    document.querySelector("#submitOrderBtn")?.addEventListener("click", submitOrder);
    renderOrderDraft();
  }

  if (state.route === "sales") {
    document.querySelector("#submitReportBtn")?.addEventListener("click", submitDailyReport);
  }
}

function renderAdminDashboard() {
  const metrics = getAdminMetrics();
  return `
    <div class="page-grid fade-in">
      <div class="summary-grid">
        ${summaryCard("Total Stock Items", metrics.totalStockItems, "bi-box-seam", "icon-green")}
        ${summaryCard("Low Stock Items", metrics.lowStockItems, "bi-exclamation-triangle", "icon-red")}
        ${summaryCard("Total Expenses", currency.format(metrics.totalExpenses), "bi-cash-stack", "icon-gold")}
        ${summaryCard("Weekly Sales", currency.format(metrics.weeklySales), "bi-graph-up-arrow", "icon-teal")}
        ${summaryCard("Total Users", metrics.totalUsers, "bi-people", "icon-dark")}
      </div>

      <div class="dashboard-columns">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">Stock Watch</h3>
              <p class="panel-subtitle">Items below kitchen threshold</p>
            </div>
            <button class="btn btn-outline-primary btn-sm" type="button" data-route="stock">
              <i class="bi bi-arrow-right"></i>
              View
            </button>
          </div>
          ${stockPreviewTable()}
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">Notifications</h3>
              <p class="panel-subtitle">Latest restaurant updates</p>
            </div>
          </div>
          ${notificationCards()}
        </section>
      </div>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Weekly Performance</h3>
            <p class="panel-subtitle">Sales and expense movement</p>
          </div>
        </div>
        ${weeklyBars()}
      </section>
    </div>
  `;
}

function renderChefDashboard() {
  const metrics = getChefMetrics();
  return `
    <div class="page-grid fade-in">
      <div class="summary-grid">
        ${summaryCard("Today's Orders", metrics.todaysOrders, "bi-receipt-cutoff", "icon-green")}
        ${summaryCard("Total Sales", currency.format(metrics.totalSales), "bi-cash-coin", "icon-teal")}
        ${summaryCard("Items Used", metrics.itemsUsed, "bi-basket2", "icon-gold")}
        ${summaryCard("Remaining Stock", metrics.remainingStock, "bi-boxes", "icon-dark")}
      </div>

      <div class="dashboard-columns">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">Recent Orders</h3>
              <p class="panel-subtitle">Live kitchen sales snapshot</p>
            </div>
            <button class="btn btn-primary btn-sm" type="button" data-route="orders">
              <i class="bi bi-plus-lg"></i>
              New Order
            </button>
          </div>
          ${ordersTable()}
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">Notifications</h3>
              <p class="panel-subtitle">Kitchen alerts and updates</p>
            </div>
          </div>
          ${notificationCards()}
        </section>
      </div>
    </div>
  `;
}

function renderStockManagement() {
  const categories = [...new Set(stockItems.map((item) => item.category))].sort();
  return `
    <div class="page-grid fade-in">
      <section class="panel">
        <div class="panel-header toolbar">
          <div>
            <h3 class="panel-title">Stock Items</h3>
            <p class="panel-subtitle">Manage prices, quantities, and availability</p>
          </div>
          <div class="toolbar-group">
            <input id="stockSearch" class="form-control" type="search" placeholder="Search items">
            <select id="stockFilter" class="form-select" aria-label="Filter by category">
              <option value="">All categories</option>
              ${categories.map((category) => `<option value="${category}">${category}</option>`).join("")}
            </select>
            <button id="addStockBtn" class="btn btn-primary" type="button">
              <i class="bi bi-plus-lg"></i>
              Add Item
            </button>
          </div>
        </div>
        <div id="stockTable">${stockTable()}</div>
      </section>
    </div>
  `;
}

function renderUserManagement() {
  return `
    <div class="page-grid fade-in">
      <section class="panel">
        <div class="panel-header toolbar">
          <div>
            <h3 class="panel-title">Users</h3>
            <p class="panel-subtitle">Admin and chef access records</p>
          </div>
          <div class="toolbar-group">
            <input id="userSearch" class="form-control" type="search" placeholder="Search users">
            <select id="roleFilter" class="form-select" aria-label="Filter by role">
              <option value="">All roles</option>
              <option value="Admin">Admin</option>
              <option value="Chef">Chef</option>
            </select>
            <button id="addAdminBtn" class="btn btn-outline-primary" type="button">
              <i class="bi bi-shield-plus"></i>
              Add Admin
            </button>
            <button id="addChefBtn" class="btn btn-primary" type="button">
              <i class="bi bi-person-plus"></i>
              Add Chef
            </button>
          </div>
        </div>
        <div id="usersTable">${usersTable()}</div>
      </section>
    </div>
  `;
}

function renderExpenseManagement() {
  return `
    <div class="page-grid fade-in">
      <section class="panel">
        <div class="panel-header toolbar">
          <div>
            <h3 class="panel-title">Expenses</h3>
            <p class="panel-subtitle">Track restaurant operating costs</p>
          </div>
          <div class="toolbar-group">
            <input id="expenseSearch" class="form-control" type="search" placeholder="Search expenses">
            <button id="addExpenseBtn" class="btn btn-primary" type="button">
              <i class="bi bi-plus-lg"></i>
              Add Expense
            </button>
          </div>
        </div>
        <div id="expensesTable">${expensesTable()}</div>
      </section>
    </div>
  `;
}

function renderReports() {
  const metrics = getAdminMetrics();
  const lowItems = stockItems.filter((item) => getStockStatus(item).key !== "in");
  return `
    <div class="page-grid fade-in">
      <div class="summary-grid">
        ${summaryCard("Weekly Sales", currency.format(metrics.weeklySales), "bi-graph-up-arrow", "icon-teal")}
        ${summaryCard("Weekly Expenses", currency.format(metrics.totalExpenses), "bi-cash-stack", "icon-gold")}
        ${summaryCard("Stock Used", getChefMetrics().itemsUsed, "bi-basket2", "icon-green")}
        ${summaryCard("Remaining Stock", getChefMetrics().remainingStock, "bi-boxes", "icon-dark")}
        ${summaryCard("Low Stock Items", lowItems.length, "bi-exclamation-triangle", "icon-red")}
      </div>

      <section class="panel">
        <div class="panel-header toolbar">
          <div>
            <h3 class="panel-title">Weekly Report</h3>
            <p class="panel-subtitle">Sales, costs, usage, and stock pressure</p>
          </div>
          <div class="toolbar-group">
            <button id="downloadPdfBtn" class="btn btn-outline-primary" type="button">
              <i class="bi bi-file-earmark-pdf"></i>
              Download PDF
            </button>
            <button id="printBtn" class="btn btn-primary" type="button">
              <i class="bi bi-printer"></i>
              Print
            </button>
          </div>
        </div>
        ${weeklyBars()}
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Low Stock Items</h3>
            <p class="panel-subtitle">Priority list for purchasing</p>
          </div>
        </div>
        ${lowItems.length ? stockPreviewTable(lowItems) : emptyState("No low stock items", "The kitchen is comfortably stocked.")}
      </section>
    </div>
  `;
}

function renderSettings() {
  return `
    <div class="settings-grid fade-in">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Restaurant Profile</h3>
            <p class="panel-subtitle">Dummy settings for the frontend prototype</p>
          </div>
        </div>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Restaurant Name</label>
            <input class="form-control" value="St Thomas">
          </div>
          <div class="col-md-6">
            <label class="form-label">Manager Email</label>
            <input class="form-control" value="admin@stthomas.test">
          </div>
          <div class="col-md-6">
            <label class="form-label">Currency</label>
            <select class="form-select">
              <option>MWK</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </div>
          <div class="col-md-6">
            <label class="form-label">Low Stock Threshold</label>
            <input class="form-control" type="number" value="10">
          </div>
          <div class="col-12">
            <button class="btn btn-primary" type="button" onclick="showToast('Settings saved for preview', 'success')">
              <i class="bi bi-check2"></i>
              Save Settings
            </button>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">System Status</h3>
            <p class="panel-subtitle">Frontend only</p>
          </div>
        </div>
        ${notificationCards(notifications.slice(0, 3))}
      </section>
    </div>
  `;
}

function renderCustomerOrders() {
  return `
    <div class="page-grid fade-in">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Build Order</h3>
            <p class="panel-subtitle">Select menu items and quantities</p>
          </div>
        </div>
        <div class="order-builder mb-3">
          <select id="menuItemSelect" class="form-select" aria-label="Select menu item">
            ${menuItems.map((item) => `<option value="${item.id}">${item.name} - ${currency.format(item.price)}</option>`).join("")}
          </select>
          <input id="menuQuantity" class="form-control" type="number" min="1" value="1" aria-label="Quantity">
          <button id="addOrderItemBtn" class="btn btn-primary" type="button">
            <i class="bi bi-plus-lg"></i>
            Add
          </button>
        </div>
        <div id="orderDraftTable"></div>
      </section>
    </div>
  `;
}

function renderDailySales() {
  const metrics = getChefMetrics();
  return `
    <div class="page-grid fade-in">
      <div class="summary-grid">
        ${summaryCard("Total Meals Sold", metrics.totalMeals, "bi-egg-fried", "icon-green")}
        ${summaryCard("Total Revenue", currency.format(metrics.totalSales), "bi-cash-coin", "icon-teal")}
        ${summaryCard("Stock Used", metrics.itemsUsed, "bi-basket2", "icon-gold")}
      </div>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Today's Orders</h3>
            <p class="panel-subtitle">Meals sold during the current shift</p>
          </div>
        </div>
        ${ordersTable()}
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">End-of-Day Report</h3>
            <p class="panel-subtitle">Submit kitchen notes for the admin team</p>
          </div>
        </div>
        <div class="row g-3">
          <div class="col-md-4">
            <label class="form-label">Total Meals Sold</label>
            <input class="form-control" value="${metrics.totalMeals}" readonly>
          </div>
          <div class="col-md-4">
            <label class="form-label">Total Revenue</label>
            <input class="form-control" value="${currency.format(metrics.totalSales)}" readonly>
          </div>
          <div class="col-md-4">
            <label class="form-label">Stock Used</label>
            <input class="form-control" value="${metrics.itemsUsed} units" readonly>
          </div>
          <div class="col-12">
            <label class="form-label">Notes</label>
            <textarea id="salesNotes" class="form-control" rows="4" placeholder="Add service notes"></textarea>
          </div>
          <div class="col-12">
            <button id="submitReportBtn" class="btn btn-primary" type="button">
              <i class="bi bi-send-check"></i>
              Submit Report
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function summaryCard(label, value, icon, iconClass) {
  return `
    <article class="summary-card">
      <div class="card-icon ${iconClass}">
        <i class="bi ${icon}"></i>
      </div>
      <strong>${value}</strong>
      <span>${label}</span>
    </article>
  `;
}

function getAdminMetrics() {
  return {
    totalStockItems: stockItems.length,
    lowStockItems: stockItems.filter((item) => getStockStatus(item).key !== "in").length,
    totalExpenses: expenses.reduce((sum, item) => sum + item.amount, 0),
    weeklySales: orders.reduce((sum, order) => sum + order.total, 0) * 7,
    totalUsers: users.length
  };
}

function getChefMetrics() {
  const totalMeals = orders.reduce((sum, order) => sum + order.quantity, 0);
  return {
    todaysOrders: orders.length,
    totalMeals,
    totalSales: orders.reduce((sum, order) => sum + order.total, 0),
    itemsUsed: totalMeals * 2,
    remainingStock: stockItems.reduce((sum, item) => sum + item.quantity, 0)
  };
}

function getStockStatus(item) {
  if (item.quantity <= 0) {
    return { key: "out", label: "Out of Stock", className: "badge-out" };
  }
  if (item.quantity <= 10) {
    return { key: "low", label: "Low Stock", className: "badge-low" };
  }
  return { key: "in", label: "In Stock", className: "badge-in" };
}

function stockTable(items = filteredStockItems(), showActions = true) {
  if (!items.length) {
    return emptyState("No stock items found", "Try another search or category filter.");
  }

  return `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Status</th>
            ${showActions ? `<th class="text-end">Actions</th>` : ""}
          </tr>
        </thead>
        <tbody>
          ${items.map((item) => {
            const status = getStockStatus(item);
            return `
              <tr class="${status.key === "low" || status.key === "out" ? "table-danger-soft" : ""}">
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td>${currency.format(item.price)}</td>
                <td>${item.quantity}</td>
                <td><span class="badge-status ${status.className}">${status.label}</span></td>
                ${showActions ? `
                  <td class="text-end">
                    <span class="action-group">
                      <button class="icon-btn action-edit" type="button" data-action="edit-stock" data-id="${item.id}" aria-label="Edit ${item.name}">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="icon-btn action-danger" type="button" data-action="delete-stock" data-id="${item.id}" aria-label="Delete ${item.name}">
                        <i class="bi bi-trash"></i>
                      </button>
                    </span>
                  </td>
                ` : ""}
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function stockPreviewTable(items = stockItems.filter((item) => getStockStatus(item).key !== "in")) {
  return stockTable(items.slice(0, 5), false);
}

function filteredStockItems() {
  const search = document.querySelector("#stockSearch")?.value.toLowerCase() || "";
  const category = document.querySelector("#stockFilter")?.value || "";
  return stockItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search) || item.category.toLowerCase().includes(search);
    const matchesCategory = !category || item.category === category;
    return matchesSearch && matchesCategory;
  });
}

function renderStockTable() {
  const host = document.querySelector("#stockTable");
  if (host) host.innerHTML = stockTable();
}

function handleStockAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "edit-stock") {
    openStockModal(stockItems.find((item) => item.id === id));
  }
  if (button.dataset.action === "delete-stock") {
    deleteRecord(stockItems, id, "Stock item deleted");
    renderStockTable();
  }
}

function usersTable(items = filteredUsers()) {
  if (!items.length) {
    return emptyState("No users found", "Adjust the search or role filter.");
  }

  return `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((user) => `
            <tr>
              <td><strong>${user.name}</strong></td>
              <td>${user.email}</td>
              <td><span class="badge-role">${user.role}</span></td>
              <td><span class="${user.status === "Active" ? "badge-active" : "badge-inactive"}">${user.status}</span></td>
              <td class="text-end">
                <span class="action-group">
                  <button class="icon-btn action-edit" type="button" data-action="edit-user" data-id="${user.id}" aria-label="Edit ${user.name}">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="icon-btn action-danger" type="button" data-action="delete-user" data-id="${user.id}" aria-label="Delete ${user.name}">
                    <i class="bi bi-trash"></i>
                  </button>
                </span>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function filteredUsers() {
  const search = document.querySelector("#userSearch")?.value.toLowerCase() || "";
  const role = document.querySelector("#roleFilter")?.value || "";
  return users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search);
    const matchesRole = !role || user.role === role;
    return matchesSearch && matchesRole;
  });
}

function renderUsersTable() {
  const host = document.querySelector("#usersTable");
  if (host) host.innerHTML = usersTable();
}

function handleUserAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "edit-user") {
    openUserModal(null, users.find((user) => user.id === id));
  }
  if (button.dataset.action === "delete-user") {
    deleteRecord(users, id, "User deleted");
    renderUsersTable();
  }
}

function expensesTable(items = filteredExpenses()) {
  if (!items.length) {
    return emptyState("No expenses found", "Try another expense name or description.");
  }

  return `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Date</th>
            <th>Expense Name</th>
            <th>Amount</th>
            <th>Description</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((expense) => `
            <tr>
              <td>${formatDate(expense.date)}</td>
              <td><strong>${expense.name}</strong></td>
              <td>${currency.format(expense.amount)}</td>
              <td>${expense.description}</td>
              <td class="text-end">
                <span class="action-group">
                  <button class="icon-btn action-edit" type="button" data-action="edit-expense" data-id="${expense.id}" aria-label="Edit ${expense.name}">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="icon-btn action-danger" type="button" data-action="delete-expense" data-id="${expense.id}" aria-label="Delete ${expense.name}">
                    <i class="bi bi-trash"></i>
                  </button>
                </span>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function filteredExpenses() {
  const search = document.querySelector("#expenseSearch")?.value.toLowerCase() || "";
  return expenses.filter((expense) => {
    return expense.name.toLowerCase().includes(search) || expense.description.toLowerCase().includes(search);
  });
}

function renderExpensesTable() {
  const host = document.querySelector("#expensesTable");
  if (host) host.innerHTML = expensesTable();
}

function handleExpenseAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "edit-expense") {
    openExpenseModal(expenses.find((expense) => expense.id === id));
  }
  if (button.dataset.action === "delete-expense") {
    deleteRecord(expenses, id, "Expense deleted");
    renderExpensesTable();
  }
}

function ordersTable() {
  if (!orders.length) {
    return emptyState("No orders yet", "Submitted chef orders will appear here.");
  }

  return `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Time</th>
            <th>Item</th>
            <th>Quantity</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${orders.map((order) => `
            <tr>
              <td>${order.time}</td>
              <td><strong>${order.item}</strong></td>
              <td>${order.quantity}</td>
              <td>${currency.format(order.total)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function addDraftItem() {
  const select = document.querySelector("#menuItemSelect");
  const quantityInput = document.querySelector("#menuQuantity");
  const menuItem = menuItems.find((item) => item.id === Number(select.value));
  const quantity = Math.max(Number(quantityInput.value), 1);
  const existing = state.orderDraft.find((item) => item.menuId === menuItem.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    state.orderDraft.push({
      id: Date.now(),
      menuId: menuItem.id,
      item: menuItem.name,
      quantity,
      unitPrice: menuItem.price
    });
  }

  quantityInput.value = 1;
  renderOrderDraft();
  showToast("Menu item added to order", "success");
}

function renderOrderDraft() {
  const host = document.querySelector("#orderDraftTable");
  if (!host) return;

  if (!state.orderDraft.length) {
    host.innerHTML = emptyState("No selected items", "Add menu items to prepare an order.");
    return;
  }

  const total = state.orderDraft.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  host.innerHTML = `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Total</th>
            <th class="text-end">Remove</th>
          </tr>
        </thead>
        <tbody>
          ${state.orderDraft.map((item) => `
            <tr>
              <td><strong>${item.item}</strong></td>
              <td>${item.quantity}</td>
              <td>${currency.format(item.unitPrice)}</td>
              <td>${currency.format(item.quantity * item.unitPrice)}</td>
              <td class="text-end">
                <button class="icon-btn action-danger" type="button" data-action="remove-draft" data-id="${item.id}" aria-label="Remove ${item.item}">
                  <i class="bi bi-x-lg"></i>
                </button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div class="total-strip mt-3">
      <span>Order total</span>
      <strong>${currency.format(total)}</strong>
      <button id="submitOrderBtn" class="btn btn-primary" type="button">
        <i class="bi bi-send-check"></i>
        Submit Order
      </button>
    </div>
  `;
  document.querySelector("#submitOrderBtn")?.addEventListener("click", submitOrder);
}

function handleDraftAction(event) {
  const button = event.target.closest("[data-action='remove-draft']");
  if (!button) return;
  state.orderDraft = state.orderDraft.filter((item) => item.id !== Number(button.dataset.id));
  renderOrderDraft();
}

function submitOrder() {
  if (!state.orderDraft.length) {
    showToast("Add an item before submitting", "warning");
    return;
  }

  state.orderDraft.forEach((draftItem) => {
    const menuItem = menuItems.find((item) => item.id === draftItem.menuId);
    orders.unshift({
      id: Date.now() + Math.random(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      item: draftItem.item,
      quantity: draftItem.quantity,
      total: draftItem.quantity * draftItem.unitPrice
    });

    menuItem.uses.forEach((usage) => {
      const stock = stockItems.find((item) => item.id === usage.stockId);
      stock.quantity = Math.max(0, stock.quantity - usage.qty * draftItem.quantity);
    });
  });

  notifications.unshift({
    id: Date.now(),
    type: "info",
    title: "Stock Updated",
    message: "Order submission adjusted kitchen stock levels.",
    icon: "bi-arrow-repeat"
  });

  state.orderDraft = [];
  renderOrderDraft();
  notificationBadge.textContent = notifications.length;
  showToast("Order submitted", "success");
}

function submitDailyReport() {
  const notes = document.querySelector("#salesNotes")?.value.trim();
  notifications.unshift({
    id: Date.now(),
    type: "success",
    title: "Successful Report Submission",
    message: notes ? notes : "End-of-day sales report submitted.",
    icon: "bi-check2-circle"
  });
  notificationBadge.textContent = notifications.length;
  showToast("Daily sales report submitted", "success");
}

function openStockModal(item = null) {
  state.modalMode = "stock";
  state.modalRecordId = item?.id || null;
  recordModalTitle.textContent = item ? "Edit Stock Item" : "Add Stock Item";
  recordModalBody.innerHTML = `
    <div class="row g-3">
      <div class="col-12">
        <label class="form-label">Item Name</label>
        <input name="name" class="form-control" value="${item?.name || ""}" required>
      </div>
      <div class="col-md-6">
        <label class="form-label">Category</label>
        <input name="category" class="form-control" value="${item?.category || ""}" required>
      </div>
      <div class="col-md-6">
        <label class="form-label">Price</label>
        <input name="price" type="number" min="0" class="form-control" value="${item?.price || ""}" required>
      </div>
      <div class="col-12">
        <label class="form-label">Quantity</label>
        <input name="quantity" type="number" min="0" class="form-control" value="${item?.quantity ?? ""}" required>
      </div>
    </div>
  `;
  recordModal.show();
}

function openUserModal(role = "Chef", user = null) {
  state.modalMode = "user";
  state.modalRecordId = user?.id || null;
  recordModalTitle.textContent = user ? "Edit User" : `Add ${role}`;
  recordModalBody.innerHTML = `
    <div class="row g-3">
      <div class="col-12">
        <label class="form-label">Name</label>
        <input name="name" class="form-control" value="${user?.name || ""}" required>
      </div>
      <div class="col-12">
        <label class="form-label">Email</label>
        <input name="email" type="email" class="form-control" value="${user?.email || ""}" required>
      </div>
      <div class="col-md-6">
        <label class="form-label">Role</label>
        <select name="role" class="form-select">
          <option ${((user?.role || role) === "Admin") ? "selected" : ""}>Admin</option>
          <option ${((user?.role || role) === "Chef") ? "selected" : ""}>Chef</option>
        </select>
      </div>
      <div class="col-md-6">
        <label class="form-label">Status</label>
        <select name="status" class="form-select">
          <option ${((user?.status || "Active") === "Active") ? "selected" : ""}>Active</option>
          <option ${((user?.status || "Active") === "Inactive") ? "selected" : ""}>Inactive</option>
        </select>
      </div>
    </div>
  `;
  recordModal.show();
}

function openExpenseModal(expense = null) {
  state.modalMode = "expense";
  state.modalRecordId = expense?.id || null;
  recordModalTitle.textContent = expense ? "Edit Expense" : "Add Expense";
  recordModalBody.innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label">Date</label>
        <input name="date" type="date" class="form-control" value="${expense?.date || new Date().toISOString().slice(0, 10)}" required>
      </div>
      <div class="col-md-6">
        <label class="form-label">Amount</label>
        <input name="amount" type="number" min="0" class="form-control" value="${expense?.amount || ""}" required>
      </div>
      <div class="col-12">
        <label class="form-label">Expense Name</label>
        <input name="name" class="form-control" value="${expense?.name || ""}" required>
      </div>
      <div class="col-12">
        <label class="form-label">Description</label>
        <textarea name="description" class="form-control" rows="3" required>${expense?.description || ""}</textarea>
      </div>
    </div>
  `;
  recordModal.show();
}

function saveModalRecord() {
  const formData = new FormData(recordForm);
  const id = state.modalRecordId;

  if (state.modalMode === "stock") {
    const payload = {
      id: id || nextId(stockItems),
      name: formData.get("name").trim(),
      category: formData.get("category").trim(),
      price: Number(formData.get("price")),
      quantity: Number(formData.get("quantity"))
    };
    upsert(stockItems, payload);
    renderStockTable();
    showToast(id ? "Stock item updated" : "Stock item added", "success");
  }

  if (state.modalMode === "user") {
    const payload = {
      id: id || nextId(users),
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      role: formData.get("role"),
      status: formData.get("status")
    };
    upsert(users, payload);
    renderUsersTable();
    showToast(id ? "User updated" : "User added", "success");
  }

  if (state.modalMode === "expense") {
    const payload = {
      id: id || nextId(expenses),
      date: formData.get("date"),
      name: formData.get("name").trim(),
      amount: Number(formData.get("amount")),
      description: formData.get("description").trim()
    };
    upsert(expenses, payload);
    renderExpensesTable();
    notifications.unshift({
      id: Date.now(),
      type: "warning",
      title: "New Expense Added",
      message: `${payload.name} was recorded at ${currency.format(payload.amount)}.`,
      icon: "bi-receipt"
    });
    notificationBadge.textContent = notifications.length;
    showToast(id ? "Expense updated" : "Expense added", "success");
  }

  recordModal.hide();
}

function upsert(collection, payload) {
  const index = collection.findIndex((item) => item.id === payload.id);
  if (index >= 0) {
    collection[index] = payload;
  } else {
    collection.unshift(payload);
  }
}

function deleteRecord(collection, id, message) {
  const index = collection.findIndex((item) => item.id === id);
  if (index >= 0) {
    collection.splice(index, 1);
    showToast(message, "danger");
  }
}

function nextId(collection) {
  return collection.length ? Math.max(...collection.map((item) => item.id)) + 1 : 1;
}

function weeklyBars() {
  const rows = [
    { label: "Monday", value: 68, color: "var(--primary)" },
    { label: "Tuesday", value: 82, color: "var(--teal)" },
    { label: "Wednesday", value: 54, color: "var(--gold)" },
    { label: "Thursday", value: 76, color: "var(--primary)" },
    { label: "Friday", value: 94, color: "var(--tomato)" }
  ];

  return `
    <div class="chart-bars">
      ${rows.map((row) => `
        <div class="chart-row">
          <span>${row.label}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${row.value}%; background: ${row.color};"></div>
          </div>
          <span>${row.value}%</span>
        </div>
      `).join("")}
    </div>
  `;
}

function notificationCards(items = notifications) {
  return `
    <div class="notification-list">
      ${items.slice(0, 4).map((item) => `
        <article class="notification-card">
          <i class="bi ${item.icon} ${notificationIconClass(item.type)}"></i>
          <div>
            <h3>${item.title}</h3>
            <p>${item.message}</p>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function notificationIconClass(type) {
  const classes = {
    danger: "icon-red",
    success: "icon-green",
    info: "icon-teal",
    warning: "icon-gold"
  };
  return classes[type] || "icon-dark";
}

function emptyState(title, message) {
  return `
    <div class="empty-state">
      <img src="assets/empty-state.svg" alt="">
      <h3>${title}</h3>
      <p class="text-muted mb-0">${message}</p>
    </div>
  `;
}

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function showToast(message, type = "info") {
  const host = document.querySelector("#toastHost");
  const id = `toast-${Date.now()}`;
  const className = {
    success: "text-bg-success",
    danger: "text-bg-danger",
    warning: "text-bg-warning",
    info: "text-bg-dark"
  }[type] || "text-bg-dark";

  host.insertAdjacentHTML("beforeend", `
    <div id="${id}" class="toast align-items-center ${className} border-0" role="status" aria-live="polite" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `);

  const toastEl = document.querySelector(`#${id}`);
  const toast = new bootstrap.Toast(toastEl, { delay: 2600 });
  toast.show();
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}
