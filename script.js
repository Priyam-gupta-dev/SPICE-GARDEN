/* =========================================================
   1. MOBILE NAVIGATION
   ========================================================= */
const mobileMenu = document.getElementById("myLinks");
const menuBtn = document.querySelector(".topnav .icon");
const menuIcon = menuBtn ? menuBtn.querySelector("i") : null;

function myFunction(forceState) {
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

document.addEventListener("click", (event) => {
    if (
        mobileMenu?.classList.contains("open") &&
        !event.target.closest("#navbar")
    ) {
        myFunction(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        if (mobileMenu?.classList.contains("open")) {
            myFunction(false);
            menuBtn?.focus();
        }
        if (cartDrawer?.classList.contains("open")) {
            toggleCartDrawer(false);
        }
    }
});

/* =========================================================
   2. DATA-DRIVEN SPECIAL & FULL MENU
   ========================================================= */
const SPECIAL_MENUS = [
    {
        heading: "Signature Vegetarian Specials",
        ctaText: "Order Now",
        items: [
            {
                name: "Paneer Pasanda",
                price: 389,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQfjncDJitOo0OE0E_NdWVY6AVKx1c6oEv8TtuDySSwA&s=10",
                alt: "Paneer Pasanda triangles garnished with cream and fresh coriander in a rich golden gravy",
                width: 554,
                height: 554,
                desc: "Delicate sandwiches of soft paneer stuffed with a rich mixture of nuts and khoya, simmered in a velvety, creamy cashew and onion gravy. A royal dish known for its sophisticated textures and mild sweetness."
            },
            {
                name: "Dal Bukhara",
                price: 329,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLmOkqSDcktGrsfTBaBaa1YweZtsdPoPbbCSmhjvpfKg&s=10",
                alt: "Creamy Dal Bukhara black lentils served in a ceramic bowl with a spoonful lifted",
                width: 400,
                height: 500,
                desc: "A legendary, deep-flavored black lentil preparation slow-cooked for 18 hours with tomato puree, ginger, and garlic, finished with an abundance of churned butter. It is thick, creamy, and possesses a unique smoky essence from the tandoor."
            },
            {
                name: "Malai Kofta (Nargisi style)",
                price: 349,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJX3jPX_j--6g9QsIQ2RU976QS7Ak37jBspapxra7HLg&s=10",
                alt: "Halved Nargisi kofta dumplings revealing a savory center in spiced saffron gravy",
                width: 660,
                height: 440,
                desc: "Soft dumplings made of mashed potatoes and grated cottage cheese, stuffed with dry fruits and served in a luscious, saffron-infused yellow gravy. This dish offers a melt-in-the-mouth experience fit for a feast."
            },
            {
                name: "Stuffed Tandoori Mushroom",
                price: 389,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4ygdJjZNV5wZjSqBPkMUGXhvPVVwwXuDtKmeKgoJwUQ&s=10",
                alt: "Char-grilled stuffed tandoori mushrooms served sizzling with sliced onions and lime",
                width: 639,
                height: 479,
                desc: "Large, fresh mushroom caps filled with a spicy mixture of processed cheese, green chilies, and herbs, marinated in a tangy yogurt zest and grilled. A juicy, flavor-packed appetizer that bridges the gap between starter and main."
            }
        ]
    },
    {
        heading: "Signature Non-Vegetarian Specials",
        ctaText: "Order Now",
        items: [
            {
                name: "Mutton Nalli Nihari",
                price: 549,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRdz0b2pSSca6o7bPU-p3sa2I8FkW8JrSmp9jf22a4hg&s=10",
                alt: "Slow-cooked Mutton Nalli Nihari lamb shank in rich dark marrow gravy garnished with coriander",
                width: 454,
                height: 454,
                desc: "A majestic, slow-cooked lamb shank stew simmered overnight in a rich, spicy bone-marrow gravy thickened with flour and traditional potli masala. Served garnished with ginger juliennes and fresh lime to cut through the richness."
            },
            {
                name: "Laal Maas",
                price: 489,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUkOc6ni03HAAoGakMD38kzfqOrjL4HUDxEE_csLqafA&s=10",
                alt: "Fiery red Rajasthani Laal Maas mutton curry in a white bowl",
                width: 450,
                height: 450,
                desc: "A fiery Rajasthani specialty made with tender mutton cooked in a base of mustard oil and a potent paste of Mathania red chilies. This dish is celebrated for its vibrant red color and intense, smoky heat."
            },
            {
                name: "Chicken Rarha",
                price: 449,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNymyqleGfgNvMhjP7kc8daiamUxHH6EwqqD_FUdugvg&s=10",
                alt: "Chicken Rarha drumsticks simmered in a thick spiced minced chicken gravy",
                width: 450,
                height: 675,
                desc: "A unique Punjabi preparation where succulent chicken pieces are cooked in a thick gravy made of spiced chicken mince (keema). It provides a double-meat texture that is incredibly hearty and robust in flavor."
            },
            {
                name: "Tandoori Jhinga (Prawns)",
                price: 599,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCH5KTJQUn63ce-fX1OJ_Ywp0bfD4gPSHZAihQzYIE7g&s=10",
                alt: "Char-grilled spiced Tandoori Jhinga prawns plated on a black platter with fresh lime",
                width: 450,
                height: 675,
                desc: "Jumbo tiger prawns marinated in a \"Yellow Chili\" and carom seed yogurt blend, then char-grilled to a smoky perfection. These prawns are plump, slightly charred on the outside, and incredibly juicy inside."
            }
        ]
    }
];

const FULL_MENU_DATA = {
    Veg: [
        {
            heading: "Vegetarian Starters",
            items: [
                { name: "Paneer Tikka", price: 249, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2WHToM-vj_3aK-zas0mcM08k9dtGRCh8WXit4mp4_vg&s=10", alt: "Paneer Tikka", width: 554, height: 554, desc: "Fresh cottage cheese cubes marinated in yogurt and aromatic spices, then grilled to perfection in a tandoor clay oven. It features a smoky flavor with a soft, creamy texture inside." },
                { name: "Samosa Chaat", price: 129, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPvXr-OuSPkTOIy-traYYYPN66CsicTBrDDnCB_gIj3A&s=10", alt: "Samosa Chaat", width: 546, height: 364, desc: "Crispy spiced potato pastries smashed and topped with tangy tamarind chutney, spicy mint chutney, sweetened yogurt, and savory sev. This dish offers a perfect balance of sweet, spicy, and tangy flavors in every bite." },
                { name: "Hara Bhara Kabab", price: 189, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgHt1Esbr-jJDyQ0dZmJvRlSWj2Ro3iwviTl-_ObbB-A&s=10", alt: "Hara Bhara Kabab", width: 500, height: 400, desc: "Pan-fried patties made from a healthy blend of spinach, green peas, mashed potatoes, and mild Indian spices. They are crispy on the outside, soft on the inside, and served with mint chutney." },
                { name: "Crispy Corn Pepper Fry", price: 169, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7hWgCdtwJjTapqGsthpUGX-zLHo_W-BRF4uGY0ss7AA&s=10", alt: "Crispy Corn Pepper Fry", width: 500, height: 400, desc: "Golden tinned corn kernels tossed in cornstarch, deep-fried until crunchy, and seasoned with cracked black pepper, spring onions, and capsicum. A popular, addictive Indo-Chinese fusion starter." }
            ]
        },
        {
            heading: "Vegetarian Main Course",
            items: [
                { name: "Paneer Butter Masala", price: 289, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0xN7i0ILSIuScwrfNvTwnOAEyGueya54QVz5otBDX0w&s=10", alt: "Paneer Butter Masala", width: 500, height: 400, desc: "Soft cottage cheese cubes simmered in a rich, creamy tomato and cashew nut gravy, finished with fresh butter and dried fenugreek leaves. This mildly sweet and velvety dish pairs perfectly with hot garlic naan." },
                { name: "Dal Makhani", price: 229, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgrm5ZjmMISVBAPXJC4cTf3TJ9FHGRuwcozgtlqXqVdQ&s=10", alt: "Dal Makhani", width: 500, height: 400, desc: "Whole black lentils and red kidney beans slow-cooked overnight on a gentle tandoor flame with butter, cream, and tomatoes. It boasts a deeply smoky flavor and a luxurious, thick texture." },
                { name: "Aloo Gobbi Adraki", price: 199, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwjnyb21GROW8CEPCotnp7yz9xY0gsNBTQsXS7qhLF5w&s=10", alt: "Aloo Gobbi Adraki", width: 500, height: 400, desc: "A comforting dry preparation of tender cauliflower florets and diced potatoes tossed with turmeric, cumin seeds, and a generous amount of fresh julienned ginger. A rustic, flavorful staple that tastes best with hot phulkas." },
                { name: "Veg Diwani Handi", price: 249, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHeJ-9ESkHZaHQ-WKTRq0fFYH4bdDi0Mvg6Tg0DVUAJQ&s=10", alt: "Veg Diwani Handi", width: 500, height: 400, desc: "A vibrant medley of seasonal vegetables cooked in a rich, mildly spiced spinach and cashew gravy, served traditionally in a clay handi. It provides a wholesome, nutritious option packed with diverse textures." }
            ]
        },
        {
            heading: "Chaat & Street Eats",
            items: [
                { name: "Pani Puri (Golgapee)", price: 60, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaZnN4G541nc-LTPex1p35HK-gCJ8G3_s76IHRkNn1ng&s=10", alt: "Pani Puri (Golgapee)", width: 500, height: 400, desc: "Eight crisp, hollow puri shells filled with spiced potatoes, chickpeas, and a choice of tangy tamarind and spicy mint water. Eat them whole for an immediate burst of refreshing, sweet, and fiery flavors." },
                { name: "Pav Bhaji", price: 129, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsZNg9xvXtoOpD9KjF4s_Su7zRls-BQMN-D-dM6CR3aA&s", alt: "Pav Bhaji", width: 500, height: 400, desc: "A thick, spicy mash of mixed vegetables cooked on a flat tawa with a special spice blend, served with two soft, butter-toasted bread rolls. Finished with a squeeze of fresh lime juice and finely chopped raw onions." },
                { name: "Vada Pav", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP3Z6vZrNjFCFnc70csY7U1hFUh_Y1jE5Rfju3U3g0Ew&s=10", alt: "Vada Pav", width: 500, height: 400, desc: "A spicy, deep-fried potato dumpling placed inside a soft sliced bread bun, laced with fiery garlic chutney and green chilies. The ultimate Mumbai street snack, perfect for a quick, filling bite on the go." },
                { name: "Aloo Tikki Burger", price: 89, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_0MiZ5xH3bDducXKnvqckMK-ao3lqiTYUreVdvjhUjw&s=10", alt: "Aloo Tikki Burger", width: 500, height: 400, desc: "A crunchy, spiced potato patty layered with fresh tomatoes, onions, and a tangy tandoori mayonnaise inside a toasted sesame bun. A perfect example of global fast food adapted brilliantly to Indian palates." }
            ]
        },
        {
            heading: "Indo-Chinese & Rolls (Vegetarian)",
            items: [
                { name: "Veg Hakka Noodles", price: 149, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6FNpqalK4u1gBNiuBZSgC_ymcmiEcPsA9G1nfUnlZ5Q&s=10", alt: "Veg Hakka Noodles", width: 540, height: 540, desc: "Stir-fried thin street-style noodles tossed in a scorching wok with shredded cabbage, carrots, capsicum, dark soy sauce, and white pepper. It offers a smoky aroma and a perfect al dente texture." },
                { name: "Paneer Fried Rice", price: 169, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTERu98TSjyP_tKcZNQE8Xxqpm7KUruj9zh6HzjDivFiQ&s=10", alt: "Paneer Fried Rice", width: 500, height: 400, desc: "Fluffy, cold-cooked basmati rice stir-fried rapidly with finely chopped vegetables, scrambled cottage cheese cubes, and aromatic sesame oil. A comforting, savory rice dish that stands perfectly on its own." },
                { name: "Veg Manchurian (Dry)", price: 159, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeJnu_cBWwNRpywkUK0CUTDNPCkCDH8wN0qKJOhJSoeg&s=10", alt: "Veg Manchurian (Dry)", width: 500, height: 400, desc: "Crispy, deep-fried mixed vegetable dumplings tossed in a tangy, sweet, and spicy sauce made with ginger, garlic, and green chilies. A quintessential Indo-Chinese appetizer with a punchy flavor profile." },
                { name: "Paneer Tikka Roll", price: 149, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6_CgfNAyLbQtCs3xIXJkJw0S8i3b5-O4uC_JH-HnMnQ&s=10", alt: "Paneer Tikka Roll", width: 500, height: 400, desc: "Grilled cottage cheese cubes, crunchy onions, and bell peppers wrapped inside a flaky, pan-fried paratha lined with mint chutney. A portable, filling street food snack bursting with smoky, tandoori flavors." }
            ]
        },
        {
            heading: "Tandoori & Tawa Breads",
            items: [
                { name: "Garlic Naan", price: 65, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaHEfa1-PMgctZMbF6R3PPWaEvY97mbaQKMvWJrEZmkQ&s=10", alt: "Garlic Naan", width: 500, height: 400, desc: "Traditional leavened flatbread slapped against the inner walls of a flaming tandoor clay oven, topped with minced garlic and chopped coriander. Brushed generously with melted butter immediately upon baking." },
                { name: "Butter Naan", price: 55, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXWXiTeM-42DChBQbh-k5uwUdfrdL0UtXYYjk1f_FAog&s=10", alt: "Butter Naan", width: 500, height: 400, desc: "Super soft, pillowy refined flour bread stretched by hand, baked crisp in the tandoor, and layered with pure amul butter. The ultimate companion for rich, creamy paneer gravies." },
                { name: "Laccha Paratha", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgjRDGmWlSIM8ZvR806xSBmC3P1Bcts0QcFyb53OLRuw&s=10", alt: "Laccha Paratha", width: 500, height: 400, desc: "A multi-layered whole wheat flatbread expertly folded with ghee, producing a beautiful flaky and crunchy texture when baked. Fun to tear apart and scoop up thick, semi-dry masalas." },
                { name: "Tandoori Roti (Butter)", price: 30, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTm-VFXlzV-Zx3XNaES8Cm2FdhP6VHOQkalNrdMPDpKA&s=10", alt: "Tandoori Roti (Butter)", width: 500, height: 400, desc: "A rustic, healthy whole wheat flatbread baked crisp over charcoal, offering a clean, smoky flavor. Finished with a light smear of butter for a soft bite." }
            ]
        },
        {
            heading: "Fragrant Rice Dishes",
            items: [
                { name: "Jeera Rice", price: 149, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh3oHzoTksjeuOMy9kMvuoQoDNlLGbOfxYnQ_kDwx9aA&s=10", alt: "Jeera Rice", width: 500, height: 400, desc: "Premium, aged basmati rice tossed gently in pure ghee with crackling cumin seeds and fresh coriander leaves. A simple, aromatic staple that elevates the flavor of any dal or gravy." },
                { name: "Veg Dum Biryani", price: 249, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKs98mWzpqdzTefx6qdTN2X-Us2MFdhWA91Yi2guZaXw&s=10", alt: "Veg Dum Biryani", width: 500, height: 400, desc: "Layers of long-grain basmati rice and seasoned seasonal vegetables slow-cooked on \"dum\" with saffron, ghee, and caramelized onions. Served traditionally with a side of refreshing cucumber raita." },
                { name: "Peas Pulao", price: 169, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsvprjKdeB-_p6cDESO_dabO80V1pBCETjYPVS9r0JazvI_WIGdRIkUMw&s=10", alt: "Peas Pulao", width: 500, height: 400, desc: "A mild, sweet-savory rice dish featuring tender green peas, whole aromatic spices, and a hint of kewra water. It adds a vibrant look and subtle flavor to your dining table." },
                { name: "Kashmiri Pulao", price: 219, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtf3KxZmnL3qzl8plgjgSN-Kc0ba8O1EshehuSyLPKhg&s=10", alt: "Kashmiri Pulao", width: 500, height: 400, desc: "An exotic, rich basmati rice preparation cooked in milk and garnished with fried cashew nuts, raisins, and fresh pomegranate seeds. Distinctly sweet and highly aromatic, making it perfect for special occasions." }
            ]
        },
        {
            heading: "Traditional & Dairy Beverages",
            items: [
                { name: "Masala Shahi Lassi", price: 89, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ9D58DYg5Hati_F0dfjMF27oOt9EHAN6Qf0t19ae53Q&s=10", alt: "Masala Shahi Lassi", width: 500, height: 400, desc: "A thick, creamy yogurt drink blended with sugar, fragrant cardamom, and rose water, garnished with crushed almonds and pistachios. Served chilled in a traditional clay kulhad for an authentic, rich taste." },
                { name: "Spiced Buttermilk (Chaach)", price: 59, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzz9z3qiQfeqIjTEYiWeECCN-_akiGYF998ltkMLA_yQ&s=10", alt: "Spiced Buttermilk (Chaach)", width: 500, height: 400, desc: "A refreshing, low-fat yogurt beverage churned with cold water, roasted cumin powder, fresh coriander, and a pinch of black salt. The ultimate digestive drink to cool down after a spicy meal." },
                { name: "Amritsari Kesar Thandai", price: 119, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWS3n0hlOvph4mcgjR2lDtGjzuuU610EoNR5Mg-zc7wg&s=10", alt: "Amritsari Kesar Thandai", width: 500, height: 400, desc: "A cooling milk drink infused with a rich paste of almonds, fennel seeds, watermelon seeds, black pepper, and premium saffron strands. Perfect for festive vibes and hot summer days." },
                { name: "Masala Chai", price: 39, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVE_W7o99952oR8OBHroKWrP-csBU2qQBIp9rq3FgdUA&s=10", alt: "Masala Chai", width: 448, height: 448, desc: "Freshly brewed strong Assam tea leaves simmered with whole milk, crushed ginger, green cardamom, cloves, and cinnamon. A comforting, aromatic classic served piping hot." }
            ]
        },
        {
            heading: "Refreshing Mocktails & Coolers",
            items: [
                { name: "Fresh Lime Soda", price: 69, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVh5DVBi1MBVGdgOUrxUd_6DnoNYHuDB8_g0UGmKSC1A&s=10", alt: "Fresh Lime Soda", width: 500, height: 400, desc: "A fizzy, invigorating drink made with freshly squeezed lime juice, carbonated water, and your choice of sweet, salted, or mixed flavors. A classic palate cleanser that instantly refreshes." },
                { name: "Shahi Aam Panna", price: 79, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStCepBmYaDqCffRwj9a0IkTWUSlj7ioyLDQ4mp6RB8Sg&s=10", alt: "Shahi Aam Panna", width: 500, height: 400, desc: "A traditional tangy summer cooler crafted from boiled green raw mangoes, fresh mint leaves, roasted cumin, and black salt. It balances sour and sweet notes beautifully while beating the heat." },
                { name: "Kala Khatta Mojito", price: 99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRjRgU4-wHgG-YgAh50-s-Y07ANnV-1V1bcmrRsm8b2Q&s=10", alt: "Kala Khatta Mojito", width: 500, height: 400, desc: "A fun fusion twist combining tangy jamun (Indian blackberry) syrup, fresh mint sprigs, lime chunks, and crushed ice, topped up with sparkling sprite. A sweet and tart street-style cocktail experience without alcohol." },
                { name: "Jeera Jaljeera", price: 49, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCIQvgnBpqe3lVQFaqVZSv1at8Zs3MBmczFoGxSdHxkQ&s=10", alt: "Jeera Jaljeera", width: 500, height: 400, desc: "A sharp, appetizing drink made with chilled water, tangy tamarind, mint, and a spice blend heavy on roasted cumin and dry mango powder. Served with crispy boondi floating on top to stimulate your appetite." }
            ]
        }
    ],
    "Non-Veg": [
        {
            heading: "Non-Vegetarian Starters",
            items: [
                { name: "Chicken Tikka", price: 299, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmOsWQ0ainMHlJ-_szVjSPk6YXvTCFHUG-D8z6eOm-EA&s=10", alt: "Chicken Tikka", width: 500, height: 400, desc: "Tender boneless chicken pieces marinated overnight in a spiced yogurt blend and roasted over charcoal. Each bite is succulent, deeply flavorful, and served with onion rings and lemon wedges." },
                { name: "Amritsari Fish Fry", price: 349, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdabIUU6K1-mRxJB5KsH10R5IeEz1BgMr1fG1tlQ2Clw&s=10", alt: "Amritsari Fish Fry", width: 500, height: 400, desc: "Crispy, deep-fried fish fillets coated in a spiced gram flour batter infused with carom seeds and dried mango powder. A famous street food delicacy from Punjab known for its flaky texture and punchy flavor." },
                { name: "Mutton Seekh Kabab", price: 389, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl9XmJQEygA6rwBUxbcqgZRVt9F_CIbkYqx0esYB6Zqg&s=10", alt: "Mutton Seekh Kabab", width: 500, height: 400, desc: "Minced lamb meat mixed with chopped onions, fresh coriander, and a rich blend of Mughlai spices, skewed and grilled. These elongated kababs melt in your mouth and pair beautifully with rumali roti." },
                { name: "Tandoori Chicken", price: 279, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSva8k3WJIM7nFJcuSa7xXXpl2veiKMU2bsZ8YhAiXF_Q&s=10", alt: "Tandoori Chicken", width: 500, height: 400, desc: "Classic bone-in chicken marinated in a fiery blend of Kashmiri red chili, yogurt, and ginger-garlic paste before tandoor roasting. It delivers an authentic smoky aroma and a vibrant, appetizing color." }
            ]
        },
        {
            heading: "Non-Vegetarian Main Course",
            items: [
                { name: "Butter Chicken", price: 349, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSPv9lJT1O8eV_gveIqtG5vNvXXJ4qNqMmg_Z1rx1tSQ&s=10", alt: "Butter Chicken", width: 500, height: 400, desc: "Tandoori-grilled chicken pieces shredded and submerged in a velvety, smooth gravy made of fresh tomatoes, cream, and pure ghee. A globally loved Punjabi dish known for its rich, sweet-savory balance." },
                { name: "Rogan Josh", price: 429, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOJZzlgfS33CfogmM1nbKQlgTOfi2bzufsZyTA7aqn_w&s=10", alt: "Rogan Josh", width: 679, height: 452, desc: "A signature Kashmiri lamb curry slow-cooked in a thin, aromatic red gravy flavored with alkanet root, fennel seeds, and dry ginger. The meat becomes fall-off-the-bone tender and pairs beautifully with steamed basmati rice." },
                { name: "Chicken Tikka Masala", price: 369, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSefebqBcaewcVxayYsRWG6x9cH5clMPH68cAt7drTEwQ&s=10", alt: "Chicken Tikka Masala", width: 500, height: 400, desc: "Roasted boneless chicken chunks tossed in a chunky, semi-dry onion and tomato masala with bell peppers. It offers a bolder, spicier flavor profile compared to regular butter chicken." },
                { name: "Kolkata Fish Curry", price: 389, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU_qQrkehWpN-iJMb51wY_wnK46FGLnT6jEzKQpirABA&s=10", alt: "Kolkata Fish Curry", width: 500, height: 400, desc: "Tender freshwater fish steaks gently simmered in a light, fragrant mustard oil gravy with five-spice blend and green chilies. A comforting regional specialty that delivers a sharp, appetizing kick." }
            ]
        },
        {
            heading: "Indo-Chinese & Rolls (Non-Vegetarian)",
            items: [
                { name: "Chilli Chicken (Dry)", price: 229, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwaOdxIyKvlP6XQzVUs_k_JgP10T6-4Q9xjBYfE7CSvA&s=10", alt: "Chilli Chicken (Dry)", width: 500, height: 400, desc: "Juicy chunks of battered chicken fried crisp and tossed with diced onions, green chilies, and bell peppers in a spicy soy-garlic sauce. A legendary Indo-Chinese pub snack that delivers a sharp, savory punch." },
                { name: "Double Egg Chicken Roll", price: 159, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAZqZNgv8jSRtPfBCAjHLRc9IgOrzWCsm5858VD3pnSg&s=10", alt: "Double Egg Chicken Roll", width: 500, height: 400, desc: "A flaky, pan-fried paratha coated with whipped eggs on one side, wrapped around juicy spiced chicken chunks and sliced onions. Drizzled with lemon juice and green chili sauce for a portable, satisfying meal." },
                { name: "Chicken Hakka Noodles", price: 179, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTiXp0Tgkv2nUH7WnppdDHulFC3NEtBr_swb4TqZb4gQ&s=10", alt: "Chicken Hakka Noodles", width: 500, height: 400, desc: "Stir-fried thin street-style noodles tossed in a scorching wok with shredded chicken, eggs, cabbage, carrots, dark soy sauce, and white pepper. It offers a smoky \"wok hei\" aroma and a perfect al dente texture." },
                { name: "Egg Fried Rice", price: 149, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQGKftUxtvs5DGUoPtQAWDpn_zCUitv3T1IaaPdUUd3Q&s=10", alt: "Egg Fried Rice", width: 500, height: 400, desc: "Fluffy, cold-cooked basmati rice stir-fried rapidly with scrambled eggs, finely chopped spring onions, and aromatic sesame oil. A comforting, savory rice dish that stands perfectly on its own." }
            ]
        }
    ]
};

function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
}

function createDishCard(item, ctaText) {
    const article = document.createElement("article");
    article.className = "card";
    article.innerHTML = `
        <div class="card-img-wrapper">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" decoding="async" width="${item.width}" height="${item.height}">
        </div>
        <div class="card-body">
            <h3>${item.name}</h3>
            <p class="card-desc">${item.desc}</p>
            <p class="card-price"><span class="sr-only">Price: </span>${formatINR(item.price)}</p>
            ${ctaText ? `<a href="#reservations" class="card-btn">${ctaText}</a>` : ""}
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
            group.items.forEach((item) => grid.appendChild(createDishCard(item, group.ctaText)));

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
            cat.items.forEach((item) => grid.appendChild(createDishCard(item, null)));

            catDiv.append(heading, grid);
            root.appendChild(catDiv);
        });
    });
}

/* =========================================================
   3. LIVE SEARCH & VEG / NON-VEG FILTERING
   ========================================================= */
let activeDietFilter = "All";
let searchQuery = "";

const filterButtons = document.querySelectorAll(".filter-btn");
const menuSearchInput = document.getElementById("menuSearchInput");

function getCardDiet(card) {
    const parentMenu = card.closest("#Veg, #Non-Veg");
    if (parentMenu) return parentMenu.id;

    const headingText = card.closest(".special-container")?.querySelector("h2")?.textContent || "";
    return /non-veg/i.test(headingText) ? "Non-Veg" : "Veg";
}

function tagCardsForFiltering() {
    document.querySelectorAll(".card").forEach((card) => {
        const title = card.querySelector(".card-body h3")?.textContent || "";
        const desc = card.querySelector(".card-desc")?.textContent || "";
        if (!title && !desc) return;

        card.dataset.diet = getCardDiet(card);
        card.dataset.search = `${title} ${desc}`.toLowerCase();
    });
}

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
   4. FOOD ORDER CART SYSTEM
   ========================================================= */
const CART_STORAGE_KEY = "spiceGardenCart_v1";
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

function parsePrice(priceText) {
    const numeric = Number(String(priceText || "").replace(/[^0-9.]/g, ""));
    return Number.isFinite(numeric) ? numeric : 0;
}

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {
        // Ignore storage quota or private mode errors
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
        typeof shouldOpen === "boolean"
            ? shouldOpen
            : !cartDrawer.classList.contains("open");

    cartDrawer.classList.toggle("open", isOpen);
    cartDrawer.setAttribute("aria-hidden", String(!isOpen));
    cartBackdrop.hidden = !isOpen;

    if (isOpen) {
        myFunction(false);
        closeCartBtn?.focus();
    } else {
        openCartBtn?.focus();
    }
}

function addToCart(item) {
    const existing = cart.find((entry) => entry.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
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
    document.querySelectorAll(".card").forEach((card) => {
        const titleEl = card.querySelector(".card-body h3");
        const priceEl = card.querySelector(".card-price");
        if (!titleEl || !priceEl) return;

        const name = titleEl.textContent.trim();
        const price = parsePrice(priceEl.textContent);
        const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

        let actionWrap = card.querySelector(".card-actions");
        if (!actionWrap) {
            actionWrap = document.createElement("div");
            actionWrap.className = "card-actions";

            const legacyBtn = card.querySelector(".card-btn");
            if (legacyBtn) {
                legacyBtn.replaceWith(actionWrap);
            } else {
                card.querySelector(".card-body")?.appendChild(actionWrap);
            }
        }

        const inCart = cart.find((item) => item.id === id);
        if (inCart) {
            actionWrap.innerHTML = `
                <div class="qty-control" aria-label="Quantity for ${name}">
                    <button type="button" class="qty-btn" data-action="dec" data-id="${id}" aria-label="Decrease quantity of ${name}">-</button>
                    <span>${inCart.qty}</span>
                    <button type="button" class="qty-btn" data-action="inc" data-id="${id}" aria-label="Increase quantity of ${name}">+</button>
                </div>
            `;
        } else {
            actionWrap.innerHTML = `
                <button type="button" class="btn btn-primary card-btn add-to-cart-btn"
                    data-id="${id}" data-name="${name.replace(/"/g, "&quot;")}" data-price="${price}">
                    Add to Cart
                </button>
            `;
        }
    });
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
    tagCardsForFiltering();
    applyMenuFilters();
    renderCartDrawer();
}

document.addEventListener("click", (event) => {
    const addBtn = event.target.closest(".add-to-cart-btn");
    if (addBtn) {
        addToCart({
            id: addBtn.dataset.id,
            name: addBtn.dataset.name,
            price: Number(addBtn.dataset.price) || 0
        });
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

foodOrderForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (cart.length === 0) return;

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

        if (orderConfirmation) {
            orderConfirmation.hidden = false;
            orderConfirmation.innerHTML = `
                <strong>Order Placed!</strong> (ID: <code>${orderId}</code>)<br>
                Items: ${summaryText}<br>
                Total: <strong>${totalText}</strong>
            `;
        }
    } catch (_) {
        if (orderConfirmation) {
            orderConfirmation.hidden = false;
            orderConfirmation.textContent =
                "Could not send online order right now. Please call +91 8171491828 to order directly.";
        }
    } finally {
        placeOrderBtn.textContent = "Place Order";
        placeOrderBtn.disabled = cart.length === 0;
    }
});

/* =========================================================
   5. TABLE RESERVATION DATE/TIME GUARD & SUBMISSION
   ========================================================= */
const reservationForm = document.getElementById("reservationForm");
const reservationSubmitBtn = document.getElementById("reservationSubmitBtn");
const reservationConfirmation = document.getElementById("reservationConfirmation");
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
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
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

    timeInput.setCustomValidity("");
}

if (dateInput && timeInput) {
    dateInput.addEventListener("change", updateTimeConstraints);

    timeInput.addEventListener("input", () => {
        timeInput.setCustomValidity("");
    });

    timeInput.addEventListener("change", () => {
        if (
            dateInput.value === getTodayISO() &&
            timeInput.value &&
            timeInput.value < timeInput.min
        ) {
            timeInput.setCustomValidity("Please select a current or upcoming time.");
            timeInput.reportValidity();
            timeInput.value = "";
        } else {
            timeInput.setCustomValidity("");
        }
    });

    updateTimeConstraints();
}

reservationForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!reservationSubmitBtn) return;

    const formData = new FormData(reservationForm);
    formData.append("booking_type", "Table Reservation");

    reservationSubmitBtn.disabled = true;
    reservationSubmitBtn.textContent = "Reserving...";

    try {
        const response = await fetch(reservationForm.action, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
        });

        if (!response.ok) throw new Error("Reservation failed");

        const guestName = formData.get("customer_name");
        const resDate = formData.get("reservation_date");
        const resTime = formData.get("reservation_time");
        const guests = formData.get("guest_count");

        reservationForm.reset();
        updateTimeConstraints();

        if (reservationConfirmation) {
            reservationConfirmation.hidden = false;
            reservationConfirmation.innerHTML = `
                <strong>Table Reserved!</strong> Thank you, ${guestName}.<br>
                We look forward to hosting ${guests} guest(s) on <strong>${resDate}</strong> at <strong>${resTime}</strong>.
            `;
        }
    } catch (_) {
        if (reservationConfirmation) {
            reservationConfirmation.hidden = false;
            reservationConfirmation.textContent =
                "Could not complete reservation online. Please call +91 8171491828 to reserve directly.";
        }
    } finally {
        reservationSubmitBtn.disabled = false;
        reservationSubmitBtn.textContent = "Reserve Now";
    }
});

/* =========================================================
   6. INITIALIZE APP
   ========================================================= */
renderMenus();
loadCart();
renderAllCartUI();