document.addEventListener("DOMContentLoaded", function() {
  const track = document.querySelector(".slider-track");
  const items = document.querySelectorAll(".slider-item");
  const prevBtn = document.querySelector(".custom-slider-btn.prev");
  const nextBtn = document.querySelector(".custom-slider-btn.next");

  let index = 0;
  let visible = 3; // varsayılan
  const total = items.length;

  function updateVisible() {
    if (window.innerWidth <= 768) {
      visible = 1; // mobil
    } else {
      visible = 3; // desktop
    }
  }

  function updateSlider() {
    const itemWidth = items[0].offsetWidth;
    track.style.transform = `translateX(${-index * itemWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    if (index < total - visible) {
      index++;
      updateSlider();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (index > 0) {
      index--;
      updateSlider();
    }
  });

  window.addEventListener("resize", () => {
    updateVisible();
    updateSlider();
  });

  // ilk yükleme anında
  updateVisible();
  updateSlider();
});
