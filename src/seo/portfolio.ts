import type { Metadata, MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import type { Project } from "@/content/projects";
import { projectCaseStudies } from "@/content/project-case-studies";
import { getDictionary, locales } from "@/i18n";
import type { Locale } from "@/i18n";
import { siteConfig } from "./site-config";
import type { SiteConfig } from "./site-config";

export function languageAlternates(url: string, path = "") {
  return { id: `${url}/id/${path}`, en: `${url}/en/${path}`, "x-default": `${url}/id/${path}` };
}

export function projectMetadata(project: Project, locale: Locale, config: SiteConfig = siteConfig): Metadata {
  const study = projectCaseStudies[project.id];
  const title = `${project.title} — ${study.topic[locale]}`;
  const description = study.problem[locale];
  const languages = config.url ? languageAlternates(config.url, `projects/${project.id}/`) : undefined;
  const canonical = languages?.[locale];
  const images = config.url && project.image ? [{
    url: `${config.url}${project.image.src}`,
    width: project.image.width,
    height: project.image.height,
    alt: project.image.alt[locale],
  }] : [];

  return {
    title,
    description,
    alternates: languages ? { canonical, languages } : undefined,
    openGraph: { type: "website", title, description, url: canonical, images, siteName: profile.name },
    twitter: { card: images.length ? "summary_large_image" : "summary", title, description, images },
  };
}

export function projectStructuredData(project: Project, locale: Locale, config: SiteConfig = siteConfig) {
  const study = projectCaseStudies[project.id];
  const url = config.url ? `${config.url}/${locale}/projects/${project.id}/` : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.title} — ${study.topic[locale]}`,
    description: study.problem[locale],
    inLanguage: locale,
    author: { "@type": "Person", name: profile.name, ...(config.url ? { url: `${config.url}/${locale}/#about` } : {}) },
    ...(url ? { url, mainEntityOfPage: url } : {}),
    ...(config.url && project.image ? { image: `${config.url}${project.image.src}` } : {}),
    articleBody: [study.problem[locale], study.decisions[locale], project.contribution[locale], project.workflow[locale], project.context[locale], study.limitations[locale]].join("\n\n"),
  };
}

export function portfolioMetadata(locale: Locale, config: SiteConfig = siteConfig): Metadata {
  const messages = getDictionary(locale).metadata;
  const title = `${profile.name} | ${profile.role}`;
  const canonical = config.url ? `${config.url}/${locale}/` : undefined;
  const images = config.url ? [{
    url: `${config.url}/${locale}/share-image.png`,
    width: 1200,
    height: 630,
    alt: messages.imageAlt,
    type: "image/png",
  }] : undefined;

  return {
    title,
    description: messages.description,
    applicationName: profile.name,
    icons: { icon: [
      { url: "/favicon.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
    ] },
    authors: [{ name: profile.name, url: canonical }],
    creator: profile.name,
    metadataBase: config.url ? new URL(config.url) : undefined,
    alternates: config.url ? { canonical, languages: languageAlternates(config.url) } : undefined,
    openGraph: {
      type: "website",
      title,
      description: messages.description,
      siteName: profile.name,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      url: canonical,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description: messages.description,
      images,
    },
    robots: {
      index: config.indexable,
      follow: config.indexable,
      ...(config.indexable ? { googleBot: { index: true, follow: true, "max-image-preview": "large" } } : {}),
    },
  };
}

export function profileStructuredData(locale: Locale, config: SiteConfig = siteConfig) {
  const canonical = config.url ? `${config.url}/${locale}/` : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${profile.name} | ${profile.role}`,
    description: getDictionary(locale).metadata.description,
    inLanguage: locale,
    ...(canonical ? { "@id": `${canonical}#profile`, url: canonical } : {}),
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      alternateName: profile.alternateNames,
      jobTitle: profile.role,
      description: profile.introduction[locale],
      sameAs: [profile.github, profile.linkedin].filter((url) => url !== null),
      ...(config.url ? {
        "@id": `${config.url}/#person`,
        url: canonical,
        image: `${config.url}/images/profile/maulana.webp`,
      } : {}),
    },
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function portfolioSitemap(config: SiteConfig = siteConfig): MetadataRoute.Sitemap {
  if (!config.indexable || !config.url) return [];
  const url = config.url;
  const pages = [
    { path: "", images: projects.flatMap((project) => project.image ? [`${url}${project.image.src}`] : []) },
    ...projects.map((project) => ({
      path: `projects/${project.id}/`,
      images: project.image ? [`${url}${project.image.src}`] : [],
    })),
  ];
  return pages.flatMap(({ path, images }) => {
    const languages = languageAlternates(url, path);
    return locales.map((locale) => ({ url: languages[locale], alternates: { languages }, images }));
  });
}

export function portfolioRobots(config: SiteConfig = siteConfig): MetadataRoute.Robots {
  // Allow crawlers to read the HTML noindex metadata on preview pages.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(config.indexable && config.url ? { sitemap: `${config.url}/sitemap.xml` } : {}),
  };
}
