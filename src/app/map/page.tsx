"use client";

import { motion } from "framer-motion";
import { friends } from "@/data/mockUsers";
import { Button } from "@/shared/components/ui/Button";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Input } from "@/shared/components/ui/Input";
import { cn } from "@/shared/utils/cn";

export default function MapPage() {
  return (
    <div className="relative flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Map Layer Background */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <div 
          className="w-full h-full bg-[#101922]" 
          style={{ 
            backgroundImage: "linear-gradient(#192633 1px, transparent 1px), linear-gradient(90deg, #192633 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} 
        />
        <svg className="absolute w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 200 L400 250 L800 100" fill="none" stroke="#2b8cee" strokeWidth="2" />
          <path d="M200 -50 L250 400 L200 800" fill="none" stroke="#334155" strokeWidth="8" />
          <circle cx="200" cy="400" fill="#1e293b" fillOpacity="0.3" r="120" />
        </svg>
      </div>

      {/* Interface Layer */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex flex-col gap-3 px-4 pt-12 pb-4 bg-gradient-to-b from-background-dark/90 to-transparent">
          <Input icon="search" placeholder="Find friends or events..." className="bg-card-dark/90 text-white" />

          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            <Button variant="gradient" size="sm" className="shrink-0 shadow-primary/20">
              <span className="material-symbols-outlined text-[18px] mr-2">group</span>
              All Friends
            </Button>
            <Button variant="secondary" size="sm" className="shrink-0 border border-white/5 bg-card-dark/80">
              <span className="material-symbols-outlined text-[18px] text-primary-blue mr-2">videocam</span>
              Posting Now
            </Button>
            <Button variant="secondary" size="sm" className="shrink-0 border border-white/5 bg-card-dark/80">
              <span className="material-symbols-outlined text-[18px] text-pink-500 mr-2">local_fire_department</span>
              Trending
            </Button>
          </div>
        </div>

        {/* Map Interactive Area */}
        <div className="flex-1 relative">
          {/* User Location */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
              <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-lg shadow-primary/50" />
            </div>
          </div>

          {/* Friend Avatars */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-[15%] left-[10%] flex flex-col items-center gap-1 group cursor-pointer"
          >
            <Avatar src={friends[0].avatarUrl} alt="Mia" size="md" />
            <span className="text-xs font-bold text-white bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-sm">Mia</span>
          </motion.div>

          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-[40%] right-[15%] flex flex-col items-center gap-1 group cursor-pointer z-20"
          >
            <Avatar src={friends[1].avatarUrl} alt="David" size="md" isLive />
            <span className="text-xs font-bold text-white bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-sm mt-1">David</span>
          </motion.div>
        </div>

        {/* Selected Friend Card */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full px-4 pb-28"
        >
          <div className="bg-card-dark/95 backdrop-blur-xl rounded-[24px] border border-white/5 shadow-2xl p-4 flex gap-4">
            <div className="relative w-24 h-32 shrink-0 rounded-2xl overflow-hidden bg-gray-800 shadow-inner">
               <div className="absolute inset-0 bg-slate-800 transition-colors group-hover:bg-slate-700" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white/20 text-4xl">play_arrow</span>
               </div>
               <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] font-bold text-white uppercase tracking-tighter">LIVE</div>
            </div>
            <div className="flex flex-col flex-1 justify-between py-1">
              <div>
                <h3 className="text-white text-lg font-bold leading-tight">Sarah is at Neon Garden Festival</h3>
                <p className="text-text-secondary text-sm font-medium mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  Live 2m ago • 0.8 mi away
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="gradient" className="flex-1">
                  Join Them
                </Button>
                <Button variant="secondary" size="icon" className="h-9 w-9">
                  <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Bottom Nav */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <div className="flex items-center bg-card-dark/80 backdrop-blur-xl border border-white/10 rounded-full p-1.5 shadow-2xl">
          <Button variant="primary" size="icon" className="w-14 h-14 bg-primary-blue shadow-primary-blue/30">
            <span className="material-symbols-outlined text-[28px]">map</span>
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 text-text-secondary">
             <span className="material-symbols-outlined text-[28px]">smart_display</span>
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 text-text-secondary">
             <span className="material-symbols-outlined text-[28px]">add_circle</span>
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-14 text-text-secondary">
             <span className="material-symbols-outlined text-[28px]">person</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
