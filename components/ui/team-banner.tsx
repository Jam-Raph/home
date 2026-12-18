"use client"

import Image from "next/image"
import { BlurFade } from "./blur-fade"
import { Newspaper, Trophy } from "lucide-react"

const team = [
  {
    src: "/headshots/jamison.png",
    name: "Jamison",
    role: "CEO",
    link: "https://www.linkedin.com/in/jamisonteng/"
  },
  {
    src: "/headshots/raphael.png",
    name: "Raphael",
    role: "CTO",
    link: "https://www.linkedin.com/in/raphael-lim-437416213/"
  },
  {
    src: "/headshots/darren.png",
    name: "Darren",
    role: "Co-lead developer",
    link: "https://www.linkedin.com/in/darren-sim-296523243/"
  },
]

const awards = [
  {
    src: "/awards/bbc-2026.jpg",
    alt: "Jam & Raph as Top 6 Finalists at the Bangkok Business Challenge 2026",
    title: "Bangkok Business Challenge 2026 (Sasin)",
    place: "Finalist",
    prize: "$1,300 USD",
    link: "https://www.linkedin.com/posts/jamandraph_bbc2026-sasin-bangkokbusinesschallenge-activity-7466869832106364929-nElj",
    linkLabel: "LinkedIn post",
    altLink: "",
    altLinkLabel: "",
  },
  {
    src: "/awards/smu-lit-2025-first-place.JPG",
    alt: "Jam & Raph team winning SMU Legal Innovation and Tech 2025",
    title: "SMU Legal Innovation and Tech 2025",
    place: "1st place",
    prize: "$1,500 SGD",
    link: "https://www.linkedin.com/posts/jus-mundi_between-ai-agents-shouting-objection-and-ugcPost-7389949606601850880-QN61",
    linkLabel: "LinkedIn post",
    altLink: "",
    altLinkLabel: "",
  },
  {
    src: "/awards/cambridge-hack-the-law-2026.jpg",
    alt: "Jam & Raph team winning the Clifford Chance track at Cambridge Hack the Law 2026",
    title: "Cambridge Hack the Law 2026 (Clifford Chance track)",
    place: "Winner",
    prize: "",
    link: "https://hackthelaw-cambridge.com/hackathon-2026/",
    linkLabel: "Organiser's winners page",
    altLink: "https://www.linkedin.com/feed/update/urn:li:activity:7488435205951639552/",
    altLinkLabel: "LinkedIn post",
  },
  {
    src: "/awards/SMU_Hult_Prize_26.jpeg",
    alt: "Jam & Raph team winning 1st Runner Up at SMU Hult Prize 2026",
    title: "SMU Hult Prize 2026",
    place: "1st runner up",
    prize: "$5,000 SGD",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7425846342385668096",
    linkLabel: "LinkedIn post",
    altLink: "",
    altLinkLabel: "",
  },
  {
    src: "/awards/base-first-place.jpeg",
    alt: "Jam & Raph team winning BASE Hackathon",
    title: "NTU x Base Web3",
    place: "1st place",
    prize: "$1,000 SGD",
    link: "https://www.linkedin.com/posts/blockchain-at-ntu_ntu-ntublockchain-base-activity-7370449056969633792-ua_9",
    linkLabel: "LinkedIn post",
    altLink: "",
    altLinkLabel: "",
  },
  {
    src: "/awards/smu-lit-2024-second-place.jpeg",
    alt: "Jam & Raph team at SMU Legal Innovation and Tech 2024",
    title: "SMU Legal Innovation and Tech 2024",
    place: "1st runner up",
    prize: "$2,500 SGD",
    link: "https://www.linkedin.com/posts/raphael-lim-437416213_sigmatech-generativeai-icp-activity-7228613456231288832-k94I",
    linkLabel: "LinkedIn post",
    altLink: "",
    altLinkLabel: "",
  },
  {
    src: "/awards/smu-lit-hackathon-2026-second-place.jpg",
    alt: "Jam & Raph team placing 2nd at SMU LIT Hackathon 2026",
    title: "SMU LIT Hackathon 2026",
    place: "2nd place",
    prize: "$300 SGD",
    link: "https://lnkd.in/p/gEUZjMD2",
    linkLabel: "LinkedIn post",
    altLink: "",
    altLinkLabel: "",
  },
  // Press, not an award: `outlet` swaps the trophy for a newspaper icon. Mirrored in
  // app/layout.tsx as the Organization's `subjectOf`, never in its `award[]`.
  {
    src: "/awards/business-insider-2026-techlaw-fest.jpg",
    alt: "Raphael and Jamison at the Jam & Raph booth at TechLaw.Fest 2026, the photo used in the Business Insider feature",
    outlet: "Business Insider",
    title: "Business Insider feature on our founders",
    place: "Featured",
    prize: "Nov 2026",
    link: "https://www.businessinsider.com/college-students-singapore-legal-tech-startup-2026-11",
    linkLabel: "Read the article",
    altLink: "",
    altLinkLabel: "",
  },
]

