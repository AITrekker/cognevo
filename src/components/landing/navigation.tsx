"use client";

import Link from 'next/link';
import { Menu, BrainCircuit, BrainCog, FileVideo2, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Our Solution' },
  { href: '#industries', label: 'Industries' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Desktop Logo Options */}
        <div className="hidden md:flex items-center gap-8">
          {/* Option 1: Current */}
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <BrainCircuit className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground font-headline">
              Cogn<span className="font-normal">Evo</span>
            </span>
          </Link>
          {/* Option 2: BrainCog */}
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <BrainCog className="h-6 w-6 text-blue-500" />
            <span className="text-xl font-bold text-foreground font-headline">
              Cogn<span className="font-normal">Evo</span>
            </span>
          </Link>
          {/* Option 3: FileVideo2 */}
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <FileVideo2 className="h-6 w-6 text-slate-500" />
            <span className="text-xl font-bold text-foreground font-headline">
              Cogn<span className="font-normal">Evo</span>
            </span>
          </Link>
          {/* Option 4: Layers */}
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <Layers className="h-6 w-6 text-amber-500" />
            <span className="text-xl font-bold text-foreground font-headline">
              Cogn<span className="font-normal">Evo</span>
            </span>
          </Link>
        </div>
        
        {/* Mobile Logo */}
        <div className="md:hidden">
            <Logo />
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="p-4">
                <div className="mb-8">
                  <Logo />
                </div>
                <nav className="flex flex-col items-start space-y-4">
                  {navLinks.map((link) => (
                    <SheetTrigger asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </SheetTrigger>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
