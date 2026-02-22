"use client"

import { useState } from "react"
import { CaseStudyCard } from "@/components/case-study-card"
import { cn } from "@/lib/utils"
import type { CaseStudy } from "@/content/case-studies"

interface WorkFiltersProps {
  tags: string[]
  studies: CaseStudy[]
}

export function WorkFilters({ tags, studies }: WorkFiltersProps) {
  const [activeTag, setActiveTag] = useState("All")

  const filteredStudies =
    activeTag === "All"
      ? studies
      : studies.filter((s) => s.tags.includes(activeTag))

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter case studies">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>

      {filteredStudies.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground">
            No case studies match this filter yet. Check back soon.
          </p>
        </div>
      )}
    </>
  )
}
