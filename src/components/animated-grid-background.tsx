"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const AnimatedGridBackground = ({ className }: { className?: string }) => {
  const [size, setSize] = useState({ columns: 0, rows: 0 });

  useEffect(() => {
    const calculateGridSize = () => {
      const columns = Math.ceil(window.innerWidth / 75);
      const rows = Math.ceil(window.innerHeight / 75);
      setSize({ columns, rows });
    };
    calculateGridSize();
    window.addEventListener("resize", calculateGridSize);
    return () => window.removeEventListener("resize", calculateGridSize);
  }, []);

  const handleDotClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    target.classList.add("animate-ping-once");
    setTimeout(() => target.classList.remove("animate-ping-once"), 500);
  };
  
  return (
    <div
      className={cn(
        "absolute inset-0 -z-10 h-full w-full bg-background",
        className
      )}
    >
      <div
        className="absolute inset-0 h-full w-full bg-gradient-to-b from-background via-transparent to-background"
      ></div>
      <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
        <div 
          className="grid h-full w-full" 
          style={{ gridTemplateColumns: `repeat(${size.columns}, 1fr)` }}
        >
          {Array.from({ length: size.columns * size.rows }).map((_, i) => (
            <div
              key={i}
              className="group relative h-20 w-20 border-x border-t border-muted/10 dark:border-muted/5"
              onClick={handleDotClick}
            >
              <div className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-muted/20 transition-colors duration-300 group-hover:bg-primary"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
