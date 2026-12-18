const viewer = document.querySelector(".figure-viewer");

if (viewer?.showModal) {
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("figcaption");

  document.querySelectorAll(".paper-figure").forEach((link) => {
    link.addEventListener("click", (event) => {
      // On narrow screens the inline figure already fills the column. Open the original for pinch zoom.
      if (window.matchMedia("(max-width: 560px)").matches) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      caption.textContent = link.closest("article").querySelector("h3").textContent.trim();
      viewer.showModal();
    });
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
