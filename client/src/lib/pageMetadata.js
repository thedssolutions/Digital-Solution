import { cache } from "react";

const apiUrl = process.env.NEXT_PUBLIC_CMS_API_URL?.replace(/\/+$/, "");
const pathAliases = {
  "/about": ["/about-us"],
  "/blog": ["/blogs"],
  "/contact": ["/contact-us"],
  "/services/seo": ["/seo-services"],
  "/services/social-media-marketing": ["/social-media-management"],
  "/services/google-ads": ["/ppc-services", "/ppc-services/google-search-ads"],
  "/services/meta-ads": ["/paid-social-ads", "/paid-social-ads/meta-ads"],
  "/services/graphic-design": [
    "/creatives",
    "/creatives/graphic-design-services",
  ],
  "/services/brand-identity-design": ["/creatives/branding-services"],
  "/services/web-development": [
    "/website-and-ui-ux-design",
    "/website-and-ui-ux-design/website-designing-services",
    "/website-and-ui-ux-design/ui-ux-design",
    "/app-development",
  ],
  "/services/influencer-marketing": ["/influencer-marketing"],
};

const getPublishedPage = cache(async function getPublishedPage(path) {
  if (!apiUrl) {
    throw new Error(
      "NEXT_PUBLIC_CMS_API_URL is required to load page metadata.",
    );
  }

  const url = new URL(`${apiUrl}/pages`);
  url.searchParams.set("path", path);
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok)
    throw new Error(`Page metadata API returned ${response.status}`);

  const payload = await response.json();
  if (
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload) ||
    !("page" in payload) ||
    (payload.page !== null &&
      (typeof payload.page !== "object" || Array.isArray(payload.page)))
  ) {
    throw new Error("Page metadata API returned an invalid response.");
  }
  return payload.page;
});

export async function getPageMetadata(path, fallback) {
  let page = null;
  try {
    for (const candidatePath of [path, ...(pathAliases[path] ?? [])]) {
      const candidate = await getPublishedPage(candidatePath);
      if (!page && candidate) page = candidate;
      if (
        candidate &&
        [
          candidate.title,
          candidate.description,
          candidate.keywords,
          candidate.canonicalUrl,
          candidate.ogTitle,
          candidate.ogDescription,
        ].some((value) => typeof value === "string" && value.trim())
      ) {
        page = candidate;
        break;
      }
    }
  } catch (error) {
    console.error(`Could not load admin SEO metadata for ${path}.`, error);
    return fallback;
  }
  if (!page) return fallback;

  const customTitle = page.title?.trim();
  const title = customTitle || fallback.title;
  const description = page.description?.trim() || fallback.description;
  const keywords = page.keywords
    ?.split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
  const ogTitle = page.ogTitle?.trim() || title;
  const ogDescription = page.ogDescription?.trim() || description;

  return {
    ...fallback,
    ...(customTitle ? { title: { absolute: customTitle } } : {}),
    ...(description ? { description } : {}),
    ...(keywords?.length ? { keywords } : {}),
    ...(page.canonicalUrl?.trim()
      ? {
          alternates: {
            ...fallback.alternates,
            canonical: page.canonicalUrl.trim(),
          },
        }
      : {}),
    ...(ogTitle || ogDescription
      ? {
          openGraph: {
            ...fallback.openGraph,
            ...(ogTitle ? { title: ogTitle } : {}),
            ...(ogDescription ? { description: ogDescription } : {}),
          },
          twitter: {
            ...fallback.twitter,
            ...(ogTitle ? { title: ogTitle } : {}),
            ...(ogDescription ? { description: ogDescription } : {}),
          },
        }
      : {}),
  };
}
