import type { Metadata } from "next"
import { Mail, Phone, ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { siteConfig } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch to discuss your project. We'll give you an honest assessment of what's possible and whether we're the right fit.",
}

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-24 lg:pt-44 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
            {/* Left column - Info */}
            <div className="lg:col-span-5">
              <AnimateOnScroll direction="up" duration={0.6}>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                  Get in Touch
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
                  Let&apos;s build something great.
                </h1>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Tell us about your project and we&apos;ll get back to you within
                  24 hours with an honest assessment of what&apos;s possible.
                </p>

                <div className="mt-10 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Email
                      </div>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Phone
                      </div>
                      <a
                        href={`tel:${siteConfig.phone}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Location
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Remote-first. Based in San Francisco.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 p-6 rounded-2xl bg-accent border border-border">
                  <h3 className="text-base font-semibold text-foreground">
                    Prefer to talk?
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Book a free strategy session and we&apos;ll discuss your project,
                    goals, and whether we&apos;re the right fit.
                  </p>
                  <Button asChild className="mt-4" size="default">
                    <a
                      href={siteConfig.calendarLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book a Strategy Session
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right column - Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <AnimateOnScroll direction="up" delay={0.1}>
                <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
                  <h2 className="text-xl font-semibold text-foreground mb-1">
                    Tell us about your project
                  </h2>
                  <p className="text-sm text-muted-foreground mb-8">
                    Fill out the form below and we&apos;ll be in touch within 24 hours.
                  </p>
                  <ContactForm />
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
