/* =========================================================
   1. SMOOTH SCROLLING & MOBILE NAVIGATION
   ========================================================= */
const navbar = document.getElementById("navbar");
const mobileMenu = document.getElementById("myLinks");
const menuBtn = document.getElementById("navToggleBtn");
const menuIcon = menuBtn ? menuBtn.querySelector("i") : null;

function setMobileMenu(forceState) {
    if (!mobileMenu) return;

    const isOpen =
        typeof forceState === "boolean"
            ? mobileMenu.classList.toggle("open", forceState)
            : mobileMenu.classList.toggle("open");

    if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    }
    if (menuIcon) {
        menuIcon.classList.toggle("fa-bars", !isOpen);
        menuIcon.classList.toggle("fa-times", isOpen);
    }
}

menuBtn?.addEventListener("click", () => setMobileMenu());

document
    .querySelectorAll('#myLinks a[href^="#"], .hero-buttons a[href^="#"], .logo[href^="#"], .nav-book-btn[href^="#"]')
    .forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            event.preventDefault();
            const navHeight = navbar ? navbar.getBoundingClientRect().height : 70;
            const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navHeight + 2;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: "smooth"
            });

            setMobileMenu(false);
        });
    });

document.addEventListener("click", (event) => {
    if (mobileMenu?.classList.contains("open") && !event.target.closest("#navbar")) {
        setMobileMenu(false);
    }
});

/* =========================================================
   2. MENU DATA (5+ ITEMS PER HEADING) & DYNAMIC RENDERING
   ========================================================= */
const SPECIAL_MENUS = [
    {
        heading: "Signature Chef Specials",
        items: [
            {
                id: "royal-butter-chicken",
                name: "Royal Butter Chicken",
                diet: "Non-Veg",
                category: "Signature Main",
                price: 369,
                spice: "Mild–Medium",
                prep: "20 mins",
                ingredients: "Char-grilled chicken, ripe tomatoes, cashew cream, kasuri methi, ghee",
                image: "images/butter-chicken.webp",
                alt: "Velvety butter chicken curry served in a bowl",
                desc: "Tandoor-charred chicken simmered in a rich, velvety tomato-cashew gravy finished with butter and dried fenugreek."
            },
            {
                id: "chargrilled-paneer-tikka",
                name: "Chargrilled Paneer Tikka",
                diet: "Veg",
                category: "Signature Starter",
                price: 269,
                spice: "Medium",
                prep: "18 mins",
                ingredients: "Fresh malai paneer, hung yogurt, Kashmiri chili, bell peppers, chaat masala",
                image: "images/paneer-tikka.webp",
                alt: "Skewered grilled paneer tikka with charred spices",
                desc: "Thick cubes of cottage cheese marinated in spiced yogurt and roasted over glowing charcoal for a smoky bite."
            },
            {
                id: "awadhi-saffron-biryani",
                name: "Awadhi Saffron Biryani",
                diet: "Non-Veg",
                category: "Signature Rice",
                price: 349,
                spice: "Medium",
                prep: "25 mins",
                ingredients: "Aged basmati rice, saffron strands, caramelized onions, mint, whole spices",
                image: "images/saffron-biryani.webp",
                alt: "Aromatic saffron biryani rice served in a traditional pot",
                desc: "Fragrant long-grain basmati rice layered with spiced meat, saffron milk, and crispy birista slow-cooked on dum."
            },
            {
                id: "kesar-gulab-jamun",
                name: "Kesar Gulab Jamun",
                diet: "Veg",
                category: "Signature Dessert",
                price: 139,
                spice: "Sweet",
                prep: "10 mins",
                ingredients: "Khoya milk solids, green cardamom, saffron threads, rose syrup, pistachios",
                image: "images/gulab-jamun.webp",
                alt: "Warm golden gulab jamun soaked in saffron syrup",
                desc: "Soft golden milk dumplings steeped in warm cardamom-saffron syrup and topped with crushed pistachios."
            },
            {
                id: "smoked-tandoori-platter",
                name: "Smoked Tandoori Platter",
                diet: "Non-Veg",
                category: "Signature Grill",
                price: 459,
                spice: "Medium–Spicy",
                prep: "22 mins",
                ingredients: "Tandoori chicken tikka, malai kebab, spiced paneer, mint chutney, pickled onions",
                image: "images/tandoori-platter.webp",
                alt: "Assorted tandoori platter with grilled skewers and chutney",
                desc: "Chef-selected charcoal-roasted platter served piping hot with house mint chutney and onion rings."
            }
        ]
    }
];

