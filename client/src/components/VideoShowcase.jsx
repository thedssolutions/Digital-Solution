// Cloudinary delivery base for the showcase video.
const CLOUDINARY = "https://res.cloudinary.com/l8vkwojw/video/upload";
const CLOUDINARY_VERSION = "v1794888820";

// Poster frame (WebP/AVIF) — Cloudinary picks the best format per browser.
const POSTER = `${CLOUDINARY}/so_3,w_1280,q_auto,f_auto/${CLOUDINARY_VERSION}/showcase.webp`;
// Optimized renditions: ~0.33 MB on phones, ~0.96 MB on desktop (vs 19 MB original).
const SOURCE_SMALL = `${CLOUDINARY}/q_auto,w_480/${CLOUDINARY_VERSION}/showcase.mp4`;
const SOURCE_LARGE = `${CLOUDINARY}/q_auto,w_1280/${CLOUDINARY_VERSION}/showcase.mp4`;

export default function VideoShowcase() {
  return (
    <div
      className="relative mx-auto aspect-video w-full max-w-280 overflow-hidden rounded-4xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#164e63]"
      data-gsap-video-showcase
    >
      <video
        className="absolute inset-0 size-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source media="(max-width: 767px)" src={SOURCE_SMALL} type="video/mp4" />
        <source src={SOURCE_LARGE} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div
        className="pointer-events-none absolute inset-0 bg-black/35"
        aria-hidden="true"
      />
    </div>
  );
}
