document.querySelectorAll("[data-email-u][data-email-d]").forEach((el) => {
  el.addEventListener("click", () => {
    const u = el.getAttribute("data-email-u");
    const d = el.getAttribute("data-email-d");
    if (u && d) window.location.href = `mailto:${u}@${d}`;
  });
});
