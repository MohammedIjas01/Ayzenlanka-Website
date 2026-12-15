const WHATSAPP_NUMBER = "94760547919";

// A general spice photograph is used only if an individual image cannot load.
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1701190884222-a2139c70ab84?auto=format&fit=crop&w=1200&q=85";

const products = [
  {
    name: "Nutmeg",
    description: "The aromatic seed of the nutmeg tree, with a warm, sweet and slightly nutty flavour.",
    uses: "Baked goods, desserts, sauces, drinks, curries and seasoning blends.",
    forms: "Whole nutmeg; ground nutmeg.",
    image: "https://www.aromatiques.com/120-large_default/nutmeg.jpg"
  },
  {
    name: "Black Pepper",
    description: "Dried pepper berries with a sharp, warm and pungent taste.",
    uses: "Table seasoning, meat, seafood, vegetable dishes, soups, marinades and spice mixes.",
    forms: "Whole peppercorns; cracked or ground pepper.",
    image: "https://images.unsplash.com/photo-1755598603006-5cee23c4cb4e?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Cloves",
    description: "Dried flower buds with a strong, sweet and warming aroma.",
    uses: "Rice dishes, curries, marinades, baked goods, beverages and pickles.",
    forms: "Whole cloves; ground cloves.",
    image: "https://images.unsplash.com/photo-1701191310584-3f319e0e6c59?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Ginger",
    description: "A fragrant rhizome with a fresh, warm and slightly spicy flavour.",
    uses: "Curries, teas, baked goods, sauces, marinades and traditional recipes.",
    forms: "Fresh ginger; dried pieces or slices; ground ginger.",
    image: "https://images.unsplash.com/photo-1791114401425-28b45e707c30?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Cardamom",
    description: "Aromatic pods containing small, fragrant seeds, with a sweet and refreshing flavour.",
    uses: "Tea, desserts, rice dishes, curries, confectionery and spice blends.",
    forms: "Whole pods; seeds; ground cardamom.",
    image: "https://images.unsplash.com/photo-1755598603882-0ae60e41cf6e?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Mace",
    description: "The delicate, dried outer covering of the nutmeg seed, with a warm and aromatic flavour.",
    uses: "Savoury dishes, rice, soups, sauces, baked goods and blended seasonings.",
    forms: "Whole dried mace blades; ground mace.",
    image: "https://gewuerzstand.de/cdn/shop/products/MuskatblueteMacisTeilschnittb.jpg?v=1647782257"
  },
  {
    name: "Betel Nut (Areca Nut)",
    description: "The seed of the areca palm, commonly found in whole, sliced or dried forms in traditional markets. It is not a culinary spice in the same way as the other catalogue products.",
    uses: "Traditionally used in certain cultural practices.",
    forms: "Whole; sliced; dried pieces. Check applicable local requirements before sale.",
    image: "https://www.organicseeds4you.com/9034-large_default/betel-orah-palma-seme-areca-catechu.jpg"
  },
  {
    name: "Cinnamon",
    description: "The aromatic inner bark of a tree, with a sweet, warm fragrance and flavour.",
    uses: "Curries, rice dishes, desserts, drinks, baked goods and spice blends.",
    forms: "Quills; broken pieces; chips; ground cinnamon.",
    image: "https://images.unsplash.com/photo-1512389238664-e68d7988ebac?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Turmeric",
    description: "A golden-yellow rhizome with an earthy flavour and natural colouring properties.",
    uses: "Curries, rice dishes, marinades, sauces and seasoning blends.",
    forms: "Dried fingers; slices; ground turmeric.",
    image: "https://images.unsplash.com/photo-1768729341078-9da4e0ea959e?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Coriander",
    description: "Coriander seeds have a mild, citrus-like and slightly nutty aroma.",
    uses: "Curry powders, spice blends, marinades, soups and vegetable dishes.",
    forms: "Whole seeds; ground coriander.",
    image: "https://cdn11.bigcommerce.com/s-ull9qh3m1o/images/stencil/1280x1280/products/1114/199808/COR003__40607.1618353717.jpg?c=2"
  },
  {
    name: "Cumin",
    description: "Cumin seeds have a distinctive earthy, warm aroma and flavour.",
    uses: "Curries, rice dishes, lentils, vegetables, meat preparations and spice blends.",
    forms: "Whole seeds; ground cumin.",
    image: "https://www.fantasia-aroma.de/2484-large_default/kreuzkuemmeloel-cuminum-cyminum-naturreines-oele.jpg"
  },
  {
    name: "Fennel Seeds",
    description: "Fennel seeds have a sweet, mild, anise-like flavour and aroma.",
    uses: "Spice blends, curries, breads, pickles and some traditional after-meal preparations.",
    forms: "Whole seeds; ground fennel.",
    image: "https://images.unsplash.com/photo-1701189975806-97b11541ec82?auto=format&fit=crop&w=900&q=85"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".navigation");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }

  // Apply the same image fallback to the Home page showcase images.
  document.querySelectorAll(".promo-card img").forEach(img => {
    img.addEventListener("error", () => handleImageError(img));
  });

  renderProducts();
  setupProductQuantityControls();
  setupRevealAnimations();
  selectProductFromUrl();

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", sendEnquiry);
  }
});

