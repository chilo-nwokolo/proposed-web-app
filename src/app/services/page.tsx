import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Rocket, Globe, Cog, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { CTABanner } from "@/components/cta-banner"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { services } from "@/content/services"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product strategy, UX design, software development, and business automation. We help founders and growing businesses build digital solutions that work — not just exist.",
}

const iconMap = {
  Rocket,
  Globe,
  Cog,
} as const

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                Services
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
                We Help You Move From Digital Confusion to Structured Growth.
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                We focus on three critical growth stages — product clarity &
                MVP launch, digital presence transformation, and business
                systems & automation. Each is designed to deliver measurable
                outcomes, not just deliverables.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services Detail */}
      {services.map((service, idx) => {
        const Icon = iconMap[service.icon as keyof typeof iconMap]
        const isEven = idx % 2 === 0

        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 lg:py-32 ${isEven ? "" : "bg-accent"}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <AnimateOnScroll direction="up">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-5">
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-lg text-primary font-medium">
                      {service.subtitle}
                    </p>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-8">
                      <Button asChild size="lg">
                        <Link href="/contact">
                          Start a Project
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 lg:col-start-7 space-y-10">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                        Who It&apos;s For
                      </h3>
                      <ul className="space-y-3">
                        {service.whoItsFor.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-foreground"
                          >
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                        Typical Problems We Solve
                      </h3>
                      <ul className="space-y-3">
                        {service.problems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-foreground"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                        Deliverables
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2 text-sm text-foreground"
                          >
                            <CheckCircle2 className="h-4 w-4 text-primary/60 shrink-0 mt-0.5" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl bg-primary/5 p-5">
                      <h3 className="text-sm font-semibold text-foreground mb-1">
                        Typical Timeline
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {service.timeline}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </section>
        )
      })}

      <CTABanner
        title="Not sure which service you need?"
        description="No problem. Book a free 30-minute call and we'll help you figure out the right approach for your goals."
      />
    </>
  )
}
