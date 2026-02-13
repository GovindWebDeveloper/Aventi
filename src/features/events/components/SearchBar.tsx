"use client";

import { cn } from "@/shared/utils/cn";

interface SearchBarProps {
  className?: string;
}

export function SearchBar({ className }: SearchBarProps) {
  return (
    <div className={cn("sticky top-0 z-50 w-full px-4 pt-12 pb-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md transition-colors duration-300", className)}>
      <label className="flex flex-col h-12 w-full shadow-lg shadow-primary/5 rounded-full">
        <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-white dark:bg-[#362348] ring-1 ring-transparent focus-within:ring-primary/50 transition-all duration-300">
          <div className="text-[#ad92c9] flex border-none items-center justify-center pl-4 rounded-l-full">
            <span className="material-symbols-outlined text-[24px]">search</span>
          </div>
          <input 
            type="text"
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-gray-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-transparent placeholder:text-gray-400 dark:placeholder:text-[#ad92c9] px-4 pl-2 text-base font-medium leading-normal" 
            placeholder="Search events, artists, or venues..." 
          />
        </div>
      </label>
    </div>
  );
}
