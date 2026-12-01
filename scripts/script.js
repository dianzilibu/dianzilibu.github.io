(function () {
  const navbar = document.getElementById("navbar");
  const heroParallax = document.getElementById("heroParallax");

  function onScroll() {
    const y = window.scrollY || 0;
    if (navbar) navbar.classList.toggle("scrolled", y > 24);
    if (heroParallax && y < window.innerHeight * 1.2) {
      heroParallax.style.transform = `translate3d(0, ${Math.round(y * 0.16)}px, 0)`;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
