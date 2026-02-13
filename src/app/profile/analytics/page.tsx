"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Avatar } from "@/shared/components/ui/Avatar";

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = React.useState("24h");

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-md">
        <Button variant="outline" size="icon" className="rounded-full">
          <span className="material-symbols-outlined">arrow_back</span>
        </Button>
        <h2 className="text-xl font-black tracking-tight uppercase">Analytics</h2>
        <Avatar src="https://lh3.googleusercontent.com/a/L..." alt="User" size="sm" />
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 pb-20 space-y-8 mt-4">
        {/* Timeframe Selector */}
        <section className="flex gap-3 overflow-x-auto no-scrollbar">
           {["24h", "7 Days", "30 Days", "All Time"].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={cn(
                 "px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                 activeTab === tab 
                   ? "bg-primary text-white shadow-lg shadow-primary/30" 
                   : "bg-white dark:bg-[#1a0f2e] text-gray-500 hover:text-primary dark:hover:text-white border border-gray-200 dark:border-white/10"
               )}
             >
               {tab}
             </button>
           ))}
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <MetricCard 
             label="Total Views" 
             value="124.5k" 
             trend="+12%" 
             icon="visibility" 
             color="primary"
             sparkline="M0 30 Q 10 35, 20 20 T 40 25 T 60 10 T 80 15 T 100 5"
           />
           <MetricCard 
             label="Total Shares" 
             value="4.2k" 
             trend="+5%" 
             icon="ios_share" 
             color="blue-500"
             sparkline="M0 25 Q 20 35, 40 15 T 70 20 T 100 10"
           />
           <MetricCard 
             label="Ticket Clicks" 
             value="850" 
             trend="+8%" 
             icon="local_activity" 
             color="pink-500"
             sparkline="M0 35 L 20 30 L 40 32 L 60 15 L 80 18 L 100 5"
           />
        </section>

        {/* Audience Retention */}
        <Card className="p-8">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black uppercase tracking-tight">Audience Retention</h3>
              <div className="bg-primary/10 px-3 py-1 rounded-lg text-primary font-black text-sm">AVG 55%</div>
           </div>
           <div className="h-48 w-full relative">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 150">
                 <motion.path 
                   initial={{ pathLength: 0 }}
                   animate={{ pathLength: 1 }}
                   transition={{ duration: 2, ease: "easeOut" }}
                   d="M0 100 Q 50 20, 100 80 T 200 60 T 300 120 T 400 20" 
                   fill="none" 
                   stroke="#8c2bee" 
                   strokeWidth="4" 
                   strokeLinecap="round" 
                 />
                 <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8c2bee" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8c2bee" stopOpacity="0" />
                 </linearGradient>
                 <motion.path 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   d="M0 100 Q 50 20, 100 80 T 200 60 T 300 120 T 400 20 V 150 H 0 Z" 
                   fill="url(#grad)" 
                 />
              </svg>
              <div className="flex justify-between mt-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                 <span>0:00</span>
                 <span>0:30</span>
                 <span>1:00</span>
              </div>
           </div>
        </Card>

        {/* Funnel */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tight">Conversion Funnel</h3>
              <Card className="p-8 space-y-6">
                 <FunnelStage label="Video Views" value="124.5k" progress={100} />
                 <FunnelStage label="Button Clicks" value="850" progress={35} sub="0.68% conversion" />
                 <FunnelStage label="Ticket Sales" value="142" progress={12} sub="16.7% close rate" />
              </Card>
           </div>

           <div className="space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tight">Top Videos</h3>
              <div className="space-y-3">
                 <TopVideoItem title="Summer Fest Teaser" clicks="420" time="2 days ago" />
                 <TopVideoItem title="Behind The Scenes" clicks="215" time="5 days ago" />
                 <TopVideoItem title="Early Bird Access" clicks="188" time="1 week ago" />
              </div>
           </div>
        </section>
      </main>

      {/* Floating Action */}
      <div className="fixed bottom-8 right-8 z-50">
         <Button variant="gradient" size="lg" className="rounded-full h-16 pl-6 pr-8 shadow-2xl shadow-primary/40 group">
            <span className="material-symbols-outlined mr-2 group-hover:rotate-12 transition-transform">campaign</span>
            Promote Content
         </Button>
      </div>
    </div>
  );
}

function MetricCard({ label, value, trend, icon, color, sparkline }: any) {
  return (
    <Card className="p-6 space-y-6">
       <div className="flex justify-between items-start">
          <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center opacity-20", `bg-${color}`)} />
          <div className="absolute h-12 w-12 flex items-center justify-center">
             <span className={cn("material-symbols-outlined text-2xl", `text-${color}`)}>{icon}</span>
          </div>
          <div className="bg-green-500/10 px-2 py-1 rounded-lg flex items-center gap-1">
             <span className="material-symbols-outlined text-green-500 text-xs">trending_up</span>
             <span className="text-green-500 font-black text-[10px]">{trend}</span>
          </div>
       </div>
       <div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{label}</p>
          <p className="text-3xl font-black text-gray-900 dark:text-white mt-1 tracking-tighter">{value}</p>
       </div>
       <div className="h-10 w-full opacity-30">
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
             <path d={sparkline} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
       </div>
    </Card>
  );
}

function FunnelStage({ label, value, progress, sub }: any) {
  return (
    <div className="space-y-2">
       <div className="flex justify-between items-end">
          <span className="text-sm font-bold text-gray-500 uppercase">{label}</span>
          <span className="text-lg font-black">{value}</span>
       </div>
       <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-primary" 
          />
       </div>
       {sub && <p className="text-[10px] font-black text-primary/70 uppercase tracking-widest">{sub}</p>}
    </div>
  );
}

function TopVideoItem({ title, clicks, time }: any) {
  return (
    <Card className="p-3 pr-6 flex items-center gap-4 hover:border-primary/30 transition-colors cursor-pointer group">
       <div className="h-14 w-14 rounded-xl bg-gray-200 dark:bg-card-dark overflow-hidden flex items-center justify-center relative">
          <span className="material-symbols-outlined text-white/50 z-10">play_arrow</span>
          <div className="absolute inset-0 bg-black/20" />
       </div>
       <div className="flex-1 min-w-0">
          <p className="font-black text-gray-900 dark:text-white truncate">{title}</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{time}</p>
       </div>
       <div className="text-right">
          <p className="text-lg font-black text-primary leading-none">{clicks}</p>
          <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Clicks</p>
       </div>
    </Card>
  );
}
