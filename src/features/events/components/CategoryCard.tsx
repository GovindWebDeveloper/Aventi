"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";

interface CategoryCardProps {
  id: string;
  label: string;
  icon: string;
  image: string;
  className?: string;
}

export function CategoryCard({ id, label, icon, image, className }: CategoryCardProps) {
  return (
    <Link href={`/discover?category=${id}`}>
      <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn("group relative overflow-hidden rounded-[24px] aspect-square cursor-pointer shadow-lg shadow-black/20", className)}
      >
        <Image
          src={image}
          alt={label}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
        <motion.div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-primary/20 p-3 rounded-full mb-2 backdrop-blur-md group-hover:bg-primary/40 transition-colors border border-white/10"
          >
            <span className="material-symbols-outlined text-white text-[32px]">{icon}</span>
          </motion.div>
          <p className="text-white text-lg font-bold tracking-wide drop-shadow-md">{label}</p>
        </motion.div>
      </motion.div>
    </Link>
  );
}
