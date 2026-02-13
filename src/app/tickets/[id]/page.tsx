"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/components/ui/Button";
import { Badge } from "@/shared/components/ui/Badge";

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const [brightness, setBrightness] = React.useState(0.8);

  return (
    <div className="relative min-h-screen bg-[#0a0510] overflow-x-hidden text-white font-display">
      {/* Immersive Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXuxRBeBLH1_R-Q6ArnB2_cE5KNul2gktc5TuMdWt_FTtP2j1TDvPY9OVCHRlKbSSn2DqfkI2LjHO5gwN5L7RYp7ZHZWK1Y-hj3IPo9snzzgVebxP122iMn3f4httZQFs4pG-s1Lx4u7WcQdjAhH9uMyCAc_sPby8FcR3InUOxDkXtAfWMouBwNPrCQ6olwol3X_yONPkmTmKlJdziIX9IhOHAsQP2nW8R-imbVUJRtKnAhnCwuORb-1QbGWgrD8qN2SwQjem-sLQQ" 
          className="w-full h-full object-cover opacity-20 blur-2xl scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0510]/60 to-[#0a0510]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-lg mx-auto min-h-screen flex flex-col p-6">
        <header className="flex items-center justify-between py-4">
           <Button variant="ghost" size="icon" onClick={() => window.history.back()} className="rounded-full bg-white/5 backdrop-blur-md">
             <span className="material-symbols-outlined">arrow_back</span>
           </Button>
           <h2 className="text-xl font-black uppercase tracking-widest">Digital Ticket</h2>
           <Button variant="ghost" size="icon" className="rounded-full bg-white/5 backdrop-blur-md">
             <span className="material-symbols-outlined">ios_share</span>
           </Button>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center py-8">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
             animate={{ opacity: 1, scale: 1, rotateY: 0 }}
             whileHover={{ rotateY: 5, rotateX: 5 }}
             className="w-full bg-[#1a0f2e] rounded-[40px] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col perspective-1000"
           >
              {/* Header Image */}
              <div className="h-56 relative overflow-hidden">
                 <img 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmjWKK5i0b0wDucYPGEZp-ODojilwtnHUgtPy5Jdrk1DK9WvkEl2PjrLfA7j2YTM8oIanBt-SffarhPRcNOHVe9JUe37X60m1soTF0EO8XVicW0XX_IXoeMN2nbCv1-KTykMHAvX-zYXfRzMNXf_EeWGa95w3Ypuu8VPfgssjKJhvutvfmwd5Wq2qSC83dUcJfKGNg8jTSVNpSwAGwhwCwx8asgdWmvhCOfuNWkOFj3gmfJploBJsK3QtMYq0NJ9frq0BVGhT6pf9U" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f2e] via-transparent to-black/20" />
                 <div className="absolute bottom-6 left-6 right-6">
                    <h1 className="text-3xl font-black tracking-tight drop-shadow-lg">Neon Nights Festival</h1>
                    <div className="flex items-center gap-2 mt-2 opacity-80">
                       <span className="material-symbols-outlined text-sm text-primary">calendar_today</span>
                       <span className="text-xs font-black uppercase tracking-widest">Oct 14, 2023 • 8:00 PM</span>
                    </div>
                 </div>
              </div>

              {/* Ticket Body / QR */}
              <div className="p-8 flex flex-col items-center bg-[#1a0f2e] relative">
                 <div className="absolute -left-5 top-0 w-10 h-10 bg-[#0a0510] rounded-full blur-[2px]" />
                 <div className="absolute -right-5 top-0 w-10 h-10 bg-[#0a0510] rounded-full blur-[2px]" />
                 
                 <div className="bg-white p-6 rounded-[32px] shadow-2xl relative group cursor-crosshair">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxZQnupNOTSrqxpun635l99Yfm0VDkUQ9Z7yf4FqFaXyY30B43A3zDC654NzjmAysUazzWovbXFw_YMMxuzGsL6xfQNLc3QDroL0hPVeiYBkOLLKdWytoCqVBXwB_RZ8QlEe0f6q8IXbuHQ0uUVDEzT_pBnDiO-n3Gvx8rq-5xYpMGKueX9BY8onEXcgMnRSTj_GYXBjyICj3kH7mHVqimTvBh3K_YHLOHVcngBtq4MOF1eGMFocsw4XctLU4L-w1I_6kA-4c7VhWT" 
                      className="w-64 h-64 mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Scanner Lines */}
                    <div className="absolute inset-6 border-2 border-primary/20 rounded-2xl pointer-events-none" />
                    <motion.div 
                      animate={{ top: ["5%", "95%", "5%"] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                      className="absolute left-6 right-6 h-1 bg-primary/40 blur-sm pointer-events-none"
                    />
                 </div>

                 <Button 
                   variant="ghost" 
                   onClick={() => setBrightness(brightness === 1 ? 0.8 : 1)}
                   className="mt-6 rounded-full bg-white/5 hover:bg-white/10 text-xs font-black uppercase tracking-widest"
                 >
                    <span className="material-symbols-outlined mr-2">brightness_7</span>
                    Max Brightness
                 </Button>
              </div>

              {/* Perforation */}
              <div className="px-6 py-2 flex items-center gap-2 bg-[#1a0f2e]">
                 <div className="flex-1 h-0.5 border-t-2 border-dashed border-white/10" />
              </div>

              {/* Bottom Info */}
              <div className="p-8 pb-10 grid grid-cols-2 gap-8 bg-[#1a0f2e]">
                 <div className="col-span-2 space-y-2">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Venue</p>
                    <div className="flex items-center gap-3">
                       <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary">location_on</span>
                       </div>
                       <div>
                          <p className="font-black text-sm">The Grand Arena</p>
                          <p className="text-[10px] font-bold text-gray-500">4 Penn Plaza, NY</p>
                       </div>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Section</p>
                    <Badge variant="outline" className="h-10 w-full justify-center rounded-xl bg-white/5 border-white/10 text-white font-black">Main Floor</Badge>
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Seat</p>
                    <div className="flex gap-2">
                       <Badge variant="default" className="h-10 flex-1 justify-center rounded-xl font-black">Row G</Badge>
                       <Badge variant="default" className="h-10 flex-1 justify-center rounded-xl font-black">#12</Badge>
                    </div>
                 </div>
              </div>
           </motion.div>
        </main>

        <footer className="space-y-4 pb-12">
           <Button variant="outline" className="h-14 w-full rounded-2xl bg-black border-white/10 font-black text-sm group">
              <div className="h-6 w-8 rounded bg-gradient-to-tr from-blue-500 to-green-400 mr-2 flex items-center justify-center">
                 <span className="material-symbols-outlined text-[14px]">wallet</span>
              </div>
              Add to Apple Wallet
           </Button>
           <Button variant="gradient" className="h-16 w-full rounded-3xl shadow-xl shadow-primary/30 font-black text-lg">
              <span className="material-symbols-outlined mr-2">ios_share</span>
              Share with Friends
           </Button>
        </footer>
      </div>
    </div>
  );
}
