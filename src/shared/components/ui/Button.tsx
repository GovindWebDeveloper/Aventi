"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/shared/utils/cn";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 overflow-hidden",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white shadow-lg shadow-primary/30",
        secondary: "bg-slate-200 dark:bg-[#362348] text-slate-900 dark:text-white",
        outline: "border border-gray-200 dark:border-white/10 bg-transparent",
        ghost: "bg-transparent hover:bg-gray-100 dark:hover:bg-white/5",
        glass: "bg-white/20 backdrop-blur-md border border-white/10 text-white",
        gradient: "bg-gradient-to-tr from-primary to-purple-400 text-white shadow-lg shadow-primary/40",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-lg",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, ...props }, ref) => {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(buttonVariants({ variant, size, className }))}
        // @ts-ignore
        ref={ref}
        disabled={isLoading || props.disabled}
        {...(props as any)}
      >
        {variant === "gradient" && (
          <motion.div
            className="absolute inset-0 bg-white/10"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />
        )}
        <span className="relative flex items-center justify-center gap-2">
          {isLoading && <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>}
          {children}
        </span>
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
