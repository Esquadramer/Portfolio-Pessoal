import type React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import { NavBar } from '@/components/nav-bar';
import { AmbientBackground } from '@/components/AmbientBackground';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Portfólio',
  icons: { icon: '/icons/Marca.png' },
  description: 'Veja meus melhores trabalhos',
  generator: 'v0.dev',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={cn(inter.className, 'min-h-screen bg-background')}>
        <AmbientBackground />
        <div className="font-pixel">
          <div className="flex min-h-screen flex-col">
            <NavBar />
            <main className="flex-1">{children}</main>
          </div>
          <Toaster />
        </div>
      </body>
    </html>
  );
}