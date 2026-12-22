document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Hands follow the mouse (desktop only) ---------- */
  const hero  = document.querySelector(".hero");
  const hands = document.querySelector(".hands");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (hero && hands && canHover) {
    hero.addEventListener("mousemove", (e) => {
      const r  = hero.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2;
      const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2;
      hands.style.setProperty("--px", (nx * 35).toFixed(1) + "px");
      hands.style.setProperty("--py", (ny * 20).toFixed(1) + "px");
    });
    hero.addEventListener("mouseleave", () => {
      hands.style.setProperty("--px", "0px");
      hands.style.setProperty("--py", "0px");
    });
  }

  /* ---------- 2. Reveal sections as you scroll ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    items.forEach((el, i) => {
      // small stagger for items that sit side by side
      el.style.transitionDelay = ((i % 3) * 80) + "ms";
      io.observe(el);
    });
  }

  /* ---------- 3. Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