// Used by both product images and Home page showcase images.
function handleImageError(img) {
  if (img.dataset.fallbackUsed === "true") {
    img.style.visibility = "hidden";
    return;
  }

  img.dataset.fallbackUsed = "true";
  img.src = FALLBACK_IMAGE;
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = products.map((product, index) => {
    return `
      <article class="product-card reveal-card" data-product="${product.name}">
        <div class="product-photo">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            referrerpolicy="no-referrer"
            onerror="handleImageError(this)"
          >
          <span class="product-number">${String(index + 1).padStart(2, "0")}</span>
        </div>

        <div class="product-info">
          <p class="product-kicker">WHOLE SPICE</p>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p><strong>Common uses:</strong> ${product.uses}</p>

          <div class="product-forms">
            <strong>AVAILABLE FORMS</strong><br>
            ${product.forms}
          </div>

          <div class="quantity-panel" data-grams="250">
            <div class="quantity-heading">
              <span>Quantity</span>
              <span class="minimum-note">Minimum 250 g</span>
            </div>
            <div class="quantity-stepper">
              <button class="quantity-btn quantity-minus" type="button" aria-label="Decrease quantity" disabled>−</button>
              <output class="quantity-value" aria-live="polite">250 g</output>
              <button class="quantity-btn quantity-plus" type="button" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <button class="btn btn-gold product-whatsapp" type="button">
            Enquire on WhatsApp <span aria-hidden="true">↗</span>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function formatQuantity(grams) {
  const kg = Math.floor(grams / 1000);
  const remaining = grams % 1000;

  if (kg === 0) return `${remaining} g`;
  if (remaining === 0) return `${kg} kg`;
  return `${kg} kg ${remaining} g`;
}

function setupProductQuantityControls() {
  const grid = document.getElementById("product-grid");
  if (!grid || grid.dataset.quantityReady === "true") return;
  grid.dataset.quantityReady = "true";

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card");
    if (!card) return;

    const panel = card.querySelector(".quantity-panel");
    if (!panel) return;

    let grams = Number(panel.dataset.grams || 250);

    if (event.target.closest(".quantity-plus")) {
      grams += 250;
      panel.dataset.grams = String(grams);
      panel.querySelector(".quantity-value").textContent = formatQuantity(grams);
      panel.querySelector(".quantity-minus").disabled = false;
      return;
    }

    if (event.target.closest(".quantity-minus")) {
      grams = Math.max(250, grams - 250);
      panel.dataset.grams = String(grams);
      panel.querySelector(".quantity-value").textContent = formatQuantity(grams);
      panel.querySelector(".quantity-minus").disabled = grams === 250;
      return;
    }

    if (event.target.closest(".product-whatsapp")) {
      const product = card.dataset.product;
      const quantity = formatQuantity(grams);
      const text =
        `Hello Ayzen Lanka Enterprises,\\n\\nI would like to enquire about:\\nProduct: ${product}\\nQuantity: ${quantity}\\n\\nPlease share availability and details. Thank you.`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      const whatsappWindow = window.open(url, "_blank");
      if (!whatsappWindow) window.location.href = url;
    }
  });
}

function setupRevealAnimations() {
  const items = document.querySelectorAll(".product-card, .section-heading, .intro, .about-content, .contact-layout, .cta-band");
  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => {
    item.classList.add("reveal-on-scroll");
    observer.observe(item);
  });
}

function sendEnquiry(event) {
  event.preventDefault();

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const product = document.getElementById("product-choice").value;
  const topic = document.getElementById("enquiry-topic").value;
  const message = document.getElementById("customer-message").value.trim();

  const text =
    `Hello Ayzen Lanka Enterprises,\n\nName: ${name}\nPhone: ${phone}\nProduct: ${product}\nEnquiry: ${topic}\nMessage: ${message || "Not provided"}`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const whatsappWindow = window.open(whatsappUrl, "_blank");
  if (!whatsappWindow) window.location.href = whatsappUrl;
}

function selectProductFromUrl() {
  const productSelect = document.getElementById("product-choice");
  if (!productSelect) return;

  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  if (!requestedProduct) return;

  const matchingOption = Array.from(productSelect.options).find(
    option => option.value.toLowerCase() === requestedProduct.toLowerCase() ||
      option.textContent.toLowerCase() === requestedProduct.toLowerCase()
  );
  if (matchingOption) productSelect.value = matchingOption.value;
}
