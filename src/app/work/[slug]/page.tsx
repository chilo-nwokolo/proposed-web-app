import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stat } from "@/components/stat"
import { CTABanner } from "@/components/cta-banner"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { caseStudies } from "@/content/case-studies"
import { siteConfig } from "@/content/site"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)
  if (!study) return {}

  return {
    title: study.title,
    description: study.summary,
    openGraph: {
      title: study.title,
      description: study.summary,
      type: "article",
    },
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)
  if (!study) notFound()

  return (
    <>
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Work
            </Link>

            <div className="flex flex-wrap gap-2 mb-4">
              {study.tags.map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
              {study.title}
            </h1>

            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {study.summary}
            </p>

            <div className="mt-4 text-sm text-muted-foreground">
              Client: <span className="font-medium text-foreground">{study.client}</span>{" "}
              · Industry:{" "}
              <span className="font-medium text-foreground">{study.industry}</span>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16 bg-accent">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {study.metrics.map((metric) => (
                <Stat
                  key={metric.label}
                  value={metric.value}
                  label={metric.label}
                  description={metric.description}
                />
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
              The Problem
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {study.problem}
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 lg:py-20 bg-accent">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
              Our Approach
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {study.approach}
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <AnimateOnScroll direction="up">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
              The Solution
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {study.solution}
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Testimonial */}
      {study.testimonial && (
        <section className="py-16 lg:py-20 bg-accent">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <AnimateOnScroll direction="up">
              <figure className="text-center">
                <Quote className="h-10 w-10 text-primary/20 mx-auto mb-6" aria-hidden="true" />
                <blockquote>
                  <p className="text-xl lg:text-2xl font-medium text-foreground leading-relaxed max-w-3xl mx-auto">
                    &ldquo;{study.testimonial.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6">
                  <div className="text-base font-semibold text-foreground">
                    {study.testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {study.testimonial.role}
                  </div>
                </figcaption>
              </figure>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* Next Steps */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Button asChild variant="outline">
              <Link href="/work">
                <ArrowLeft className="h-4 w-4" />
                All Case Studies
              </Link>
            </Button>
            <Button asChild>
              <a
                href={siteConfig.calendarLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
