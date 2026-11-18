import { cache } from "react";

const apiUrl = process.env.NEXT_PUBLIC_CMS_API_URL?.replace(/\/+$/, "");

function toPost(item, { includeContent = false } = {}) {
  if (
    !item ||
    typeof item.slug !== "string" ||
    typeof item.title !== "string" ||
    (includeContent && typeof item.content !== "string")
  ) {
    throw new Error("Blog API returned an invalid post.");
  }

  const data = item.data && typeof item.data === "object" ? item.data : {};
  return {
    id: item.slug,
    data: {
      ...data,
      title: item.title,
      description: item.summary || data.description || "",
      image: item.image || data.image || "",
      author: item.author || data.author || "",
    },
    body: item.content ?? "",
  };
}

async function requestBlog(slug) {
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_CMS_API_URL is required to load blog posts.");
  }

  const url = new URL(`${apiUrl}/blog`);
  if (slug) url.searchParams.set("slug", slug);
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`Blog API returned ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload?.items)) {
    throw new Error("Blog API returned an invalid posts collection.");
  }
  return payload.items.map((item) =>
    toPost(item, { includeContent: Boolean(slug) }),
  );
}

export const getBlogPosts = cache(async function getBlogPosts() {
  return requestBlog();
});

export const getBlogPost = cache(async function getBlogPost(slug) {
  const posts = await requestBlog(slug);
  const post = posts.find((entry) => entry.id === slug);
  if (!post) {
    const error = new Error(`Blog post not found: ${slug}`);
    error.code = "ENOENT";
    throw error;
  }
  return post;
});
