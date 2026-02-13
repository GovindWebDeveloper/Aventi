"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { Tabs } from "@/shared/components/ui/Tabs";
import { Card } from "@/shared/components/ui/Card";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = React.useState("videos");

  const tabs = [
    { id: "videos", label: "My Videos" },
    { id: "liked", label: "Liked" },
    { id: "tickets", label: "Tickets" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Header */}
      <header className="sticky top-0 z-50 p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
           <Button variant="ghost" size="icon">
             <span className="material-symbols-outlined">ios_share</span>
           </Button>
           <div className="flex items-center gap-1">
              <h1 className="text-lg font-black tracking-tight">@eventseeker_99</h1>
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
           </div>
           <Button variant="ghost" size="icon">
             <span className="material-symbols-outlined">settings</span>
           </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full pb-20">
        {/* Profile Hero */}
        <section className="p-8 flex flex-col items-center text-center space-y-6">
           <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-primary to-purple-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
              <Avatar 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP_muEkPYG3g6mTsvj-JxNZJxXDk-lXoVCbjY0JrwlH_KIKOOo-T2WzI3taIijA9wX_utyPhJQFvX_3J0TQyeDq4ig5Qcc9CBiaUEK-l0RHq1loNL3VqbvjBuMGCzinEgpYF55uF_87lXd48COgArDjJgxYrjwTU_d7w4hT2iUYIA03pOxe7S8ISWAz2SFQ_VtWWpz11omQdZYGbQFrG5NLZyMTSM_V8nT46aS8_HJppFwqXFeEwbbJ-qmvTpWjafCRTXpVoR9_MRF" 
                alt="Profile"
                size="xl" 
                className="relative border-4 border-[#0a0510]"
              />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-2 right-2 h-10 w-10 rounded-full bg-[#0a0510] border-2 border-[#0a0510] flex items-center justify-center text-primary shadow-xl"
              >
                <span className="material-symbols-outlined">add_circle</span>
              </motion.button>
           </div>

           <div className="space-y-2">
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
                 Chasing sunsets and bass drops. 🎵<br/>NYC based | Event Curator
              </p>
              <a href="#" className="inline-flex items-center text-xs font-black text-primary uppercase tracking-widest hover:underline">
                 <span className="material-symbols-outlined text-sm mr-1">link</span>
                 linktr.ee/eventseeker
              </a>
           </div>

           <div className="flex gap-12 pt-4">
              <StatItem value="1.2k" label="Followers" />
              <StatItem value="400" label="Following" />
              <StatItem value="24" label="Events" active />
           </div>

           <div className="flex gap-4 w-full pt-4">
              <Button variant="secondary" className="flex-1 rounded-2xl h-12 font-black border-2 border-gray-200 dark:border-white/5">Edit Profile</Button>
              <Button variant="secondary" className="flex-1 rounded-2xl h-12 font-black border-2 border-gray-200 dark:border-white/5">Share Profile</Button>
           </div>
        </section>

        {/* Tabs & Content */}
        <section>
           <div className="sticky top-[72px] z-40 bg-background-light dark:bg-[#0a0510]/80 backdrop-blur-md">
             <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} className="max-w-md mx-auto" />
           </div>

           <div className="grid grid-cols-3 gap-0.5 mt-0.5">
              {[...Array(9)].map((_, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 0.98, opacity: 0.8 }}
                  className="aspect-[3/4] bg-gray-200 dark:bg-card-dark relative overflow-hidden group cursor-pointer"
                >
                   <img 
                     src={`https://picsum.photos/seed/${i + 10}/300/400`} 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                   <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-[10px] font-black drop-shadow-md">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                      {(Math.random() * 50).toFixed(1)}k
                   </div>
                </motion.div>
              ))}
           </div>
        </section>
      </main>
    </div>
  );
}

function StatItem({ value, label, active }: any) {
  return (
    <div className="flex flex-col items-center group cursor-pointer">
       <span className={cn(
         "text-2xl font-black tracking-tighter transition-colors",
         active ? "text-primary" : "text-gray-900 dark:text-white group-hover:text-primary"
       )}>{value}</span>
       <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
    </div>
  );
}
