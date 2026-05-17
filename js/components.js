// Loads reusable HTML partials into the page.
window.AutoFlowComponents = {
  async loadIncludes(root = document) {
    const includeNodes = Array.from(root.querySelectorAll("[data-include]"));
    await Promise.all(includeNodes.map(async (node) => {
      const filePath = node.getAttribute("data-include");

      try {
        const response = await fetch(filePath);

        if (!response.ok) {
          throw new Error(`Failed to load ${filePath}`);
        }

        node.outerHTML = await response.text();
      } catch (error) {
        console.error(error);
        node.outerHTML = `<div class="component-error">Unable to load component: ${filePath}</div>`;
      }
    }));
  }
};
