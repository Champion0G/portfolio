"use client";

import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { AnimatedGridBackground } from "@/components/animated-grid-background";
import { NarutoBackground } from '@/components/naruto-background';

const Typewriter = ({ text, delay = 100 }: { text: string; delay?: number }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prevText => prevText + text[currentIndex]);
        setCurrentIndex(prevIndex => prevIndex + 1);
      }, delay);
  
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text, isClient]);

  if (!isClient) {
    return <span className="font-headline tracking-tight">{text}<span className="animate-pulse">_</span></span>;
  }

  return <span className="font-headline tracking-tight">{currentText}<span className="animate-pulse">_</span></span>;
};

export function HeroSection() {
  const [isNarutoTheme, setIsNarutoTheme] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === 'attributes' &&
          mutation.attributeName === 'data-naruto-theme'
        ) {
          const narutoThemeValue = (mutation.target as HTMLElement).dataset.narutoTheme === 'true';
          setIsNarutoTheme(narutoThemeValue);
        }
      });
    });

    observer.observe(document.body, { attributes: true });

    // Initial check
    const currentTheme = document.body.dataset.narutoTheme === 'true';
    setIsNarutoTheme(currentTheme);

    return () => observer.disconnect();
  }, []);

  if (!isMounted) {
    return <section id="home" className="relative h-[90vh] min-h-[600px] w-full"></section>;
  }

  return (
    <section id="home" className="relative h-[90vh] min-h-[600px] w-full">
      {isNarutoTheme ? <NarutoBackground /> : <AnimatedGridBackground />}
      <div className="section-container flex h-full flex-col items-center justify-center text-center">
        <div className="animate-fade-in">
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
            <Typewriter text="Hi, I'm Ayush Kumar Singh." />
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground md:text-xl">
             A highly motivated and detail-oriented computer science student specializing in IoT, Cybersecurity, and Blockchain.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="font-bold">
              <a href="#projects">
                View My Work
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold">
              <a href="#contact">
                Get In Touch <ArrowDown className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
