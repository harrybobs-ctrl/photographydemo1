/* Applies the selected customer's details from site-config.js to every page. */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || { clients: {} };

  /* ---------- 1. Work out which customer this demo is for ---------- */
  function pickClient() {
    var slug = "";
    try { slug = new URLSearchParams(location.search).get("client") || ""; } catch (e) {}
    slug = slug.trim().toLowerCase();
    if (!slug || !CFG.clients[slug]) {
      try { slug = sessionStorage.getItem("demoClient") || ""; } catch (e) { slug = ""; }
    }
    if (!slug || !CFG.clients[slug]) slug = CFG.defaultClient;
    try { sessionStorage.setItem("demoClient", slug); } catch (e) {}
    return slug;
  }
  var slug = pickClient();
  var C = CFG.clients[slug] || {};
  window.ACTIVE_CLIENT = { slug: slug, data: C };

  /* ---------- 2. Build the token list ---------- */
  var digits = function (s) { return String(s || "").replace(/[^\d+]/g, ""); };
  var areas = (C.areasServed || []).slice();
  var T = {
    businessName: C.businessName || "",
    tagline: C.tagline || "",
    photographerName: C.photographerName || "",
    phone: C.phone || "",
    phoneHref: "tel:" + digits(C.phone),
    whatsapp: C.whatsapp || "",
    whatsappHref: "https://wa.me/" + digits(C.whatsapp).replace("+", ""),
    email: C.email || "",
    emailHref: "mailto:" + (C.email || ""),
    address: C.address || "",
    city: C.city || "",
    state: C.state || "Tamil Nadu",
    areas: areas.join(", "),
    googleMapsUrl: C.googleMapsUrl || "#",
    facebook: C.facebook || "",
    instagram: C.instagram || "",
    youtube: C.youtube || "",
    pinterest: C.pinterest || "",
    foundedYear: C.foundedYear || "",
    years: C.foundedYear ? String(new Date().getFullYear() - C.foundedYear) + "+" : "10+",
    weddingsShot: C.weddingsShot || "500+",
    year: String(new Date().getFullYear()),
    initials: (C.businessName || "").split(/\s+/).filter(function (w) { return /^[A-Za-z]/.test(w); }).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase()
  };
  var RX = /\{\{\s*(\w+)\s*\}\}/g;
  function fill(str) { return str.replace(RX, function (m, k) { return k in T ? T[k] : m; }); }

  /* ---------- 3. Replace tokens in text and attributes ---------- */
  function applyTokens(root) {
    document.title = fill(document.title);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = walker.nextNode())) if (n.nodeValue.indexOf("{{") > -1) list.push(n);
    list.forEach(function (node) { node.nodeValue = fill(node.nodeValue); });
    var attrs = ["href", "content", "alt", "title", "aria-label", "placeholder", "value", "data-wa-text"];
    attrs.forEach(function (a) {
      document.querySelectorAll("[" + a + '*="{{"]').forEach(function (el) { el.setAttribute(a, fill(el.getAttribute(a))); });
    });
  }

  /* ---------- 4. Lists, social links, maps ---------- */
  function applyLists() {
    document.querySelectorAll("[data-list='areas']").forEach(function (ul) {
      ul.innerHTML = "";
      areas.forEach(function (a) { var li = document.createElement("li"); li.textContent = a; ul.appendChild(li); });
    });
    document.querySelectorAll("[data-social]").forEach(function (a) {
      var url = C[a.getAttribute("data-social")];
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
      else a.parentElement && a.parentElement.tagName === "LI" ? a.parentElement.remove() : a.remove();
    });
    document.querySelectorAll("[data-map]").forEach(function (frame) {
      frame.src = "https://www.google.com/maps?q=" + encodeURIComponent(T.address) + "&output=embed";
    });
  }

  /* ---------- 5. SEO: canonical, Open Graph, structured data ---------- */
  function applySeo() {
    var base = (CFG.siteUrl || "").replace(/\/?$/, "/");
    var path = document.documentElement.getAttribute("data-path") || "";
    var url = base + path;
    var canon = document.querySelector("link[rel=canonical]");
    if (canon && base.indexOf("USERNAME/") === -1) canon.href = url;
    var ogu = document.querySelector("meta[property='og:url']");
    if (ogu && base.indexOf("USERNAME/") === -1) ogu.content = url;
    if (C.socialImage) {
      document.querySelectorAll("meta[property='og:image'],meta[name='twitter:image']").forEach(function (m) { m.content = C.socialImage; });
    }
    var sameAs = ["facebook", "instagram", "youtube", "pinterest"].map(function (k) { return C[k]; }).filter(Boolean);
    var biz = {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": base + "#business",
      name: T.businessName,
      slogan: T.tagline,
      description: "Wedding photography, candid photography and cinematic wedding films in " + T.city + ", " + T.state + ".",
      url: base,
      telephone: T.phone,
      email: T.email,
      image: (document.querySelector("meta[property='og:image']") || {}).content,
      priceRange: "₹₹",
      founder: { "@type": "Person", name: T.photographerName },
      address: { "@type": "PostalAddress", streetAddress: T.address, addressLocality: T.city, addressRegion: T.state, addressCountry: "IN" },
      areaServed: areas.map(function (a) { return { "@type": "City", name: a }; }),
      hasMap: T.googleMapsUrl,
      sameAs: sameAs
    };
    addJsonLd(biz);
    var crumbs = document.querySelectorAll(".breadcrumbs a, .breadcrumbs [aria-current]");
    if (crumbs.length) {
      addJsonLd({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: Array.prototype.map.call(crumbs, function (c, i) {
          var p = c.getAttribute("data-crumb") || "";
          return { "@type": "ListItem", position: i + 1, name: c.textContent.trim(), item: base + p };
        })
      });
    }
    var faqs = document.querySelectorAll(".faq-item");
    if (faqs.length) {
      addJsonLd({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: Array.prototype.map.call(faqs, function (f) {
          return { "@type": "Question", name: f.querySelector("summary").textContent.trim(),
            acceptedAnswer: { "@type": "Answer", text: f.querySelector(".faq-answer").textContent.trim() } };
        })
      });
    }
  }
  function addJsonLd(obj) {
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  }

  /* ---------- 6. Enquiry form → WhatsApp message (no server needed) ---------- */
  function applyForm() {
    var form = document.querySelector("#enquiry-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var msg = "Hello " + T.businessName + "!%0A" +
        ["Name: " + d.get("name"), "Phone: " + d.get("phone"), "Event: " + d.get("event"),
         "Date: " + (d.get("date") || "-"), "Venue: " + (d.get("venue") || "-"), "Message: " + (d.get("message") || "-")]
          .map(encodeURIComponent).join("%0A");
      window.open(T.whatsappHref + "?text=" + msg, "_blank", "noopener");
      var note = form.querySelector(".form-note");
      if (note) note.textContent = "Thank you! WhatsApp has opened with your enquiry. Press send and we'll reply shortly.";
    });
  }

  /* ---------- 7. Reveal-on-scroll ---------- */
  function applyReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  function init() {
    applyTokens(document.body);
    applyLists();
    applySeo();
    applyForm();
    document.documentElement.classList.remove("cfg-pending");
    applyReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
