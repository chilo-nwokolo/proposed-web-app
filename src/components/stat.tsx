import { cn } from "@/lib/utils"

interface StatProps {
  value: string
  label: string
  description?: string
  className?: string
}

export function Stat({ value, label, description, className }: StatProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="text-4xl sm:text-5xl font-bold text-primary tracking-tight">
        {value}
      </div>
      <div className="mt-2 text-sm font-semibold text-foreground uppercase tracking-wider">
        {label}
      </div>
      {description && (
        <div className="mt-1 text-sm text-muted-foreground">{description}</div>
      )}
    </div>
  )
}
