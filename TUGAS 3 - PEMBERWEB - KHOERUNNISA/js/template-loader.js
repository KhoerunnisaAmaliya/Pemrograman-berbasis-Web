(function injectTemplates() {
  const templateMap = [
    { id: "stock-table", path: "templates/stock-table.html" },
    { id: "do-tracking", path: "templates/do-tracking.html" },
    { id: "order-form", path: "templates/order-form.html" },
    { id: "status-badge", path: "templates/status-badge.html" },
    { id: "app-modal", path: "templates/app-modal.html" },
  ];

  window.templates = window.templates || {};

  templateMap.forEach(({ id, path }) => {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", path, false);
      xhr.send();

      if (xhr.status >= 200 && xhr.status < 300) {
        const templateEl = document.createElement("template");
        templateEl.id = id;
        templateEl.innerHTML = xhr.responseText.trim();
        document.body.appendChild(templateEl);
        window.templates[id] = xhr.responseText.trim();
      } else {
        console.error(`Gagal memuat template ${id} dari ${path}`);
      }
    } catch (error) {
      console.error(`Error memuat template ${id}:`, error);
    }
  });
})();

