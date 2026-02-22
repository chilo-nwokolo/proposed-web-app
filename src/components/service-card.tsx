import Link from "next/link"
import { ArrowRight, Layers, Workflow, TrendingUp, Rocket, Globe, Cog } from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap = {
  Layers,
  Workflow,
  TrendingUp,
  Rocket,
  Globe,
  Cog,
} as const

interface ServiceCardProps {
  title: string
  description: string
  icon: keyof typeof iconMap
  href: string
  className?: string
}

export function ServiceCard({
  title,
  description,
  icon,
  href,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[icon]

  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-lg",
        className
      )}
    >
      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
        <Icon className="h-6 w-6 text-primary" />
      </div>

      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
        {title}
      </h3>

      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>

      <div className="mt-5 flex items-center text-sm font-medium text-primary gap-1 group-hover:gap-2 transition-all">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}
