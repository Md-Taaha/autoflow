// Main entry point. It loads all partials first, then activates section-level scripts.
document.addEventListener("DOMContentLoaded", async () => {
  await window.AutoFlowComponents.loadIncludes();
  window.AutoFlowNavbar.init();
  window.AutoFlowAnimations.initRevealAnimations();
  window.AutoFlowFaq.init();
  window.AutoFlowBooking.init();
});