const FULL_MENU_DATA = {
    Veg: [
        {
            heading: "Vegetarian Starters & Breads",
            items: [
                {
                    id: "garlic-butter-naan",
                    name: "Garlic Butter Naan",
                    diet: "Veg",
                    category: "Tandoori Breads",
                    price: 75,
                    spice: "Mild",
                    prep: "10 mins",
                    ingredients: "Refined flour, roasted garlic, fresh coriander, melted butter",
                    image: "images/garlic-naan.webp",
                    alt: "Garlic butter naan bread on a wooden board",
                    desc: "Hand-stretched leavened flatbread baked crisp in the tandoor and brushed with garlic herb butter."
                },
                {
                    id: "paneer-pasanda-classic",
                    name: "Paneer Pasanda",
                    diet: "Veg",
                    category: "Vegetarian Main",
                    price: 389,
                    spice: "Mild",
                    prep: "20 mins",
                    ingredients: "Stuffed paneer slices, almond-khoya filling, cashew gravy, cream",
                    image: "images/paneer-pasanda.webp",
                    alt: "Stuffed paneer pasanda in creamy gravy",
                    desc: "Delicate paneer sandwiches stuffed with nuts and khoya, simmered in a smooth, mildly sweet cashew gravy."
                },
                {
                    id: "crispy-hara-bhara-kebab",
                    name: "Hara Bhara Kebab",
                    diet: "Veg",
                    category: "Vegetarian Starter",
                    price: 219,
                    spice: "Mild–Medium",
                    prep: "15 mins",
                    ingredients: "Spinach, green peas, potatoes, roasted cumin, chaat masala",
                    image: "images/hara-bhara-kebab.webp",
                    alt: "Pan-seared green hara bhara kebabs with chutney",
                    desc: "Vibrant green patties of spinach, peas, and herbs pan-seared until crisp outside and tender inside."
                },
                {
                    id: "lachha-paratha",
                    name: "Flaky Lachha Paratha",
                    diet: "Veg",
                    category: "Tandoori Breads",
                    price: 69,
                    spice: "Mild",
                    prep: "10 mins",
                    ingredients: "Whole wheat flour, ghee layers, ajwain, salt",
                    image: "images/lachha-paratha.webp",
                    alt: "Layered flaky lachha paratha on a plate",
                    desc: "Multi-layered whole-wheat flatbread rolled with ghee and baked golden for rich flaky tiers."
                },
                {
                    id: "dal-makhani-slow",
                    name: "Slow-Cooked Dal Makhani",
                    diet: "Veg",
                    category: "Vegetarian Main",
                    price: 299,
                    spice: "Mild",
                    prep: "20 mins",
                    ingredients: "Whole black urad lentils, kidney beans, slow-simmered tomatoes, butter, cream",
                    image: "images/dal-makhani.webp",
                    alt: "Creamy black dal makhani garnished with cream",
                    desc: "Overnight-soaked black lentils simmered gently for hours with butter, cream, and aromatic spices."
                }
            ]
        },
        {
            heading: "Beverages & Desserts",
            items: [
                {
                    id: "spiced-masala-chai",
                    name: "Spiced Masala Chai",
                    diet: "Veg",
                    category: "Hot Beverages",
                    price: 49,
                    spice: "Warm & Aromatic",
                    prep: "8 mins",
                    ingredients: "Assam tea leaves, whole milk, crushed ginger, cardamom, cinnamon",
                    image: "images/masala-chai.webp",
                    alt: "Hot spiced masala chai in a cup with whole spices",
                    desc: "Strong tea brewed slowly with whole spices and fresh ginger for a comforting, aromatic finish."
                },
                {
                    id: "shahi-gulab-jamun",
                    name: "Shahi Gulab Jamun (2 pcs)",
                    diet: "Veg",
                    category: "Desserts",
                    price: 119,
                    spice: "Sweet",
                    prep: "8 mins",
                    ingredients: "Khoya, cardamom, rose water, sugar syrup",
                    image: "images/gulab-jamun.webp",
                    alt: "Sweet gulab jamun dessert",
                    desc: "Classic warm Indian sweet served syrupy and tender."
                },
                {
                    id: "mango-kesar-lassi",
                    name: "Mango Kesar Lassi",
                    diet: "Veg",
                    category: "Cold Beverages",
                    price: 129,
                    spice: "Sweet & Chilled",
                    prep: "6 mins",
                    ingredients: "Alphonso mango pulp, thick curd, saffron strands, cardamom",
                    image: "images/mango-lassi.webp",
                    alt: "Chilled mango saffron lassi in a tall glass",
                    desc: "Chilled yogurt blended with ripe mango pulp and a hint of saffron for a refreshing sip."
                },
                {
                    id: "badam-pista-kulfi",
                    name: "Badam Pista Kulfi",
                    diet: "Veg",
                    category: "Frozen Desserts",
                    price: 149,
                    spice: "Sweet",
                    prep: "5 mins",
                    ingredients: "Reduced milk rabri, sliced almonds, pistachios, cardamom",
                    image: "images/badam-kulfi.webp",
                    alt: "Traditional almond and pistachio kulfi dessert",
                    desc: "Dense, slow-reduced Indian ice cream studded with toasted almonds and green pistachios."
                },
                {
                    id: "mint-jaljeera-cooler",
                    name: "Mint Jaljeera Cooler",
                    diet: "Veg",
                    category: "Cold Beverages",
                    price: 89,
                    spice: "Tangy & Refreshing",
                    prep: "5 mins",
                    ingredients: "Fresh mint leaves, roasted cumin, tamarind, black salt, lemon",
                    image: "images/jaljeera-cooler.webp",
                    alt: "Chilled spiced mint jaljeera drink with lemon",
                    desc: "Crisp, tangy digestive cooler infused with roasted cumin, fresh mint, and zesty citrus."
                }
            ]
        }
    ],
    "Non-Veg": [
        {
            heading: "Non-Vegetarian Mains & Rice",
            items: [
                {
                    id: "murgh-makhani-bowl",
                    name: "Murgh Makhani",
                    diet: "Non-Veg",
                    category: "Non-Veg Main",
                    price: 359,
                    spice: "Mild–Medium",
                    prep: "20 mins",
                    ingredients: "Boneless chicken, tomato puree, butter, fresh cream, garam masala",
                    image: "images/murgh-makhani.webp",
                    alt: "Creamy murgh makhani curry bowl",
                    desc: "Succulent tandoori chicken folded into a silky, balanced tomato and butter gravy."
                },
                {
                    id: "royal-dum-biryani",
                    name: "Royal Dum Biryani",
                    diet: "Non-Veg",
                    category: "Rice & Biryani",
                    price: 339,
                    spice: "Medium",
                    prep: "25 mins",
                    ingredients: "Basmati rice, spiced chicken, saffron, mint, fried onions",
                    image: "images/dum-biryani.webp",
                    alt: "Saffron chicken biryani pot",
                    desc: "Aromatic rice and spiced chicken steamed together under seal for deep, layered flavor."
                },
                {
                    id: "chicken-seekh-kebab",
                    name: "Charcoal Chicken Seekh Kebab",
                    diet: "Non-Veg",
                    category: "Non-Veg Starter",
                    price: 299,
                    spice: "Medium–Spicy",
                    prep: "18 mins",
                    ingredients: "Minced chicken, coriander, green chilies, garam masala, ginger-garlic",
                    image: "images/chicken-seekh-kebab.webp",
                    alt: "Skewered spiced chicken seekh kebabs",
                    desc: "Juicy minced-chicken skewers seasoned with herbs and roasted over live charcoal."
                },
                {
                    id: "mutton-rogan-josh",
                    name: "Kashmiri Mutton Rogan Josh",
                    diet: "Non-Veg",
                    category: "Non-Veg Main",
                    price: 449,
                    spice: "Medium",
                    prep: "28 mins",
                    ingredients: "Tender mutton cuts, Kashmiri red chili, fennel powder, dry ginger, yogurt",
                    image: "images/mutton-rogan-josh.webp",
                    alt: "Rich red mutton rogan josh curry in a bowl",
                    desc: "Tender cuts of mutton braised in an aromatic, spice-forward gravy with warm fennel and chili notes."
                },
                {
                    id: "jeera-saffron-fish-tikka",
                    name: "Jeera & Saffron Fish Tikka",
                    diet: "Non-Veg",
                    category: "Seafood & Mains",
                    price: 349,
                    spice: "Mild",
                    prep: "15 mins",
                    ingredients: "Boneless fish fillets, roasted cumin seeds, saffron, ghee, fresh coriander, mild yogurt marinade",
                    image: "images/jeera-saffron-fish.webp",
                    alt: "Pan-seared fish fillets glazed with cumin, saffron, and ghee",
                    desc: "Tender boneless fish seared in ghee with roasted cumin, saffron threads, and coriander—mild, aromatic, and made to pair with pulao."
                }

            ]
        }
    ]
};

