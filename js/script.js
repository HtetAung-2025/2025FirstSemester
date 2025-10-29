const track = document.getElementById('imageTrack');
  const originalImages = Array.from(track.children);


  while (track.offsetWidth < window.innerWidth * 2) {
    originalImages.forEach(img => {
      const clone = img.cloneNode(true);
      track.appendChild(clone);
    });
  }

  let position = -track.offsetWidth;

  function animate() {
    position += 1; 
    if (position >= 0) {
      position = -track.offsetWidth;
    }
    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  animate();

  
  document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");   // show/hide menu
        hamburger.classList.toggle("open");   // animate hamburger -> X
    });
});
