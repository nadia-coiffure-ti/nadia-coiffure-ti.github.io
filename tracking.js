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

  const promoStorageKey = "nadia_christmas_promo_2026_dismissed";
  const promoTranslations = {
    it: {
      eyebrow: "Regalo di Natale",
      title: "A Natale regala una coccola a domicilio",
      text: "Regala un servizio professionale di parrucchiera, direttamente a casa della persona a cui vuoi bene.",
      call: "Chiama Nadia",
      contacts: "Contatti",
      book: "Prenota su WhatsApp",
      close: "Chiudi la promozione natalizia",
      alt: "Promozione natalizia Nadia Coiffure: regala una coccola a domicilio",
      contactPath: "/contatti.html",
      whatsapp: "Ciao Nadia, vorrei informazioni sulla promozione di Natale e prenotare un appuntamento."
    },
    de: {
      eyebrow: "Weihnachtsgeschenk",
      title: "Schenken Sie zu Weihnachten einen Verwöhnmoment zu Hause",
      text: "Verschenken Sie einen professionellen Coiffeurservice direkt bei der Person zu Hause, die Ihnen am Herzen liegt.",
      call: "Nadia anrufen",
      contacts: "Kontakt",
      book: "Per WhatsApp buchen",
      close: "Weihnachtsaktion schließen",
      alt: "Weihnachtsaktion von Nadia Coiffure: ein Verwöhnmoment zu Hause",
      contactPath: "/de/kontakt.html",
      whatsapp: "Hallo Nadia, ich möchte Informationen zur Weihnachtsaktion und einen Termin vereinbaren."
    },
    fr: {
      eyebrow: "Cadeau de Noël",
      title: "À Noël, offrez un moment de bien-être à domicile",
      text: "Offrez un service de coiffure professionnel, directement au domicile d’une personne qui vous est chère.",
      call: "Appeler Nadia",
      contacts: "Contacts",
      book: "Réserver sur WhatsApp",
      close: "Fermer la promotion de Noël",
      alt: "Promotion de Noël Nadia Coiffure : offrir un moment de bien-être à domicile",
      contactPath: "/fr/contact.html",
      whatsapp: "Bonjour Nadia, je souhaite des informations sur la promotion de Noël et prendre rendez-vous."
    },
    en: {
      eyebrow: "Christmas gift",
      title: "Give the gift of care at home this Christmas",
      text: "Give someone you care about a professional hairdressing service in the comfort of their home.",
      call: "Call Nadia",
      contacts: "Contact",
      book: "Book on WhatsApp",
      close: "Close the Christmas promotion",
      alt: "Nadia Coiffure Christmas promotion: give the gift of care at home",
      contactPath: "/en/contact.html",
      whatsapp: "Hello Nadia, I would like information about the Christmas promotion and to book an appointment."
    },
    es: {
      eyebrow: "Regalo de Navidad",
      title: "Esta Navidad, regala un momento de bienestar a domicilio",
      text: "Regala un servicio profesional de peluquería directamente en casa de una persona especial.",
      call: "Llamar a Nadia",
      contacts: "Contacto",
      book: "Reservar por WhatsApp",
      close: "Cerrar la promoción de Navidad",
      alt: "Promoción de Navidad Nadia Coiffure: un momento de bienestar a domicilio",
      contactPath: "/es/contacto.html",
      whatsapp: "Hola Nadia, quisiera información sobre la promoción de Navidad y reservar una cita."
    }
  };

  const showChristmasPromo = () => {
    try {
      if (sessionStorage.getItem(promoStorageKey) === "1") return;
    } catch (_) {
      // Show the promotion when session storage is unavailable.
    }

    const promo = promoTranslations[language] || promoTranslations.it;
    const backdrop = document.createElement("div");
    backdrop.className = "promo-dialog-backdrop";
    backdrop.innerHTML = `
      <section class="promo-dialog" role="dialog" aria-modal="true" aria-labelledby="promo-dialog-title" aria-describedby="promo-dialog-text">
        <button class="promo-dialog__close" type="button" aria-label="${promo.close}">×</button>
        <img class="promo-dialog__image" src="/images/promo-natale-2026.webp" width="900" height="900" alt="${promo.alt}">
        <div class="promo-dialog__content">
          <p class="promo-dialog__eyebrow">${promo.eyebrow}</p>
          <h2 id="promo-dialog-title">${promo.title}</h2>
          <p id="promo-dialog-text">${promo.text}</p>
          <div class="promo-dialog__actions">
            <a class="btn btn-primary" href="tel:+41796147121">${promo.call}</a>
            <a class="btn btn-secondary" href="${promo.contactPath}">${promo.contacts}</a>
            <a class="btn promo-dialog__whatsapp" href="https://wa.me/41796147121?text=${encodeURIComponent(promo.whatsapp)}" target="_blank" rel="noopener noreferrer">${promo.book}</a>
          </div>
        </div>
      </section>`;

    const previousFocus = document.activeElement;
    const closeButton = backdrop.querySelector(".promo-dialog__close");
    const dismiss = () => {
      try {
        sessionStorage.setItem(promoStorageKey, "1");
      } catch (_) {
        // Closing still works when storage is unavailable.
      }
      document.body.classList.remove("promo-dialog-open");
      document.removeEventListener("keydown", onKeydown);
      backdrop.remove();
      if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
    };
    const onKeydown = (event) => {
      if (event.key === "Escape") {
        dismiss();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...backdrop.querySelectorAll("button, a[href]")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    closeButton.addEventListener("click", dismiss);
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) dismiss();
    });
    backdrop.querySelectorAll(".promo-dialog__actions a").forEach((link) => {
      link.addEventListener("click", dismiss);
    });
    document.addEventListener("keydown", onKeydown);
    document.body.appendChild(backdrop);
    document.body.classList.add("promo-dialog-open");
    closeButton.focus();
  };

  showChristmasPromo();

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
