document.addEventListener("DOMContentLoaded", function() {
  const slider = document.querySelector(".slider-wrapper");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  if (slider && prev && next) {
    prev.addEventListener("click", () => {
      slider.scrollBy({ left: -300, behavior: "smooth" });
    });
    next.addEventListener("click", () => {
      slider.scrollBy({ left: 300, behavior: "smooth" });
    });
  }
});