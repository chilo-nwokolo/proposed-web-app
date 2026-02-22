import { Quote } from "lucide-react"
import { cn } from "@/lib/utils"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  company: string
  className?: string
}

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  className,
}: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        "rounded-2xl bg-accent p-8 flex flex-col",
        className
      )}
    >
      <Quote className="h-8 w-8 text-primary/20 mb-4" aria-hidden="true" />
      <blockquote className="flex-1">
        <p className="text-base leading-relaxed text-foreground">&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary" aria-hidden="true">
          {author.split(" ").map((n) => n[0]).join("")}
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">{author}</div>
          <div className="text-sm text-muted-foreground">
            {role}, {company}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
