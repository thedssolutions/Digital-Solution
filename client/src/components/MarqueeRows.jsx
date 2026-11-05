"use client";

import { useEffect, useState } from "react";

/**
 * Infinite marquee rows. Row direction alternates automatically:
 * row 0 -> left to right, row 1 -> right to left, row 2 -> left to right ...
 * Hover (or keyboard focus) pauses a row.
 */
function MarqueeRow({ index, speed, children }) {
  const direction = index % 2 === 0 ? "ltr" : "rtl";
  return (
    <div
      className="group/marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]"
      data-direction={direction}
    >
      <div
        className={`flex w-max will-change-transform group-focus-within/marquee:[animation-play-state:paused] group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none ${
          direction === "ltr"
            ? "animate-[marquee-ltr_var(--marquee-duration)_linear_infinite]"
            : "animate-[marquee-rtl_var(--marquee-duration)_linear_infinite]"
        }`}
        style={{ "--marquee-duration": `${speed}s` }}
      >
        {/* two identical halves => seamless -50% loop */}
        <div className="flex gap-5 pr-5">{children}</div>
        <div
          className="flex gap-5 pr-5 motion-reduce:hidden"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function ShowcaseMarquee({ rows }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <>
      <div className="flex flex-col gap-5">
        {rows.map((row, rowIndex) => (
          <MarqueeRow key={rowIndex} index={rowIndex} speed={50 + rowIndex * 8}>
            {[...row, ...row].map((item, i) => (
              <button
                type="button"
                className="group/card border-border bg-light focus-visible:outline-primary relative aspect-[4/5] w-60 flex-none cursor-zoom-in overflow-hidden rounded-2xl border p-0 text-left transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-16px_rgb(0_0_0_/_0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 lg:w-68"
                key={`${item.id}-${i}`}
                onClick={() => setActive(item)}
                aria-label={`Enlarge ${item.title}`}
              >
                <img
                  className="size-full object-cover transition-transform duration-500 group-hover/card:scale-[1.06]"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  draggable="false"
                />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col gap-0.5 bg-[linear-gradient(to_top,rgb(0_0_0_/_0.65),transparent)] px-4 pt-10 pb-3.5 text-[#fff] opacity-0 transition-[opacity,transform] duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/card:translate-y-0 group-focus-visible/card:opacity-100">
                  <span className="text-[0.7rem] font-bold tracking-[0.12em] uppercase opacity-85">
                    {item.industry}
                  </span>
                  <span className="text-[0.95rem] leading-[1.25] font-bold">
                    {item.title}
                  </span>
                </span>
              </button>
            ))}
          </MarqueeRow>
        ))}
      </div>

      {active && (
        <div
          className="bg-dark/88 fixed inset-0 z-[200] grid cursor-zoom-out place-items-center p-6 backdrop-blur-[6px]"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-5 cursor-pointer text-[2.5rem] leading-none text-[#fff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ×
          </button>
          <figure
            className="m-0 max-h-[92vh] max-w-[min(92vw,640px)] cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              className="mx-auto max-h-[80vh] w-auto max-w-full rounded-2xl"
              src={active.image}
              alt={active.title}
            />
            <figcaption className="mt-3.5 text-center text-[#fff]">
              <strong>{active.industry}</strong> — {active.title}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

function initials(name) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function VoicesMarquee({ rows }) {
  return (
    <div className="flex flex-col gap-5">
      {rows.map((row, rowIndex) => (
        <MarqueeRow key={rowIndex} index={rowIndex} speed={60 + rowIndex * 10}>
          {[...row, ...row].map((item, i) => (
            <article
              className="border-border bg-light hover:border-primary/30 flex w-80 flex-none flex-col rounded-2xl border p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-16px_rgb(0_0_0_/_0.3)] lg:w-92"
              key={`${item.name}-${i}`}
            >
              <div
                className="mb-4 text-[1.1rem] tracking-[0.15em] text-yellow-400"
                aria-label="5 out of 5 stars"
              >
                {"★★★★★"}
              </div>
              <p className="text-text-dark mb-6 flex-1 leading-[1.6] italic">
                “{item.content}”
              </p>
              <div className="border-border flex items-center gap-3.5 border-t pt-4.5">
                <span
                  className="from-primary to-primary-light grid size-12 flex-none place-items-center rounded-full bg-linear-to-br font-bold text-[#fff]"
                  aria-hidden="true"
                >
                  {initials(item.name)}
                </span>
                <div>
                  <h3 className="text-text-dark text-base leading-[1.2] font-bold">
                    {item.name}
                  </h3>
                  <p className="text-[0.85rem]">{item.designation}</p>
                  <span className="text-primary text-[0.7rem] font-bold tracking-[0.12em] uppercase">
                    {item.industry}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </MarqueeRow>
      ))}
    </div>
  );
}
