// Tooltips for <EgfrChart /> (src/components/EgfrChart.astro).
// External file so it complies with CSP script-src 'self' (no inline scripts).
(() => {
  if (window.__egfrChartInit) return;
  window.__egfrChartInit = true;

  const init = (root) => {
    const frame = root.querySelector(".egfr-frame");
    const tip = root.querySelector(".egfr-tip");
    const pts = root.querySelectorAll(".egfr-pt");
    if (!frame || !tip || !pts.length) return;

    let active = null;

    const show = (pt) => {
      if (active && active !== pt) active.classList.remove("is-active");
      active = pt;
      pt.classList.add("is-active");
      tip.textContent = `${pt.dataset.name} · ${pt.dataset.date} · eGFR ${pt.dataset.value}`;
      tip.hidden = false;

      const dot = pt.querySelector(".egfr-dot") || pt;
      const f = frame.getBoundingClientRect();
      const b = dot.getBoundingClientRect();
      let left = b.left + b.width / 2 - f.left;
      const top = b.top - f.top;

      // Keep tooltip inside the frame horizontally.
      const half = tip.offsetWidth / 2;
      left = Math.max(half, Math.min(f.width - half, left));
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    };

    const hide = (pt) => {
      if (pt && pt !== active) return;
      if (active) active.classList.remove("is-active");
      active = null;
      tip.hidden = true;
    };

    pts.forEach((pt) => {
      // Native <title> is the no-JS fallback; remove it to avoid double tooltips.
      const t = pt.querySelector("title");
      if (t) t.remove();

      pt.addEventListener("pointerenter", () => show(pt));
      pt.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "mouse") hide(pt);
      });
      pt.addEventListener("focus", () => show(pt));
      pt.addEventListener("blur", () => hide(pt));
      pt.addEventListener("click", (e) => {
        e.stopPropagation();
        show(pt);
      });
      pt.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          hide();
          pt.blur();
        }
      });
    });

    // Tap/click elsewhere dismisses (touch devices).
    document.addEventListener("click", (e) => {
      if (active && !root.contains(e.target)) hide();
    });
    window.addEventListener("resize", () => active && show(active));
  };

  const run = () => document.querySelectorAll("[data-egfr-chart]").forEach(init);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
