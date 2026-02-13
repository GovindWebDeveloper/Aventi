"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/shared/utils/cn";

export interface CardProps extends HTMLMotionProps<"div"> {
  glass?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={{ y: -4 }}
        className={cn(
          "rounded-[24px] overflow-hidden bg-white dark:bg-[#1f1629] shadow-lg",
          glass && "bg-white/10 backdrop-blur-md border border-white/10",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

export { Card };
