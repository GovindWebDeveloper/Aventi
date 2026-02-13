"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { Avatar } from "@/shared/components/ui/Avatar";
import { Button } from "@/shared/components/ui/Button";

interface VideoData {
  id: string;
  user: {
    name: string;
    username: string;
    avatarUrl: string;
  };
  caption: string;
  hashtags: string[];
  likes: string;
  comments: string;
  musicName: string;
  musicThumb: string;
  location: {
    name: string;
    address: string;
  };
  eventLink?: string;
  videoUrl: string;
}

const mockVideos: VideoData[] = [
  {
    id: "1",
    user: {
      name: "Alex Rivera",
      username: "@event_hunter_nyc",
      avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqNcd1N5lrph0jBLWG5j0NDyAWLzmbSeQwb5wHqgACgjzmP6ppeey1fqp6Dz1btDZleCFi6nPIgOmOZOuC9_idUF-iKHItngP6H_JqTALLFzhn47u0CqWZF7SHjuUwils4nnyxF49NxIays1I4o_o9zDvPGr2euYyg7xbrWZj0izmgdDFY4-II_gNRl4BRbVTwwMTVvURJ9oILi8D0vs4Da7ihnDEfH-6RceVgDYWD0-QT54MsppO2CNz2BywD2Se27g0lk5Vo9435",
    },
    caption: "The bass dropped and the crowd went wild! Don't miss the next set at Brooklyn Mirage.",
    hashtags: ["Techno", "NYC", "Nightlife", "NeonNights"],
    likes: "12.5k",
    comments: "403",
    musicName: "Techno Vibes - DJ Hunter",
    musicThumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhkaa8jXqrZZ3BsLjpA4w-zovJLKdgB7-bKSj1VzGRrwWKxY8yxMsNwnpPF2BsWWnagDRMr9wyIU8K3TJZf_V52JvessE1NUuohE0feoBPf5PgyCTQ6ptLq9V_hPAN3dF-Jbn3qShfG2FdKZhKvT6He1P42boUH_qxikjbPKeGWU16eNZppFwmgepg_i-mP1MoKpfqeDJxvAbeiSueSfYFWbX7fIkQzp3EGYD1DwQ6qBgE-My_8QPaNDLLkfPeACDPEGdLp6Tan4ek",
    location: {
      name: "Neon Nights Festival 2024",
      address: "Brooklyn Mirage, NY",
    },
    eventLink: "/events/e1",
    videoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyB4Ei4MEKizKSeilCzjQJCjPS71ZqNmjz4b9EwoW2xB70eY0TN1DaspZzZ4BECXKBlnlWNAY7p3dHx2zK4WdQuKAEx74bSlQp5pljFF0-_EQNMuX7nCC6Xbmp3s4aJVPazimIA-jLAQINoUtM-ISVJAhP0aU1On_Sry--Wauww26yQbXBZPeQIDfGh-fZ9Zki7WWCgfTb3MQZH4RhIwr5ZPZijTfGJu6f_P4cBBKIs3Xpx8yeW9sADpbsIePTnHTqv4gSFMZFGV3y",
  },
];

export function VideoCard({ video }: { video: VideoData }) {
  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <div className="relative h-full w-full flex flex-col bg-black snap-start overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <img 
          src={video.videoUrl} 
          alt="Video Background" 
          className="w-full h-full object-cover opacity-80 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      {/* Right Interaction Bar */}
      <div className="absolute right-4 bottom-32 z-30 flex flex-col items-center gap-6">
        <div className="relative group mb-2">
          <Avatar src={video.user.avatarUrl} alt={video.user.name} size="md" />
          <motion.div 
            whileHover={{ scale: 1.2 }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary rounded-full w-5 h-5 flex items-center justify-center border-2 border-black"
          >
             <span className="material-symbols-outlined text-[12px] font-bold text-white">add</span>
          </motion.div>
        </div>

        <InteractionButton 
          icon="favorite" 
          label={video.likes} 
          active={isLiked} 
          onClick={() => setIsLiked(!isLiked)} 
          activeClassName="text-red-500 fill-1"
        />
        <InteractionButton icon="chat_bubble" label={video.comments} />
        <InteractionButton icon="bookmark" label="Save" />
        <InteractionButton icon="reply" label="Share" className="-scale-x-100" />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="w-12 h-12 rounded-full border-4 border-white/20 overflow-hidden mt-4"
        >
          <img src={video.musicThumb} alt="music" className="w-full h-full object-cover" />
        </motion.div>
      </div>

      {/* Bottom Content Area */}
      <div className="absolute bottom-6 left-0 w-full z-20 px-4 pr-16 space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg text-white drop-shadow-md">{video.user.username}</h3>
            <span className="bg-white/20 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold">CREATOR</span>
          </div>
          <p className="text-sm text-white/90 leading-snug drop-shadow-md">
            {video.caption} {" "}
            {video.hashtags.map(tag => (
              <span key={tag} className="font-bold">#{tag} </span>
            ))}
          </p>
        </div>

        <motion.div 
          whileHover={{ x: 4 }}
          className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-2.5 cursor-pointer max-w-[90%]"
        >
          <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">location_on</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate text-white">{video.location.name}</p>
            <p className="text-[11px] text-white/70 truncate">{video.location.address}</p>
          </div>
          <span className="material-symbols-outlined text-white/40 text-sm">arrow_forward_ios</span>
        </motion.div>

        <Button variant="gradient" size="lg" className="w-full max-w-[280px] h-14 rounded-full shadow-2xl">
          <span className="material-symbols-outlined mr-2">local_activity</span>
          Get Tickets - $45
        </Button>
      </div>
    </div>
  );
}

function InteractionButton({ icon, label, onClick, active, activeClassName, className }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn("flex flex-col items-center gap-1 group", className)}
    >
      <motion.div 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.8 }}
        className="p-1"
      >
        <span className={cn(
          "material-symbols-outlined text-[32px] drop-shadow-md transition-colors",
          active ? activeClassName : "text-white"
        )} style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>
          {icon}
        </span>
      </motion.div>
      <span className="text-xs font-bold text-white drop-shadow-md">{label}</span>
    </button>
  );
}

export function VideoFeed() {
  return (
    <div className="h-screen w-full bg-black snap-y snap-mandatory overflow-y-auto no-scrollbar">
       {mockVideos.map(video => (
         <VideoCard key={video.id} video={video} />
       ))}
    </div>
  );
}
