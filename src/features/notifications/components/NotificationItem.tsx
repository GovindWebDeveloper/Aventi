"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface NotificationItemProps {
  type: "invite" | "like" | "follow" | "trending";
  user: {
    name: string;
    avatarUrl: string;
  };
  content: React.ReactNode;
  time: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  thumbnailUrl?: string;
}

export function NotificationItem({ type, user, content, time, action, thumbnailUrl }: NotificationItemProps) {
  const iconMap = {
    invite: { icon: "calendar_month", color: "bg-primary" },
    like: { icon: "favorite", color: "bg-pink-500" },
    follow: { icon: "person_add", color: "bg-blue-500" },
    trending: { icon: "local_fire_department", color: "bg-orange-500" },
  };

  const { icon, color } = iconMap[type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ backgroundColor: "rgba(140, 43, 238, 0.05)" }}
      className="flex gap-3 px-4 py-3 cursor-pointer group transition-colors"
    >
      <div className="shrink-0 relative">
        <Avatar src={user.avatarUrl} alt={user.name} size="md" />
        <div className={cn(
          "absolute bottom-0 right-0 h-4 w-4 rounded-full flex items-center justify-center border-2 border-background-light dark:border-background-dark text-white",
          color
        )}>
          <span className="material-symbols-outlined text-[10px] font-bold">{icon}</span>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col justify-center min-w-0">
        <div className="text-gray-900 dark:text-white text-sm leading-snug">
          {content}
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">{time}</p>
      </div>

      {thumbnailUrl && (
        <div className="shrink-0">
          <div className="h-12 w-10 bg-gray-200 dark:bg-gray-800 rounded-lg relative overflow-hidden ring-primary/30 transition-all group-hover:ring-2">
            <img src={thumbnailUrl} alt="thumbnail" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-base">play_arrow</span>
            </div>
          </div>
        </div>
      )}

      {action && (
        <div className="shrink-0 flex items-center">
          <Button variant="gradient" size="sm" onClick={(e) => { e.stopPropagation(); action.onClick(); }}>
            {action.label}
          </Button>
        </div>
      )}
    </motion.div>
  );
}
