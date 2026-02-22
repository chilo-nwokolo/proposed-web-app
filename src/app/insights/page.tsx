import type { Metadata } from "next"
import { SectionHeader } from "@/components/section-header"
import { CTABanner } from "@/components/cta-banner"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { NewsletterForm } from "@/components/newsletter-form"
import { InsightsFilters } from "./insights-filters"
import { insights, insightTags } from "@/content/insights"

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical insights on product strategy, design systems, business automation, and growth — from the team at Glovez Creative.",
}

export default function InsightsPage() {
  return (
    <>
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                Insights
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
                Thinking that shapes how we build.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Practical perspectives on product strategy, design, engineering,
                and growth — drawn from real projects and hard-won experience.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <InsightsFilters tags={insightTags} articles={insights} />
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 lg:py-20 bg-accent border-y border-border">
        <div className="mx-auto max-w-2xl px-6 lg:px-8 text-center">
          <AnimateOnScroll direction="up">
            <SectionHeader
              title="Get insights delivered."
              description="No spam, no fluff. Just practical thinking on product, systems, and growth — sent monthly."
            />
            <NewsletterForm />
          </AnimateOnScroll>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
