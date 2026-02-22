import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { CTABanner } from "@/components/cta-banner"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "@/components/animate-on-scroll"
import { team, principles, toolsAndStack } from "@/content/team"

export const metadata: Metadata = {
  title: "About",
  description:
    "We're a senior team of product designers, engineers, and systems thinkers. We build digital products and systems that drive measurable business growth.",
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                About Us
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
                A small, senior team obsessed with outcomes.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                We&apos;re not an agency. We&apos;re a focused team of product designers,
                engineers, and systems thinkers who partner with founders and
                product teams to build things that actually drive business
                growth. No fluff, no layers of account managers — just senior
                people doing senior work.
              </p>
              <div className="mt-8">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Work With Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 lg:py-32 bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <SectionHeader
              eyebrow="How We Think"
              title="Principles that guide every decision."
              description="These aren't values we put on a wall and forget. They're the operating principles that shape how we approach every project, every conversation, and every deliverable."
            />
          </AnimateOnScroll>
          <StaggerContainer
            className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
            staggerDelay={0.12}
          >
            {principles.map((principle) => (
              <StaggerItem key={principle.title}>
                <div className="rounded-2xl bg-card border border-border p-8">
                  <h3 className="text-xl font-semibold text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <SectionHeader
              eyebrow="The Team"
              title="Senior people. No middlemen."
              description="The people you meet in the pitch are the people who do the work. We keep our team small and our standards high."
            />
          </AnimateOnScroll>
          <StaggerContainer
            className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            staggerDelay={0.1}
          >
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="text-center">
                  <div className="h-32 w-32 rounded-2xl bg-muted mx-auto flex items-center justify-center text-3xl font-bold text-muted-foreground">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-medium">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                    )}
                    {member.twitter && (
                      <a
                        href={member.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label={`${member.name} on Twitter`}
                      >
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Tools & Stack */}
      <section className="py-16 lg:py-20 border-y border-border bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <p className="text-sm font-medium text-muted-foreground text-center mb-8 uppercase tracking-wider">
              Tools & Technologies We Work With
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {toolsAndStack.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center rounded-full bg-card border border-border px-4 py-2 text-sm font-medium text-foreground"
                >
                  {tool}
                </span>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
