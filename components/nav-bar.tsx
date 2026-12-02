'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useActiveSection } from '@/hooks/useActiveSection';

const SECTION_IDS = ['inicio', 'portfolio', 'projetos', 'contato'];

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const routes = [
    { href: '#inicio', id: 'inicio', label: 'Início' },
    { href: '#portfolio', id: 'portfolio', label: 'Currículo' },
    { href: '#projetos', id: 'projetos', label: 'Projetos' },
    { href: '#contato', id: 'contato', label: 'Contato' },
  ];

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.body.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b backdrop-blur-md',
        darkMode
          ? 'bg-background/80 border-border'
          : 'bg-background/80 border-border'
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo e nome */}
        <Link href="#inicio" className="flex items-center gap-2">
          <img src="/icons/Marca.png" alt="Logo Esquadramer" className="h-10 w-10" />
          <span
            className={cn(
              'text-lg font-pixel',
              darkMode ? 'text-red-300' : 'text-red-800'
            )}
          >
            Esquadramer
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {/* Menu desktop */}
          <nav className="hidden items-center space-x-6 md:flex">
            {routes.map((route) => {
              const isActive = activeSection === route.id;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    'font-pixel text-sm transition-colors relative',
                    isActive
                      ? 'text-primary font-bold'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {route.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute left-0 top-full mt-1 h-0.5 w-full bg-red-600 rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Menu mobile */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'hover:bg-transparent focus-visible:ring-0',
                    darkMode ? 'text-red-300' : 'text-red-800'
                  )}
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Abrir menu de navegação</span>
                </Button>
              </SheetTrigger>

              <SheetContent
                side="left"
                className={cn('w-[300px]', darkMode ? 'bg-gray-900' : 'bg-gray-100')}
              >
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  {/* Cabeçalho do menu mobile */}
                  <div
                    className={cn(
                      'flex items-center gap-2 pb-6 border-b',
                      darkMode ? 'border-gray-700' : 'border-red-900/20'
                    )}
                  >
                    <img src="/icons/Marca.png" alt="Logo Esquadramer" className="h-10 w-10" />
                    <span
                      className={cn(
                        'text-lg font-pixel',
                        darkMode ? 'text-red-300' : 'text-red-800'
                      )}
                    >
                      Esquadramer
                    </span>
                  </div>

                  {/* Links de navegação */}
                  <nav className="flex flex-col gap-2 mt-6">
                    {routes.map((route) => {
                      const isActive = activeSection === route.id;
                      return (
                        <motion.div
                          key={route.href}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link
                            href={route.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              'font-pixel py-3 px-4 rounded-md transition-colors flex items-center justify-between',
                              darkMode
                                ? isActive
                                  ? 'bg-red-900/30 text-red-300 font-bold'
                                  : 'text-red-400 hover:bg-gray-800'
                                : isActive
                                ? 'bg-red-900/20 text-red-900 font-bold'
                                : 'text-red-800 hover:bg-red-900/10'
                            )}
                          >
                            <span>{route.label}</span>
                            {isActive && (
                              <motion.div
                                layoutId="mobileActiveIndicator"
                                className="w-2 h-2 bg-red-600 rounded-full"
                                transition={{ type: 'spring', bounce: 0.3 }}
                              />
                            )}
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>

                  <div className="flex-1" />

                  <div
                    className={cn(
                      'pt-6 border-t text-sm',
                      darkMode
                        ? 'border-gray-700 text-gray-400'
                        : 'border-red-900/20 text-red-800/80'
                    )}
                  >
                    © {new Date().getFullYear()} Esquadramer
                  </div>
                </motion.div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}