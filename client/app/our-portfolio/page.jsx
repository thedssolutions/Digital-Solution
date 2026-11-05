import { getContent } from "@/lib/nextContent";
import { showcaseData } from "@/lib/homeMarqueeData";
import HeroBackdrop from "@/components/HeroBackdrop";

export async function generateMetadata() {
  const { data } = await getContent("case-study", "-index");
  return { title: "Our Work Gallery", description: data.description };
}

const projectDetails = [
  ["Sacred", "Spiritual & Puja Essentials"],
  ["Leaf & Lore", "Premium Tea & Rituals"],
  ["Jewellery", "Fine Jewelry & Diamonds"],
  ["Events", "Luxury Wedding Planning"],
  ["Real Estate", "Luxury Housing & Gated Plots"],
  ["Gems", "Crystals & Sulemani Stones"],
  ["Gems", "Rare Gemstones & Astrology"],
  ["Jewellery", "Traditional Bridal Ornaments"],
  ["Jewellery", "Premium Diamond Jewellery"],
  ["Real Estate", "Premium Apartments & Homestays"],
  ["Flourish", "Mental Health & Wellness"],
  ["Food Items", "FMCG & Frozen Food Branding"],
  ["Food Items", "Frozen Momos & Dumplings"],
  ["Real Estate", "Commercial Buildings & Developers"],
  ["Food Items", "Gourmet Spring Rolls & Packaging"],
  ["Academy", "NDA & Defence Coaching"],
  ["Jewellery", "Premium Gold & Silver Ornaments"],
  ["Jewellery", "Luxury Diamond Sets"],
  ["Jewellery", "Traditional Bridal Jewellery"],
  ["Real Estate", "Construction & Architecture"],
  ["Aurix", "Luxury Fragrance & Perfume"],
  ["NdecorNbeyond", "Premium Interior Design"],
  ["Real Estate", "Premium Apartments & Greater Noida"],
  ["HeyHarsh2026", "SMM & Growth Consulting"],
];

const galleryStats = [
  {
    icon: "💎",
    value: "45+",
    label: "BRANDS TRANSFORMED",
    color:
      "border-blue-200 bg-blue-100 text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300",
  },
  {
    icon: "📈",
    value: "15M+",
    label: "TOTAL IMPRESSIONS",
    color:
      "border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
  },
  {
    icon: "❤️",
    value: "8.4%",
    label: "AVG ENGAGEMENT RATE",
    color:
      "border-rose-200 bg-rose-100 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300",
  },
  {
    icon: "🚀",
    value: "4.8x",
    label: "AVERAGE ADS ROAS",
    color:
      "border-amber-200 bg-amber-100 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
  },
];

export default async function PortfolioPage() {
  const projects = showcaseData.rows.flat().slice(0, projectDetails.length);

  return (
    <main className="min-h-screen text-[var(--ds-text)]">
      <section className="relative isolate overflow-hidden">
        <HeroBackdrop />
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-4 sm:px-6 sm:pt-28 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-text-light mb-10 flex items-center justify-center gap-2 text-sm font-medium"
          >
            <a href="/" className="text-primary transition hover:underline">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Our Portfolio</span>
          </nav>

          <header className="mx-auto mb-8 max-w-4xl text-center sm:mb-10">
            <div className="text-primary mb-4 flex items-center justify-center gap-3 text-xs font-extrabold tracking-[.24em] sm:text-sm">
              <span className="bg-primary/60 h-0.5 w-9" aria-hidden="true" />
              THE WORK
              <span className="bg-primary/60 h-0.5 w-9" aria-hidden="true" />
            </div>
            <h1 className="text-text-dark text-4xl font-black tracking-[-.045em] sm:text-5xl lg:text-6xl">
              Our Work Gallery
            </h1>
            <p className="text-text-light mx-auto mt-4 max-w-3xl text-base leading-7 sm:text-lg">
              Real campaigns designed, published, and automated for top-tier
              Indian brands. Explore our aesthetic layout catalogs below.
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <section
          aria-label="Portfolio results"
          className="mb-9 grid grid-cols-2 gap-3 sm:mb-12 sm:gap-5 lg:grid-cols-4"
        >
          {galleryStats.map((stat) => (
            <article
              key={stat.label}
              className={`flex min-h-32 flex-col items-center justify-center rounded-2xl border px-3 py-5 text-center shadow-sm sm:min-h-40 sm:rounded-3xl ${stat.color}`}
            >
              <span className="text-3xl sm:text-4xl" aria-hidden="true">
                {stat.icon}
              </span>
              <strong className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                {stat.value}
              </strong>
              <span className="mt-1 text-[10px] font-extrabold tracking-[.12em] sm:text-xs">
                {stat.label}
              </span>
            </article>
          ))}
        </section>

        <section
          aria-label="Our campaign projects"
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
        >
          {projects.map((project, index) => {
            const [brand, category] = projectDetails[index];
            return (
              <article
                key={project.id}
                className="group hover:shadow-primary/10 overflow-hidden rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >
                <header className="flex min-h-[72px] flex-col items-center justify-center border-b border-[var(--ds-border)] px-2.5 py-3 text-center sm:min-h-[88px] sm:px-4">
                  <h2 className="text-text-dark text-sm leading-tight font-extrabold sm:text-base">
                    {brand}
                  </h2>
                  <p className="text-text-light mt-1 line-clamp-2 text-[10px] leading-4 sm:text-xs">
                    {category}
                  </p>
                </header>
                <div className="relative aspect-[4/5] overflow-hidden bg-[color-mix(in_srgb,var(--ds-primary)_5%,var(--ds-bg))] p-2 sm:p-3">
                  <img
                    src={project.image}
                    alt={`${brand}: ${category}`}
                    loading="lazy"
                    className="size-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.025] sm:rounded-2xl"
                  />
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
