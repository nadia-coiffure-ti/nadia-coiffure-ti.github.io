(() => {
  "use strict";

  const storageKey = "nadia_contact_source";
  const allowedSources = new Set([
    "website",
    "facebook",
    "instagram",
    "google_business",
    "google_search",
    "local_ch",
    "comparis"
  ]);

  const normalizeSource = (value) => {
    const source = (value || "").trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "");
    const aliases = {
      fb: "facebook",
      meta: "facebook",
      ig: "instagram",
      google: "google_search",
      googlebusiness: "google_business",
      google_business_profile: "google_business",
      local: "local_ch",
      "local.ch": "local_ch",
      search_ch: "local_ch",
      "search.ch": "local_ch",
      "comparis.ch": "comparis"
    };
    const normalized = aliases[source] || source;
    return allowedSources.has(normalized) ? normalized : "";
  };

  const sourceFromReferrer = () => {
    if (!document.referrer) return "";
    try {
      const host = new URL(document.referrer).hostname.toLowerCase();
      if (host.includes("facebook.com") || host.includes("fb.com")) return "facebook";
      if (host.includes("instagram.com")) return "instagram";
      if (host.includes("google.")) return "google_search";
      if (host.endsWith("local.ch") || host.endsWith("search.ch")) return "local_ch";
      if (host.endsWith("comparis.ch")) return "comparis";
    } catch (_) {
      return "";
    }
    return "";
  };

  const params = new URLSearchParams(window.location.search);
  const detectedSource = normalizeSource(params.get("utm_source") || params.get("source")) || sourceFromReferrer();

  if (detectedSource) {
    try {
      sessionStorage.setItem(storageKey, detectedSource);
    } catch (_) {
      // Attribution still works on the current page when browser storage is unavailable.
    }
  }

  let source = detectedSource;
  if (!source) {
    try {
      source = normalizeSource(sessionStorage.getItem(storageKey));
    } catch (_) {
      source = "";
    }
  }
  source ||= "website";

  const language = (document.documentElement.lang || "it").slice(0, 2).toLowerCase();
  const translations = {
    it: { marker: "Fonte", subject: "Richiesta informazioni — Nadia Coiffure", website: "Sito web", google_search: "Ricerca Google", google_business: "Google Business", local_ch: "local.ch", comparis: "Comparis", facebook: "Facebook", instagram: "Instagram" },
    de: { marker: "Quelle", subject: "Informationsanfrage — Nadia Coiffure", website: "Website", google_search: "Google-Suche", google_business: "Google Business", local_ch: "local.ch", comparis: "Comparis", facebook: "Facebook", instagram: "Instagram" },
    fr: { marker: "Source", subject: "Demande d’informations — Nadia Coiffure", website: "Site internet", google_search: "Recherche Google", google_business: "Google Business", local_ch: "local.ch", comparis: "Comparis", facebook: "Facebook", instagram: "Instagram" },
    en: { marker: "Source", subject: "Information request — Nadia Coiffure", website: "Website", google_search: "Google Search", google_business: "Google Business", local_ch: "local.ch", comparis: "Comparis", facebook: "Facebook", instagram: "Instagram" },
    es: { marker: "Fuente", subject: "Solicitud de información — Nadia Coiffure", website: "Sitio web", google_search: "Búsqueda de Google", google_business: "Google Business", local_ch: "local.ch", comparis: "Comparis", facebook: "Facebook", instagram: "Instagram" }
  };
  const copy = translations[language] || translations.it;
  const sourceLabel = copy[source] || copy.website;
  const attributionLine = `${copy.marker}: ${sourceLabel}`;

  document.querySelectorAll('a[href*="wa.me/"]').forEach((link) => {
    try {
      const url = new URL(link.href);
      const originalText = url.searchParams.get("text") || "";
      if (!originalText.includes(attributionLine)) {
        url.searchParams.set("text", `${originalText}\n\n${attributionLine}`.trim());
      }
      link.href = url.toString();
      link.dataset.attributionSource = source;
      link.dataset.umamiEvent = "contact_whatsapp";
      link.dataset.umamiEventSource = source;
    } catch (_) {
      // Keep original link if it cannot be parsed.
    }
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    try {
      const url = new URL(link.href);
      const body = url.searchParams.get("body") || "";
      if (!body.includes(attributionLine)) {
        url.searchParams.set("body", `${body}\n\n${attributionLine}`.trim());
      }
      if (!url.searchParams.get("subject")) url.searchParams.set("subject", copy.subject);
      link.href = url.toString();
      link.dataset.attributionSource = source;
      link.dataset.umamiEvent = "contact_email";
      link.dataset.umamiEventSource = source;
    } catch (_) {
      // Keep original link if it cannot be parsed.
    }
  });

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.dataset.attributionSource = source;
    link.dataset.umamiEvent = "contact_phone";
    link.dataset.umamiEventSource = source;
  });
})();
