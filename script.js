/**
 * ============================================================
 * EASY CONFIGURATION — Sirf yeh 4 values apni details se badlein
 * ============================================================
 */
const LANDING_CONFIG = {
  // 1. Apne Telegram channel ya invite link ko yahan daalein:
  telegramUrl: "https://t.me/+YOgDKlWVuV5kYzRl",

  // 2. Apne Telegram channel ka naam:
  channelName: "Official Community Hub",

  // 3. Members count jo page par dikhana hai:
  memberCount: "24,800+",

  // 4. Optional extra Meta Pixel ID (Pixel 2387422868759233 index.html ke <head> me already added hai):
  // Duplicate PageView avoid karne ke liye ise khali hi rakhein jab tak koi doosra Pixel na add karna ho.
  metaPixelId: ""
};

(function initLandingPage() {
  // Apply channel name and member count everywhere on the page
  document.querySelectorAll('[data-bind="channelName"]').forEach((el) => {
    el.textContent = LANDING_CONFIG.channelName;
  });

  document.querySelectorAll('[data-bind="memberCount"]').forEach((el) => {
    el.textContent = LANDING_CONFIG.memberCount;
  });

  // Update all Telegram CTA links (preserving any incoming UTM / fbclid params if needed)
  const tgLinks = document.querySelectorAll(".tg-link");
  tgLinks.forEach((link) => {
    link.setAttribute("href", LANDING_CONFIG.telegramUrl);
  });

  // Initialize Meta Pixel if configured
  if (LANDING_CONFIG.metaPixelId && LANDING_CONFIG.metaPixelId.trim() !== "") {
    loadMetaPixel(LANDING_CONFIG.metaPixelId.trim());
  }

  // Track which of the 6 highlighted Telegram buttons gets clicked
  tgLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const location = link.getAttribute("data-cta-location") || "unknown";
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", {
          content_name: LANDING_CONFIG.channelName,
          cta_location: location
        });
      }
    });
  });
})();

function loadMetaPixel(pixelId) {
  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
}
