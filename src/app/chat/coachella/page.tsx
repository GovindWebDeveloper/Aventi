"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";


const messages = [
  { id: "m1", user: "system", content: "Alice set the meeting point", time: "4:20 PM" },
  { id: "m2", user: "Alice", type: "map", content: "Main Stage Left", sub: "Near the giant art installation structure.", time: "4:20 PM", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-e8GxXVyOa9krgY2Tgk33T77cz_9omOhm5gt3g7MV5EvDOP6eBv7CwLzhC5GAtkvSwDkKblTJsqiegIcdr1Sap1Fi7CHwVr7v0MCvI78_xDmaT4v2Ip6NEBD2-OyG6dPLP55lzRrc_OJ9S5c5uqW6fT7OtyUU8rkevtXpb1YJgKtzloF0HRLCCKstpSrMf5IDfj-RWrqB9JSaqy4VLXrVSrVlzeTd-AsxB9yMvgIrzq31y81vQZIo5ezpMrmdlfBK3wnJWhuKvQDm" },
  { id: "m3", user: "Bob", content: "Who's at the Sahara tent right now? The visuals are absolutely insane! 🤯", time: "4:21 PM", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC-umHxqHcBkdnIfVvKaqB6P5bgJJF5MX6Uog0EccasAmxO-gTiyMSzi7cjtv0X--N7wLQdS4SaQ6md52E-abSHs49OGrm_vNUO8adpKZ4szpJBoh0Tdf3cbHhqFwDp4MZzwxg37FXeO0cdjfADQMtRsguuZliaIKSe_LjqE1MRFFzgMVhBbA9LgWcnYBdsXg2umVAhZ4DjZJQ-Le4RUzAPvCrjP5fD75jmBzlZBILuuWzRHWg996PH-vnpXBS13YrOzZRNRFoivOb" },
  { id: "m4", user: "me", content: "Heading there in 5! Wait for us near the entrance 🏃‍♂️", time: "4:22 PM" },
];

export default function GroupChatPage() {
  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-[#0a0510] overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 p-4 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
           <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
             <span className="material-symbols-outlined">arrow_back</span>
           </Button>
           <div className="text-center">
             <h1 className="text-lg font-black tracking-tight">Coachella 2024 Group</h1>
             <div className="flex items-center justify-center gap-2 mt-1">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => <Avatar key={i} src="" alt="user" size="sm" className="border-2 border-background-dark scale-75" />)}
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                   <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                   12 Online
                </span>
             </div>
           </div>
           <Button variant="ghost" size="icon">
             <span className="material-symbols-outlined">info</span>
           </Button>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8">
         <div className="flex justify-center">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest bg-gray-100 dark:bg-white/5 px-4 py-1 rounded-full">Today 4:20 PM</span>
         </div>

         <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <MessageItem key={msg.id} msg={msg} />
            ))}
         </AnimatePresence>
      </main>

      {/* Footer Input */}
      <footer className="p-6 pt-0 pb-10 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-[#0a0510] dark:via-[#0a0510]">
         <div className="max-w-4xl mx-auto flex items-end gap-3">
            <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full bg-gray-100 dark:bg-white/5">
               <span className="material-symbols-outlined text-2xl">add</span>
            </Button>
            
            <div className="flex-1 relative">
               <input 
                 className="w-full h-14 pl-6 pr-24 rounded-[28px] bg-white dark:bg-[#1a0f2e] border border-gray-200 dark:border-white/10 focus:border-primary transition-all font-bold text-gray-900 dark:text-white placeholder:text-gray-400"
                 placeholder="Message..."
               />
               <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
                     <span className="material-symbols-outlined">location_on</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-10 w-10">
                     <span className="material-symbols-outlined">photo_camera</span>
                  </Button>
               </div>
            </div>

            <Button variant="gradient" size="icon" className="h-14 w-14 rounded-full shadow-xl shadow-primary/30">
               <span className="material-symbols-outlined">send</span>
            </Button>
         </div>
      </footer>
    </div>
  );
}

function MessageItem({ msg }: any) {
  const isMe = msg.user === "me";
  const isSystem = msg.user === "system";

  if (isSystem) {
    return (
       <div className="flex flex-col items-center gap-2">
          <p className="text-[11px] font-black text-primary uppercase tracking-widest">{msg.content}</p>
       </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex gap-4",
        isMe ? "flex-row-reverse" : "flex-row"
      )}
    >
       {!isMe && <Avatar src={msg.avatar} alt={msg.user} size="sm" className="mt-auto shadow-lg" />}
       <div className={cn(
         "flex flex-col gap-1 max-w-[80%]",
         isMe ? "items-end" : "items-start"
       )}>
          {!isMe && <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">{msg.user}</span>}
          
          {msg.type === "map" ? (
             <Card className="p-2 w-full overflow-hidden border-primary/20 bg-[#1a0f2e]">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW4f62f2MhQhmNQW94st-tXvtNCcpeU30dq_qZVD77pyu6g9_dLhT6V4tiapnxYIeE4P70zMPEwJ8gmSLl7O1CgJ6ZGytB6UyZle9qZd8v0vJxvnOCNkzyHqQo6rS6Pw3PwGQYUAdObuiQ8NhzZ2ucwDuIsHRmAsIumMfq-321T16Xb0pHicUVr9JBO79yvVXV2zY2JkllPpTABMpa-L71UnS1MObXKeTeqvpBf1RC4Bp3nfqSgRdosmrgnPpSFjR1e1n7mr5oyOhr" className="w-full h-full object-cover opacity-60" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-4xl animate-bounce">location_on</span>
                   </div>
                </div>
                <div className="p-3">
                   <div className="flex justify-between items-center">
                      <h4 className="font-black text-white">{msg.content}</h4>
                      <Badge variant="default">PIN</Badge>
                   </div>
                   <p className="text-xs text-white/50 font-bold mt-1">{msg.sub}</p>
                </div>
             </Card>
          ) : (
            <div className={cn(
              "px-5 py-3 rounded-[24px] font-bold text-sm leading-relaxed shadow-lg",
              isMe 
                ? "bg-primary text-white rounded-br-none shadow-primary/20" 
                : "bg-white dark:bg-[#1a0f2e] text-gray-900 dark:text-white rounded-bl-none shadow-black/10 border border-gray-200 dark:border-white/5"
            )}>
               {msg.content}
            </div>
          )}
          <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-1 mx-2">{msg.time}</span>
       </div>
    </motion.div>
  );
}
