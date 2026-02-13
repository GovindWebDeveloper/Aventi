"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";
import Link from "next/link";

const myTickets = [
  {
    id: "t1",
    event: "Neon Nights Festival",
    date: "Oct 14, 2023",
    time: "8:00 PM",
    venue: "The Grand Arena",
    section: "Main Floor",
    seat: "Row G, #12",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmjWKK5i0b0wDucYPGEZp-ODojilwtnHUgtPy5Jdrk1DK9WvkEl2PjrLfA7j2YTM8oIanBt-SffarhPRcNOHVe9JUe37X60m1soTF0EO8XVicW0XX_IXoeMN2nbCv1-KTykMHAvX-zYXfRzMNXf_EeWGa95w3Ypuu8VPfgssjKJhvutvfmwd5Wq2qSC83dUcJfKGNg8jTSVNpSwAGwhwCwx8asgdWmvhCOfuNWkOFj3gmfJploBJsK3QtMYq0NJ9frq0BVGhT6pf9U"
  },
  {
    id: "t2",
    event: "Cyberpunk Rooftop",
    date: "Dec 31, 2023",
    time: "10:00 PM",
    venue: "Skyline Lounge",
    section: "VIP",
    seat: "Table 4",
    image: "https://picsum.photos/seed/cyber/800/400"
  }
];

export default function MyTicketsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Header */}
      <header className="sticky top-0 z-40 p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
           <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
             <span className="material-symbols-outlined">arrow_back</span>
           </Button>
           <h1 className="text-xl font-black tracking-tight uppercase">My Tickets</h1>
           <Button variant="ghost" size="icon">
             <span className="material-symbols-outlined">history</span>
           </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8 space-y-8">
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
           <Badge variant="glass" className="h-10 px-6 rounded-full border-primary bg-primary/10 text-primary">Upcoming</Badge>
           <Badge variant="outline" className="h-10 px-6 rounded-full">Completed</Badge>
           <Badge variant="outline" className="h-10 px-6 rounded-full">Resale</Badge>
        </div>

        <div className="space-y-6">
           {myTickets.map((ticket, i) => (
             <Link key={ticket.id} href={`/tickets/${ticket.id}`}>
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 whileHover={{ scale: 1.01 }}
                 whileTap={{ scale: 0.98 }}
               >
                 <Card className="overflow-hidden border-white/5 bg-[#1a0f2e] group">
                    <div className="flex flex-col md:flex-row h-full">
                       <div className="w-full md:w-48 h-40 md:h-auto relative overflow-hidden">
                          <img src={ticket.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f2e] to-transparent md:bg-gradient-to-r" />
                       </div>
                       <div className="flex-1 p-6 space-y-4">
                          <div className="flex justify-between items-start">
                             <div>
                                <h3 className="text-2xl font-black tracking-tight">{ticket.event}</h3>
                                <p className="text-primary font-bold text-sm uppercase tracking-widest mt-1">{ticket.date} • {ticket.time}</p>
                             </div>
                             <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center p-2">
                                <span className="material-symbols-outlined text-gray-900">qr_code_2</span>
                             </div>
                          </div>
                          <div className="flex items-center gap-6 pt-2 border-t border-white/5">
                             <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-500 uppercase">Venue</span>
                                <span className="text-xs font-bold">{ticket.venue}</span>
                             </div>
                             <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-500 uppercase">Section</span>
                                <span className="text-xs font-bold">{ticket.section}</span>
                             </div>
                             <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-500 uppercase">Seat</span>
                                <span className="text-xs font-bold">{ticket.seat}</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </Card>
               </motion.div>
             </Link>
           ))}
        </div>
      </main>
    </div>
  );
}
