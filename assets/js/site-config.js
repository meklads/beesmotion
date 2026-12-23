/* Bees Motion site config — GA4 + Meta Pixel (1859582428586216) */
window.BM_SITE = window.BM_SITE || {
  ga4MeasurementId: "G-VC8WETHL7M",
  metaPixelId: "1859582428586216",
  whatsapp: "966502786513",
  email: "hello@beesmotion.com",
  bookingUrl: "", // set to Calendly/etc when ready
};

/* Meta Pixel bootstrap + automatic conversion tracking (PageView, Contact, Lead) */
(function () {
  try {
    var host = location.hostname || "";
    if (host === "localhost" || host === "127.0.0.1") return;
    var pid = (window.BM_SITE && window.BM_SITE.metaPixelId) || "";
    if (!pid || !/^\d+$/.test(String(pid))) return;

    if (!window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        if (s && s.parentNode) s.parentNode.insertBefore(t, s);
        else (b.head || b.documentElement).appendChild(t);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    }

    if (!window.__bmMetaInit) {
      window.__bmMetaInit = true;
      window.fbq("init", String(pid));
      window.fbq("track", "PageView");
    }

    if (/thank-you/i.test(location.pathname || "")) {
      try {
        if (!sessionStorage.getItem("bm_meta_lead_fired")) {
          sessionStorage.setItem("bm_meta_lead_fired", "1");
          window.fbq("track", "Lead", { content_name: "BeesMotion Thank You" });
        }
      } catch (_) {
        window.fbq("track", "Lead");
      }
    }

    document.addEventListener("click", function (e) {
      var el = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"], a[href*="whatsapp"], [data-wa]') : null;
      if (!el || typeof window.fbq !== "function") return;
      window.fbq("track", "Contact", { content_name: location.pathname || "/" });
    });
  } catch (_) {}
})();
