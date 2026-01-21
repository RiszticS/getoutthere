(function () {
  const parallax = document.querySelector(".parallax");

  const four = document.getElementById("four");
  const three = document.getElementById("three");
  const two = document.getElementById("two");
  const one = document.getElementById("one");
  const nullfive = document.getElementById("nullfive");
  const nulll = document.getElementById("nulll");

  // sebességek (ugyanaz a hangulat, csak smooth + transform)
  const layers = [
    { el: four, k: -0.3 },
    { el: three, k: -0.4 },
    { el: two, k: -0.45 },
    { el: one, k: -0.505 },
    { el: nullfive, k: -0.77 },
    { el: nulll, k: -1.08 },
  ];

  let target = 0;
  let current = 0;
  let raf = 0;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  // csak a parallax szekción belüli “local scroll” számít
  function getLocalScroll() {
    const rect = parallax.getBoundingClientRect();
    // rect.top: 0 amikor a szekció tetején vagy
    // ahogy görgetsz, rect.top negatív -> local nő
    const local = -rect.top;
    return clamp(local, 0, parallax.offsetHeight);
  }

  function apply(y) {
    for (const l of layers) {
      l.el.style.transform = `translate3d(0, ${y * l.k}px, 0)`;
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
