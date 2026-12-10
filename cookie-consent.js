/* Atang Tracing Services — cookie consent banner + gated analytics loader.
   Linked from every page. Analytics (Google Analytics / GA4) only loads
   after the visitor clicks "Accept"; "Decline" keeps the site to essential
   functionality only. Choice is remembered in localStorage and can be
   reopened any time via the "Cookie Settings" link in the footer. */
(function () {
  // TODO: replace with your real GA4 Measurement ID (looks like "G-XXXXXXX"),
  // found in Google Analytics under Admin > Data Streams > your web stream.
  var GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
  var STORAGE_KEY = "atang_cookie_consent";

  function hasRealMeasurementId() {
    return GA_MEASUREMENT_ID && GA_MEASUREMENT_ID.indexOf("XXXX") === -1;
  }

  function loadAnalytics() {
    if (!hasRealMeasurementId()) return;
    if (window.__atangAnalyticsLoaded) return;
    window.__atangAnalyticsLoaded = true;

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
  }

  function getConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      /* private browsing / storage blocked — banner will just reappear next visit */
    }
  }

  function showBanner() {
    var el = document.getElementById("cookie-banner");
    if (el) el.classList.add("is-visible");
  }

  function hideBanner() {
    var el = document.getElementById("cookie-banner");
    if (el) el.classList.remove("is-visible");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var consent = getConsent();

    if (consent === "accepted") {
      loadAnalytics();
    } else if (consent !== "declined") {
      showBanner();
    }

    var acceptBtn = document.querySelector("[data-cookie-accept]");
    var declineBtn = document.querySelector("[data-cookie-decline]");
    var settingsLinks = document.querySelectorAll("[data-cookie-settings]");

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        setConsent("accepted");
        loadAnalytics();
        hideBanner();
      });
    }
    if (declineBtn) {
      declineBtn.addEventListener("click", function () {
        setConsent("declined");
        hideBanner();
      });
    }
    settingsLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        showBanner();
      });
    });
  });
})();
