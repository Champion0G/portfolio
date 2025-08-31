"use client";
import { useEffect, useState, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

export function GlowingCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();
  const requestRef = useRef<number>();
  const previousTimeRef = useRef<number>();
  const cursor = useRef({ x: 0, y: 0 });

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
        cursor.current.x = e.clientX;
        cursor.current.y = e.clientY;
      };

      const animate = (time: number) => {
        if (previousTimeRef.current !== undefined) {
          const deltaTime = time - previousTimeRef.current;
          
          setPosition(prevPosition => ({
            x: prevPosition.x + (cursor.current.x - prevPosition.x) * 0.1 * (deltaTime / 16),
            y: prevPosition.y + (cursor.current.y - prevPosition.y) * 0.1 * (deltaTime / 16),
          }));
        }
        previousTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
      };
      
      window.addEventListener('mousemove', onMouseMove);
      requestRef.current = requestAnimationFrame(animate);
      
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        if (requestRef.current) {
          cancelAnimationFrame(requestRef.current);
        }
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
