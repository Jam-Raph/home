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

// A full-bleed, full-viewport band of its own, between the logo strip and the proof band.
export function FeaturedOn() {
  return (
    <section
      id="press"
      aria-label="Featured on"
      className="relative isolate flex min-h-screen w-full items-center overflow-hidden border-t border-brand-primary/20 bg-surface-warm py-24 md:py-28"
    >
      {/* Lit-paper highlight and grain, both beneath the content */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_65%_at_18%_22%,rgba(255,255,255,0.85),rgba(255,255,255,0)_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-multiply" style={{ backgroundImage: grain }} aria-hidden="true" />

      <div className="container mx-auto px-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-24">
          {featuredOn.map((item) => (
            <article
              key={item.outlet}
              className="group grid grid-cols-1 gap-y-10 md:grid-cols-12 md:grid-rows-[1fr_auto] md:gap-x-12 lg:gap-x-16"
            >
              {/* Masthead: eyebrow pinned to the photo's top edge, outlet name centred beneath it */}
              <BlurFade delay={0.1} inView className="flex flex-col gap-5 md:col-span-7 md:col-start-1 md:row-start-1">
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 shrink-0 bg-brand-primary" aria-hidden="true" />
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500 font-medium font-mono">Featured on</p>
                </div>
                <div className="md:my-auto md:py-10">
                  <h2 className="font-serif text-[2.5rem] font-normal leading-[1.05] tracking-[0.03em] text-stone-900 sm:text-6xl md:text-[2.75rem] lg:text-6xl xl:text-7xl">{item.outlet}</h2>
                  <p className="mt-6 max-w-md text-balance text-base leading-relaxed text-stone-600 md:text-lg">{item.summary}</p>
                </div>
              </BlurFade>

              {/* Photo, matted like a framed print */}
              <BlurFade delay={0.2} inView className="md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1">
                <div className="relative rounded-[1.75rem] bg-white p-2.5 shadow-[0_44px_90px_-48px_rgba(87,63,10,0.6)] ring-1 ring-stone-900/[0.06]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1280px) 430px, (min-width: 768px) 38vw, 100vw"
                      className="object-cover object-[15%_50%] saturate-[0.88] transition-transform duration-[1400ms] ease-out group-has-[a:hover]:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" aria-hidden="true" />
                    <p className="absolute bottom-4 left-5 text-[10px] uppercase tracking-[0.25em] text-white/85 font-mono">{item.caption}</p>
                  </div>
                  {/* Mouse-only duplicate of the text link below, so the photo is clickable too.
                      Hidden from assistive tech and the tab order: the text link is the real one. */}
                  <a href={item.link} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10 rounded-[inherit]" />
                </div>
              </BlurFade>

              {/* Ruled footer, pinned to the photo's bottom edge */}
              <BlurFade delay={0.25} inView className="md:col-span-7 md:col-start-1 md:row-start-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-t border-stone-900/10 pt-5">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-stone-900 underline decoration-stone-400 underline-offset-[6px] transition-colors duration-300 group-has-[a:hover]:decoration-brand-primary"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="ml-1.5 inline-block h-4 w-4 align-[-3px] transition-transform duration-300 group-has-[a:hover]:translate-x-0.5 group-has-[a:hover]:-translate-y-0.5" aria-hidden="true" />
                  </a>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-stone-500 font-medium font-mono">
                    {item.kind} <span aria-hidden="true">&middot;</span> {item.date}
                  </p>
                </div>
              </BlurFade>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
