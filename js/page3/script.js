function setupImageSwitcher(container) {
    const main = container.querySelector('.main-image');
    const thumbs = container.querySelectorAll('.thumbnail');
    thumbs.forEach(t => {
      t.addEventListener('click', () => {
        main.src = t.src;
      });
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.p3kvimage').forEach(container => {
      setupImageSwitcher(container);
    });
  });