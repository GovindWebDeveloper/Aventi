"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/redux/store";
import { toggleSave } from "@/features/events/store/eventsSlice";
import { Event } from "@/types";
import { cn } from "@/shared/utils/cn";
import { Badge } from "@/shared/components/ui/Badge";
import { Button } from "@/shared/components/ui/Button";

interface EventCardProps {
  event: Event;
  variant?: "trending" | "list";
  className?: string;
}

export function EventCard({ event, variant = "trending", className }: EventCardProps) {
  const dispatch = useDispatch();
  const savedIds = useSelector((state: any) => state.events.savedIds);
  const isSaved = savedIds?.includes(event.id) || false;

  if (variant === "trending") {
    return (
      <motion.div
        whileHover={{ y: -8 }}
        className={cn(
          "relative flex-none w-64 h-80 rounded-[28px] overflow-hidden group cursor-pointer shadow-xl",
          className
        )}
      >
        <Link href={`/events/${event.id}`}>
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          
          <div className="absolute top-3 left-3">
             <Button 
               variant="glass" 
               size="icon" 
               className="h-8 w-8 rounded-full"
               onClick={(e) => {
                 e.preventDefault();
                 dispatch(toggleSave(event.id));
               }}
             >
               <span className={cn(
                 "material-symbols-outlined text-sm font-variation-fill",
                 isSaved ? "text-primary fill-1" : "text-white"
               )} style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}>
                 favorite
               </span>
             </Button>
          </div>

          {event.trendingCount && (
            <Badge variant="trending" className="absolute top-3 right-3 gap-1">
              <span className="material-symbols-outlined text-xs">local_fire_department</span>
              {event.trendingCount}
            </Badge>
          )}

          <div className="absolute bottom-0 p-5 w-full">
            <h3 className="text-white text-xl font-bold leading-tight mb-1">{event.title}</h3>
            <p className="text-gray-300 text-sm font-medium">
              {event.date} • {event.time}
            </p>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={cn("group flex gap-4 p-3 bg-white dark:bg-[#1f1629] rounded-2xl shadow-sm border border-transparent hover:border-primary/20", className)}
    >
      <Link href={`/events/${event.id}`} className="flex gap-4 w-full">
        <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-md">
          <Image src={event.imageUrl} alt={event.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="flex flex-col justify-center flex-1">
          <Badge variant="secondary" className="w-fit mb-1.5">{event.category}</Badge>
          <h3 className="text-base font-bold dark:text-white text-gray-900 leading-tight mb-1 truncate">{event.title}</h3>
          <p className="text-xs text-slate-500 dark:text-gray-400">
            {event.date} • {event.location.venue}
          </p>
        </div>
        <div className="flex items-center pr-2">
           <Button 
             variant="ghost" 
             size="icon" 
             onClick={(e) => {
               e.preventDefault();
               dispatch(toggleSave(event.id));
             }}
           >
             <span className={cn(
               "material-symbols-outlined",
               isSaved ? "text-primary" : "text-gray-300"
             )} style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}>
               favorite
             </span>
           </Button>
        </div>
      </Link>
    </motion.div>
  );
}

