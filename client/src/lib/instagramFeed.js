// Server-side loader for the Instagram carousel.
// Uses the official Instagram API (graph.instagram.com) when INSTAGRAM_ACCESS_TOKEN is set,
// otherwise falls back to the manual list in src/lib/instagramReels.js.
import { reels as fallbackReels, getShortcode } from "@/lib/instagramReels";

const FIELDS =
  "id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp";

const GRADIENTS = [
  "from-orange-300 via-rose-400 to-indigo-900",
  "from-sky-300 via-blue-500 to-indigo-900",
  "from-amber-200 via-orange-400 to-rose-700",
  "from-emerald-300 via-teal-500 to-slate-900",
  "from-fuchsia-300 via-purple-500 to-indigo-900",
];

function splitCaption(caption = "", fallbackTitle) {
  const clean = caption
    .replace(/#[\p{L}\p{N}_]+/gu, "") // drop hashtags
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const title = (clean[0] || fallbackTitle).slice(0, 60);
  const text = (clean.slice(1).join(" ") || "").slice(0, 70);
  return { title, caption: text };
}

function fromApi(post, index) {
  const isVideo = post.media_type === "VIDEO";
  const { title, caption } = splitCaption(
    post.caption,
    isVideo ? "Watch our latest reel" : "From our Instagram",
  );
  return {
    id: post.id,
    type: isVideo ? "video" : "image",
    video: isVideo ? post.media_url : "",
    image: isVideo ? post.thumbnail_url || "" : post.media_url || "",
    title,
    caption,
    permalink: post.permalink,
    gradient: GRADIENTS[index % GRADIENTS.length],
  };
}

function fromStatic() {
  return fallbackReels.map((reel, index) => ({
    id: `static-${index}`,
    type: reel.video ? "video" : "image",
    video: reel.video || "",
    image: reel.image || "",
    title: reel.title,
    caption: reel.caption,
    permalink: reel.url || "",
    embedCode: getShortcode(reel.url),
    gradient: reel.gradient || GRADIENTS[index % GRADIENTS.length],
  }));
}

export async function getInstagramPosts() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return { items: fromStatic(), live: false };

  try {
    let url = `https://graph.instagram.com/me/media?fields=${FIELDS}&limit=25&access_token=${token}`;
    const items = [];
    const visitedPages = new Set();
    while (url) {
      if (visitedPages.has(url)) {
        throw new Error("Instagram API pagination returned a repeated page");
      }
      visitedPages.add(url);

      const res = await fetch(url, { next: { revalidate: 3600 } }); // refresh hourly
      if (!res.ok) throw new Error(`Instagram API responded ${res.status}`);
      const json = await res.json();
      for (const post of json.data || []) {
        if (!post.media_url) continue;
        items.push(fromApi(post, items.length));
      }
      url = json.paging?.next;
    }
    if (!items.length) throw new Error("No posts returned");
    return { items, live: true };
  } catch (error) {
    console.error("Instagram feed error:", error.message); // never log the token
    return { items: fromStatic(), live: false };
  }
}
