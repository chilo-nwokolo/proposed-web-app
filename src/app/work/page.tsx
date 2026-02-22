import type { Metadata } from "next"
import { CaseStudyCard } from "@/components/case-study-card"
import { CTABanner } from "@/components/cta-banner"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "@/components/animate-on-scroll"
import { WorkFilters } from "./work-filters"
import { caseStudies, caseStudyTags } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Case studies showcasing measurable results — from product design and engineering to systems automation and growth enablement.",
}

export default function WorkPage() {
  return (
    <>
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                Our Work
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
                Real results for real businesses.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Every project starts with a problem worth solving and ends with
                outcomes you can measure. Here&apos;s a look at how we&apos;ve helped our
                clients grow.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <WorkFilters tags={caseStudyTags} studies={caseStudies} />
        </div>
      </section>

      <CTABanner
        title="Want results like these?"
        description="Let's talk about your project and how we can help you achieve measurable growth."
      />
    </>
  )
}
