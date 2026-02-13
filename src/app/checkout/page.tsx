"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Badge } from "@/shared/components/ui/Badge";
import { Card } from "@/shared/components/ui/Card";

export default function CheckoutPage() {
  const [ticketCount, setTicketCount] = React.useState(2);
  const [selectedType, setSelectedType] = React.useState("general");

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-md">
        <Button variant="outline" size="icon" className="rounded-full">
          <span className="material-symbols-outlined">arrow_back</span>
        </Button>
        <h2 className="text-xl font-black tracking-tight uppercase text-center">Checkout</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-6 pb-40 space-y-8 mt-4">
        {/* Event Summary */}
        <Card className="p-4 flex gap-4">
           <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg">
             <img 
               src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsZqd8UHEtBjbiiZoXoeAr2ziea9Cqw2PD9GwVJ2w5KGLGr-q1cEjI_Q5lfid0tLAhPkmKFhNWyPQhc0bKUyMtA-6ImYyKo3jn2udJczfv13G5es1Y_mlmru0Ic30tZDl0t8h3p3S-fGsWNnWaB85iOjZioJVD2fj-dA-OoF3BNgXYaiq89v4Op3QROXhUzP8dq-TOr6BjFKVsPqqxLn0vA4LTTEjkR2NhTsg7fnBaZF_FXsUbI59XOPsOkZwBbWbnBWK7moTN6xxY" 
               className="w-full h-full object-cover"
             />
           </div>
           <div className="flex flex-col justify-center flex-1">
              <Badge variant="secondary" className="w-fit mb-1">THE WAREHOUSE PROJECT</Badge>
              <h3 className="text-xl font-black text-gray-900 dark:text-white leading-tight">Neon Nights Festival</h3>
              <div className="flex items-center gap-2 text-gray-500 text-sm font-bold mt-1">
                <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
                Sat, Nov 12 • 9:00 PM
              </div>
           </div>
        </Card>

        {/* Ticket Selection */}
        <section className="space-y-4">
          <h3 className="text-lg font-black dark:text-white uppercase tracking-wider">Ticket Type</h3>
          <div className="grid grid-cols-1 gap-3">
             <TicketOption 
               label="General Admission" 
               desc="Standard entry access" 
               price={45} 
               active={selectedType === "general"}
               onClick={() => setSelectedType("general")}
             />
             <TicketOption 
               label="VIP Access" 
               desc="Fast track, VIP Lounge access" 
               price={120} 
               active={selectedType === "vip"}
               onClick={() => setSelectedType("vip")}
             />
          </div>
        </section>

        {/* Quantity */}
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-lg font-black dark:text-white uppercase tracking-wider">Quantity</h3>
            <span className="text-[10px] font-bold text-gray-500 uppercase">Max 6 per person</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-3xl bg-white dark:bg-[#1a0f2e] border border-gray-200 dark:border-white/10 shadow-xl overflow-hidden">
             <Button 
               variant="ghost" 
               size="icon" 
               className="h-14 w-14 rounded-2xl bg-gray-100 dark:bg-white/5"
               onClick={() => ticketCount > 1 && setTicketCount(c => c - 1)}
             >
               <span className="material-symbols-outlined">remove</span>
             </Button>
             <span className="text-3xl font-black tabular-nums">{ticketCount}</span>
             <Button 
               variant="primary" 
               size="icon" 
               className="h-14 w-14 rounded-2xl shadow-lg shadow-primary/30"
               onClick={() => ticketCount < 6 && setTicketCount(c => c + 1)}
             >
               <span className="material-symbols-outlined font-black">add</span>
             </Button>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-black dark:text-white uppercase tracking-wider">Payment</h3>
            <Button variant="ghost" size="sm" className="text-primary font-black">Add New</Button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 pt-1">
             <PaymentCard icon="account_balance_wallet" label="Apple Pay" />
             <PaymentCard icon="credit_card" label="•••• 4242" active />
             <div className="w-40 h-24 shrink-0 rounded-3xl border-2 border-dashed border-gray-300 dark:border-white/10 flex flex-col items-center justify-center gap-1 opacity-50">
                <span className="material-symbols-outlined">add</span>
                <span className="text-[10px] font-bold uppercase">Other</span>
             </div>
          </div>
        </section>

        {/* Breakdown */}
        <section className="p-6 rounded-3xl bg-white dark:bg-[#1a0f2e] border border-gray-200 dark:border-white/10 shadow-sm space-y-3">
          <div className="flex justify-between text-sm font-bold text-gray-500">
             <span>Subtotal ({ticketCount} x ${selectedType === "vip" ? 120 : 45})</span>
             <span className="text-gray-900 dark:text-white">${ticketCount * (selectedType === "vip" ? 120 : 45)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-gray-500">
             <span>Service Fee</span>
             <span className="text-gray-900 dark:text-white">$8.50</span>
          </div>
          <div className="pt-3 border-t border-dashed border-gray-200 dark:border-white/10 flex justify-between items-center">
             <span className="text-lg font-black text-primary">TOTAL</span>
             <span className="text-2xl font-black">${(ticketCount * (selectedType === "vip" ? 120 : 45) + 8.5).toFixed(2)}</span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full p-6 pt-4 bg-background-light/90 dark:bg-[#0a0510]/90 backdrop-blur-xl border-t border-gray-200 dark:border-white/5 z-50 flex flex-col lg:relative lg:bg-transparent lg:border-none lg:max-w-2xl lg:mx-auto">
        <div className="flex items-center justify-between mb-4 px-2 lg:hidden">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Payable</span>
            <span className="text-2xl font-black">${(ticketCount * (selectedType === "vip" ? 120 : 45) + 8.5).toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
             <span className="material-symbols-outlined text-green-500 text-sm">lock</span>
             <span className="text-[10px] font-black text-green-500 uppercase">SECURE</span>
          </div>
        </div>
        <Button variant="gradient" size="lg" className="h-16 w-full text-lg font-black rounded-3xl shadow-xl shadow-primary/30">
          Complete Purchase
          <span className="material-symbols-outlined ml-2">check_circle</span>
        </Button>
      </footer>
    </div>
  );
}

function TicketOption({ label, desc, price, active, onClick }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "flex items-center justify-between p-5 rounded-3xl border-2 transition-all cursor-pointer shadow-sm",
        active 
          ? "bg-primary/10 border-primary shadow-primary/10" 
          : "bg-white dark:bg-[#1a0f2e] border-gray-200 dark:border-white/10 hover:border-primary/50"
      )}
    >
      <div className="flex items-center gap-4">
        <div className={cn(
          "h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors",
          active ? "bg-primary border-primary text-white" : "border-gray-300 dark:border-white/20"
        )}>
          {active && <span className="material-symbols-outlined text-sm font-black">check</span>}
        </div>
        <div>
          <p className="font-black text-gray-900 dark:text-white leading-tight">{label}</p>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-tight mt-0.5">{desc}</p>
        </div>
      </div>
      <p className="text-xl font-black text-gray-900 dark:text-white leading-none">${price}</p>
    </motion.div>
  );
}

function PaymentCard({ icon, label, active }: any) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn(
        "w-40 h-24 shrink-0 rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all",
        active 
          ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
          : "bg-white dark:bg-[#1a0f2e] border-gray-200 dark:border-white/10 text-gray-900 dark:text-white hover:border-primary/30"
      )}
    >
       <span className="material-symbols-outlined text-3xl opacity-80">{icon}</span>
       <span className="text-[11px] font-black uppercase tracking-wider">{label}</span>
       {active && (
         <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-white animate-pulse" />
       )}
    </motion.div>
  );
}
