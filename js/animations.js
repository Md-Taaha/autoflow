// Shared scroll reveal behavior for every section block that uses .reveal.
window.AutoFlowAnimations = {
  initRevealAnimations() {
    const items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -30px 0px"
    });

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();

      if (rect.top < window.innerHeight) {
        item.classList.add("visible");
      } else {
        observer.observe(item);
      }
    });

    window.addEventListener("scroll", () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((item) => {
        const rect = item.getBoundingClientRect();

        if (rect.top < window.innerHeight + 120) {
          item.classList.add("visible");
        }
      });
    }, { passive: true });
  }
};
