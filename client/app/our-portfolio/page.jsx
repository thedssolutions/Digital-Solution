import { getContent } from "@/lib/nextContent";
import { getPortfolioProjects } from "@/lib/portfolio";
import HeroBackdrop from "@/components/HeroBackdrop";

export async function generateMetadata() {
  const { data } = await getContent("case-study", "-index");
  return { title: "Our Work Gallery", description: data.description };
}

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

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
              Explore original creative concepts for Indian brands across
              jewellery, food, fashion, wellness, real estate, and more.
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <section
          aria-label="Portfolio overview"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] px-5 py-4 shadow-sm sm:mb-10 sm:rounded-3xl sm:px-7"
        >
          <div>
            <p className="text-text-dark text-lg font-extrabold sm:text-xl">
              A distinct visual for every brief
            </p>
            <p className="text-text-light mt-1 text-sm">
              Original artwork made for each featured project.
            </p>
          </div>
          <p className="text-primary rounded-full border border-[var(--ds-border)] px-4 py-2 text-sm font-bold">
            {projects.length} projects
          </p>
        </section>

        <section
          aria-label="Our campaign projects"
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
        >
          {projects.map((project) => {
            return (
              <article
                key={project.slug}
                className="group hover:shadow-primary/10 overflow-hidden rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >
                <header className="flex min-h-[72px] flex-col items-center justify-center border-b border-[var(--ds-border)] px-2.5 py-3 text-center sm:min-h-[88px] sm:px-4">
                  <h2 className="text-text-dark text-sm leading-tight font-extrabold sm:text-base">
                    {project.title}
                  </h2>
                  <p className="text-text-light mt-1 line-clamp-2 text-[10px] leading-4 sm:text-xs">
                    {project.summary}
                  </p>
                </header>
                <div className="relative aspect-[4/5] overflow-hidden bg-[color-mix(in_srgb,var(--ds-primary)_5%,var(--ds-bg))] p-2 sm:p-3">
                  <img
                    src={project.image}
                    alt={`${project.title}: ${project.summary}`}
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
