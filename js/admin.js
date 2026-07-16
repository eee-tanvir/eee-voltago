/* ============================================================
   VOLTAGO INDUSTRIES - Admin Panel JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ==================== CONFIG ==================== */
    var ADMIN_USER = 'admin';
    var ADMIN_PASS = 'admin123';

    /* ==================== DOM ELEMENTS ==================== */
    var loginPage = document.getElementById('loginPage');
    var adminLayout = document.getElementById('adminLayout');
    var loginForm = document.getElementById('loginForm');
    var loginError = document.getElementById('loginError');
    var logoutBtn = document.getElementById('logoutBtn');
    var productForm = document.getElementById('productForm');
    var productTableBody = document.getElementById('productTableBody');
    var inquiriesList = document.getElementById('inquiriesList');
    var noProducts = document.getElementById('noProducts');
    var noInquiries = document.getElementById('noInquiries');
    var editProductId = document.getElementById('editProductId');
    var formTitle = document.getElementById('formTitle');
    var cancelEdit = document.getElementById('cancelEdit');
    var saveBtn = document.getElementById('saveBtn');
    var toast = document.getElementById('toast');
    var toastMessage = document.getElementById('toastMessage');

    /* ==================== AUTH ==================== */
    function isLoggedIn() {
        return sessionStorage.getItem('voltago_admin') === 'true';
    }

    function showAdmin() {
        loginPage.style.display = 'none';
        adminLayout.style.display = 'block';
        refreshAll();
    }

    function showLogin() {
        loginPage.style.display = 'flex';
        adminLayout.style.display = 'none';
    }

    if (isLoggedIn()) {
        showAdmin();
    }

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var user = document.getElementById('loginUser').value.trim();
        var pass = document.getElementById('loginPass').value;

        if (user === ADMIN_USER && pass === ADMIN_PASS) {
            sessionStorage.setItem('voltago_admin', 'true');
            loginError.style.display = 'none';
            showAdmin();
        } else {
            loginError.style.display = 'block';
        }
    });

    logoutBtn.addEventListener('click', function () {
        sessionStorage.removeItem('voltago_admin');
        showLogin();
    });

    /* ==================== TABS ==================== */
    var tabs = document.querySelectorAll('.admin-tab');
    var tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var target = this.getAttribute('data-tab');

            tabs.forEach(function (t) { t.classList.remove('active'); });
            tabContents.forEach(function (c) { c.classList.remove('active'); });

            this.classList.add('active');
            document.getElementById('tab-' + target).classList.add('active');

            if (target === 'manage-products') renderProductTable();
            if (target === 'orders') renderOrders();
            if (target === 'inquiries') renderInquiries();
        });
    });

    /* ==================== PRODUCTS CRUD ==================== */
    function getProducts() {
        return JSON.parse(localStorage.getItem('voltago_products') || '[]');
    }

    function saveProducts(products) {
        localStorage.setItem('voltago_products', JSON.stringify(products));
    }

    function getProductIcon(category) {
        var icons = {
            'Breakers': 'fas fa-plug-circle-bolt',
            'Push Buttons': 'fas fa-hand-pointer',
            'Contactors': 'fas fa-toggle-on',
            'Relays': 'fas fa-rotate',
            'Cables': 'fas fa-cable-car',
            'Panels': 'fas fa-gears',
            'Switches': 'fas fa-light-switch',
            'Transformers': 'fas fa-car-battery',
            'Other': 'fas fa-box'
        };
        return icons[category] || 'fas fa-box';
    }

    /* Add / Edit Product */
    productForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var products = getProducts();
        var id = editProductId.value;
        var productData = {
            name: document.getElementById('pName').value.trim(),
            category: document.getElementById('pCategory').value,
            image: document.getElementById('pImage').value.trim(),
            price: document.getElementById('pPrice').value.trim(),
            description: document.getElementById('pDescription').value.trim(),
            stock: parseInt(document.getElementById('pStock').value) || 0
        };

        if (id) {
            /* Edit existing */
            var index = products.findIndex(function (p) { return p.id === id; });
            if (index !== -1) {
                products[index] = Object.assign(products[index], productData);
            }
            showToast('Product updated successfully!');
        } else {
            /* Add new */
            productData.id = 'p_' + Date.now();
            products.unshift(productData);
            showToast('Product added successfully!');
        }

        saveProducts(products);
        productForm.reset();
        editProductId.value = '';
        formTitle.innerHTML = '<i class="fas fa-plus-circle"></i> Add New Product';
        saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Product';
        cancelEdit.style.display = 'none';

        refreshAll();
    });

    cancelEdit.addEventListener('click', function () {
        productForm.reset();
        editProductId.value = '';
        formTitle.innerHTML = '<i class="fas fa-plus-circle"></i> Add New Product';
        saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Product';
        cancelEdit.style.display = 'none';
    });

    function editProduct(id) {
        var products = getProducts();
        var product = products.find(function (p) { return p.id === id; });
        if (!product) return;

        editProductId.value = product.id;
        document.getElementById('pName').value = product.name;
        document.getElementById('pCategory').value = product.category;
        document.getElementById('pImage').value = product.image || '';
        document.getElementById('pPrice').value = product.price || '';
        document.getElementById('pStock').value = product.stock || 0;
        document.getElementById('pDescription').value = product.description || '';

        formTitle.innerHTML = '<i class="fas fa-edit"></i> Edit Product';
        saveBtn.innerHTML = '<i class="fas fa-save"></i> Update Product';
        cancelEdit.style.display = 'inline-flex';

        /* Switch to add tab */
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tabContents.forEach(function (c) { c.classList.remove('active'); });
        document.querySelector('[data-tab="add-product"]').classList.add('active');
        document.getElementById('tab-add-product').classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function deleteProduct(id) {
        if (!confirm('Are you sure you want to delete this product?')) return;

        var products = getProducts();
        products = products.filter(function (p) { return p.id !== id; });
        saveProducts(products);
        showToast('Product deleted.');
        refreshAll();
    }

    function renderProductTable() {
        var products = getProducts();
        productTableBody.innerHTML = '';

        if (products.length === 0) {
            noProducts.style.display = 'block';
            return;
        }

        noProducts.style.display = 'none';

        products.forEach(function (product) {
            var tr = document.createElement('tr');

            var imageHTML = '';
            if (product.image && product.image.trim() !== '') {
                imageHTML = '<img src="' + escapeHTML(product.image) + '" alt="">';
            } else {
                imageHTML = '<i class="' + getProductIcon(product.category) + '"></i>';
            }

            var stockClass = 'in';
            if (product.stock <= 0) stockClass = 'out';
            else if (product.stock <= 10) stockClass = 'low';

            tr.innerHTML =
                '<td><div class="table-product-img">' + imageHTML + '</div></td>' +
                '<td><strong>' + escapeHTML(product.name) + '</strong></td>' +
                '<td><span class="table-category">' + escapeHTML(product.category) + '</span></td>' +
                '<td>' + (product.price ? '\u09F3' + escapeHTML(product.price) : '-') + '</td>' +
                '<td><span class="table-stock ' + stockClass + '">' + product.stock + '</span></td>' +
                '<td>' +
                    '<div class="table-actions">' +
                        '<button class="table-btn edit" data-id="' + product.id + '"><i class="fas fa-pen"></i> Edit</button>' +
                        '<button class="table-btn delete" data-id="' + product.id + '"><i class="fas fa-trash"></i></button>' +
                    '</div>' +
                '</td>';

            productTableBody.appendChild(tr);
        });

        /* Attach handlers */
        productTableBody.querySelectorAll('.table-btn.edit').forEach(function (btn) {
            btn.addEventListener('click', function () {
                editProduct(this.getAttribute('data-id'));
            });
        });

        productTableBody.querySelectorAll('.table-btn.delete').forEach(function (btn) {
            btn.addEventListener('click', function () {
                deleteProduct(this.getAttribute('data-id'));
            });
        });
    }

    /* ==================== INQUIRIES ==================== */
    function getInquiries() {
        return JSON.parse(localStorage.getItem('voltago_inquiries') || '[]');
    }

    function saveInquiries(inquiries) {
        localStorage.setItem('voltago_inquiries', JSON.stringify(inquiries));
    }

    function renderInquiries() {
        var inquiries = getInquiries();
        inquiriesList.innerHTML = '';

        if (inquiries.length === 0) {
            noInquiries.style.display = 'block';
            return;
        }

        noInquiries.style.display = 'none';

        inquiries.forEach(function (inq, index) {
            var card = document.createElement('div');
            card.className = 'inquiry-card' + (inq.status === 'read' ? ' read' : '');

            var date = new Date(inq.date);
            var dateStr = date.toLocaleDateString('en-BD', {
                day: 'numeric', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            });

            card.innerHTML =
                '<div class="inquiry-header">' +
                    '<h4>' + escapeHTML(inq.name) + '</h4>' +
                    '<span class="inquiry-date">' + dateStr + '</span>' +
                '</div>' +
                '<div class="inquiry-meta">' +
                    '<span><i class="fas fa-phone"></i> ' + escapeHTML(inq.phone) + '</span>' +
                    (inq.email ? '<span><i class="fas fa-envelope"></i> ' + escapeHTML(inq.email) + '</span>' : '') +
                    (inq.subject ? '<span><i class="fas fa-tag"></i> ' + escapeHTML(inq.subject) + '</span>' : '') +
                '</div>' +
                '<div class="inquiry-message">' + escapeHTML(inq.message) + '</div>' +
                '<div class="inquiry-actions">' +
                    '<button class="table-btn ' + (inq.status === 'read' ? 'edit' : 'edit') + '" data-action="read" data-index="' + index + '">' +
                        '<i class="fas fa-' + (inq.status === 'read' ? 'envelope-open' : 'check') + '"></i> ' +
                        (inq.status === 'read' ? 'Mark Unread' : 'Mark Read') +
                    '</button>' +
                    '<button class="table-btn delete" data-action="delete" data-index="' + index + '">' +
                        '<i class="fas fa-trash"></i> Delete' +
                    '</button>' +
                '</div>';

            inquiriesList.appendChild(card);
        });

        /* Attach handlers */
        inquiriesList.querySelectorAll('[data-action="read"]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var idx = parseInt(this.getAttribute('data-index'));
                var inqs = getInquiries();
                inqs[idx].status = inqs[idx].status === 'read' ? 'new' : 'read';
                saveInquiries(inqs);
                renderInquiries();
                updateStats();
            });
        });

        inquiriesList.querySelectorAll('[data-action="delete"]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (!confirm('Delete this inquiry?')) return;
                var idx = parseInt(this.getAttribute('data-index'));
                var inqs = getInquiries();
                inqs.splice(idx, 1);
                saveInquiries(inqs);
                showToast('Inquiry deleted.');
                renderInquiries();
                updateStats();
            });
        });
    }

    /* ==================== ORDERS ==================== */
    function getOrders() {
        try {
            return JSON.parse(localStorage.getItem('voltago_orders') || '[]');
        } catch (e) {
            return [];
        }
    }

    function saveOrders(orders) {
        localStorage.setItem('voltago_orders', JSON.stringify(orders));
    }

    function updateOrdersBadge() {
        var orders = getOrders();
        var badge = document.getElementById('ordersBadge');
        if (badge) {
            badge.textContent = orders.length;
            badge.style.display = orders.length > 0 ? 'inline-flex' : 'none';
        }
    }

    function renderOrders() {
        var orders = getOrders();
        var list = document.getElementById('ordersList');
        var empty = document.getElementById('noOrders');
        if (!list) return;
        list.innerHTML = '';

        if (orders.length === 0) {
            if (empty) empty.style.display = 'block';
            return;
        }
        if (empty) empty.style.display = 'none';

        orders.forEach(function (order, index) {
            var card = document.createElement('div');
            card.className = 'inquiry-card';

            var date = new Date(order.date);
            var dateStr = date.toLocaleDateString('en-BD', {
                day: 'numeric', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            });

            var priceNum = order.productPrice ? parseFloat(order.productPrice.replace(/,/g, '')) : 0;
            var total = priceNum * (order.quantity || 1);

            var statusColors = {
                'pending': '#f59e0b',
                'confirmed': '#3b82f6',
                'shipped': '#8b5cf6',
                'delivered': '#22c55e',
                'cancelled': '#ef4444'
            };
            var statusColor = statusColors[order.status] || '#f59e0b';

            card.innerHTML =
                '<div class="inquiry-header">' +
                    '<div>' +
                        '<h4><i class="fas fa-shopping-bag" style="color:var(--secondary);margin-right:6px;"></i> ' + escapeHTML(order.productName) + '</h4>' +
                        '<span class="order-id-tag" style="background:rgba(245,158,11,0.1);color:#d97706;padding:2px 10px;border-radius:50px;font-size:0.75rem;font-weight:600;margin-top:4px;display:inline-block;">' + escapeHTML(order.id) + '</span>' +
                    '</div>' +
                    '<span class="inquiry-date">' + dateStr + '</span>' +
                '</div>' +
                '<div class="inquiry-meta">' +
                    '<span><i class="fas fa-user"></i> ' + escapeHTML(order.customerName) + '</span>' +
                    '<span><i class="fas fa-phone"></i> ' + escapeHTML(order.phone) + '</span>' +
                    (order.email ? '<span><i class="fas fa-envelope"></i> ' + escapeHTML(order.email) + '</span>' : '') +
                    '<span><i class="fas fa-cubes"></i> Qty: ' + (order.quantity || 1) + '</span>' +
                    (total > 0 ? '<span><i class="fas fa-bangladeshi-taka-sign"></i> ' + total.toLocaleString('en-BD') + '</span>' : '') +
                '</div>' +
                '<div class="inquiry-message"><strong>Address:</strong> ' + escapeHTML(order.address) + (order.note ? '<br><strong>Note:</strong> ' + escapeHTML(order.note) : '') + '</div>' +
                '<div class="inquiry-actions">' +
                    '<select class="order-status-select" data-index="' + index + '" style="padding:6px 10px;border:2px solid #e2e8f0;border-radius:6px;font-size:0.8rem;font-weight:600;cursor:pointer;background:white;color:' + statusColor + ';">' +
                        '<option value="pending"' + (order.status === 'pending' ? ' selected' : '') + '>Pending</option>' +
                        '<option value="confirmed"' + (order.status === 'confirmed' ? ' selected' : '') + '>Confirmed</option>' +
                        '<option value="shipped"' + (order.status === 'shipped' ? ' selected' : '') + '>Shipped</option>' +
                        '<option value="delivered"' + (order.status === 'delivered' ? ' selected' : '') + '>Delivered</option>' +
                        '<option value="cancelled"' + (order.status === 'cancelled' ? ' selected' : '') + '>Cancelled</option>' +
                    '</select>' +
                    '<button class="table-btn delete" data-action="delete-order" data-index="' + index + '">' +
                        '<i class="fas fa-trash"></i> Delete' +
                    '</button>' +
                '</div>';

            list.appendChild(card);
        });

        /* Status change handlers */
        list.querySelectorAll('.order-status-select').forEach(function (sel) {
            sel.addEventListener('change', function () {
                var idx = parseInt(this.getAttribute('data-index'));
                var orders = getOrders();
                orders[idx].status = this.value;
                saveOrders(orders);
                var statusColors = { 'pending': '#f59e0b', 'confirmed': '#3b82f6', 'shipped': '#8b5cf6', 'delivered': '#22c55e', 'cancelled': '#ef4444' };
                this.style.color = statusColors[this.value] || '#f59e0b';
                showToast('Order status updated to ' + this.value);
            });
        });

        /* Delete handlers */
        list.querySelectorAll('[data-action="delete-order"]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (!confirm('Delete this order?')) return;
                var idx = parseInt(this.getAttribute('data-index'));
                var orders = getOrders();
                orders.splice(idx, 1);
                saveOrders(orders);
                showToast('Order deleted.');
                renderOrders();
                updateStats();
            });
        });
    }

    /* ==================== DASHBOARD STATS ==================== */
    function updateStats() {
        var products = getProducts();
        var orders = getOrders();
        var inquiries = getInquiries();
        var lowStock = products.filter(function (p) { return p.stock > 0 && p.stock <= 10; });

        document.getElementById('statProducts').textContent = products.length;
        document.getElementById('statOrders').textContent = orders.length;
        document.getElementById('statInquiries').textContent = inquiries.length;
        document.getElementById('statLowStock').textContent = lowStock.length;
    }

    /* ==================== HERO BACKGROUND SETTINGS ==================== */
    var defaultHeroBg = 'https://images.unsplash.com/photo-1780034766295-43db0f2a0fb7?w=1920&q=80';
    var heroBgUrl = document.getElementById('heroBgUrl');
    var heroBgPreview = document.getElementById('heroBgPreview');
    var saveHeroBgBtn = document.getElementById('saveHeroBg');
    var resetHeroBgBtn = document.getElementById('resetHeroBg');

    function loadHeroBgSetting() {
        var saved = localStorage.getItem('voltago_hero_bg') || '';
        heroBgUrl.value = saved;
        updateHeroPreview(saved);
    }

    function updateHeroPreview(url) {
        if (url && url.trim() !== '') {
            heroBgPreview.style.backgroundImage = 'url(' + url + ')';
            heroBgPreview.textContent = '';
        } else {
            heroBgPreview.style.backgroundImage = 'url(' + defaultHeroBg + ')';
            heroBgPreview.textContent = 'Default background';
        }
    }

    heroBgUrl.addEventListener('input', function () {
        updateHeroPreview(this.value);
    });

    saveHeroBgBtn.addEventListener('click', function () {
        var url = heroBgUrl.value.trim();
        if (!url) {
            showToast('Please enter an image URL.', true);
            return;
        }
        localStorage.setItem('voltago_hero_bg', url);
        showToast('Hero background saved!');
    });

    resetHeroBgBtn.addEventListener('click', function () {
        localStorage.removeItem('voltago_hero_bg');
        heroBgUrl.value = '';
        updateHeroPreview('');
        showToast('Hero background reset to default.');
    });

    /* ==================== REFRESH ALL ==================== */
    function refreshAll() {
        updateStats();
        updateOrdersBadge();
        renderProductTable();
        renderOrders();
        renderInquiries();
        loadHeroBgSetting();
    }

    /* ==================== TOAST ==================== */
    function showToast(message, isError) {
        toastMessage.textContent = message;
        toast.className = 'toast' + (isError ? ' error' : '');
        toast.classList.add('show');

        setTimeout(function () {
            toast.classList.remove('show');
        }, 3000);
    }

    /* ==================== HELPERS ==================== */
    function escapeHTML(str) {
        if (!str) return '';
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

});
