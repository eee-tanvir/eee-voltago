/* ============================================================
   VOLTAGO INDUSTRIES - Landing Page JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ==================== DEFAULT PRODUCTS DATA ==================== */
    const defaultProducts = [
        {
            id: 'p1',
            name: '3-Pole MCCB 100A',
            category: 'Breakers',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=HHA100U_Image&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '4,500',
            description: 'High-performance 3-pole MCCB rated at 100A with thermal-magnetic trip unit. Suitable for industrial motor protection and distribution boards.',
            stock: 45
        },
        {
            id: 'p2',
            name: 'MCB 4-Pole 32A C-Curve',
            category: 'Breakers',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=PB111755&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '850',
            description: 'Miniature Circuit Breaker, 4-pole, 32A with C-curve tripping characteristics. Ideal for commercial wiring and panel protection.',
            stock: 120
        },
        {
            id: 'p3',
            name: 'Red Mushroom Push Button',
            category: 'Push Buttons',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=PF100426&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '280',
            description: 'Emergency stop mushroom head push button, IP65 rated. 22mm mount, NC contact, red color for easy identification.',
            stock: 200
        },
        {
            id: 'p4',
            name: 'Green Flush Push Button',
            category: 'Push Buttons',
            image: 'https://media.enrgtech.co.uk/medium/4c4ea529bc75de27436fd5021a2f49cef68ba420.jpg',
            price: '180',
            description: 'Flush-type green push button, 22mm panel mount. NO contact, rated 5A 240V AC. For start/ON operations.',
            stock: 180
        },
        {
            id: 'p5',
            name: 'AC Contactor 40A 3-Pole',
            category: 'Contactors',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=LC1D40AM7_Image&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '1,200',
            description: 'Heavy-duty AC contactor rated 40A, 3-pole, 230V coil. Contactors for motor starting and industrial switching applications.',
            stock: 60
        },
        {
            id: 'p6',
            name: 'Mini Contactor 12A',
            category: 'Contactors',
            image: 'https://images.salsify.com/image/upload/s--UNyhznSy--/e_trim/w_290,h_290,c_pad/bo_5px_solid_white/03213a5bf88229a5b0bb702b140b5a155490ddb3.jpg',
            price: '650',
            description: 'Compact mini contactor, 12A rated, 24V DC coil. Perfect for control panels and space-constrained installations.',
            stock: 90
        },
        {
            id: 'p7',
            name: 'Overload Relay 0.1-0.16A',
            category: 'Relays',
            image: 'https://www.mcg-products.ca/media/catalog/product/m/t/mtr2-m0.14a.jpg',
            price: '480',
            description: 'Thermal overload relay, current range 0.1-0.16A. Motor protection with adjustable current setting and trip indicator.',
            stock: 75
        },
        {
            id: 'p8',
            name: 'Timer Relay ON-Delay',
            category: 'Relays',
            image: 'https://www.ato.com/image/catalog/digital-timer-relay/digital-timer-relay-8-pin.jpg',
            price: '350',
            description: 'Digital timer relay with ON-delay function. Adjustable time range 0-999s, 8-pin socket mount, 230V AC supply.',
            stock: 100
        },
        {
            id: 'p9',
            name: 'FR Cable 4 Core 2.5 sq.mm',
            category: 'Cables',
            image: 'https://www.lapp.com/media/catalog/product/o/e/oelflex_100_i_cy_fr-lsh_4_g_2_5_gy_380640415.jpg',
            price: '180/m',
            description: 'Flexible 4-core industrial cable, 2.5 sq.mm, FR-LSH rated. Suitable for control wiring and power distribution in panels.',
            stock: 5000
        },
        {
            id: 'p10',
            name: 'HRFR Cable 3 Core 16 sq.mm',
            category: 'Cables',
            image: 'https://www.lapp.com/media/catalog/product/o/e/oelflex_power_lv_hr_frls_ssa_3x16.jpg',
            price: '420/m',
            description: 'Heat resistant flame retardant power cable, 3 core, 16 sq.mm. For heavy-duty industrial power connections.',
            stock: 2000
        },
        {
            id: 'p11',
            name: 'APN Panel Board 8-Way',
            category: 'Panels',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=A9HSND08Z_Image&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '6,800',
            description: '8-way APN distribution board, metal enclosure, IP55 rated. Pre-drilled for MCB mounting with bus-bar.',
            stock: 25
        },
        {
            id: 'p12',
            name: 'PF Panel Board 12-Way',
            category: 'Panels',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=MG6C6_image&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '11,500',
            description: '12-way power factor panel board with enclosure. Includes capacitor duty contactor mounts and ventilation.',
            stock: 15
        },
        {
            id: 'p13',
            name: 'Modular Switch 6A',
            category: 'Switches',
            image: 'https://www.legrand.in/media/catalog/product/S/W/SW_6A_1W1MOD_WH_1.png',
            price: '95',
            description: '6A single-pole modular switch, white finish. ISI marked, suitable for residential and commercial modular boards.',
            stock: 500
        },
        {
            id: 'p14',
            name: 'Changeover Switch 63A',
            category: 'Switches',
            image: 'https://download.schneider-electric.com/files?p_Doc_Ref=A9SCO463_Image&p_File_Type=rendition_369_jpg&default_image=DefaultProductImage.png',
            price: '2,200',
            description: 'Manual changeover switch, 63A, 4-pole. For mains-to-generator transfer with center-off position.',
            stock: 30
        },
        {
            id: 'p15',
            name: 'Step-Down Transformer 10KVA',
            category: 'Transformers',
            image: 'https://autoproducts.co.za/wp-content/uploads/2025/10/transformer-oil-cooled-10-kva.jpg',
            price: '28,000',
            description: 'Oil-cooled step-down transformer, 10KVA, 415V/230V. Copper winding, suitable for industrial and commercial use.',
            stock: 8
        },
        {
            id: 'p16',
            name: 'Control Transformer 1KVA',
            category: 'Transformers',
            image: 'https://electrogear.co.uk/wp-content/uploads/2024/11/control-circuit-transformer-1kva.jpg',
            price: '3,500',
            description: 'Dry-type control transformer, 1KVA, 415V/110V. For panel control circuits and automation systems.',
            stock: 20
        }
    ];

    /* ==================== SEED DEFAULT DATA ==================== */
    function seedDefaultProducts() {
        const existing = localStorage.getItem('voltago_products');
        const data = existing ? JSON.parse(existing) : [];
        /* Re-seed if empty or if first product has no image (upgrade from old version) */
        if (data.length === 0 || (data[0] && !data[0].image)) {
            localStorage.setItem('voltago_products', JSON.stringify(defaultProducts));
        }
    }

    seedDefaultProducts();

    /* ==================== DOM ELEMENTS ==================== */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const productsGrid = document.getElementById('productsGrid');
    const productsEmpty = document.getElementById('productsEmpty');
    const productSearch = document.getElementById('productSearch');
    const filterButtons = document.getElementById('filterButtons');
    const backToTop = document.getElementById('backToTop');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const productModal = document.getElementById('productModal');
    const modalClose = document.getElementById('modalClose');

    let currentCategory = 'all';
    let currentTestimonial = 0;

    /* ==================== NAVBAR SCROLL ==================== */
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    /* ==================== HAMBURGER MENU ==================== */
    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinkItems.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* ==================== ACTIVE NAV LINK ON SCROLL ==================== */
    function updateActiveNavLink() {
        var sections = document.querySelectorAll('section[id]');
        var scrollY = window.scrollY + 120;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinkItems.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    /* ==================== BACK TO TOP ==================== */
    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ==================== STAT COUNTER ANIMATION ==================== */
    function animateCounters() {
        var statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(function (stat) {
            var target = parseInt(stat.getAttribute('data-target'));
            var current = 0;
            var increment = target / 60;
            var timer = setInterval(function () {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current).toLocaleString();
            }, 30);
        });
    }

    /* ==================== SCROLL REVEAL ANIMATIONS ==================== */
    function setupScrollReveal() {
        var revealElements = document.querySelectorAll(
            '.section-header, .about-content, .about-stats, .stat-card, ' +
            '.service-card, .why-card, .product-card, .contact-form-wrap, ' +
            '.contact-info, .info-card'
        );

        revealElements.forEach(function (el) {
            el.classList.add('reveal');
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* Counter observer */
    var aboutSection = document.getElementById('about');
    var counterObserved = false;
    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !counterObserved) {
                counterObserved = true;
                animateCounters();
            }
        });
    }, { threshold: 0.3 });
    counterObserver.observe(aboutSection);

    /* ==================== PRODUCTS ==================== */
    function getProducts() {
        var data = localStorage.getItem('voltago_products');
        return data ? JSON.parse(data) : [];
    }

    function getProductIcon(category) {
        var icons = {
            'Breakers': 'fas fa-plug-circle-bolt',
            'Push Buttons': 'fas fa-button',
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

    function renderProducts(products) {
        productsGrid.innerHTML = '';

        if (products.length === 0) {
            productsEmpty.style.display = 'block';
            return;
        }

        productsEmpty.style.display = 'none';

        products.forEach(function (product) {
            var card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-id', product.id);

            var imageHTML = '';
            if (product.image && product.image.trim() !== '' && product.image !== '}') {
                imageHTML = '<img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';"><div class="product-image-placeholder" style="display:none;"><i class="' + getProductIcon(product.category) + '"></i><span>' + escapeHTML(product.category) + '</span></div>';
            } else {
                imageHTML =
                    '<div class="product-image-placeholder">' +
                    '<i class="' + getProductIcon(product.category) + '"></i>' +
                    '<span>' + escapeHTML(product.category) + '</span>' +
                    '</div>';
            }

            var stockLabel = product.stock > 0
                ? '<span class="product-badge">In Stock</span>'
                : '<span class="product-badge" style="background:var(--danger);color:white;">Out of Stock</span>';

            var priceHTML = product.price
                ? '<div class="product-price"><span class="currency">₹</span>' + escapeHTML(product.price) + '</div>'
                : '';

            card.innerHTML =
                '<div class="product-image">' +
                    imageHTML +
                    stockLabel +
                '</div>' +
                '<div class="product-info">' +
                    '<div class="product-category">' + escapeHTML(product.category) + '</div>' +
                    '<h3 class="product-name">' + escapeHTML(product.name) + '</h3>' +
                    '<p class="product-spec">' + escapeHTML(product.description) + '</p>' +
                    '<div class="product-footer">' +
                        priceHTML +
                        '<button class="product-btn" data-id="' + product.id + '">' +
                            'Inquiry <i class="fas fa-arrow-right"></i>' +
                        '</button>' +
                    '</div>' +
                '</div>';

            productsGrid.appendChild(card);
        });

        /* Attach click handlers to product cards */
        document.querySelectorAll('.product-btn').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                var id = this.getAttribute('data-id');
                openProductModal(id);
            });
        });

        document.querySelectorAll('.product-card').forEach(function (card) {
            card.addEventListener('click', function () {
                var id = this.getAttribute('data-id');
                openProductModal(id);
            });
        });
    }

    function filterProducts() {
        var searchTerm = productSearch.value.toLowerCase().trim();
        var products = getProducts();

        var filtered = products.filter(function (product) {
            var matchCategory = currentCategory === 'all' || product.category === currentCategory;
            var matchSearch = !searchTerm ||
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm);
            return matchCategory && matchSearch;
        });

        renderProducts(filtered);
    }

    /* Filter button clicks */
    filterButtons.addEventListener('click', function (e) {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelectorAll('.filter-btn').forEach(function (btn) {
                btn.classList.remove('active');
            });
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            filterProducts();
        }
    });

    /* Search input */
    productSearch.addEventListener('input', filterProducts);

    /* ==================== PRODUCT MODAL ==================== */
    var currentModalProduct = null;

    function openProductModal(id) {
        var products = getProducts();
        var product = products.find(function (p) { return p.id === id; });
        if (!product) return;

        currentModalProduct = product;

        document.getElementById('modalName').textContent = product.name;
        document.getElementById('modalCategory').textContent = product.category;
        document.getElementById('modalDesc').textContent = product.description;

        var priceEl = document.getElementById('modalPrice');
        priceEl.textContent = product.price ? '\u20B9' + product.price : 'Price on request';

        var stockEl = document.getElementById('modalStock');
        if (product.stock > 0) {
            stockEl.className = 'modal-stock in-stock';
            stockEl.innerHTML = '<i class="fas fa-check-circle"></i> In Stock (' + product.stock + ')';
        } else {
            stockEl.className = 'modal-stock out-of-stock';
            stockEl.innerHTML = '<i class="fas fa-times-circle"></i> Out of Stock';
        }

        /* Reset quantity */
        document.getElementById('modalQty').value = 1;

        /* Enable/disable order button based on stock */
        document.getElementById('modalOrderNow').disabled = product.stock <= 0;
        document.getElementById('modalOrderNow').style.opacity = product.stock <= 0 ? '0.5' : '1';

            var imageEl = document.getElementById('modalImage');
            var modalImageWrap = document.querySelector('.modal-image');
            var existingPlaceholder = modalImageWrap.querySelector('.product-image-placeholder');
            if (existingPlaceholder) existingPlaceholder.remove();
            if (product.image && product.image.trim() !== '' && product.image !== '}') {
                imageEl.src = product.image;
                imageEl.alt = product.name;
                imageEl.style.display = 'block';
                imageEl.onerror = function() {
                    this.style.display = 'none';
                    var ph = document.createElement('div');
                    ph.className = 'product-image-placeholder';
                    ph.innerHTML = '<i class="' + getProductIcon(product.category) + '" style="font-size:4rem;color:var(--gray-300);"></i>';
                    modalImageWrap.appendChild(ph);
                };
            } else {
                imageEl.style.display = 'none';
                if (!modalImageWrap.querySelector('.product-image-placeholder')) {
                    var placeholder = document.createElement('div');
                    placeholder.className = 'product-image-placeholder';
                    placeholder.innerHTML = '<i class="' + getProductIcon(product.category) + '" style="font-size:4rem;color:var(--gray-300);"></i>';
                    modalImageWrap.appendChild(placeholder);
                }
            }

        document.getElementById('modalInquiry').href = '#contact';

        productModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeProductModal() {
        productModal.classList.remove('active');
        document.body.style.overflow = '';
        currentModalProduct = null;
    }

    modalClose.addEventListener('click', closeProductModal);
    productModal.addEventListener('click', function (e) {
        if (e.target === productModal) closeProductModal();
    });

    /* Quantity controls */
    document.getElementById('qtyMinus').addEventListener('click', function () {
        var qty = document.getElementById('modalQty');
        if (parseInt(qty.value) > 1) qty.value = parseInt(qty.value) - 1;
    });
    document.getElementById('qtyPlus').addEventListener('click', function () {
        var qty = document.getElementById('modalQty');
        if (parseInt(qty.value) < 9999) qty.value = parseInt(qty.value) + 1;
    });

    /* Order Now button */
    document.getElementById('modalOrderNow').addEventListener('click', function () {
        if (!currentModalProduct || currentModalProduct.stock <= 0) return;
        var qty = parseInt(document.getElementById('modalQty').value) || 1;
        openOrderModal(currentModalProduct, qty);
        closeProductModal();
    });

    /* ==================== ORDER MODAL ==================== */
    var orderModal = document.getElementById('orderModal');
    var orderForm = document.getElementById('orderForm');

    function openOrderModal(product, qty) {
        document.getElementById('orderProductId').value = product.id;
        document.getElementById('orderProductName').value = product.name;
        document.getElementById('orderProductPrice').value = product.price || '';
        document.getElementById('orderQty').value = qty;

        /* Product info */
        var infoHTML = '<div style="display:flex;align-items:center;gap:12px;">';
        if (product.image && product.image.trim() !== '' && product.image !== '}') {
            infoHTML += '<img src="' + escapeHTML(product.image) + '" alt="" style="width:60px;height:60px;border-radius:8px;object-fit:cover;">';
        } else {
            infoHTML += '<div style="width:60px;height:60px;border-radius:8px;background:var(--gray-100);display:flex;align-items:center;justify-content:center;"><i class="' + getProductIcon(product.category) + '" style="color:var(--gray-400);"></i></div>';
        }
        infoHTML += '<div class="order-pi-details"><h4>' + escapeHTML(product.name) + '</h4><p>' + escapeHTML(product.category) + ' | Qty: ' + qty + '</p></div>';
        infoHTML += '</div>';
        document.getElementById('orderProductInfo').innerHTML = infoHTML;

        /* Summary */
        var priceNum = product.price ? parseFloat(product.price.replace(/,/g, '')) : 0;
        var total = priceNum * qty;
        var summaryHTML = '';
        summaryHTML += '<div class="order-summary-row"><span>Unit Price</span><span>' + (priceNum > 0 ? '\u20B9' + product.price : 'On request') + '</span></div>';
        summaryHTML += '<div class="order-summary-row"><span>Quantity</span><span>' + qty + '</span></div>';
        if (priceNum > 0) {
            summaryHTML += '<div class="order-summary-row total"><span>Total</span><span>\u20B9' + total.toLocaleString('en-IN') + '</span></div>';
        }
        document.getElementById('orderSummary').innerHTML = summaryHTML;

        /* Reset form */
        orderForm.reset();
        document.getElementById('orderSuccess').style.display = 'none';
        orderForm.style.display = 'block';

        orderModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeOrderModal() {
        orderModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.getElementById('orderModalClose').addEventListener('click', closeOrderModal);
    orderModal.addEventListener('click', function (e) {
        if (e.target === orderModal) closeOrderModal();
    });
    document.getElementById('orderSuccessClose').addEventListener('click', function () {
        closeOrderModal();
    });

    /* Submit order */
    orderForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var orderId = 'ORD-' + Date.now().toString(36).toUpperCase();
        var order = {
            id: orderId,
            productId: document.getElementById('orderProductId').value,
            productName: document.getElementById('orderProductName').value,
            productPrice: document.getElementById('orderProductPrice').value,
            quantity: parseInt(document.getElementById('orderQty').value) || 1,
            customerName: document.getElementById('orderName').value.trim(),
            phone: document.getElementById('orderPhone').value.trim(),
            email: document.getElementById('orderEmail').value.trim(),
            address: document.getElementById('orderAddress').value.trim(),
            note: document.getElementById('orderNote').value.trim(),
            date: new Date().toISOString(),
            status: 'pending'
        };

        var orders = JSON.parse(localStorage.getItem('voltago_orders') || '[]');
        orders.unshift(order);
        localStorage.setItem('voltago_orders', JSON.stringify(orders));

        /* Show success */
        orderForm.style.display = 'none';
        document.getElementById('orderSuccess').style.display = 'block';
        document.getElementById('orderIdDisplay').textContent = 'Order ID: ' + orderId;

        updateCartCount();
    });

    /* ==================== TESTIMONIAL CAROUSEL ==================== */
    var testimonialTrack = document.getElementById('testimonialTrack');
    var prevBtn = document.getElementById('prevTestimonial');
    var nextBtn = document.getElementById('nextTestimonial');
    var dotsContainer = document.getElementById('testimonialDots');
    var totalTestimonials = document.querySelectorAll('.testimonial-card').length;

    /* Create dots */
    for (var i = 0; i < totalTestimonials; i++) {
        var dot = document.createElement('button');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('data-index', i);
        dotsContainer.appendChild(dot);
    }

    var dots = document.querySelectorAll('.testimonial-dot');

    function updateTestimonial(index) {
        currentTestimonial = index;
        testimonialTrack.style.transform = 'translateX(-' + (index * 100) + '%)';
        dots.forEach(function (d, i) {
            d.classList.toggle('active', i === index);
        });
    }

    nextBtn.addEventListener('click', function () {
        var next = (currentTestimonial + 1) % totalTestimonials;
        updateTestimonial(next);
    });

    prevBtn.addEventListener('click', function () {
        var prev = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
        updateTestimonial(prev);
    });

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            updateTestimonial(parseInt(this.getAttribute('data-index')));
        });
    });

    /* Auto-slide */
    setInterval(function () {
        var next = (currentTestimonial + 1) % totalTestimonials;
        updateTestimonial(next);
    }, 6000);

    /* ==================== CONTACT FORM ==================== */
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = document.getElementById('contactName').value.trim();
        var phone = document.getElementById('contactPhone').value.trim();
        var email = document.getElementById('contactEmail').value.trim();
        var subject = document.getElementById('contactSubject').value;
        var message = document.getElementById('contactMessage').value.trim();

        if (!name || !phone || !message) {
            alert('Please fill in all required fields.');
            return;
        }

        var inquiry = {
            id: 'inq_' + Date.now(),
            name: name,
            phone: phone,
            email: email,
            subject: subject,
            message: message,
            date: new Date().toISOString(),
            status: 'new'
        };

        var inquiries = JSON.parse(localStorage.getItem('voltago_inquiries') || '[]');
        inquiries.unshift(inquiry);
        localStorage.setItem('voltago_inquiries', JSON.stringify(inquiries));

        contactForm.reset();
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';

        setTimeout(function () {
            formSuccess.style.display = 'none';
            contactForm.style.display = 'block';
        }, 5000);
    });

    /* ==================== HELPERS ==================== */
    function escapeHTML(str) {
        if (!str) return '';
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /* ==================== HERO BACKGROUND ==================== */
    var defaultHeroBg = 'https://images.unsplash.com/photo-1780034766295-43db0f2a0fb7?w=1920&q=80';

    function loadHeroBackground() {
        var heroBg = document.getElementById('heroBgImage');
        var savedBg = localStorage.getItem('voltago_hero_bg');
        var bgUrl = savedBg || defaultHeroBg;
        heroBg.style.backgroundImage = 'url(' + bgUrl + ')';
    }

    /* ==================== CART COUNT ==================== */
    function updateCartCount() {
        var orders = JSON.parse(localStorage.getItem('voltago_orders') || '[]');
        var countEl = document.getElementById('cartCount');
        if (countEl) countEl.textContent = orders.length;
    }

    /* ==================== INIT ==================== */
    loadHeroBackground();
    renderProducts(getProducts());
    setupScrollReveal();
    updateCartCount();

    /* ==================== KEYBOARD - ESC to close modal ==================== */
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeProductModal();
            closeOrderModal();
        }
    });

});
