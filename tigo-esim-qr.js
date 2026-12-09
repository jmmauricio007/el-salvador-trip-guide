document.querySelectorAll("[data-tigo-install-panel]").forEach(function (panel) {
  const image = panel.querySelector("img");
  const fallback = panel.querySelector("[data-tigo-qr-fallback]");
  function update() {
    const available = image.complete && image.naturalWidth > 0;
    image.hidden = !available;
    fallback.hidden = available;
    panel.dataset.qrState = available ? "ready" : "unavailable";
  }
  image.addEventListener("load", update);
  image.addEventListener("error", update);
  if (image.complete) update();
});

