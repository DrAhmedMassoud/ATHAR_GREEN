
(() => {
  "use strict";

  const search = document.getElementById("lawSearch");
  const grid = document.getElementById("lawGrid");
  if (!grid) return;

  const getCards = () => [...grid.querySelectorAll(".law-card")];
  const filters = [...document.querySelectorAll(".law-filter")];
  const count = document.getElementById("lawResultsCount");
  const empty = document.getElementById("lawEmpty");
  const dialog = document.getElementById("lawPreviewDialog");
  const frame = document.getElementById("lawPdfFrame");
  const title = document.getElementById("lawPreviewTitle");
  const close = document.getElementById("lawPreviewClose");
  const download = document.getElementById("lawDownloadLink");

  let activeFilter = "all";

  function applyFilters() {
    const q = (search?.value || "").trim().toLocaleLowerCase("ar");
    let visible = 0;
    getCards().forEach(card => {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchText = (card.dataset.search || card.textContent || "").toLocaleLowerCase("ar");
      const searchMatch = !q || searchText.includes(q);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible !== 0;
  }

  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filters.forEach(item => item.classList.toggle("active", item === btn));
      applyFilters();
    });
  });
  search?.addEventListener("input", applyFilters);

  function closePreview() {
    if (dialog?.open) dialog.close();
    if (frame) frame.src = "about:blank";
  }
  close?.addEventListener("click", closePreview);
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) closePreview();
  });
  dialog?.addEventListener("close", () => {
    if (frame) frame.src = "about:blank";
  });

  document.querySelectorAll(".js-preview-pdf").forEach(btn => {
    btn.addEventListener("click", () => {
      const file = btn.dataset.file;
      if (!file) return;
      /* متصفحات الموبايل لا تعرض PDF داخل الصفحة: يُفتح الملف مباشرة */
      if (/\.pdf($|[?#])/i.test(file) && (navigator.pdfViewerEnabled === false || /Android|iPhone|iPad/i.test(navigator.userAgent))) { window.location.assign(file); return; }
      if (!dialog || !frame) return;
      if (title) title.textContent = btn.dataset.title || "عرض المستند";
      frame.src = `${file}#toolbar=1&navpanes=0&view=FitH`;
      if (download) {
        download.href = file;
        download.setAttribute("download", "");
      }
      dialog.showModal();
    });
  });

  window.AtharLaws = { refresh: applyFilters };
  applyFilters();
})();
