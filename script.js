const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const cards = [...document.querySelectorAll(".software-card")];
const emptyState = document.querySelector("#empty-state");
let activeCategory = "all";
let activeAudience = "all";

function filterCards(query = "") {
  const text = query.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchesText = !text || card.textContent.toLowerCase().includes(text);
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesAudience = activeAudience === "all" || card.dataset.audience.includes(activeAudience);
    const show = matchesText && matchesCategory && matchesAudience;
    card.hidden = !show;
    if (show) visible += 1;
  });
  emptyState.hidden = visible !== 0;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterCards(searchInput.value);
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll("[data-search]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    filterCards(searchInput.value);
    document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-category]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    filterCards(searchInput.value);
  });
});

document.querySelectorAll("[data-audience]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-audience]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeAudience = button.dataset.audience;
    filterCards(searchInput.value);
  });
});
