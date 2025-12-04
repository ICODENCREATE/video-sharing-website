document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("searchInput");
  const cards = document.querySelectorAll(".video-card");

  input.addEventListener("input", () => {
    const term = input.value.toLowerCase();

    cards.forEach(card => {
      const title = card.getAttribute("data-title").toLowerCase();
      card.style.display = title.includes(term) ? "block" : "none";
    });
  });
});
