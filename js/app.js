/* Mobile menu */
const btn = document.getElementById("menu-button");
const menu = document.getElementById("mobile-menu");
const icon = document.getElementById("menu-icon");

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");

  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

/* Filter modal on feed page */
const openBtn = document.getElementById("open-modal");
const modal = document.getElementById("filter-modal");
const closeBtn = document.getElementById("close-filters");

/* Open modal */
if (openBtn && modal) {
  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });
}

/* Close modal */
if (closeBtn && modal) {
  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });
}

/* Close modal when clicking outside of it */
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });
}
