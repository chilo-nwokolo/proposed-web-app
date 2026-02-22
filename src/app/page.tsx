import Link from "next/link"
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { ProcessStep } from "@/components/process-step"
import { CaseStudyCard } from "@/components/case-study-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { FAQSection } from "@/components/faq-section"
import { CTABanner } from "@/components/cta-banner"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "@/components/animate-on-scroll"
import {
  heroContent,
  clientLogos,
  trustSection,
  valueProposition,
  differentiators,
  authoritySection,
  processSteps,
  testimonials,
  faqItems,
} from "@/content/home"
import { caseStudies } from "@/content/case-studies"
import { siteConfig } from "@/content/site"

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <div className="max-w-4xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground leading-[1.08]">
                {heroContent.headline}
              </h1>
              <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {heroContent.subheadline}
              </p>
              <p className="mt-4 text-base text-muted-foreground/80 leading-relaxed max-w-2xl">
                {heroContent.supportingLine}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <a
                    href={heroContent.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {heroContent.primaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={heroContent.secondaryCta.href}>
                    {heroContent.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Past Clients ── */}
      <section className="py-14 lg:py-16 border-y border-border bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <p className="text-sm font-medium text-muted-foreground text-center mb-8 uppercase tracking-wider">
              Trusted by forward-thinking teams
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-4">
              {clientLogos.map((logo) => (
                <span
                  key={logo}
                  className="text-xl font-bold text-muted-foreground/40 tracking-wide"
                >
                  {logo}
                </span>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Trust / Positioning ── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <AnimateOnScroll direction="up">
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground leading-tight">
                  {trustSection.headline}
                </h2>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  {trustSection.intro}
                </p>
              </AnimateOnScroll>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <AnimateOnScroll direction="up" delay={0.1}>
                <ul className="space-y-4">
                  {trustSection.painPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-base text-foreground"
                    >
                      <XCircle className="h-5 w-5 text-destructive/70 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 rounded-2xl bg-primary/5 border border-primary/10 p-8">
                  <p className="text-lg font-semibold text-primary">
                    {trustSection.solution}
                  </p>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    {trustSection.solutionDetail}
                  </p>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Value Proposition (3 Services) ── */}
      <section className="py-24 lg:py-32 bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <SectionHeader
              eyebrow={valueProposition.eyebrow}
              title={valueProposition.headline}
              description={valueProposition.intro}
            />
          </AnimateOnScroll>
          <StaggerContainer className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.12}>
            {valueProposition.services.map((service) => (
              <StaggerItem key={service.title}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  href={service.href}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
          <AnimateOnScroll direction="up" delay={0.3}>
            <div className="mt-12 text-center">
              <Button asChild size="lg">
                <Link href={valueProposition.cta.href}>
                  {valueProposition.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Why Glovez / Differentiator ── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <AnimateOnScroll direction="up">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                  Why Glovez
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  {differentiators.headline}
                </h2>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  {differentiators.intro}
                </p>
              </AnimateOnScroll>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <AnimateOnScroll direction="up" delay={0.1}>
                <ul className="space-y-4">
                  {differentiators.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-base text-foreground"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-muted-foreground leading-relaxed font-medium">
                  {differentiators.closingLine}
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social Proof / Authority CTA ── */}
      <section className="py-20 lg:py-24 bg-foreground text-background">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <AnimateOnScroll direction="up">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              {authoritySection.headline}
            </h2>
            <p className="mt-4 text-background/60 text-lg leading-relaxed max-w-2xl mx-auto">
              {authoritySection.description}
            </p>
            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href={authoritySection.cta.href}>
                  {authoritySection.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── How We Work ── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <AnimateOnScroll direction="up">
                <SectionHeader
                  eyebrow="How We Work"
                  title="A process built for clarity and momentum."
                  description="No mystery. No scope creep. Just a proven process that moves fast and delivers measurable results at every stage."
                  align="left"
                />
              </AnimateOnScroll>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <StaggerContainer staggerDelay={0.12}>
                {processSteps.map((step, index) => (
                  <StaggerItem key={step.step}>
                    <ProcessStep
                      {...step}
                      isLast={index === processSteps.length - 1}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Case Studies ── */}
      <section className="py-24 lg:py-32 bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
              <SectionHeader
                eyebrow="Our Work"
                title="Results that speak for themselves."
                align="left"
                className="max-w-xl"
              />
              <Button asChild variant="outline">
                <Link href="/work">
                  View All Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimateOnScroll>
          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6" staggerDelay={0.12}>
            {caseStudies.map((study) => (
              <StaggerItem key={study.slug}>
                <CaseStudyCard study={study} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <SectionHeader
              eyebrow="What Clients Say"
              title="We let the results do the talking."
            />
          </AnimateOnScroll>
          <StaggerContainer className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.12}>
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.author}>
                <TestimonialCard {...testimonial} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 lg:py-32 bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <AnimateOnScroll direction="up">
                <SectionHeader
                  eyebrow="FAQ"
                  title="Common questions, straight answers."
                  align="left"
                />
              </AnimateOnScroll>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <AnimateOnScroll direction="up" delay={0.1}>
                <FAQSection items={faqItems} />
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <CTABanner
        title="Ready to build something that actually drives growth?"
        description="Book a free strategy session. We'll give you an honest assessment of what's possible, what it'll take, and whether we're the right fit."
      />
    </>
  )
}
