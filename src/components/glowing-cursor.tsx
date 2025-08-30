"use client";
import { useEffect, useState } from 'react';

export function GlowingCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div 
      className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 z-[9999] hidden h-96 w-96 rounded-full bg-primary/20 blur-3xl transition-opacity duration-300 md:block"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
}
