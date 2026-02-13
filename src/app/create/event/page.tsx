"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Badge } from "@/shared/components/ui/Badge";
import { Card } from "@/shared/components/ui/Card";

export default function CreateEventPage() {
  const [step, setStep] = React.useState(1);
  const totalSteps = 4;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-[#0a0510]">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between p-6 bg-background-light/80 dark:bg-[#0a0510]/80 backdrop-blur-md">
        <Button variant="ghost" size="icon" onClick={() => (step > 1 ? prevStep() : window.history.back())}>
          <span className="material-symbols-outlined">{step > 1 ? "arrow_back" : "close"}</span>
        </Button>
        <h2 className="text-xl font-black tracking-tight uppercase">Create Event</h2>
        <Button variant="ghost" className="text-primary font-black" onClick={nextStep} disabled={step === totalSteps}>
          Next
        </Button>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-6 pb-40 space-y-8">
        {/* Progress */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <p className="text-xs font-black text-gray-500 uppercase tracking-widest">Step {step} of {totalSteps}</p>
            <p className="text-sm font-black text-primary">{(step / totalSteps) * 100}%</p>
          </div>
          <div className="h-2 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              className="h-full bg-primary"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Video Upload Placeholder */}
              <section>
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  className="relative aspect-[4/5] rounded-[48px] overflow-hidden border-2 border-dashed border-gray-300 dark:border-white/10 bg-gray-50 dark:bg-[#1a0f2e] flex flex-col items-center justify-center p-8 text-center cursor-pointer group"
                >
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl">
                    <span className="material-symbols-outlined text-4xl">videocam</span>
                  </div>
                  <div className="mt-6 space-y-2">
                    <h3 className="text-2xl font-black tracking-tight">Show them the vibe</h3>
                    <p className="text-sm font-bold text-gray-500 uppercase">Upload a cover video (9:16)</p>
                  </div>
                  <Button variant="gradient" className="mt-8 px-8 rounded-2xl h-14">
                    <span className="material-symbols-outlined mr-2">upload</span>
                    Choose Video
                  </Button>
                </motion.div>
              </section>

              {/* Basic Fields */}
              <section className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-4">Event Name</label>
                    <Input placeholder="e.g. Neon Rooftop Party" className="h-16 px-6 font-bold text-lg rounded-3xl" />
                 </div>

                 <div className="space-y-3">
                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-4">Category</label>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                       {["Music", "Nightlife", "Food", "Arts", "Sports"].map(cat => (
                         <button key={cat} className="h-11 px-6 rounded-full bg-white dark:bg-[#1a0f2e] border border-gray-200 dark:border-white/10 text-sm font-bold whitespace-nowrap hover:border-primary/50 transition-colors">
                           {cat}
                         </button>
                       ))}
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-4">Date</label>
                       <Input type="date" icon="calendar_today" className="h-16 rounded-3xl font-bold" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-4">Time</label>
                       <Input type="time" icon="schedule" className="h-16 rounded-3xl font-bold" />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-4">Location</label>
                    <Input icon="location_on" placeholder="Search venue or address..." className="h-16 px-6 font-bold rounded-3xl" />
                 </div>
              </section>
            </motion.div>
          )}

          {step === 2 && (
             <motion.div
               key="step2"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="space-y-8"
             >
                <h3 className="text-3xl font-black tracking-tight">Ticketing & Capacity</h3>
                {/* Ticketing preview / items would go here */}
                <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Configure your tickets for this event.</p>
                <div className="space-y-4">
                   <Card className="p-6 border-dashed border-2 flex flex-col items-center justify-center gap-4 opacity-50 cursor-pointer hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-4xl">add_circle</span>
                      <span className="font-black uppercase tracking-widest text-xs">Add Ticket Type</span>
                   </Card>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer CTA */}
      <footer className="fixed bottom-0 left-0 w-full p-6 pt-0 bg-gradient-to-t from-background-light via-background-light/90 to-transparent dark:from-[#0a0510] dark:via-[#0a0510]/90 z-40 max-w-2xl mx-auto lg:relative lg:bg-transparent lg:max-w-none">
        <Button variant="gradient" size="lg" className="h-16 w-full text-lg font-black rounded-3xl shadow-xl shadow-primary/30" onClick={nextStep}>
          {step === totalSteps ? "Launch Event" : "Next Step"}
          <span className="material-symbols-outlined ml-2">arrow_forward</span>
        </Button>
      </footer>
    </div>
  );
}
