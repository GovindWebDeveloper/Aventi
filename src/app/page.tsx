"use client";

import { VideoFeed } from "@/features/feed/components/VideoFeed";

export default function FeedPage() {
  return (
    <div className="relative h-[calc(100vh-80px)] lg:h-screen w-full lg:max-w-md mx-auto xl:max-w-lg lg:my-4 lg:rounded-[40px] overflow-hidden lg:shadow-[0_0_100px_rgba(0,0,0,0.5)] lg:border-[8px] border-gray-900 dark:border-[#2a1b3d]">
      <VideoFeed />
      
      {/* Top Overlay for Search/Following - Mobile Only */}
      <div className="absolute top-0 left-0 w-full z-40 flex justify-between items-center px-4 pt-12 pb-4 lg:pt-8 bg-gradient-to-b from-black/60 to-transparent">
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-white text-[28px]">search</span>
        </button>
        <div className="flex items-center gap-6 text-[17px]">
          <button className="font-medium text-white/70 hover:text-white transition-colors">Following</button>
          <div className="relative flex flex-col items-center">
            <button className="font-bold text-white uppercase tracking-wider text-sm">For You</button>
            <div className="absolute -bottom-2 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_#8c2bee]"></div>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-white text-[28px]">live_tv</span>
        </button>
      </div>
    </div>
  );
}
