"use client";
import { useEffect, useState } from 'react';

export function ScrollProgressBar() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (scrollTotal > 0) {
        const scrolled = (window.scrollY / scrollTotal) * 100;
        setScroll(scrolled);
      } else {
        setScroll(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[9998] bg-primary/80" style={{ width: `${scroll}%` }} />
  );
}
