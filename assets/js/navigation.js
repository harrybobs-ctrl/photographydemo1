/* Sticky header, mobile menu, active link, and keeping ?client= on every internal link. */
(function () {
  "use strict";
  function init() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.querySelector("#site-menu");

    /* Keep the customer's demo link on every internal link */
    var slug = window.ACTIVE_CLIENT && window.ACTIVE_CLIENT.slug;
    var def = window.SITE_CONFIG && window.SITE_CONFIG.defaultClient;
    if (slug && slug !== def) {
      document.querySelectorAll("a[href]").forEach(function (a) {
        var h = a.getAttribute("href");
        if (!h || /^(https?:|mailto:|tel:|#|javascript:|\/\/)/i.test(h)) return;
        var parts = h.split("#");
        var path = parts[0];
        path += (path.indexOf("?") > -1 ? "&" : "?") + "client=" + encodeURIComponent(slug);
        a.setAttribute("href", path + (parts[1] !== undefined ? "#" + parts[1] : ""));
      });
    }

    /* Solid header after scrolling */
    function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Mobile menu */
    function close() {
      document.body.classList.remove("menu-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = !document.body.classList.contains("menu-open");
        document.body.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        if (open) { var first = menu.querySelector("a"); if (first) first.focus(); }
      });
      menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); toggle.focus(); } });
      window.addEventListener("resize", function () { if (window.innerWidth >= 1280) close(); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
