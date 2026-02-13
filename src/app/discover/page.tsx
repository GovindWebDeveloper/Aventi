"use client";

import { motion } from "framer-motion";
import { EventCard } from "@/features/events/components/EventCard";
import { CategoryCard } from "@/features/events/components/CategoryCard";
import { BottomNav } from "@/shared/components/layout/BottomNav";
import { Input } from "@/shared/components/ui/Input";
import { Button } from "@/shared/components/ui/Button";
import { mockEvents, categories } from "@/data/mockEvents";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function DiscoverPage() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510] pb-24"
    >
      <header className="sticky top-0 z-50 px-6 py-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto flex gap-4">
           <div className="flex-1">
             <Input icon="search" placeholder="Search events, artists, or venues..." className="h-14 rounded-2xl bg-white dark:bg-[#1a0f2e]" />
           </div>
           <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl shrink-0">
             <span className="material-symbols-outlined">filter_list</span>
           </Button>
        </div>
      </header>

      <main className="flex-1 px-6 space-y-12 mt-8">
        {/* Trending Section */}
        <section className="space-y-6">
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-between"
          >
            <h2 className="text-2xl font-black uppercase tracking-tight">Trending Now</h2>
            <Button variant="ghost" className="text-primary font-black uppercase tracking-widest text-xs">See All</Button>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="flex overflow-x-auto no-scrollbar pb-4 gap-6 snap-x snap-mandatory"
          >
            {mockEvents.map((event) => (
              <EventCard key={event.id} event={event} variant="trending" className="snap-center h-auto min-w-[280px] sm:min-w-[340px]" />
            ))}
          </motion.div>
        </section>

        {/* Categories Section */}
        <section className="space-y-6 pb-20">
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-black uppercase tracking-tight">Browse Categories</h2>
          </motion.div>
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          >
            {categories.map((category) => (
              <motion.div key={category.id} variants={itemVariants}>
                <CategoryCard 
                  id={category.id}
                  label={category.label}
                  icon={category.icon}
                  image={category.image}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
    </motion.div>
  );
}
