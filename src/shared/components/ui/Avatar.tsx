"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { motion } from "framer-motion";

interface AvatarProps {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  isLive?: boolean;
}

const sizes = {
  sm: "h-8 w-8",
  md: "h-12 w-12",
  lg: "h-20 w-20",
  xl: "h-28 w-28",
};

export function Avatar({ src, alt, size = "md", className, isLive }: AvatarProps) {
  return (
    <div className={cn("relative group", sizes[size], className)}>
      {isLive && (
        <motion.div
          layoutId="avatar-glow"
          className="absolute -inset-1 bg-gradient-to-tr from-primary to-purple-500 rounded-full opacity-60 blur-md"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}
      <div className={cn(
        "relative h-full w-full rounded-full border-2 border-white dark:border-background-dark overflow-hidden bg-gray-200 dark:bg-gray-800",
      )}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      </div>
      {isLive && (
        <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 border-2 border-white dark:border-background-dark">
          <div className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
        </div>
      )}
    </div>
  );
}
