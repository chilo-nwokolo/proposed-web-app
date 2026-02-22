import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/content/site"

interface CTABannerProps {
  title?: string
  description?: string
}

export function CTABanner({
  title = "Ready to build something that actually drives growth?",
  description = "Book a free strategy session. We'll give you an honest assessment of what's possible, what it'll take, and whether we're the right fit.",
}: CTABannerProps) {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative rounded-3xl bg-foreground px-8 py-16 sm:px-16 sm:py-20 text-center overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-background tracking-tight max-w-2xl mx-auto">
              {title}
            </h2>
            <p className="mt-4 text-background/60 text-lg max-w-xl mx-auto">
              {description}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <a
                  href={siteConfig.calendarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Strategy Session
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-background/20 text-background hover:bg-background/10 hover:text-background"
              >
                <a href={`mailto:${siteConfig.email}`}>
                  Email Us
                </a>
              </Button>
            </div>
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  )
}
