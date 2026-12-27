"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { motion, type HTMLMotionProps } from "motion/react"
import { Slot } from "radix-ui"
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe"

const MotionSlot = motion.create(Slot.Root)

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        outline:
          "border-border bg-background text-foreground hover:bg-muted aria-expanded:bg-muted",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-hover aria-expanded:bg-secondary",
        ghost:
          "text-foreground hover:bg-muted aria-expanded:bg-muted",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/30",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-11 md:h-9 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-7 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 text-sm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 rounded-lg px-5 text-base [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9",
        "icon-xs": "size-7 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-md",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const shouldReduceMotion = useReducedMotionSafe()
  const sharedClassName = cn(buttonVariants({ variant, size, className }))

  if (shouldReduceMotion) {
    const StaticComp = asChild ? Slot.Root : "button"
    return (
      <StaticComp
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={sharedClassName}
        {...props}
      />
    )
  }

  if (asChild) {
    return (
      <MotionSlot
        data-slot="button"
        data-variant={variant}
        data-size={size}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.1 }}
        className={sharedClassName}
        {...(props as HTMLMotionProps<"button">)}
      />
    )
  }

  return (
    <motion.button
      data-slot="button"
      data-variant={variant}
      data-size={size}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.1 }}
      className={sharedClassName}
      {...(props as HTMLMotionProps<"button">)}
    />
  )
}

export { Button, buttonVariants }
