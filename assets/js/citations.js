document.querySelectorAll(".links button[aria-controls]").forEach((toggle) => {
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  const citation = panel.querySelector("pre");
  const status = panel.querySelector('[role="status"]');

  toggle.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
    status.textContent = "";
  });

  panel.querySelector("button").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      status.textContent = "✓";
    } catch {
      citation.focus();
      window.getSelection()?.selectAllChildren(citation);
      status.textContent = "Press Ctrl+C or ⌘C to copy.";
    }
  });
});
