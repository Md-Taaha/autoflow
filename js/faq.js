// FAQ behavior is isolated so the section can be edited without touching other scripts.
window.AutoFlowFaq = {
  init() {
    const faqButtons = document.querySelectorAll("[data-faq-button]");

    faqButtons.forEach((button, index) => {
      const item = button.closest(".faq-item");
      const answer = item?.querySelector(".faq-a");

      if (item && answer) {
        const panelId = `faq-panel-${index + 1}`;
        answer.id = panelId;
        button.setAttribute("aria-controls", panelId);
        button.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
      }

      button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const isOpen = item.classList.contains("open");

        document.querySelectorAll(".faq-item.open").forEach((entry) => {
          entry.classList.remove("open");
          const entryButton = entry.querySelector("[data-faq-button]");
          entryButton?.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("open");
          button.setAttribute("aria-expanded", "true");
        }
      });
    });
  }
};
