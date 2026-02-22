import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { CaseStudy } from "@/content/case-studies"

interface CaseStudyCardProps {
  study: CaseStudy
  className?: string
}

export function CaseStudyCard({ study, className }: CaseStudyCardProps) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className={cn(
        "group block rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-lg",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="muted">{study.industry}</Badge>
        <span className="text-sm text-muted-foreground">{study.client}</span>
      </div>

      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
        {study.title}
      </h3>

      <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
        {study.summary}
      </p>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {study.metrics.map((metric) => (
          <div key={metric.label}>
            <div className="text-2xl font-bold text-primary">{metric.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center text-sm font-medium text-primary group-hover:gap-2 gap-1 transition-all">
        Read case study
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}
