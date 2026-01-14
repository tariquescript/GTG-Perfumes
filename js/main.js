const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.style.display =
    navMenu.style.display === "flex" ? "none" : "flex";
});


/* ================= PRODUCT LOGIC ================= */

const productImages = [
  "assets/images/Group 1000004093.png",
  "assets/images/Group 1000004277.png",
  "assets/images/Group 1000004283.png"
];

let productIndex = 0;
let fragrance = "gtg";
let purchase = "single";

function updateProductGallery() {
  document.getElementById("productMainImage").src =
    productImages[productIndex];

  document.querySelectorAll(".gallery-dots .dot")
    .forEach((d, i) =>
      d.classList.toggle("active", i === productIndex)
    );
}

function setProduct(i) {
  productIndex = i;
  updateProductGallery();
}

function nextProduct() {
  productIndex = (productIndex + 1) % productImages.length;
  updateProductGallery();
}

function prevProduct() {
  productIndex =
    (productIndex - 1 + productImages.length) % productImages.length;
  updateProductGallery();
}

/* CART LOGIC */
function updateCartLink() {
  document.getElementById("addToCart").href =
    `https://dummycart.com/${fragrance}-${purchase}`;
}

document.querySelectorAll('input[name="fragrance"]').forEach(r => {
  r.addEventListener("change", e => {
    fragrance = e.target.value;
    updateCartLink();
  });
});

document.querySelectorAll('input[name="purchase"]').forEach(r => {
  r.addEventListener("change", e => {
    purchase = e.target.value;

    document.getElementById("singleBox")
      .classList.toggle("hidden", purchase !== "single");

    document.getElementById("doubleBox")
      .classList.toggle("hidden", purchase !== "double");

    updateCartLink();
  });
});


document.querySelectorAll('.fragrance-card input').forEach((radio, index) => {
  radio.addEventListener('change', () => {
    productIndex = index;
    updateProductGallery();
  });
});


/* ================= PERCENTAGE COUNTER ANIMATION ================= */

const percentageSection = document.getElementById("percentageSection");
const percentageNumbers = document.querySelectorAll(".percentage-number");

let percentageAnimated = false;

const percentageObserver = new IntersectionObserver(
  entries => {
    if (entries[0].isIntersecting && !percentageAnimated) {
      percentageAnimated = true;

      percentageNumbers.forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        let count = 0;

        const interval = setInterval(() => {
          count++;
          el.textContent = count + "%";

          if (count >= target) {
            clearInterval(interval);
          }
        }, 20);
      });
    }
  },
  { threshold: 0.4 }
);

percentageObserver.observe(percentageSection);


document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navMenu.style.display = "none";
    }
  });
});
