// ─────────────────────────────────────────────────────────────
// Instagram reels shown above the footer.
// Account: https://www.instagram.com/digital__solutions___/
//
// HOW TO CHANGE POSTS (add / remove / reorder items freely – any count works):
//   1. Open the reel on Instagram -> copy its link
//      (e.g. https://www.instagram.com/reel/AbC123xyz/)
//   2. Paste it in `url` below.  The reel plays inside the card (tap ▶).
//   OPTIONAL: for real autoplay + loop, put the video file in
//      /public/reels/  and set  video: "/reels/my-video.mp4"
//   OPTIONAL: `image` = cover image (e.g. "/reels/cover-1.jpg")
// Posts must be PUBLIC for the Instagram player to work.
// ─────────────────────────────────────────────────────────────

export const instagram = {
  handle: "digital__solutions___",
  url: "https://www.instagram.com/digital__solutions___/",
};

export const reels = [
  {
    title: "Behind the scenes",
    caption: "Meet the team making things happen",
    url: "", // e.g. "https://www.instagram.com/reel/AbC123xyz/"
    video: "", // e.g. "/reels/behind-the-scenes.mp4"
    image: "", // e.g. "/reels/cover-1.jpg"
    gradient: "from-orange-300 via-rose-400 to-indigo-900",
  },
  {
    title: "Made for the moments that move you.",
    caption: "Our people · Our process · Our point of view",
    url: "",
    video: "",
    image: "",
    gradient: "from-sky-300 via-blue-500 to-indigo-900",
  },
  {
    title: "Small details matter",
    caption: "A closer look at our work",
    url: "",
    video: "",
    image: "",
    gradient: "from-amber-200 via-orange-400 to-rose-700",
  },
];

export function getShortcode(url = "") {
  const match = url.match(
    /instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/,
  );
  return match ? match[1] : "";
}
