"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";

interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn("flex h-12 w-full items-center justify-center rounded-full bg-gray-200 dark:bg-[#251b30] p-1 relative overflow-hidden", className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex flex-1 h-full items-center justify-center rounded-full px-4 relative z-10 transition-colors",
              isActive ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-white dark:bg-gray-700/50 shadow-sm rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-20 text-sm font-bold truncate">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