const ALL_MENU_ITEMS = [
    ...SPECIAL_MENUS.flatMap((g) => g.items),
    ...Object.values(FULL_MENU_DATA).flatMap((cats) => cats.flatMap((c) => c.items))
];

function formatINR(amount) {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function getItemById(id) {
    return ALL_MENU_ITEMS.find((item) => item.id === id) || null;
}

function createDishCard(item) {
    const article = document.createElement("article");
    article.className = "card reveal-on-scroll";
    article.dataset.id = item.id;
    article.dataset.diet = item.diet;
    article.dataset.search = `${item.name} ${item.category} ${item.ingredients} ${item.desc}`.toLowerCase();

    article.innerHTML = `
        <div class="card-img-wrapper">
            <img src="${item.image}" alt="${item.alt}" data-lightbox-item="${item.id}" style="cursor: zoom-in;" loading="lazy" decoding="async" width="480" height="330">
        </div>
        <div class="card-body">
            <h3>${item.name}</h3>
            <p class="card-desc">${item.desc}</p>
            <p class="card-price"><span class="sr-only">Price: </span>${formatINR(item.price)}</p>
            <div class="card-actions" data-cart-slot="${item.id}"></div>
            <button type="button" class="view-details-btn" data-view-details="${item.id}">View Details</button>
        </div>
    `;
    return article;
}

function renderMenus() {
    const specialRoot = document.getElementById("special-menu-containers");
    if (specialRoot) {
        specialRoot.innerHTML = "";
        SPECIAL_MENUS.forEach((group) => {
            const wrapper = document.createElement("div");
            wrapper.className = "special-container";

            const heading = document.createElement("h2");
            heading.className = "title";
            heading.textContent = group.heading;

            const grid = document.createElement("div");
            grid.className = "cards-grid";
            group.items.forEach((item) => grid.appendChild(createDishCard(item)));

            wrapper.append(heading, grid);
            specialRoot.appendChild(wrapper);
        });
    }

    Object.entries(FULL_MENU_DATA).forEach(([containerId, categories]) => {
        const root = document.getElementById(containerId);
        if (!root) return;
        root.innerHTML = "";

        categories.forEach((cat) => {
            const catDiv = document.createElement("div");
            catDiv.className = "menu-category";

            const heading = document.createElement("h2");
            heading.className = "title";
            heading.textContent = cat.heading;

            const grid = document.createElement("div");
            grid.className = "cards-grid";
            cat.items.forEach((item) => grid.appendChild(createDishCard(item)));

            catDiv.append(heading, grid);
            root.appendChild(catDiv);
        });
    });
}

/* =========================================================
   3. TESTIMONIALS DATA & DYNAMIC RENDERING
   ========================================================= */
const TESTIMONIALS_DATA = [
    {
        rating: 5,
        quote: "Amazing food and beautiful ambience. Highly recommended!",
        author: "Paras"
    },
    {
        rating: 5,
        quote: "The food at Spice Garden is absolutely amazing! The flavors are authentic and the service is top-notch. Highly recommend!",
        author: "Pratigya"
    },
    {
        rating: 5,
        quote: "Best restaurant in the city. Loved the signature dishes!",
        author: "Priyam"
    },
    {
        rating: 5,
        quote: "I had a wonderful dining experience at Spice Garden. The ambiance is cozy and the staff is very friendly. Will definitely come back!",
        author: "Vansh"
    },
    {
        rating: 5,
        quote: "Spice Garden offers a fantastic variety of dishes. The butter chicken is my favorite! Great value for money.",
        author: "Saiyam"
    },
    {
        rating: 5,
        quote: "Perfect place for family dinner.",
        author: "Gungun"
    }
];

function renderTestimonials() {
    const grid = document.querySelector("#testimonials .cards-grid");
    if (!grid) return;

    grid.innerHTML = "";
    TESTIMONIALS_DATA.forEach((entry) => {
        const stars = "⭐".repeat(Math.max(1, Math.min(5, Number(entry.rating) || 5)));
        const article = document.createElement("article");
        article.className = "card testimonial-card reveal-on-scroll";
        article.innerHTML = `
            <div class="card-body">
                <div class="rating-stars" role="img" aria-label="Rated ${entry.rating} out of 5 stars">${stars}</div>
                <blockquote class="card-desc">
                    <p>“${entry.quote}”</p>
                </blockquote>
                <p class="reviewer-name">— ${entry.author}</p>
            </div>
        `;
        grid.appendChild(article);
    });
}

/* =========================================================
   4. ITEM DETAILS MODAL (OUTSIDE CLICK CLOSE + IMAGE ZOOM)
   ========================================================= */
const itemDetailsBackdrop = document.getElementById("itemDetailsBackdrop");
const itemDetailsModal = document.getElementById("itemDetailsModal");
const itemDetailsCard = itemDetailsModal?.querySelector(".item-modal-card");
const closeDetailsBtn = document.getElementById("closeDetailsBtn");
const detailModalImg = document.getElementById("detailModalImg");
let activeDetailItemId = null;

function renderCartControlHTML(item) {
    const inCart = cart.find((entry) => entry.id === item.id);
    if (inCart) {
        return `
            <div class="qty-control" aria-label="Quantity for ${item.name}">
                <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity of ${item.name}">-</button>
                <span>${inCart.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
        `;
    }
    return `
        <button type="button" class="add-to-cart-btn" data-add-id="${item.id}">
            Add to Cart — ${formatINR(item.price)}
        </button>
    `;
}

function openItemDetails(id) {
    const item = getItemById(id);
    if (!item || !itemDetailsModal || !itemDetailsBackdrop) return;

    activeDetailItemId = id;
    if (detailModalImg) {
        detailModalImg.src = item.image;
        detailModalImg.alt = item.alt;
        detailModalImg.style.cursor = "zoom-in";
    }
    document.getElementById("detailModalBadge").textContent = item.diet;
    document.getElementById("detailModalTitle").textContent = item.name;
    document.getElementById("detailModalPrice").textContent = formatINR(item.price);
    document.getElementById("detailModalDesc").textContent = item.desc;
    document.getElementById("detailModalCategory").textContent = item.category;
    document.getElementById("detailModalSpice").textContent = item.spice;
    document.getElementById("detailModalPrep").textContent = item.prep;
    document.getElementById("detailModalIngredients").textContent = item.ingredients;

    const modalCartSlot = document.getElementById("detailModalCartActions");
    if (modalCartSlot) {
        modalCartSlot.innerHTML = renderCartControlHTML(item);
    }

    itemDetailsBackdrop.hidden = false;
    itemDetailsModal.hidden = false;
    closeDetailsBtn?.focus();
}

function closeItemDetails() {
    if (!itemDetailsModal || !itemDetailsBackdrop) return;
    itemDetailsModal.hidden = true;
    itemDetailsBackdrop.hidden = true;
    activeDetailItemId = null;
}

closeDetailsBtn?.addEventListener("click", closeItemDetails);
itemDetailsBackdrop?.addEventListener("click", closeItemDetails);

// Close when clicking anywhere outside .item-modal-card inside #itemDetailsModal
itemDetailsModal?.addEventListener("click", (event) => {
    if (itemDetailsCard && !itemDetailsCard.contains(event.target)) {
        closeItemDetails();
    }
});

// Clicking the dish image inside the Details modal opens full-screen lightbox zoom
detailModalImg?.addEventListener("click", () => {
    if (!activeDetailItemId) return;
    const item = getItemById(activeDetailItemId);
    if (item) {
        openSingleImageLightbox(item.image, item.alt, `${item.name} — ${item.desc}`);
    }
});

/* =========================================================
   5. LIVE SEARCH & DIETARY FILTER
   ========================================================= */
let activeDietFilter = "All";
let searchQuery = "";

const filterButtons = document.querySelectorAll(".filter-btn");
const menuSearchInput = document.getElementById("menuSearchInput");

function applyMenuFilters() {
    const query = searchQuery.trim().toLowerCase();
    let totalVisible = 0;

    document.querySelectorAll(".card[data-diet]").forEach((card) => {
        const matchesDiet = activeDietFilter === "All" || card.dataset.diet === activeDietFilter;
        const matchesSearch = !query || (card.dataset.search || "").includes(query);
        const show = matchesDiet && matchesSearch;

        card.style.display = show ? "" : "none";
        if (show) totalVisible += 1;
    });

    document.querySelectorAll(".special-container, .menu-category").forEach((group) => {
        const hasVisibleCard = Array.from(group.querySelectorAll(".card[data-diet]")).some(
            (card) => card.style.display !== "none"
        );
        group.style.display = hasVisibleCard ? "" : "none";
    });

    const fullMenuSection = document.getElementById("full-menu");
    if (fullMenuSection) {
        let emptyMsg = fullMenuSection.querySelector(".menu-empty-state");
        if (totalVisible === 0) {
            if (!emptyMsg) {
                emptyMsg = document.createElement("p");
                emptyMsg.className = "menu-empty-state";
                fullMenuSection.appendChild(emptyMsg);
            }
            emptyMsg.textContent = `No dishes match "${searchQuery.trim()}" under ${activeDietFilter}.`;
        } else if (emptyMsg) {
            emptyMsg.remove();
        }
    }
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        activeDietFilter = btn.dataset.filter || "All";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        applyMenuFilters();
    });
});

