"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";

export default function IndoorMapPage() {
  const [selectedFloor, setSelectedFloor] = React.useState("L2");

  return (
    <div className="relative h-screen w-full bg-[#0a0f14] overflow-hidden text-white">
      {/* 3D Map Simulation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent opacity-50" />
        <div className="absolute inset-0 bg-[#0a0f14]">
           <img 
             src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_1hfhgvmpgtlHBGu7Fy1IpASwafCAZe0TOFg5DpksxYyqI55yzmgL9IVTVJdImd209vJNp64yry53Fy14eZfum8hrzAC7ieXHFOFPmctRTjeLZbbWz_ny0lvlGhh9LXpTznEv4llnFau7i5UjMcLRk0AAu-MD60-6N8PY7xFp7yA47_sjpwP4ajvsF4Y6M_rkAZyK_wzqFxaqm3V4OM8__FYStQ-y-JhTb9IIVaAJvh2unh9zZ-6mUavC_xWjcwrcaDc1bR3bGA-y" 
             className="w-full h-full object-cover opacity-30 mix-blend-screen"
           />
        </div>
      </div>

      {/* Markers */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <MapMarker x="35%" y="40%" label="VIP Lounge" />
        <MapMarker x="65%" y="55%" label="Main Stage" active />
        
        {/* User Location */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
           <div className="relative h-8 w-8">
              <motion.div 
                animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-primary rounded-full"
              />
              <div className="relative h-4 w-4 m-auto mt-2 bg-primary rounded-full border-2 border-white shadow-[0_0_15px_#2b8cee]" />
           </div>
        </div>
      </div>

      {/* UI Overlay */}
      <div className="relative z-20 flex flex-col h-full">
        {/* Top Section */}
        <div className="p-6 bg-gradient-to-b from-[#0a0f14] via-[#0a0f14]/80 to-transparent space-y-6">
           <div className="flex items-center justify-between">
              <Button variant="glass" size="icon" className="rounded-full bg-white/5 border-white/10" onClick={() => window.history.back()}>
                <span className="material-symbols-outlined">arrow_back</span>
              </Button>
              <h2 className="text-xl font-black uppercase tracking-widest text-white drop-shadow-lg">Indoor Venue Map</h2>
              <Button variant="glass" size="icon" className="rounded-full bg-white/5 border-white/10">
                <span className="material-symbols-outlined">settings</span>
              </Button>
           </div>
           
           <div className="max-w-2xl mx-auto w-full">
             <Input 
                icon="search" 
                placeholder="Find booths, food, restrooms..." 
                className="bg-white/5 border-white/10 backdrop-blur-xl h-14 rounded-2xl"
             />
           </div>

           <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-2xl mx-auto">
              {["Food", "Merch", "Restrooms", "First Aid"].map(chip => (
                <button key={chip} className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm font-bold hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-[20px] text-primary">{chip === "Food" ? "restaurant" : "store"}</span>
                  {chip}
                </button>
              ))}
           </div>
        </div>

        {/* Floating Controls */}
        <div className="flex-1 relative">
           <div className="absolute right-6 top-6 flex flex-col gap-6 items-end">
              {/* Floor Selector */}
              <div className="bg-[#192633]/80 backdrop-blur-xl rounded-2xl p-1 border border-white/10 shadow-2xl space-y-1">
                 {["R", "L3", "L2", "L1", "G"].map(floor => (
                   <button 
                     key={floor}
                     onClick={() => setSelectedFloor(floor)}
                     className={cn(
                       "w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm transition-all",
                       selectedFloor === floor ? "bg-primary text-white shadow-lg" : "text-white/40 hover:bg-white/5"
                     )}
                   >
                     {floor}
                   </button>
                 ))}
              </div>

              {/* Zoom Controls */}
              <div className="bg-[#192633]/80 backdrop-blur-xl rounded-2xl p-1 border border-white/10 shadow-2xl overflow-hidden">
                 <button className="h-12 w-12 flex items-center justify-center hover:bg-white/5">
                    <span className="material-symbols-outlined">add</span>
                 </button>
                 <div className="h-px w-6 mx-auto bg-white/10" />
                 <button className="h-12 w-12 flex items-center justify-center hover:bg-white/5">
                    <span className="material-symbols-outlined">remove</span>
                 </button>
              </div>
           </div>
        </div>

        {/* Bottom Card */}
        <div className="p-6 pb-12 bg-gradient-to-t from-[#0a0f14] via-[#0a0f14]/90 to-transparent">
           <div className="max-w-2xl mx-auto w-full space-y-4">
              <Card className="bg-[#192633]/90 border-white/10 shadow-2xl p-4 flex gap-4 backdrop-blur-2xl">
                 <div className="w-24 h-28 rounded-2xl overflow-hidden relative shadow-lg">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN9VLF_-Q2rTqpM_Dqtlbz5m_QvRMmovDk3uBv1PqzUSlPOjNUDavYuDUDB1ooSFJrU_w-B1sFVvx_DwkpOGpDiMxD236ZqeeP7xu_7FjZMPPetigrwVvPfKbHSzPHiFqMXd4uUVcb6uRsV3WJzpsow7e1VIA4cbj_GXvGK1JRiljOrkybWod_k4qNSlWyiodTsHqGQxUdAFh0hzIcMPbpaLiOhMrwxNlV6RLhsViq1qSVseY1hM3k_rUcEsancKkPJei-Kt1N8txJ" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 px-2 py-1 rounded bg-red-500 text-[8px] font-black">LIVE</div>
                 </div>
                 <div className="flex-1 flex flex-col justify-center min-w-0">
                    <div className="flex justify-between items-start">
                       <div className="min-w-0">
                          <h3 className="text-xl font-black truncate">Main Stage</h3>
                          <p className="text-primary text-sm font-bold uppercase tracking-widest mt-1">Live: Keynote Speech</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                       <div className="flex -space-x-2">
                          {[1,2,3].map(i => (
                            <div key={i} className="h-7 w-7 rounded-full border-2 border-[#192633] bg-gray-600" />
                          ))}
                       </div>
                       <span className="text-[11px] font-bold text-gray-400">82 friends are here</span>
                    </div>
                 </div>
              </Card>

              <Button variant="gradient" size="lg" className="w-full h-16 rounded-3xl shadow-xl shadow-primary/30 font-black text-lg">
                 Find My Seat: SEC 102
                 <span className="material-symbols-outlined ml-2">confirmation_number</span>
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}

function MapMarker({ x, y, label, active }: any) {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="absolute flex flex-col items-center pointer-events-auto cursor-pointer group" 
      style={{ left: x, top: y }}
    >
       <div className={cn(
         "px-4 py-2 rounded-2xl border backdrop-blur-xl transition-all duration-500",
         active 
           ? "bg-primary/90 border-primary shadow-[0_0_30px_#2b8cee] scale-110" 
           : "bg-[#192633]/90 border-white/10 group-hover:scale-110"
       )}>
          <span className="text-xs font-black uppercase tracking-widest">{label}</span>
       </div>
       <div className={cn(
         "w-0.5 transition-all duration-500 bg-gradient-to-b from-white/50 to-transparent",
         active ? "h-12 opacity-100" : "h-8 opacity-50"
       )} />
       <div className={cn(
         "rounded-full transition-all duration-500 shadow-xl",
         active ? "h-4 w-4 bg-primary scale-125" : "h-2 w-2 bg-white"
       )} />
    </motion.div>
  );
}
