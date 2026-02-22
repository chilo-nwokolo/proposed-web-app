import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, Share2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CTABanner } from "@/components/cta-banner"
import { NewsletterForm } from "@/components/newsletter-form"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { insights } from "@/content/insights"
import { siteConfig } from "@/content/site"
import { formatDate } from "@/lib/utils"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = insights.find((a) => a.slug === slug)
  if (!article) return {}

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
    },
  }
}

function renderMarkdown(content: string) {
  const lines = content.trim().split("\n")
  const elements: React.ReactNode[] = []
  let key = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={key++} className="text-xl font-semibold text-foreground mt-10 mb-4">
          {line.slice(4)}
        </h3>
      )
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2 key={key++} className="text-2xl font-bold text-foreground mt-12 mb-4">
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith("- **")) {
      const match = line.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/)
      if (match) {
        elements.push(
          <li key={key++} className="flex items-start gap-2 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2.5" />
            <span>
              <strong className="font-semibold text-foreground">{match[1]}:</strong>{" "}
              <span className="text-muted-foreground">{match[2]}</span>
            </span>
          </li>
        )
      }
    } else if (line.startsWith("- ")) {
      elements.push(
        <li key={key++} className="flex items-start gap-2 mb-2 text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2.5" />
          <span>{renderInlineMarkdown(line.slice(2))}</span>
        </li>
      )
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(
        <p key={key++} className="text-foreground font-semibold mt-6 mb-2">
          {line.slice(2, -2)}
        </p>
      )
    } else {
      elements.push(
        <p key={key++} className="text-muted-foreground leading-relaxed mb-4">
          {renderInlineMarkdown(line)}
        </p>
      )
    }
  }

  return elements
}

function renderInlineMarkdown(text: string): React.ReactNode {
  const result: React.ReactNode[] = []
  let remaining = text
  let key = 0
  const pattern = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\))/

  while (remaining.length > 0) {
    const match = remaining.match(pattern)
    if (!match || match.index === undefined) {
      result.push(remaining)
      break
    }

    if (match.index > 0) {
      result.push(remaining.slice(0, match.index))
    }

    if (match[2]) {
      result.push(
        <strong key={key++} className="font-semibold text-foreground">
          {match[2]}
        </strong>
      )
    } else if (match[3] && match[4]) {
      result.push(
        <Link
          key={key++}
          href={match[4]}
          className="text-primary hover:text-primary/80 underline underline-offset-4"
        >
          {match[3]}
        </Link>
      )
    }

    remaining = remaining.slice(match.index + match[0].length)
  }

  return result.length === 1 ? result[0] : result
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params
  const article = insights.find((a) => a.slug === slug)
  if (!article) notFound()

  const shareUrl = `${siteConfig.url}/insights/${article.slug}`

  return (
    <>
      <article className="pt-32 pb-16 lg:pt-44 lg:pb-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <AnimateOnScroll direction="up" duration={0.6}>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              All Insights
            </Link>

            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground leading-tight">
              {article.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-b border-border pb-8">
              <span className="font-medium text-foreground">{article.author}</span>
              <span>{formatDate(article.date)}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readingTime} min read
              </span>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Share on Twitter"
              >
                <Share2 className="h-4 w-4" />
                Share
              </a>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.15}>
            <div className="mt-10">
              <ul className="list-none space-y-0">{renderMarkdown(article.content)}</ul>
            </div>
          </AnimateOnScroll>
        </div>
      </article>

      {/* Newsletter CTA */}
      <section className="py-16 bg-accent border-y border-border">
        <div className="mx-auto max-w-2xl px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground">
            Enjoyed this article?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Get insights like this delivered to your inbox monthly. No spam, ever.
          </p>
          <NewsletterForm />
        </div>
      </section>

      <CTABanner />
    </>
  )
}