menuSearchInput?.addEventListener("input", (event) => {
    searchQuery = event.target.value || "";
    applyMenuFilters();
});

/* =========================================================
   6. INTERACTIVE GALLERY + TOUCH SWIPE + LIGHTBOX ZOOM
   ========================================================= */
const GALLERY_ITEMS = [
    {
        src: "images/butter-chicken.webp",
        alt: "Rich butter chicken curry served warm",
        caption: "Royal Butter Chicken — Slow-simmered tomato & cream gravy"
    },
    {
        src: "images/paneer-tikka.webp",
        alt: "Chargrilled paneer tikka skewers",
        caption: "Chargrilled Paneer Tikka — Tandoor-roasted cottage cheese"
    },
    {
        src: "images/saffron-biryani.webp",
        alt: "Saffron biryani in a traditional pot",
        caption: "Awadhi Saffron Biryani — Layered basmati rice with saffron"
    },
    {
        src: "images/garlic-naan.webp",
        alt: "Garlic butter naan bread",
        caption: "Garlic Butter Naan — Fresh from the clay tandoor"
    },
    {
        src: "images/gulab-jamun.webp",
        alt: "Golden gulab jamun in syrup",
        caption: "Kesar Gulab Jamun — Warm saffron & cardamom dessert"
    },
    {
        src: "images/masala-chai.webp",
        alt: "Spiced masala chai tea cup",
        caption: "Spiced Masala Chai — Freshly brewed with cardamom & ginger"
    }
];

