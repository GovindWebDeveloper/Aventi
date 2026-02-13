"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";
import Link from "next/link";

export default function InboxPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Header */}
      <header className="sticky top-0 z-50 p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
           <Button variant="ghost" size="icon">
             <span className="material-symbols-outlined">edit_note</span>
           </Button>
           <h1 className="text-xl font-black tracking-tight uppercase">Messages</h1>
           <Button variant="ghost" size="icon">
             <span className="material-symbols-outlined">search</span>
           </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
        {/* Groups & Favorites */}
        <section className="space-y-4 mb-10">
           <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest ml-2">Active Groups</h3>
           <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              <Link href="/chat/coachella">
                 <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center gap-2 group">
                    <div className="relative">
                       <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-purple-500 rounded-2xl blur-md opacity-0 group-hover:opacity-40 transition-opacity" />
                       <div className="h-16 w-16 rounded-2xl bg-gray-900 border border-white/10 flex items-center justify-center relative overflow-hidden">
                          <img src="https://picsum.photos/seed/groups/100/100" className="opacity-60" />
                          <div className="absolute inset-0 flex items-center justify-center">
                             <span className="text-white font-black text-sm">C24</span>
                          </div>
                       </div>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Coachella</span>
                 </motion.div>
              </Link>
           </div>
        </section>

        {/* Chat List */}
        <section className="space-y-2">
           <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest ml-2">Direct Messages</h3>
           <div className="space-y-1">
              <ChatItem name="Alex Rivera" msg="Yo, where are you guys?" time="2m ago" unread />
              <ChatItem name="Sarah Jenkins" msg="Just got my tickets! 🎟️" time="1h ago" />
              <ChatItem name="Coachella 2024" msg="Bob: The visuals are insane!" time="3h ago" group />
              <ChatItem name="Mike Chen" msg="See you at the main stage" time="Yesterday" />
           </div>
        </section>
      </main>
    </div>
  );
}

function ChatItem({ name, msg, time, unread, group }: any) {
  return (
    <Card className={cn(
      "p-4 border-none bg-transparent hover:bg-gray-100 dark:hover:bg-white/5 transition-all cursor-pointer flex gap-4 items-center group",
      unread && "bg-primary/5"
    )}>
       <div className="relative">
          <Avatar 
            src={`https://picsum.photos/seed/${name}/100/100`} 
            alt={name}
            size="md" 
            className="border-2 border-background-dark shadow-xl"
          />
          {unread && <div className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full border-2 border-[#0a0510]" />}
       </div>
       <div className="flex-1 min-w-0">
          <div className="flex justify-between items-baseline">
             <h4 className={cn("text-sm font-black truncate", unread ? "text-primary" : "text-gray-900 dark:text-white")}>
                {name}
                {group && <span className="ml-2 text-[10px] font-black text-gray-500 uppercase">Group</span>}
             </h4>
             <span className="text-[9px] font-black text-gray-500 uppercase">{time}</span>
          </div>
          <p className={cn("text-xs truncate transition-colors", unread ? "text-gray-900 dark:text-white font-bold" : "text-gray-500")}>
             {msg}
          </p>
       </div>
       <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="material-symbols-outlined text-gray-400">chevron_right</span>
       </div>
    </Card>
  );
}
