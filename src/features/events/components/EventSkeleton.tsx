import { cn } from "@/shared/utils/cn";

export function EventSkeleton({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div 
          key={i} 
          className="relative flex-none w-64 h-80 rounded-[24px] bg-gray-200 dark:bg-card-dark animate-pulse overflow-hidden"
        >
          <div className="absolute inset-x-4 bottom-4 space-y-2">
            <div className="h-6 w-3/4 bg-gray-300 dark:bg-gray-700 rounded" />
            <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-700 rounded" />
          </div>
        </div>
      ))}
    </>
  );
}