let activeGalleryIndex = 0;
let isLightboxZoomed = false;
let standaloneLightboxSlide = null;

const galleryStage = document.getElementById("galleryStage");
const galleryStageFigure = document.getElementById("galleryStageFigure");
const galleryStageImg = document.getElementById("galleryStageImg");
const galleryStageCaption = document.getElementById("galleryStageCaption");
const galleryThumbGrid = document.getElementById("galleryThumbGrid");
const stagePrevBtn = document.getElementById("stagePrevBtn");
const stageNextBtn = document.getElementById("stageNextBtn");

const lightboxModal = document.getElementById("lightboxModal");
const lightboxStage = document.getElementById("lightboxStage");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
const lightboxNextBtn = document.getElementById("lightboxNextBtn");

function applyLightboxZoomState() {
    if (!lightboxImg) return;
    lightboxImg.style.transform = isLightboxZoomed ? "scale(1.85)" : "scale(1)";
    lightboxImg.style.transformOrigin = "center center";
    lightboxImg.style.transition = "transform 0.25s ease";
    lightboxImg.style.cursor = isLightboxZoomed ? "zoom-out" : "zoom-in";
}

function setLightboxZoom(zoomed) {
    isLightboxZoomed = Boolean(zoomed);
    applyLightboxZoomState();
}

