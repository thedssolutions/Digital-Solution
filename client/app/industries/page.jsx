import Link from "next/link";
import { industries, industryCategories } from "@/lib/industries";
import IndustriesDirectory from "./IndustriesDirectory";

export const metadata = {
  title: "Industries We Serve",
  description:
    "Explore tailored digital growth plans for 89 industries, with searchable sectors and industry-specific playbooks.",
};

export default function IndustriesPage() {
  return (
    <main className="text-[var(--ds-text)]">
      <section className="relative overflow-hidden pt-[145px] [background:radial-gradient(ellipse_at_83%_20%,color-mix(in_srgb,var(--ds-primary)_16%,transparent),transparent_36%),radial-gradient(ellipse_at_16%_75%,color-mix(in_srgb,var(--ds-cyan)_9%,transparent),transparent_34%)] after:pointer-events-none after:absolute after:-right-[120px] after:bottom-9 after:size-[370px] after:rounded-full after:border after:border-[color-mix(in_srgb,var(--ds-primary)_10%,transparent)] after:content-[''] max-[760px]:pt-[112px] max-[520px]:pt-[103px]">
        <div className="relative z-[1] mx-auto grid min-h-[350px] w-full grid-cols-[1.08fr_0.92fr] items-center gap-[25px] px-8 max-[760px]:min-h-[310px] max-[760px]:grid-cols-[1fr_0.7fr] max-[520px]:grid-cols-1 max-[520px]:gap-0 xl:max-w-[82.625rem]">
          <div>
            <span className="inline-flex items-center gap-[9px] text-[0.7rem] font-[850] tracking-[0.12em] text-[var(--ds-primary)]">
              <i
                aria-hidden="true"
                className="size-2 rounded-full bg-[var(--ds-cyan)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--ds-cyan)_16%,transparent)]"
              />{" "}
              INDUSTRY-SPECIFIC GROWTH
            </span>
            <h1 className="mt-[18px] mb-[15px] text-[clamp(2.7rem,6vw,5.2rem)] leading-[0.98] font-[850] tracking-[-0.055em] text-[var(--ds-strong)] max-[520px]:text-[clamp(2.6rem,14vw,4rem)]">
              89 industries.
              <br />
              <em className="text-[var(--ds-primary)] not-italic">
                One plan that fits.
              </em>
            </h1>
            <p className="m-0 max-w-[570px] text-base leading-[1.75] text-[var(--ds-muted)]">
              Every sector has a different customer journey. Explore tailored
              digital growth ideas built around the way your industry works.
            </p>
            <a
              className="mt-[23px] inline-flex items-center gap-3 rounded-full bg-[var(--ds-primary)] px-[17px] py-3 text-[0.82rem] font-[750] [color:#fff] no-underline shadow-[0_9px_20px_color-mix(in_srgb,var(--ds-primary)_24%,transparent)] dark:[color:#081323]"
              href="#industry-directory"
            >
              Find your industry{" "}
              <span aria-hidden="true" className="text-base">
                ↓
              </span>
            </a>
          </div>
          <div
            className="relative grid min-h-[310px] place-items-center max-[760px]:min-h-[260px] max-[520px]:min-h-[210px]"
            aria-hidden="true"
          >
            <div className="absolute aspect-square w-[260px] scale-y-[0.69] rotate-[-25deg] rounded-full border border-[color-mix(in_srgb,var(--ds-primary)_28%,transparent)] max-[520px]:w-[195px]" />
            <div className="absolute aspect-square w-[220px] scale-y-[0.7] rotate-[35deg] rounded-full border border-[color-mix(in_srgb,var(--ds-cyan)_38%,transparent)] max-[520px]:w-[166px]" />
            <div className="relative flex aspect-square w-[150px] flex-col items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--ds-cyan)_40%,white)] bg-[radial-gradient(circle_at_35%_28%,color-mix(in_srgb,var(--ds-cyan)_36%,var(--ds-surface)),var(--ds-primary)_74%)] text-[#081323] shadow-[0_18px_44px_color-mix(in_srgb,var(--ds-primary)_32%,transparent),inset_0_0_0_10px_rgb(255_255_255_/_10%)] max-[520px]:w-[115px]">
              <span className="text-[3.1rem] leading-none font-[850] tracking-[-0.06em] max-[520px]:text-[2.4rem]">
                89
              </span>
              <small className="mt-[5px] text-[0.58rem] font-[800] tracking-[0.14em]">
                INDUSTRIES
              </small>
            </div>
            <span className="absolute top-[17%] left-[18%] z-[2] grid size-12 place-items-center rounded-[15px] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[1.4rem] shadow-[0_10px_25px_color-mix(in_srgb,var(--ds-strong)_10%,transparent)] max-[520px]:top-[17%] max-[520px]:left-[15%] max-[520px]:size-10 max-[520px]:text-[1.15rem]">
              🏥
            </span>
            <span className="absolute top-[14%] right-[18%] z-[2] grid size-12 place-items-center rounded-[15px] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[1.4rem] shadow-[0_10px_25px_color-mix(in_srgb,var(--ds-strong)_10%,transparent)] max-[520px]:top-[14%] max-[520px]:right-[15%] max-[520px]:size-10 max-[520px]:text-[1.15rem]">
              🏫
            </span>
            <span className="absolute right-[12%] bottom-[16%] z-[2] grid size-12 place-items-center rounded-[15px] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[1.4rem] shadow-[0_10px_25px_color-mix(in_srgb,var(--ds-strong)_10%,transparent)] max-[520px]:right-[12%] max-[520px]:bottom-[16%] max-[520px]:size-10 max-[520px]:text-[1.15rem]">
              🏗️
            </span>
            <span className="absolute bottom-[12%] left-[22%] z-[2] grid size-12 place-items-center rounded-[15px] border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[1.4rem] shadow-[0_10px_25px_color-mix(in_srgb,var(--ds-strong)_10%,transparent)] max-[520px]:bottom-[12%] max-[520px]:left-[18%] max-[520px]:size-10 max-[520px]:text-[1.15rem]">
              ☁️
            </span>
          </div>
        </div>
        <div className="relative z-[1] mx-auto flex w-full items-center gap-[17px] border-t border-[var(--ds-border)] px-8 pt-[18px] pb-[21px] text-[0.76rem] text-[var(--ds-muted)] max-[760px]:flex-wrap max-[520px]:gap-[10px] max-[520px]:text-[0.67rem] xl:max-w-[82.625rem]">
          <span>
            <b className="text-[0.93rem] text-[var(--ds-strong)]">
              {industries.length}
            </b>{" "}
            industry pages
          </span>
          <i className="size-1 rounded-full bg-[var(--ds-cyan)]" />
          <span>
            <b className="text-[0.93rem] text-[var(--ds-strong)]">
              {industryCategories.length}
            </b>{" "}
            sectors
          </span>
          <i className="size-1 rounded-full bg-[var(--ds-cyan)]" />
          <span className="max-[520px]:w-full">Searchable directory</span>
        </div>
      </section>

      <section
        className="py-[65px] pb-[30px] max-[520px]:pt-[46px]"
        id="industry-directory"
      >
        <div className="mx-auto w-full px-8 xl:max-w-[82.625rem]">
          <div className="mb-[25px] flex items-end justify-between gap-[25px] max-[520px]:flex-col max-[520px]:items-start max-[520px]:gap-3">
            <div>
              <span className="inline-flex items-center gap-[9px] text-[0.7rem] font-[850] tracking-[0.12em] text-[var(--ds-primary)]">
                <i
                  aria-hidden="true"
                  className="size-2 rounded-full bg-[var(--ds-cyan)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--ds-cyan)_16%,transparent)]"
                />{" "}
                EXPLORE THE DIRECTORY
              </span>
              <h2 className="mt-[9px] mb-[7px] text-[clamp(1.9rem,3.4vw,2.75rem)] font-[830] tracking-[-0.04em] text-[var(--ds-strong)]">
                Find your industry
              </h2>
              <p className="m-0 leading-[1.65] text-[var(--ds-muted)]">
                Search all sectors or filter by category. Open any card for its
                tailored growth playbook.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 text-[0.83rem] font-[750] text-[var(--ds-primary)] no-underline"
            >
              Need help choosing?{" "}
              <span aria-hidden="true" className="ml-[5px]">
                ↗
              </span>
            </Link>
          </div>
          <IndustriesDirectory
            industries={industries}
            categories={industryCategories}
          />
        </div>
      </section>

      <section className="mx-auto mt-[45px] mb-[75px] flex w-full items-center justify-between gap-6 rounded-[22px] border border-[var(--ds-border)] bg-[color-mix(in_srgb,var(--ds-primary)_4%,var(--ds-surface))] px-8 py-[27px] max-[520px]:flex-col max-[520px]:items-start max-[520px]:p-[22px] xl:max-w-[82.625rem]">
        <div>
          <span className="text-[0.66rem] font-[850] tracking-[0.1em] text-[var(--ds-primary)]">
            YOUR BUSINESS, YOUR NEXT CHAPTER
          </span>
          <h2 className="my-[6px] text-[1.4rem] font-[800] text-[var(--ds-strong)]">
            Can&apos;t find the perfect fit?
          </h2>
          <p className="m-0 text-[0.87rem] text-[var(--ds-muted)]">
            Tell us about your business. We&apos;ll shape the right approach
            together.
          </p>
        </div>
        <Link
          className="inline-block shrink-0 cursor-pointer rounded-full bg-[linear-gradient(0deg,var(--ds-violet)_0%,var(--ds-primary)_100%)] px-8 py-3 font-normal text-[var(--ds-bg)] capitalize transition-all duration-300 select-none hover:shadow-[0_0_20px_var(--ds-violet)] hover:brightness-125"
          href="/contact"
        >
          Talk to our team{" "}
          <span className="ml-[10px]" aria-hidden="true">
            →
          </span>
        </Link>
      </section>
    </main>
  );
}
