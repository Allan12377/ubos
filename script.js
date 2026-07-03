const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const filterBtns = document.querySelectorAll(".filters button");
const releases = document.querySelectorAll(".releases article");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(item => item.classList.toggle("active", item === btn));
    releases.forEach(item => {
      item.classList.toggle(
        "hidden",
        filter !== "all" && item.dataset.month !== filter
      );
    });
  });
});

filterBtns[0]?.classList.add("active");

searchForm.addEventListener("submit", event => {
  event.preventDefault();

  const term = searchInput.value.toLowerCase().trim();
  filterBtns.forEach(item => item.classList.remove("active"));

  releases.forEach(item => {
    item.classList.toggle(
      "hidden",
      term && !item.textContent.toLowerCase().includes(term)
    );
  });

  document.getElementById("publications").scrollIntoView({
    behavior: "smooth"
  });
});
