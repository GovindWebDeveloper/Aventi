"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";

export default function WalletPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-md">
        <Button variant="outline" size="icon" className="rounded-full" onClick={() => window.history.back()}>
          <span className="material-symbols-outlined">arrow_back</span>
        </Button>
        <h2 className="text-xl font-black tracking-tight uppercase">My Wallet</h2>
        <Button variant="outline" size="icon" className="rounded-full">
          <span className="material-symbols-outlined">settings</span>
        </Button>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-6 pb-40 space-y-8 mt-4">
        {/* Balance Card */}
        <section>
          <motion.div 
            whileHover={{ y: -5 }}
            className="relative p-10 rounded-[48px] bg-[#1a0f2e] border border-white/10 overflow-hidden shadow-2xl group shadow-primary/20"
          >
            {/* Background Glows */}
            <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-primary rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[300px] h-[300px] bg-blue-500 rounded-full blur-[100px] opacity-10" />

            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Total Balance</p>
              <div className="flex items-baseline gap-2">
                <span className="text-7xl font-black text-white tracking-tighter drop-shadow-2xl">1,250</span>
                <span className="text-xl font-black text-primary uppercase">Credits</span>
              </div>
              <Badge variant="glass" className="px-4 py-1.5 rounded-full border-white/10">
                ≈ $12.50 USD
              </Badge>

              <motion.div 
                animate={{ rotateY: [0, 180, 360], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="mt-8 h-24 w-24 rounded-full bg-gradient-to-tr from-yellow-600 via-yellow-400 to-yellow-200 border-4 border-yellow-500/50 shadow-2xl flex items-center justify-center relative overflow-hidden"
              >
                 <span className="material-symbols-outlined text-yellow-900 text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
                 <div className="absolute top-0 right-0 h-12 w-4 bg-white/40 skew-x-12 blur-md" />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Action Buttons */}
        <section className="grid grid-cols-3 gap-6">
           <WalletAction icon="add_circle" label="Top Up" />
           <WalletAction icon="send" label="Send" />
           <WalletAction icon="confirmation_number" label="Redeem" />
        </section>

        {/* Quick Top Up */}
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-lg font-black uppercase tracking-widest text-gray-500">Quick Top Up</h3>
            <button className="text-sm font-black text-primary">View All</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
             <BundleCard label="Starter" credits="500" price="5.00" />
             <BundleCard label="Party Bundle" credits="1,100" price="10.00" active />
             <BundleCard label="Pro" credits="2,500" price="20.00" />
          </div>
        </section>

        {/* Activity */}
        <section className="space-y-4">
           <h3 className="text-lg font-black uppercase tracking-widest text-gray-500">Recent Activity</h3>
           <div className="space-y-3">
              <ActivityItem icon="local_bar" title="2x Mojito" desc="Neon Garden • Yesterday" amount="-200" color="pink" />
              <ActivityItem icon="checkroom" title="Tour T-Shirt" desc="Festival Y • Oct 24" amount="-450" color="purple" />
              <ActivityItem icon="account_balance_wallet" title="Wallet Top Up" desc="Credit Card • Oct 24" amount="+1,000" color="green" />
           </div>
        </section>
      </main>

      {/* Footer FAB */}
      <footer className="fixed bottom-8 left-0 w-full px-6 z-50 flex justify-center lg:relative lg:bg-transparent lg:bottom-0">
         <Button variant="gradient" className="h-16 w-full max-w-sm rounded-full shadow-2xl shadow-primary/30 text-lg font-black group">
            <span className="material-symbols-outlined mr-3 group-hover:scale-125 transition-transform">qr_code_scanner</span>
            Scan to Pay
         </Button>
      </footer>
    </div>
  );
}

function WalletAction({ icon, label }: any) {
  return (
    <motion.button 
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.9 }}
      className="flex flex-col items-center gap-3 p-2 group"
    >
       <div className="h-16 w-16 rounded-[24px] bg-white dark:bg-[#1a0f2e] border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-xl group-hover:bg-primary group-hover:border-primary transition-all duration-300">
          <span className="material-symbols-outlined text-gray-900 dark:text-white group-hover:text-white transition-colors text-2xl">{icon}</span>
       </div>
       <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors">{label}</span>
    </motion.button>
  );
}

function BundleCard({ label, credits, price, active }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "w-60 shrink-0 p-6 rounded-[32px] border-2 transition-all relative overflow-hidden flex flex-col justify-between h-48",
        active 
          ? "bg-primary/10 border-primary shadow-xl shadow-primary/10" 
          : "bg-white dark:bg-[#1a0f2e] border-gray-200 dark:border-white/10"
      )}
    >
       {active && (
         <div className="absolute top-0 right-0 bg-primary text-white text-[8px] font-black px-3 py-1.5 rounded-bl-xl uppercase tracking-widest">
           BEST VALUE
         </div>
       )}
       <div>
          <p className={cn("text-[10px] font-black uppercase tracking-[0.2em]", active ? "text-primary" : "text-gray-500")}>{label}</p>
          <div className="mt-2 flex items-baseline gap-1.5">
             <span className="text-4xl font-black tracking-tighter">{credits}</span>
             <span className="text-xs font-black uppercase opacity-60">Credits</span>
          </div>
       </div>
       <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-white/5">
          <span className="text-2xl font-black">${price}</span>
          <Button variant={active ? "primary" : "secondary"} size="sm" className="rounded-xl px-6">Buy</Button>
       </div>
    </motion.div>
  );
}

function ActivityItem({ icon, title, desc, amount, color }: any) {
  const isPositive = amount.startsWith("+");
  return (
    <Card className="p-4 flex items-center gap-4 hover:border-primary/30 transition-colors cursor-pointer group">
       <div className={cn(
         "h-12 w-12 rounded-2xl flex items-center justify-center",
         `bg-${color}-500/10 text-${color}-500`
       )}>
          <span className="material-symbols-outlined">{icon}</span>
       </div>
       <div className="flex-1 min-w-0">
          <p className="text-sm font-black truncate">{title}</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{desc}</p>
       </div>
       <div className={cn(
         "text-lg font-black",
         isPositive ? "text-green-500" : ""
       )}>
          {amount}
       </div>
    </Card>
  );
}
