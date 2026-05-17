// Mobile navigation is kept separate from desktop nav behavior.
window.AutoFlowNavbar = {
  init() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");
    const desktopLinks = document.querySelector("[data-desktop-nav-links]");
    const mobileLinks = document.querySelector("[data-mobile-nav-links]");

    if (!toggle || !mobileNav) {
      return;
    }

    if (desktopLinks && mobileLinks) {
      mobileLinks.innerHTML = desktopLinks.innerHTML;
    }

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("is-open");
      mobileNav.hidden = true;
    };

    const openMenu = () => {
      toggle.setAttribute("aria-expanded", "true");
      mobileNav.classList.add("is-open");
      mobileNav.hidden = false;
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";

      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }
};
