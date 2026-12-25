const cartCountEl = document.getElementById("cartCount");
const toastEl = document.getElementById("toast");
const searchBtn = document.getElementById("searchBtn");
const searchBar = document.getElementById("searchBar");
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");

let cartCount = 0;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function addToCart(label = "Органикалык себет") {
  cartCount += 1;
  cartCountEl.textContent = cartCount;
  showToast(`${label} себетке кошулду (${cartCount})`);
}

// Издөө жана мобилдик меню
searchBtn.addEventListener("click", () => {
  searchBar.hidden = !searchBar.hidden;
  if (!searchBar.hidden) {
    document.getElementById("searchInput").focus();
  }
});

burgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Баскычтар
document.getElementById("orderNowBtn").addEventListener("click", () => addToCart("Hero себет"));
document.getElementById("appOrderBtn").addEventListener("click", () => addToCart("App себет"));
document.getElementById("cartBtn").addEventListener("click", () => showToast(`Себетте ${cartCount} товар бар`));
document.getElementById("registerBtn").addEventListener("click", () => showToast("Каттоо бөлүмү ачылды"));
document.getElementById("exploreBtn").addEventListener("click", () => {
  document.getElementById("special").scrollIntoView({ behavior: "smooth" });
  showToast("Атайын азыктар көрсөтүлдү");
});

// Why We Are The Best карталарын активдештирүү
const featureCards = document.querySelectorAll(".feature-card");
featureCards.forEach((card) => {
  card.addEventListener("click", () => {
    featureCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
  });
});

// Кардарлардын пикирлерин алмаштыруу
const reviews = [
  {
    author: "Ahmed Hridoy",
    text: "Азыктар ар дайым жаңы, таңгагы бекем жана жеткирүү убагында келет.",
    stars: "★★★★☆",
  },
  {
    author: "Aizadabekova N.",
    text: "Мөмө-жемиштердин даамы абдан жакшы, онлайн заказ берүү өтө ыңгайлуу.",
    stars: "★★★★★",
  },
  {
    author: "Timur S.",
    text: "24/7 колдоо кызматы суроолорго тез жооп берет, кайрадан буйрутма берем.",
    stars: "★★★★☆",
  },
];

let reviewIndex = 0;
const reviewTextEl = document.getElementById("reviewText");
const reviewAuthorEl = document.getElementById("reviewAuthor");
const reviewStarsEl = document.getElementById("reviewStars");
const prevReviewBtn = document.getElementById("prevReview");
const nextReviewBtn = document.getElementById("nextReview");

function renderReview() {
  const item = reviews[reviewIndex];
  reviewTextEl.textContent = item.text;
  reviewAuthorEl.textContent = item.author;
  reviewStarsEl.textContent = item.stars;
}

prevReviewBtn.addEventListener("click", () => {
  reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
  prevReviewBtn.classList.add("active");
  nextReviewBtn.classList.remove("active");
  renderReview();
});

nextReviewBtn.addEventListener("click", () => {
  reviewIndex = (reviewIndex + 1) % reviews.length;
  nextReviewBtn.classList.add("active");
  prevReviewBtn.classList.remove("active");
  renderReview();
});