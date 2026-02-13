"use client";

import * as React from "react";
import { use } from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Badge } from "@/shared/components/ui/Badge";
import { Card } from "@/shared/components/ui/Card";
import Link from "next/link";

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510] pb-32">
      {/* Hero Section */}
      <div className="relative w-full h-[50vh] min-h-[400px]">
         <div className="absolute inset-0">
            <img 
               src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuJtFbHKqomuATh-JL3Hz6y06hD_kCDuDPEdPukeEEBX7p_0BcSCsizXF-2f8yVMHFfTSSoO-aPv5WAGag1JlUlKgmCajrkBcB8T9iraKp50YfQaNPywtczk6IhwmFB3adH1hbl_A8OPEGrag_fMIOBy_xbiQYgCm-ctQlJmpWqF1BR_IWwgAkgeOzGrqp7E0ynq2lHHcuyo1b_wXn40l2D-_KA5tEuqQ5uKpK_z7C31EHPUEEHRSz95WlT0ONKtQP9_J-uOpheY_W" 
               className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0a0510]" />
         </div>

         {/* Hero Overlay */}
         <div className="absolute inset-0 flex flex-col justify-between p-6 pt-12">
            <div className="flex justify-between items-center">
               <Button variant="ghost" size="icon" className="rounded-full bg-black/20 backdrop-blur-md" onClick={() => window.history.back()}>
                  <span className="material-symbols-outlined">arrow_back</span>
               </Button>
               <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="rounded-full bg-black/20 backdrop-blur-md">
                     <span className="material-symbols-outlined">favorite</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full bg-black/20 backdrop-blur-md">
                     <span className="material-symbols-outlined">share</span>
                  </Button>
               </div>
            </div>

            <div className="space-y-4 max-w-4xl mx-auto w-full">
               <div className="flex gap-2">
                  <Badge variant="default" className="rounded-full px-4 h-8 font-black">MUSIC</Badge>
                  <Badge variant="glass" className="rounded-full px-4 h-8 border-white/20 font-black">LIVE EVENT</Badge>
               </div>
               <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-2xl">
                  Neon Nights म्यूजिक फेस्टिवल
               </h1>
               <div className="flex items-center gap-2 text-white/80 font-bold uppercase tracking-widest text-xs">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  Fri, Oct 24 • 8:00 PM
               </div>
            </div>
         </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto w-full px-6 mt-8 space-y-12">
         {/* Social Proof */}
         <section className="space-y-4">
            <div className="flex justify-between items-center">
               <h3 className="text-xl font-black tracking-tight uppercase">Who's Going</h3>
               <button className="text-sm font-black text-primary hover:underline">See All</button>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5">
                <div className="flex -space-x-3">
                   {[1,2,3].map(i => <Avatar key={i} src="" alt="user" size="md" className="border-4 border-background-light dark:border-[#0a0510]" />)}
                   <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center text-xs font-black border-4 border-background-light dark:border-[#0a0510]">+12</div>
                </div>
                <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />
                <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                   <span className="text-gray-900 dark:text-white">Jessica</span> and 12 friends have tickets
                </p>
            </div>
         </section>

         {/* Location */}
         <section className="space-y-4">
            <h3 className="text-xl font-black tracking-tight uppercase">Location</h3>
            <div className="relative h-64 w-full rounded-[40px] overflow-hidden group cursor-pointer border border-white/5">
               <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtYVf59Ehpn2UkE1_HrOYDBGMOIA__IF9ot_-GYix1tuLSber_E45hHD8OCp_vQrNke2XkFSHA5BfCJGo9pQOt9hEjRI94nPqyjfDCVIo78W6sQwQZcgR0nCILyHXyf55p1CNsmQaNkt22VNRnDh-UaqaWvd3h67-SisJydCMq7EJZwwYYHxWbAWcULcwiERl1NcqZ62rALEaMcq16LWrHr73oD1fVzatUtFeMCRoKFPkI5eL1NILY6VU00K05ySeloZII_h_jeqE-" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
               
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="h-12 w-12 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/40 border-4 border-white">
                     <span className="material-symbols-outlined text-white">location_on</span>
                  </motion.div>
               </div>

               <div className="absolute bottom-4 left-4 right-4 bg-background-light/90 dark:bg-[#0a0510]/90 backdrop-blur-xl p-4 rounded-3xl flex justify-between items-center shadow-2xl border border-white/10">
                  <div>
                     <p className="font-black text-sm">Grand Park Arena</p>
                     <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">200 N Grand Ave, LA</p>
                  </div>
                  <Button variant="secondary" size="icon" className="h-12 w-12 rounded-2xl">
                     <span className="material-symbols-outlined text-primary">directions</span>
                  </Button>
               </div>
            </div>
         </section>

         {/* Vibe Check (UGC) */}
         <section className="space-y-6">
            <div className="flex justify-between items-center">
               <h3 className="text-xl font-black tracking-tight uppercase flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">play_circle</span>
                  Vibe Check
               </h3>
               <Badge variant="outline" className="rounded-full bg-gray-100 dark:bg-white/5 border-none font-bold">#NeonNights</Badge>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[1,2,3,4].map(i => (
                 <motion.div 
                   key={i} 
                   whileHover={{ scale: 0.98 }}
                   className="relative aspect-[9/16] rounded-3xl overflow-hidden bg-gray-900 group cursor-pointer"
                 >
                    <img src={`https://picsum.photos/seed/${i + 50}/400/700`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                       <Avatar src="" alt="user" size="sm" className="border border-white/20" />
                       <span className="text-[10px] font-bold text-white tracking-widest uppercase">@user_{i}</span>
                    </div>
                 </motion.div>
               ))}
            </div>
         </section>
      </main>

      {/* Sticky Footer */}
      <footer className="fixed bottom-0 left-0 w-full p-6 pt-0 bg-gradient-to-t from-background-light via-background-light/95 to-transparent dark:from-[#0a0510] dark:via-[#0a0510]/95 z-50">
         <div className="max-w-4xl mx-auto flex items-center justify-between gap-6 bg-white dark:bg-[#1a0f2e]/80 backdrop-blur-2xl p-4 rounded-[32px] border border-gray-100 dark:border-white/10 shadow-2xl">
            <div className="pl-4">
               <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total Price</p>
               <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black tracking-tighter">$45.00</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">/ person</span>
               </div>
            </div>
            <Link href="/checkout" className="flex-1">
               <Button variant="gradient" className="w-full h-16 rounded-2xl shadow-xl shadow-primary/30 font-black text-lg group">
                  Book Ticket
                  <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">confirmation_number</span>
               </Button>
            </Link>
         </div>
      </footer>
    </div>
  );
}
