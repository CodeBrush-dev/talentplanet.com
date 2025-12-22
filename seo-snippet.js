// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.talentplanet.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.talentplanet.com/","title_tag":"Leadership Development Muir Beach | TalentPlanet","meta_description":"Blended team learning, executive coaching and organizational consulting in Muir Beach. Scalable talent development programs that boost workplace productivity and work-life integration."},{"page_url":"https://www.talentplanet.com/about","title_tag":"Executive Coaching Muir Beach | TalentPlanet","meta_description":"Dr. Greg offers executive coaching, leadership development and emotional intelligence training in Muir Beach to build business leadership skills and workplace productivity."},{"page_url":"https://www.talentplanet.com/services","title_tag":"Team Learning Solutions Muir Beach | TalentPlanet","meta_description":"Blended team learning, EI training and talent development programs in Muir Beach. Cost-effective organizational consulting to improve workplace productivity and leadership skills."},{"page_url":"https://www.talentplanet.com/testimonials","title_tag":"Coaching Services Muir Beach | TalentPlanet","meta_description":"Read client testimonials on coaching services, executive coaching and leadership development in Muir Beach. See results in team performance, productivity and work-life integration."},{"page_url":"https://www.talentplanet.com/coach-on-demand-podcasts","title_tag":"Emotional Intelligence Training Muir Beach | TalentPlanet","meta_description":"On-demand podcasts for emotional intelligence training, leadership development and work-life integration in Muir Beach. Short modules to boost workplace productivity and coaching skills."},{"page_url":"https://www.talentplanet.com/videos","title_tag":"Business Leadership Skills Muir Beach | TalentPlanet","meta_description":"Watch videos on business leadership skills, team learning solutions and executive coaching in Muir Beach. Practical content to enhance leadership, productivity and talent development."},{"page_url":"https://www.talentplanet.com/contact","title_tag":"Organizational Consulting Muir Beach | TalentPlanet","meta_description":"Contact TalentPlanet in Muir Beach for organizational consulting, executive coaching and talent development programs that improve workplace productivity and work-life integration."}],"keywords":["Leadership Development Muir Beach","Executive Coaching Muir Beach","Team Learning Solutions Muir Beach","Organizational Consulting Muir Beach","Talent Development Programs Muir Beach","Coaching Services Muir Beach","Emotional Intelligence Training Muir Beach","Business Leadership Skills Muir Beach","Workplace Productivity Muir Beach","Work-Life Integration Muir Beach"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.talentplanet.com/#professionalservice",
  "name": "TalentPlanet, Inc.",
  "alternateName": "TalentPlanet®",
  "url": "https://www.talentplanet.com/",
  "logo": "https://www.talentplanet.com/quality_auto/TalentPlanetLogo.jpg",
  "image": [
    "https://static.wixstatic.com/media/d0af21_32b7ee255a5547d2b920986078eeeae3~mv2.jpg/v1/fill/w_123,h_71,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/d0af21_32b7ee255a5547d2b920986078eeeae3~mv2.jpg"
  ],
  "description": "Building organizational capability through the development of individual and team potential. TalentPlanet provides blended team learning and leadership development solutions, individual executive coaching, and Coach-on-Demand podcasts for businesses.",
  "founder": {
    "@type": "Person",
    "name": "Dr. Greg",
    "jobTitle": "Principal",
    "description": "Former clinical psychologist-turned CEO, media expert, organizational consultant, and executive coach. Principal of TalentPlanet®; former CBS 5 Workplace & Career Expert for KPIX TV, SF; author."
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "88 Seacape Dr.",
    "addressLocality": "Muir Beach",
    "addressRegion": "CA",
    "postalCode": "94965",
    "addressCountry": "US"
  },
  "telephone": "+1-415-902-5508",
  "email": "drgreg@talentplanet.com",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+1-415-902-5508",
      "email": "drgreg@talentplanet.com"
    }
  ],
  "areaServed": "Worldwide",
  "service": [
    {
      "@type": "Service",
      "name": "Blended Team Learning and Leadership Development Solution",
      "description": "Combines self-directed, on-demand learning modules, individualized coaching, reflect-and-apply meetings led by the team leader, and other learning tools implemented over time for practice, reinforcement, and retention of new skills."
    },
    {
      "@type": "Service",
      "name": "Individual Executive Coaching",
      "description": "Executive coaching aimed at fundamental transformation to enable leaders to step up to a higher level of leadership effectiveness."
    },
    {
      "@type": "Service",
      "name": "Coach-on-Demand Podcasts",
      "description": "Self-directed, on-demand learning modules (maximum 12 minutes) covering non-technical skills such as leadership, emotional intelligence, communication, and relationship building; licensed to businesses."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
