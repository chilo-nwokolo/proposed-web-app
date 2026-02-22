"use client"

import { Button } from "@/components/ui/button"

export function NewsletterForm() {
  return (
    <form
      className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
      onSubmit={(e) => {
        e.preventDefault()
      }}
    >
      <input
        type="email"
        placeholder="you@company.com"
        className="flex-1 h-11 rounded-lg border border-input bg-background px-4 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Email address for newsletter"
      />
      <Button type="submit">Subscribe</Button>
    </form>
  )
}
