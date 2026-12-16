/* Portfolio filters, accessible lightbox and testimonial slider. */
(function () {
  "use strict";
  function initFilters() {
    var bar = document.querySelector(".filter-bar");
    if (!bar) return;
    var items = document.querySelectorAll(".gallery [data-cat]");
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      items.forEach(function (it) {
        var show = f === "all" || it.getAttribute("data-cat").split(" ").indexOf(f) > -1;
        it.hidden = !show;
      });
    });
  }

  function initLightbox() {
    var links = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    if (!links.length) return;
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo viewer");
    box.hidden = true;
    box.innerHTML = '<button class="lb-btn lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-btn lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lb-btn lb-next" aria-label="Next photo">&#8250;</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("figcaption"), idx = 0, last = null;
    function visible() { return links.filter(function (l) { return !l.closest("[hidden]"); }); }
    function show(i) {
      var v = visible(); if (!v.length) return;
      idx = (i + v.length) % v.length;
      var l = v[idx], t = l.querySelector("img");
      img.src = l.getAttribute("href");
      img.alt = t ? t.alt : "";
      cap.textContent = t ? t.alt : "";
    }
    function open(l) { last = l; box.hidden = false; document.body.classList.add("no-scroll"); show(visible().indexOf(l)); box.querySelector(".lb-close").focus(); }
    function close() { box.hidden = true; img.src = ""; document.body.classList.remove("no-scroll"); if (last) last.focus(); }
    links.forEach(function (l) { l.addEventListener("click", function (e) { e.preventDefault(); open(l); }); });
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    box.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    var sx = 0;
    box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }

  function initSlider() {
    document.querySelectorAll(".quote-slider").forEach(function (s) {
      var slides = s.querySelectorAll(".quote"), dots = s.querySelector(".quote-dots"), i = 0, timer;
      if (slides.length < 2 || !dots) return;
      slides.forEach(function (_, n) {
        var b = document.createElement("button");
        b.setAttribute("aria-label", "Show review " + (n + 1));
        b.addEventListener("click", function () { go(n); restart(); });
        dots.appendChild(b);
      });
      function go(n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (q, k) { q.classList.toggle("is-active", k === i); q.setAttribute("aria-hidden", String(k !== i)); });
        dots.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-current", String(k === i)); });
      }
      function restart() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 7000); }
      go(0); restart();
    });
  }

  function init() { initFilters(); initLightbox(); initSlider(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
