"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { BlurFade } from "./blur-fade"

// Press, not awards. Mirrored in app/layout.tsx as the Organization's `subjectOf` (never in
// `award[]`) and in the llms.txt credentials list. The outlet name is set in our own type:
// no outlet logo is used, and the story itself is not quoted. See pricing.md §3.
const featuredOn = [
  {
    outlet: "Business Insider",
    kind: "News feature",
    date: "4 Nov 2026",
    source: "businessinsider.com",
    summary: "A feature on our founders, Raphael and Jamison.",
    link: "https://www.businessinsider.com/college-students-singapore-legal-tech-startup-2026-11",
    linkLabel: "Read the article",
    src: "/press/business-insider-2026-techlaw-fest.jpg",
    alt: "Raphael and Jamison at the Jam & Raph booth at TechLaw.Fest 2026, the photo used in the Business Insider feature",
    caption: "At TechLaw.Fest 2026",
  },
]

const grain =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"

export function FeaturedOn() {
  return (
    <section id="press" aria-label="Featured on" className="flex flex-col gap-8 pb-24 md:pb-32">
      <p className="text-xs uppercase tracking-[0.25em] text-stone-400 font-medium font-mono text-center">Featured on</p>
      <div className="flex flex-col gap-6">
        {featuredOn.map((item, index) => (
          <BlurFade key={item.outlet} delay={0.1 + index * 0.05} inView>
            <article className="group relative isolate mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-brand-primary/25 bg-surface-warm shadow-[0_28px_70px_-40px_rgba(87,63,10,0.35)] transition-[border-color,box-shadow] duration-500 hover:border-brand-primary/50 hover:shadow-[0_36px_80px_-36px_rgba(87,63,10,0.45)]">
              {/* Lit-paper highlight and grain, both beneath the content */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(110%_90%_at_0%_0%,rgba(255,255,255,0.75),rgba(255,255,255,0)_60%)]" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-multiply" style={{ backgroundImage: grain }} aria-hidden="true" />

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Photo. The sizer sets the cell's minimum height; the cell stretches with the row. */}
                <div className="relative md:order-2 md:col-span-5">
                  <div className="aspect-square sm:aspect-[5/4] md:aspect-square" aria-hidden="true" />
                  <div className="absolute inset-3 overflow-hidden rounded-xl md:inset-4 md:left-0">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 100vw"
                      className="object-cover object-[15%_50%] saturate-[0.88] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" aria-hidden="true" />
                    <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15" aria-hidden="true" />
                    <p className="absolute bottom-4 left-5 text-[10px] uppercase tracking-[0.25em] text-white/85 font-mono">{item.caption}</p>
                  </div>
                </div>

                {/* Masthead */}
                <div className="flex flex-col justify-between gap-10 p-7 pt-5 sm:p-10 sm:pt-7 md:order-1 md:col-span-7 md:p-12 lg:p-14">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="h-px w-6 shrink-0 bg-brand-primary sm:w-10" aria-hidden="true" />
                    <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-medium font-mono">
                      {item.kind} <span aria-hidden="true">&middot;</span> {item.date}
                    </p>
                  </div>

                  <div>
                    <h2 className="font-serif text-4xl font-normal leading-[1.05] tracking-[0.03em] text-stone-900 sm:text-5xl md:text-[2.5rem] lg:text-[3.5rem] xl:text-6xl">{item.outlet}</h2>
                    <p className="mt-5 max-w-sm text-balance leading-relaxed text-stone-600">{item.summary}</p>
                  </div>

                  <div className="flex items-baseline justify-between gap-6 border-t border-stone-900/10 pt-5">
                    <span>
                      {/* Stretched link: its ::after covers the whole card. Keep the anchor inline, or the
                          global a:active scale makes it the overlay's containing block mid-click. */}
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-stone-900 underline decoration-stone-400 underline-offset-[6px] transition-colors duration-300 group-hover:decoration-brand-primary after:absolute after:inset-0 after:z-10"
                      >
                        {item.linkLabel}
                        <ArrowUpRight className="ml-1.5 inline-block h-4 w-4 align-[-3px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </a>
                    </span>
                    <span className="hidden text-[10px] uppercase tracking-[0.25em] text-stone-400 font-mono sm:block" aria-hidden="true">{item.source}</span>
                  </div>
                </div>
              </div>
            </article>
          </BlurFade>
        ))}
      </div>
    </section>
  )
}
