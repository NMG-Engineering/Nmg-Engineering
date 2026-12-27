"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ServiceIcon } from "@/components/layout/service-icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

interface ServiceCardProps {
  slug: string;
  title: string;
  description: string;
  iconName?: string | null;
}

export function ServiceCard({
  slug,
  title,
  description,
  iconName,
}: ServiceCardProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  const cardBody = (
    <Card className="group/service flex h-full flex-col justify-between bg-card transition-shadow duration-200 hover:shadow-lg">
      <CardHeader className="space-y-3">
        <div className="inline-flex size-10 items-center justify-center rounded-lg bg-muted text-primary-hover transition-colors duration-200 group-hover/service:bg-primary group-hover/service:text-primary-foreground">
          <ServiceIcon name={iconName} className="size-5" aria-hidden="true" />
        </div>
        <CardTitle className="type-h5 text-card-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <p className="type-body text-muted-foreground">{description}</p>
        <Link
          href={`/services/${slug}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary-hover underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
        >
          <span>View Specifications</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );

  if (shouldReduceMotion) {
    return (
      <div data-service-card="static" className="h-full">
        {cardBody}
      </div>
    );
  }

  return (
    <motion.div
      data-service-card="motion"
      className="h-full will-change-transform"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {cardBody}
    </motion.div>
  );
}
