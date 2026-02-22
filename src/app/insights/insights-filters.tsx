"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatDate } from "@/lib/utils"
import type { InsightArticle } from "@/content/insights"

interface InsightsFiltersProps {
  tags: string[]
  articles: InsightArticle[]
}

export function InsightsFilters({ tags, articles }: InsightsFiltersProps) {
  const [activeTag, setActiveTag] = useState("All")

  const filtered =
    activeTag === "All"
      ? articles
      : articles.filter((a) => a.tags.includes(activeTag))

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter articles">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            role="tab"
            aria-selected={activeTag === tag}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer",
              activeTag === tag
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className="group block rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-lg"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>

            <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
              {article.title}
            </h2>

            <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {article.summary}
            </p>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{article.author}</span>
                <span>{formatDate(article.date)}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readingTime} min read
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground">
            No articles match this filter yet. Check back soon.
          </p>
        </div>
      )}
    </>
  )
}
