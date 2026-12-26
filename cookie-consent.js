(function () {
  "use strict";
  if (window.__saharaCookieConsentLoaded) return;
  window.__saharaCookieConsentLoaded = true;

  var KEY = "saharaCookieConsentV1";
  var VERSION = 1;
  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!saved || saved.version !== VERSION) saved = null;
  } catch (e) { saved = null; }

  function applyConsent(prefs) {
    var analytics = !!(prefs && prefs.analytics);
    var ads = !!(prefs && prefs.ads);
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: analytics ? "granted" : "denied",
        ad_storage: ads ? "granted" : "denied",
        ad_user_data: ads ? "granted" : "denied",
        ad_personalization: ads ? "granted" : "denied"
      });
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "cookie_consent_update",
      cookie_analytics: analytics,
      cookie_ads: ads
    });
  }

  function save(prefs) {
    var record = {
      version: VERSION,
      essential: true,
      analytics: !!prefs.analytics,
      ads: !!prefs.ads,
      savedAt: new Date().toISOString()
    };
    try { localStorage.setItem(KEY, JSON.stringify(record)); } catch (e) {}
    applyConsent(record);
    closePanel();
  }

  function closePanel() {
    var panel = document.getElementById("sr-cookie-consent");
    if (panel) panel.remove();
    document.documentElement.classList.remove("sr-cookie-open");
  }

  function openPanel() {
    if (document.getElementById("sr-cookie-consent")) {
      var existing = document.getElementById("sr-cookie-consent");
      existing.hidden = false;
      return;
    }
    var current = saved || { analytics: false, ads: false };
    var panel = document.createElement("section");
    panel.id = "sr-cookie-consent";
    panel.className = "sr-cookie-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "sr-cookie-title");
    panel.innerHTML =
      '<div class="sr-cookie-card">' +
        '<div class="sr-cookie-top">' +
          '<span class="sr-cookie-icon" aria-hidden="true">🍪</span>' +
          '<div class="sr-cookie-copy">' +
            '<h2 id="sr-cookie-title">आपकी गोपनीयता हमारे लिए महत्वपूर्ण है</h2>' +
            '<p>हम जरूरी सुविधाओं के साथ वैकल्पिक analytics और advertising cookies का उपयोग आपकी पसंद के अनुसार करते हैं। आप कभी भी अपनी पसंद बदल सकते हैं।</p>' +
            '<a href="/privacy-policy.html#cookies-details">Cookie और Privacy Policy पढ़ें</a>' +
          '</div>' +
          '<button class="sr-cookie-x" type="button" aria-label="बंद करें" data-cookie-close>×</button>' +
        '</div>' +
        '<div class="sr-cookie-options" id="sr-cookie-options" hidden>' +
          '<label class="sr-cookie-option"><span><strong>ज़रूरी</strong><small>साइट की सुरक्षा और बुनियादी कामकाज के लिए। हमेशा चालू।</small></span><input type="checkbox" checked disabled></label>' +
          '<label class="sr-cookie-option"><span><strong>Analytics</strong><small>यह समझने में मदद करता है कि कौन से पेज उपयोगी हैं।</small></span><input id="sr-cookie-analytics" type="checkbox"></label>' +
          '<label class="sr-cookie-option"><span><strong>विज्ञापन</strong><small>विज्ञापन दिखाने और उनके मापन से जुड़ी तकनीकों के लिए।</small></span><input id="sr-cookie-ads" type="checkbox"></label>' +
        '</div>' +
        '<div class="sr-cookie-actions">' +
          '<button type="button" class="sr-cookie-btn sr-cookie-secondary" data-cookie-reject>केवल ज़रूरी</button>' +
          '<button type="button" class="sr-cookie-btn sr-cookie-manage" data-cookie-manage>सेटिंग बदलें</button>' +
          '<button type="button" class="sr-cookie-btn sr-cookie-primary" data-cookie-accept>सभी स्वीकार करें</button>' +
          '<button type="button" class="sr-cookie-btn sr-cookie-primary" data-cookie-save hidden>पसंद सेव करें</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(panel);
    document.documentElement.classList.add("sr-cookie-open");

    var analyticsBox = panel.querySelector("#sr-cookie-analytics");
    var adsBox = panel.querySelector("#sr-cookie-ads");
    analyticsBox.checked = !!current.analytics;
    adsBox.checked = !!current.ads;

    panel.querySelector("[data-cookie-accept]").addEventListener("click", function () {
      save({ analytics: true, ads: true });
    });
    panel.querySelector("[data-cookie-reject]").addEventListener("click", function () {
      save({ analytics: false, ads: false });
    });
    panel.querySelector("[data-cookie-manage]").addEventListener("click", function () {
      panel.querySelector("#sr-cookie-options").hidden = false;
      panel.querySelector("[data-cookie-manage]").hidden = true;
      panel.querySelector("[data-cookie-save]").hidden = false;
    });
    panel.querySelector("[data-cookie-save]").addEventListener("click", function () {
      save({ analytics: analyticsBox.checked, ads: adsBox.checked });
    });
    panel.querySelector("[data-cookie-close]").addEventListener("click", function () {
      if (saved) closePanel();
      else panel.querySelector("[data-cookie-reject]").click();
    });
  }

  if (saved) applyConsent(saved);

  function init() {
    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        openPanel();
      });
    });
    if (!saved) openPanel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();