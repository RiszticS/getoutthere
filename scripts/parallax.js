(function () {
  const parallax = document.querySelector(".parallax");

  const clouds = document.getElementById("clouds");
  const sky = document.getElementById("sky");
  const mountainTwo = document.getElementById("mountainTwo");
  const mountainOne = document.getElementById("mountainOne");
  const mountainSmall = document.getElementById("mountainSmall");
  const dave = document.getElementById("dave");

  // a logó/szöveg amit el akarsz tüntetni (nálad id="logoParallax")
  const logoParallax = document.getElementById("logoParallax");

  // sebességek (smooth + transform)
  const layers = [
    { el: clouds, k: -0.3 },
    { el: sky, k: -0.4 },
    { el: mountainTwo, k: -0.45 },
    { el: mountainOne, k: -0.505 },
    { el: mountainSmall, k: -0.77 },
    { el: dave, k: -1.08 },
  ].filter((l) => l.el); // ha valamelyik nincs a DOM-ban, ne dőljön el

  let target = 0;
  let current = 0;
  let raf = 0;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // csak a parallax szekción belüli “local scroll”
  function getLocalScroll() {
    const rect = parallax.getBoundingClientRect();
    const local = -rect.top;
    return clamp(local, 0, parallax.offsetHeight);
  }

  // beállítások
  const hideAt = 0.35; // 0..1 progress: kisebb = hamarabb tűnik el
  const showAt = 0.35; // hiszterézis: kicsit lejjebb jön vissza, hogy ne villogjon

  function apply(y) {
    for (const l of layers) {
      l.el.style.transform = `translate3d(0, ${y * l.k}px, 0)`;
    }

    // logo HARD eltűnés (nem halványul)
    if (logoParallax) {
      const p = y / parallax.offsetHeight; // 0..1

      const hidden = logoParallax.dataset.hidden === "1";

      if (!hidden && p >= hideAt) {
        logoParallax.dataset.hidden = "1";
        logoParallax.style.opacity = "0";
        logoParallax.style.pointerEvents = "none";
      } else if (hidden && p <= showAt) {
        logoParallax.dataset.hidden = "0";
        logoParallax.style.opacity = "1";
        logoParallax.style.pointerEvents = "auto";
      }
    }
  }

  function tick() {
    // smooth lerp (minél kisebb, annál “lágyabb”)
    current += (target - current) * 0.18;

    apply(current);

    if (Math.abs(target - current) > 0.1) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
    }
  }

  function onScrollOrResize() {
    target = getLocalScroll();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });

  // első render
  onScrollOrResize();
})();
