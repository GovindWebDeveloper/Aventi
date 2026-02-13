"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";

const styles = [
  { id: "neon", label: "Neon", icon: "auto_awesome" },
  { id: "minimalist", label: "Minimalist", icon: "brush" },
  { id: "grunge", label: "Grunge", icon: "texture" },
  { id: "futuristic", label: "Futuristic", icon: "rocket_launch" },
  { id: "retro", label: "Retro", icon: "radio" },
];

const posters = [
  { id: "p1", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB2IlmpQJfaprUhSG4d97dnhIHp_u_HfnhiqEz7LGi73KtkzUB6BD5KstWeMj0vWqEbCSycVo1Y0Cwpjh4XIQhkCbTccNyNZPRihj4QVc-BiRcs9Yw-050kcJa3YuSYgexjUlRtPVSFz-hRRZY56ROS_okYp7uZI4G-pfi9Q0jDKecfKf419LRH81fWRyasEh8ThGho8c_pem5mC3J905CwZPtgMMVvxfCKoAOlwklHiLHEgK8DqiH-nQfpwsjaXXqwoTwiPB1GbLs" },
  { id: "p2", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0bcnPYpAITrSSgA_h3HPHy4kgBc4KsRfw6iD-bkeGzZ8TzkO3quQIlDnztk-Hx9XJ8zMNr2xklRvraxhJAdsFQ046HUPbQTVlKGxjquKXgabbaUQpMDGVRhF1O3KyCZ5kVeLOdVLRRWuTEPwfLTmMA2OErZQXzCofA7YhsQQEFwA-06iJr-79o25U0WHY7a7lJDK2ZQkCRIVrixDAkMLlZrTMTtInu0mSQsAc16E9j_yQO852y459oBVQZvJciS7UCJyy04oYvSbB" },
  { id: "p3", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdZngYN1uFX7ZRjn8bi-44YghiZoGDTdthT3Ev9fILpmTIsYTAhslQYwfnTmKGgvfLo1RpCiG4_5Z0-uhIdO2lFWQ6VC8S0PFvdezx0iM02cnWm_1Tjz4WGoIO_CZsVGB5E8jTb_z7NnxSF42Qojtxu05HqIHpdRhu_FT69uVIvWGtqLcRveQmHIlatn67qjJsEWg2woDsNz36t-UrLh-Q7oGPEeLwsT7esYDB45JjVZit6VfbF1F_5ECdc9JIjzVmTfASkL7Ap9K5" },
];

export default function AIStudioPage() {
  const [activeStyle, setActiveStyle] = React.useState("neon");
  const [prompt, setPrompt] = React.useState("Cyberpunk Rooftop Party");

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510] overflow-x-hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-6 sticky top-0 z-50 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-md">
        <Button variant="outline" size="icon" className="rounded-full">
          <span className="material-symbols-outlined">arrow_back</span>
        </Button>
        <h1 className="text-xl font-black tracking-tight uppercase">AI Creative Studio</h1>
        <Button variant="primary" size="icon" className="rounded-full shadow-lg shadow-primary/30">
          <span className="material-symbols-outlined">check</span>
        </Button>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 pb-20">
        {/* Input Section */}
        <section className="mt-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-20 group-focus-within:opacity-40 transition duration-500" />
            <div className="relative flex items-center bg-white dark:bg-[#1a0f2e] border border-gray-200 dark:border-white/10 rounded-2xl p-2 pr-3 shadow-xl">
               <span className="material-symbols-outlined text-primary/60 ml-3 mr-2">magic_button</span>
               <input 
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
                 className="w-full bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white placeholder:text-gray-400 py-4 text-base font-bold" 
                 placeholder="Describe the vibe of your event..."
               />
               <Button variant="gradient" size="icon" className="rounded-xl h-11 w-11 shadow-lg">
                 <span className="material-symbols-outlined text-[20px]">send</span>
               </Button>
            </div>
          </div>
        </section>

        {/* Style Selection */}
        <section className="flex gap-3 overflow-x-auto py-8 no-scrollbar">
          {styles.map((style) => (
            <motion.button
              key={style.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveStyle(style.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300 whitespace-nowrap font-bold",
                activeStyle === style.id 
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/30" 
                  : "bg-white dark:bg-[#1a0f2e] border-gray-200 dark:border-white/10 text-gray-500 hover:text-primary dark:hover:text-white"
              )}
            >
              <span className="material-symbols-outlined text-[20px]">{style.icon}</span>
              <span className="text-sm">{style.label}</span>
            </motion.button>
          ))}
        </section>

        {/* Poster Canvas */}
        <section className="flex-1 relative min-h-[500px] flex items-center justify-center py-4">
           <AnimatePresence mode="wait">
             <motion.div 
               key={activeStyle}
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 1.1, y: -20 }}
               className="relative w-full aspect-[3/4.5] max-w-[380px] rounded-[48px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 group"
             >
               <img 
                 src={posters[1].url} 
                 alt="Preview" 
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />
               
               <div className="absolute bottom-0 left-0 w-full p-8 space-y-4">
                 <div className="border-l-4 border-primary pl-6">
                    <h2 className="text-4xl font-black text-white leading-[0.9] tracking-tighter uppercase drop-shadow-2xl">
                        Neon<br/>Nights
                    </h2>
                 </div>
                 <div className="space-y-1 text-gray-200 text-sm font-bold tracking-tight">
                    <p className="flex items-center gap-2">
                       <span className="material-symbols-outlined text-primary text-lg">calendar_month</span>
                       SAT, OCT 24 • 10 PM
                    </p>
                    <p className="flex items-center gap-2">
                       <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                       SKYBAR ROOFTOP
                    </p>
                 </div>
               </div>

               {/* V2 Badge */}
               <div className="absolute top-6 right-6 bg-primary/90 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-full border border-white/20 uppercase tracking-widest shadow-lg">
                 Version 2.0
               </div>
             </motion.div>
           </AnimatePresence>

           {/* Side Peeks - Desktop */}
           <div className="hidden xl:block absolute left-[-20%] w-[50%] aspect-[3/4.5] opacity-20 scale-75 blur-md pointer-events-none rounded-[40px] overflow-hidden border border-white/10">
              <img src={posters[0].url} className="w-full h-full object-cover" />
           </div>
           <div className="hidden xl:block absolute right-[-20%] w-[50%] aspect-[3/4.5] opacity-20 scale-75 blur-md pointer-events-none rounded-[40px] overflow-hidden border border-white/10">
              <img src={posters[2].url} className="w-full h-full object-cover" />
           </div>

           {/* Toolbar */}
           <div className="absolute -right-2 bottom-12 flex flex-col gap-4">
              <ToolbarButton icon="title" label="Text" />
              <ToolbarButton icon="palette" label="Colors" />
              <ToolbarButton icon="dashboard" label="Layout" />
              <ToolbarButton icon="cached" label="Regen" active />
           </div>
        </section>

        <section className="mt-8">
           <Button variant="secondary" className="w-full py-8 text-lg font-black bg-white text-black hover:bg-gray-100 rounded-3xl shadow-xl transition-all">
             Save & Share
             <span className="material-symbols-outlined ml-2">ios_share</span>
           </Button>
        </section>
      </main>

      {/* Decorative Blur */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
    </div>
  );
}

function ToolbarButton({ icon, label, active }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, x: -4 }}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center shadow-2xl transition-all border border-white/10",
        active ? "bg-primary text-white animate-pulse" : "bg-white/10 dark:bg-[#1a0f2e] text-white/60 hover:text-white"
      )}
    >
      <span className="material-symbols-outlined">{icon}</span>
    </motion.button>
  );
}
