import type {Metadata} from 'next';
import './globals.css';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { GlowingCursor } from '@/components/glowing-cursor';
import { ScrollProgressBar } from '@/components/scroll-progress-bar';
import { NarutoThemeProvider } from '@/hooks/use-naruto-theme';


export const metadata: Metadata = {
  title: 'Ayush Kumar Singh - Portfolio',
  description: 'The professional portfolio for Ayush Kumar Singh, a developer specializing in IoT, Cybersecurity, and Blockchain.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="portfolio-pro-theme"
        >
          <NarutoThemeProvider>
            <GlowingCursor />
            <ScrollProgressBar />
            <div className="relative flex min-h-dvh flex-col bg-background">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </NarutoThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
