document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".product-item");

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-type").toLowerCase();

        items.forEach(item => {
          const title = item.getAttribute("data-title").toLowerCase();
             if (type === 'all') {
          product.classList.remove('custom-hidden');
        } elseif (title.includes(type)) {
             product.classList.remove('custom-hidden');
          } else {
            product.classList.add('custom-hidden');
          }
        });
      });
    });
});
