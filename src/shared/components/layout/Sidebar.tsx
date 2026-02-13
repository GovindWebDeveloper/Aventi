"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";

const navItems = [
  { label: "Feed", icon: "home", href: "/" },
  { label: "Discover", icon: "explore", href: "/discover" },
  { label: "Map", icon: "location_on", href: "/map" },
  { label: "Inbox", icon: "inbox", href: "/inbox" },
  { label: "Tickets", icon: "confirmation_number", href: "/tickets" },
  { label: "Studio", icon: "magic_button", href: "/create/studio" },
  { label: "Wallet", icon: "account_balance_wallet", href: "/profile/wallet" },
  { label: "Analytics", icon: "analytics", href: "/profile/analytics" },
  { label: "Profile", icon: "person", href: "/profile" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 max-h-screen sticky top-0 bg-background-light dark:bg-[#120a1a] border-r border-gray-200 dark:border-white/5 p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-white">bolt</span>
        </div>
        <h1 className="text-xl font-black tracking-tighter text-gray-900 dark:text-white uppercase">EventFlow</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 font-bold",
                  isActive 
                    ? "bg-primary/10 text-primary shadow-sm" 
                    : "text-gray-500 dark:text-[#ad92c9] hover:bg-gray-100 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white"
                )}
              >
                <span className={cn(
                  "material-symbols-outlined text-2xl",
                  isActive ? "fill-1" : ""
                )} style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                  {item.icon}
                </span>
                <span className="text-sm tracking-tight">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="p-4 rounded-3xl bg-gradient-to-br from-primary/20 to-purple-500/10 border border-primary/20 mb-6">
          <p className="text-xs font-bold text-primary uppercase mb-2">Beta Access</p>
          <p className="text-[13px] text-gray-600 dark:text-[#ad92c9] leading-tight mb-4">
            Try our new AI Event Planner for your next party!
          </p>
          <button className="w-full py-3 rounded-xl bg-primary text-white text-xs font-black shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Open Studio
          </button>
        </div>

        <div className="flex items-center gap-3 px-2">
          <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-card-dark overflow-hidden border-2 border-white dark:border-white/10">
            <img src="https://lh3.googleusercontent.com/a/L..." alt="User" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold truncate">Alex Rivera</span>
            <span className="text-[11px] text-gray-500 dark:text-[#ad92c9] uppercase tracking-wider font-black">Pro Member</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
