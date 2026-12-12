for (const button of document.querySelectorAll("[data-copy]")) {
  if (!navigator.clipboard) continue;
  const prompt = document.getElementById(button.dataset.copy);
  const status = button.nextElementSibling;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      status.textContent = " Copied.";
    } catch {
      status.textContent = " Select the prompt text to copy it.";
    }
  });
}
