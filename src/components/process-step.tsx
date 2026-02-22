import { cn } from "@/lib/utils"

interface ProcessStepProps {
  step: string
  title: string
  description: string
  output: string
  isLast?: boolean
  className?: string
}

export function ProcessStep({
  step,
  title,
  description,
  output,
  isLast = false,
  className,
}: ProcessStepProps) {
  return (
    <div className={cn("relative", className)}>
      {!isLast && (
        <div
          className="absolute left-6 top-14 bottom-0 w-px bg-border hidden lg:block"
          aria-hidden="true"
        />
      )}
      <div className="flex gap-6">
        <div className="shrink-0 h-12 w-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
          {step}
        </div>
        <div className="flex-1 pb-10">
          <h3 className="text-xl font-semibold text-foreground">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
          <div className="mt-3 inline-flex items-center rounded-full bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
            Output: {output}
          </div>
        </div>
      </div>
    </div>
  )
}
