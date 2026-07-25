import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-brand-charcoal text-white hover:bg-brand-charcoal/80",
        secondary: "bg-brand-lightgray text-brand-charcoal",
        destructive: "bg-brand-red text-white",
        outline: "text-brand-charcoal border border-brand-charcoal",
        success: "bg-brand-green/10 text-brand-green",
        warning: "bg-brand-saffron/10 text-brand-saffron",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
