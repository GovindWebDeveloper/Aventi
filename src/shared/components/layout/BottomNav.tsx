"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";

const navItems = [
  { label: "Feed", icon: "home", href: "/" },
  { label: "Discover", icon: "explore", href: "/discover" },
  { label: "Add", icon: "add", href: "/create/event", isCenter: true },
  { label: "Inbox", icon: "inbox", href: "/inbox" },
  { label: "Profile", icon: "person", href: "/profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto h-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-t border-gray-200 dark:border-white/5 pb-8 pt-2 px-6">
      <div className="flex items-center justify-between relative">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          if (item.isCenter) {
            return (
              <Link key={item.href} href={item.href} className="relative -mt-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-gradient-to-tr from-primary to-purple-400 rounded-full w-14 h-14 flex items-center justify-center shadow-lg shadow-primary/40 text-white"
                >
                  <span className="material-symbols-outlined text-[28px]">{item.icon}</span>
                </motion.div>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 group relative",
                isActive ? "text-primary" : "text-gray-500 dark:text-gray-400"
              )}
            >
              <div className="relative">
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute -inset-2 bg-primary/10 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                    />
                  )}
                </AnimatePresence>
                <span className={cn(
                  "material-symbols-outlined transition-colors z-10 relative",
                  isActive ? "fill-1" : "group-hover:text-primary"
                )} style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                  {item.icon}
                </span>
              </div>
              <span className="text-[10px] font-bold tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