function syncLightboxContent() {
    if (!lightboxImg || !lightboxCaption) return;
    const hasNav = !standaloneLightboxSlide;
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = !hasNav;
    if (lightboxNextBtn) lightboxNextBtn.hidden = !hasNav;

    if (standaloneLightboxSlide) {
        lightboxImg.src = standaloneLightboxSlide.src;
        lightboxImg.alt = standaloneLightboxSlide.alt;
        lightboxCaption.textContent = `${standaloneLightboxSlide.caption} (Click image to zoom)`;
        return;
    }

    const current = GALLERY_ITEMS[activeGalleryIndex];
    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    lightboxCaption.textContent = `${activeGalleryIndex + 1} / ${GALLERY_ITEMS.length} — ${current.caption} (Click image to zoom)`;
}

function renderGallery() {
    if (!galleryStageImg || !galleryStageCaption || !galleryThumbGrid) return;

    const current = GALLERY_ITEMS[activeGalleryIndex];
    galleryStageImg.src = current.src;
    galleryStageImg.alt = current.alt;
    galleryStageCaption.textContent = `${activeGalleryIndex + 1} / ${GALLERY_ITEMS.length} — ${current.caption}`;

    if (!lightboxModal?.hidden) {
        syncLightboxContent();
    }

    galleryThumbGrid.innerHTML = "";
    GALLERY_ITEMS.forEach((item, idx) => {
        const thumbBtn = document.createElement("button");
        thumbBtn.type = "button";
        thumbBtn.className = `gallery-thumb ${idx === activeGalleryIndex ? "active" : ""}`;
        thumbBtn.setAttribute("aria-label", `View photo ${idx + 1}: ${item.caption}`);
        thumbBtn.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async">`;
        thumbBtn.addEventListener("click", () => {
            activeGalleryIndex = idx;
            renderGallery();
        });
        galleryThumbGrid.appendChild(thumbBtn);
    });
}

function stepGallery(delta) {
    standaloneLightboxSlide = null;
    setLightboxZoom(false);
    activeGalleryIndex = (activeGalleryIndex + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderGallery();
}

function openLightbox() {
    if (!lightboxModal) return;
    standaloneLightboxSlide = null;
    setLightboxZoom(false);
    syncLightboxContent();
    lightboxModal.hidden = false;
    lightboxCloseBtn?.focus();
}

function openSingleImageLightbox(src, alt, caption) {
    if (!lightboxModal) return;
    standaloneLightboxSlide = { src, alt, caption };
    setLightboxZoom(true);
    syncLightboxContent();
    lightboxModal.hidden = false;
    lightboxCloseBtn?.focus();
}

function closeLightbox() {
    if (!lightboxModal) return;
    setLightboxZoom(false);
    standaloneLightboxSlide = null;
    lightboxModal.hidden = true;
    galleryStageFigure?.focus();
}

function attachHorizontalSwipe(element, onSwipeLeft, onSwipeRight) {
    if (!element) return;
    let startX = 0;
    let startY = 0;

    element.addEventListener(
        "touchstart",
        (event) => {
            const touch = event.changedTouches[0];
            startX = touch.clientX;
            startY = touch.clientY;
        },
        { passive: true }
    );

    element.addEventListener(
        "touchend",
        (event) => {
            const touch = event.changedTouches[0];
            const dx = touch.clientX - startX;
            const dy = touch.clientY - startY;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                if (dx < 0) onSwipeLeft();
                else onSwipeRight();
            }
        },
        { passive: true }
    );
}

stagePrevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    stepGallery(-1);
});

stageNextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    stepGallery(1);
});

galleryStageFigure?.addEventListener("click", openLightbox);
lightboxCloseBtn?.addEventListener("click", closeLightbox);
lightboxPrevBtn?.addEventListener("click", () => stepGallery(-1));
lightboxNextBtn?.addEventListener("click", () => stepGallery(1));

lightboxImg?.addEventListener("click", (event) => {
    event.stopPropagation();
    setLightboxZoom(!isLightboxZoomed);
});

lightboxModal?.addEventListener("click", (event) => {
    if (event.target === lightboxModal || event.target === lightboxStage) {
        closeLightbox();
    }
});

attachHorizontalSwipe(galleryStage, () => stepGallery(1), () => stepGallery(-1));
attachHorizontalSwipe(lightboxStage, () => {
    if (!standaloneLightboxSlide) stepGallery(1);
}, () => {
    if (!standaloneLightboxSlide) stepGallery(-1);
});

document.addEventListener("keydown", (event) => {
    if (!lightboxModal?.hidden) {
        if (event.key === "Escape") closeLightbox();
        if (!standaloneLightboxSlide && event.key === "ArrowLeft") stepGallery(-1);
        if (!standaloneLightboxSlide && event.key === "ArrowRight") stepGallery(1);
        return;
    }

    if (event.key === "Escape") {
        if (!itemDetailsModal?.hidden) closeItemDetails();
        if (mobileMenu?.classList.contains("open")) {
            setMobileMenu(false);
            menuBtn?.focus();
        }
        if (cartDrawer?.classList.contains("open")) toggleCartDrawer(false);
    }
});

