"use client";

import * as React from "react";
import { cn } from "@/shared/utils/cn";
import { motion } from "framer-motion";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, icon, ...props }, ref) => {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full"
      >
        <div className={cn(
          "flex h-12 w-full items-center rounded-full bg-white dark:bg-[#362348] border border-transparent focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all",
          className
        )}>
          {icon && (
            <div className="pl-4 text-[#ad92c9] flex items-center justify-center">
              <span className="material-symbols-outlined">{icon}</span>
            </div>
          )}
          <input
            type={type}
            className="flex-1 bg-transparent px-4 py-2 text-base font-medium placeholder:text-gray-400 dark:placeholder:text-[#ad92c9] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            ref={ref}
            {...props}
          />
        </div>
      </motion.div>
    );
  }
);
Input.displayName = "Input";

export { Input };
