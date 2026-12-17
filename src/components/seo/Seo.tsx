import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildWebSiteSchema,
  geoKeywords,
} from "@/lib/geo";
import { CampaignLang, SUBSIDY_CAMPAIGN_COPY } from "@/locales/subsidyCampaign";
import { PRIVACY_POLICY_COPY, TERMS_OF_SERVICE_COPY } from "@/locales/legalCopy";

const routeToSeoKey: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/services": "services",
  "/projects": "projects",
  "/pricing": "pricing",
  "/contact": "contact",
  "/careers": "careers",
  "/privacy": "privacy",
  "/terms": "terms",
};

function canonicalUrl(pathname: string) {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  return `${SITE_URL}${normalized}`;
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function upsertLink(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLLinkElement>(selector);

  if (!element) {
    element = document.createElement("link");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function upsertJsonLd(id: string, payload: unknown) {
  let element = document.getElementById(id) as HTMLScriptElement | null;

  if (!element) {
    element = document.createElement("script");
    element.id = id;
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(payload);
}

function removeJsonLd(id: string) {
  document.getElementById(id)?.remove();
}

export default function Seo() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const normalizedPathname = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const seoKey = routeToSeoKey[normalizedPathname] ?? "home";
    const locale = i18n.language || "th";
    const langBase = locale.split("-")[0];
    const campaignLang: CampaignLang =
      langBase === "en" || langBase === "zh" || langBase === "th" ? langBase : "th";

    const title =
      normalizedPathname === "/"
        ? SUBSIDY_CAMPAIGN_COPY[campaignLang].meta.title
        : normalizedPathname === "/privacy"
        ? PRIVACY_POLICY_COPY[campaignLang].metaTitle
        : normalizedPathname === "/terms"
        ? TERMS_OF_SERVICE_COPY[campaignLang].metaTitle
        : t(`seo.pages.${seoKey}.title`);
    const description =
      normalizedPathname === "/"
        ? SUBSIDY_CAMPAIGN_COPY[campaignLang].meta.description
        : normalizedPathname === "/privacy"
        ? PRIVACY_POLICY_COPY[campaignLang].metaDescription
        : normalizedPathname === "/terms"
        ? TERMS_OF_SERVICE_COPY[campaignLang].metaDescription
        : t(`seo.pages.${seoKey}.description`);
    const url = canonicalUrl(normalizedPathname);

    document.title = title;
    document.documentElement.lang = locale;

    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="keywords"]', {
      name: "keywords",
      content: geoKeywords.join(", "),
    });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: url });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: `${SITE_URL}/logo.png`,
    });
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    upsertLink('link[rel="canonical"]', { rel: "canonical", href: url });

    upsertJsonLd("jsonld-local-business", buildLocalBusinessSchema(description, url));
    upsertJsonLd("jsonld-website", buildWebSiteSchema(t("seo.defaultDescription")));
    const breadcrumbLabel =
      normalizedPathname === "/privacy"
        ? t("footer.privacy")
        : normalizedPathname === "/terms"
        ? t("footer.terms")
        : t(`nav.${seoKey}`);
    upsertJsonLd("jsonld-breadcrumbs", buildBreadcrumbSchema(normalizedPathname, breadcrumbLabel));

    if (normalizedPathname === "/") {
      const homeFaqs = SUBSIDY_CAMPAIGN_COPY[campaignLang].faqsSection.items;
      upsertJsonLd("jsonld-faq", buildFaqSchema(homeFaqs, url));
    } else if (normalizedPathname === "/services") {
      const faqs = t("services.faqs", { returnObjects: true }) as Array<{ q: string; a: string }>;
      upsertJsonLd("jsonld-faq", buildFaqSchema(faqs, url));
    } else {
      removeJsonLd("jsonld-faq");
    }
  }, [pathname, i18n.language, t]);

  return null;
}
