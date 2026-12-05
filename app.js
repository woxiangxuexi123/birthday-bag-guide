"use strict";
(() => {
  const dialog = document.getElementById("image-dialog");
  const image = document.getElementById("dialog-image");
  const caption = document.getElementById("dialog-caption");
  const closeButton = document.getElementById("close-dialog");
  let trigger = null;
  if (!dialog || typeof dialog.showModal !== "function") return;
  document.querySelectorAll("[data-zoom]").forEach((button) => {
    button.addEventListener("click", () => {
      trigger = button;
      image.src = button.dataset.src;
      image.alt = button.querySelector("img").alt;
      caption.textContent = button.dataset.caption;
      dialog.showModal();
      document.body.classList.add("dialog-open");
      closeButton.focus();
    });
  });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    if (trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
  });
})();