/* =========================================================
   7. FOOD ORDER CART SYSTEM
   ========================================================= */
const CART_STORAGE_KEY = "spiceGardenCart_v2";
let cart = [];

const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartCountBadge = document.getElementById("cartCountBadge");
const foodOrderForm = document.getElementById("foodOrderForm");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderItemsField = document.getElementById("orderItemsField");
const orderTotalField = document.getElementById("orderTotalField");
const orderConfirmation = document.getElementById("orderConfirmation");

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {
        // Ignore storage errors
    }
}

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        cart = raw ? JSON.parse(raw) : [];
    } catch (_) {
        cart = [];
    }
}

function toggleCartDrawer(shouldOpen) {
    if (!cartDrawer || !cartBackdrop) return;
    const isOpen =
        typeof shouldOpen === "boolean" ? shouldOpen : !cartDrawer.classList.contains("open");

    cartDrawer.classList.toggle("open", isOpen);
    cartDrawer.setAttribute("aria-hidden", String(!isOpen));
    cartBackdrop.hidden = !isOpen;

    if (isOpen) {
        setMobileMenu(false);
        closeCartBtn?.focus();
    } else {
        openCartBtn?.focus();
    }
}

function addToCart(item) {
    if (!item) return;
    const existing = cart.find((entry) => entry.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
    }
    saveCart();
    renderAllCartUI();
}

function updateItemQty(id, delta) {
    const idx = cart.findIndex((entry) => entry.id === id);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }
    saveCart();
    renderAllCartUI();
}

function removeFromCart(id) {
    cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    renderAllCartUI();
}

function renderCardControls() {
    document.querySelectorAll("[data-cart-slot]").forEach((slot) => {
        const item = getItemById(slot.dataset.cartSlot);
        if (item) {
            slot.innerHTML = renderCartControlHTML(item);
        }
    });

    if (activeDetailItemId) {
        const detailItem = getItemById(activeDetailItemId);
        const modalSlot = document.getElementById("detailModalCartActions");
        if (detailItem && modalSlot) {
            modalSlot.innerHTML = renderCartControlHTML(detailItem);
        }
    }
}

function renderCartDrawer() {
    if (!cartItemsContainer || !cartSubtotalEl || !cartCountBadge) return;

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountBadge.textContent = String(totalCount);
    cartSubtotalEl.textContent = formatINR(subtotal);

    if (placeOrderBtn) {
        placeOrderBtn.disabled = cart.length === 0;
    }

    if (orderItemsField) {
        orderItemsField.value = cart
            .map((item) => `${item.name} x${item.qty} (${formatINR(item.price * item.qty)})`)
            .join(", ");
    }

    if (orderTotalField) {
        orderTotalField.value = formatINR(subtotal);
    }

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="cart-empty">Your cart is empty. Add dishes from the menu to start an order.</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart
        .map(
            (item) => `
        <div class="cart-item">
            <div>
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-meta">${formatINR(item.price * item.qty)} (${formatINR(item.price)} each)</div>
            </div>
            <div class="cart-item-controls">
                <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease ${item.name}">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
                <button type="button" class="cart-remove-btn" data-action="remove" data-id="${item.id}" aria-label="Remove ${item.name}">
                    <i class="fa fa-trash" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    `
        )
        .join("");
}

function renderAllCartUI() {
    renderCardControls();
    applyMenuFilters();
    renderCartDrawer();
}

document.addEventListener("click", (event) => {
    const lightboxDishImg = event.target.closest("[data-lightbox-item]");
    if (lightboxDishImg) {
        const item = getItemById(lightboxDishImg.dataset.lightboxItem);
        if (item) {
            openSingleImageLightbox(item.image, item.alt, `${item.name} — ${item.desc}`);
        }
        return;
    }

    const detailsBtn = event.target.closest("[data-view-details]");
    if (detailsBtn) {
        openItemDetails(detailsBtn.dataset.viewDetails);
        return;
    }

    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
        addToCart(getItemById(addBtn.dataset.addId));
        return;
    }

    const actionEl = event.target.closest("[data-action][data-id]");
    if (actionEl) {
        const { action, id } = actionEl.dataset;
        if (action === "inc") updateItemQty(id, 1);
        if (action === "dec") updateItemQty(id, -1);
        if (action === "remove") removeFromCart(id);
    }
});

openCartBtn?.addEventListener("click", () => toggleCartDrawer(true));
closeCartBtn?.addEventListener("click", () => toggleCartDrawer(false));
cartBackdrop?.addEventListener("click", () => toggleCartDrawer(false));

function showFeedback(el, html, isError = false) {
    if (!el) return;
    el.hidden = false;
    el.classList.toggle("error", isError);
    el.innerHTML = html;
}

foodOrderForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (cart.length === 0) {
        showFeedback(orderConfirmation, "Please add at least one dish before placing an order.", true);
        return;
    }

    const nameInput = document.getElementById("orderCustomerName");
    const phoneInput = document.getElementById("orderPhone");
    const digitsOnly = (phoneInput?.value || "").replace(/\D/g, "");

    if (!nameInput?.value.trim() || digitsOnly.length < 10) {
        showFeedback(orderConfirmation, "Please enter your name and a valid 10-digit phone number.", true);
        return;
    }

    const formData = new FormData(foodOrderForm);
    const orderId = `SG-${Date.now().toString().slice(-6)}`;
    formData.append("order_id", orderId);

    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "Placing Order...";

    try {
        const response = await fetch(foodOrderForm.action, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Submission failed");

        const summaryText = orderItemsField.value;
        const totalText = orderTotalField.value;
        cart = [];
        saveCart();
        renderAllCartUI();
        foodOrderForm.reset();

        showFeedback(
            orderConfirmation,
            `<strong>Order Placed!</strong> (ID: <code>${orderId}</code>)<br>Items: ${summaryText}<br>Total: <strong>${totalText}</strong>`,
            false
        );
    } catch (_) {
        showFeedback(
            orderConfirmation,
            "Could not send online order right now. Please call +91 8171491828 to order directly.",
            true
        );
    } finally {
        placeOrderBtn.textContent = "Place Order";
        placeOrderBtn.disabled = cart.length === 0;
    }
});

/* =========================================================
   8. RESERVATION & INQUIRY VALIDATION + SUBMISSION
   ========================================================= */
const reservationForm = document.getElementById("reservationForm");
const reservationSubmitBtn = document.getElementById("reservationSubmitBtn");
const reservationFeedback = document.getElementById("reservationFeedback");
const dateInput = document.querySelector('input[name="reservation_date"]');
const timeInput = document.querySelector('input[name="reservation_time"]');

const OPEN_TIME = "11:00";
const CLOSE_TIME = "23:00";

function getTodayISO() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().split("T")[0];
}

function getCurrentTimeHHMM() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function updateTimeConstraints() {
    if (!dateInput || !timeInput) return;
    const today = getTodayISO();
    dateInput.min = today;
    timeInput.max = CLOSE_TIME;

    if (dateInput.value === today) {
        const nowTime = getCurrentTimeHHMM();
        const effectiveMin = nowTime > OPEN_TIME ? nowTime : OPEN_TIME;
        timeInput.min = effectiveMin <= CLOSE_TIME ? effectiveMin : CLOSE_TIME;
        if (timeInput.value && timeInput.value < timeInput.min) {
            timeInput.value = "";
        }
    } else {
        timeInput.min = OPEN_TIME;
    }
}

if (dateInput && timeInput) {
    dateInput.addEventListener("change", updateTimeConstraints);
    updateTimeConstraints();
}

reservationForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!reservationSubmitBtn) return;

    const nameVal = reservationForm.querySelector('[name="customer_name"]')?.value.trim() || "";
    const phoneDigits = (reservationForm.querySelector('[name="phone_number"]')?.value || "").replace(/\D/g, "");
    const emailVal = reservationForm.querySelector('[name="email"]')?.value.trim() || "";
    const guestsVal = reservationForm.querySelector('[name="guest_count"]')?.value || "";
    const dateVal = dateInput?.value || "";
    const timeVal = timeInput?.value || "";
    const requestType = reservationForm.querySelector('[name="inquiry_type"]')?.value || "Table Reservation";

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!nameVal || phoneDigits.length < 10 || !emailValid || !guestsVal || !dateVal || !timeVal) {
        showFeedback(
            reservationFeedback,
            "Please complete all required fields with a valid 10-digit phone number and email address.",
            true
        );
        return;
    }

    const formData = new FormData(reservationForm);
    reservationSubmitBtn.disabled = true;
    reservationSubmitBtn.textContent = "Submitting...";

    try {
        const response = await fetch(reservationForm.action, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Request failed");

        reservationForm.reset();
        updateTimeConstraints();
        showFeedback(
            reservationFeedback,
            `<strong>Received!</strong> Thank you, ${nameVal}. Your <strong>${requestType}</strong> for ${guestsVal} guest(s) on <strong>${dateVal}</strong> at <strong>${timeVal}</strong> has been submitted.`,
            false
        );
    } catch (_) {
        showFeedback(
            reservationFeedback,
            "Could not submit online right now. Please call +91 8171491828 for assistance.",
            true
        );
    } finally {
        reservationSubmitBtn.disabled = false;
        reservationSubmitBtn.textContent = "Submit Request";
    }
});

/* =========================================================
   9. BACK-TO-TOP BUTTTON
   ========================================================= */
const backToTopBtn = document.getElementById("backToTopBtn");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function toggleBackToTop() {
    if (!backToTopBtn) return;
    const shouldShow = window.scrollY > 400;
    backToTopBtn.hidden = !shouldShow;
    backToTopBtn.classList.toggle("visible", shouldShow);
}

window.addEventListener("scroll", toggleBackToTop, { passive: true });
toggleBackToTop();

backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });
});

/* =========================================================
   10. SCROLL REVEAL OBSERVER & INITIALIZATION
   ========================================================= */
function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
        elements.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
}

renderMenus();
renderTestimonials();
renderGallery();
loadCart();
renderAllCartUI();
initScrollReveal();