export function TeamBanner() {
  return (
    <section className="w-full py-32">
      <div className="container mx-auto">
        {/* Header */}
        <BlurFade delay={0.1} inView>
          <div className="flex flex-col items-center gap-4 text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400 font-medium font-mono">Our Team</p>
            <h2 className="text-3xl md:text-4xl text-stone-900 font-serif font-normal tracking-[0.05em]">The team behind Jam &amp; Raph</h2>
            <p className="text-stone-600 max-w-xl leading-relaxed">Law and engineering on one team. Claude Certified Architects who run the workshops and build the workflows themselves.</p>
          </div>
        </BlurFade>

        {/* Team Headshots */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto mb-20">
          {team.map((member, index) => (
            <BlurFade key={member.name} delay={0.15 + index * 0.05} inView>
              <a
                href={member.link}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-3 group"
              >
                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-surface-warm">
                  <Image
                    src={member.src}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center">
                  <p className="font-medium text-stone-900 group-hover:text-stone-600 transition-colors duration-300">{member.name}</p>
                  <p className="text-sm text-stone-500">{member.role}</p>
                </div>
              </a>
            </BlurFade>
          ))}
        </div>

        {/* Awards Section */}
        <BlurFade delay={0.3} inView>
          <div className="flex flex-col items-center gap-4 text-center mb-12">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-brand-primary" />
              <h3 className="text-xl md:text-2xl text-stone-900 font-serif font-normal tracking-[0.05em]">Awards &amp; recognition</h3>
            </div>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {awards.map((award, index) => (
            <BlurFade key={award.title} delay={0.35 + index * 0.1} inView>
              <div className="group relative rounded-2xl bg-surface-warm/50 border border-transparent hover:border-stone-200 transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {!award.src ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-secondary-dark px-6 text-center" aria-hidden="true">
                      <span className="text-xs uppercase tracking-[0.25em] text-brand-primary font-medium font-mono">As featured in</span>
                      <span className="text-3xl md:text-4xl text-white font-serif font-normal tracking-[0.05em]">{award.outlet}</span>
                    </div>
                  ) : (
                    <Image
                      src={award.src}
                      alt={award.alt}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    {award.outlet ? (
                      <Newspaper className="h-4 w-4 text-brand-primary" />
                    ) : (
                      <Trophy className="h-4 w-4 text-brand-primary" />
                    )}
                    <span className="text-sm font-medium text-brand-primary">{award.place}</span>
                    <span className="text-xs text-stone-400 ml-auto">{award.prize}</span>
                  </div>
                  <p className="font-serif font-medium text-stone-900 text-sm leading-normal">{award.title}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-stone-500 underline decoration-stone-300 underline-offset-4 group-hover:text-brand-primary group-hover:decoration-brand-primary transition-colors duration-300 after:absolute after:inset-0"
                    >
                      {award.linkLabel}
                    </a>
                    {award.altLink && (
                      <>
                        <span className="text-stone-300" aria-hidden="true">&middot;</span>
                        <a
                          href={award.altLink}
                          target="_blank"
                          rel="noreferrer"
                          className="relative z-10 text-stone-500 underline decoration-stone-300 underline-offset-4 hover:text-brand-primary hover:decoration-brand-primary transition-colors duration-300"
                        >
                          {award.altLinkLabel}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
