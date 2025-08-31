"use client";
import { useEffect, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

export function GlowingCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) {
      const animate = () => {
        setPosition({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
        });
      };
      const intervalId = setInterval(animate, 3000);
      animate();
      return () => clearInterval(intervalId);
    } else {
      const onMouseMove = (e: MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY });
      };
      
      window.addEventListener('mousemove', onMouseMove);
      
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
      };
    }
  }, [isMobile]);

  return (
    <div 
      className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 z-[9999] h-96 w-96 rounded-full bg-primary/20 blur-3xl transition-all duration-3000 ease-in-out md:duration-200"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
}
