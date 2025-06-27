"use client";

import Link from 'next/link';
import { Menu, BrainCog, Lightbulb, Video, LineChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#team', label: 'Leadership' },
  { href: '#services', label: 'Our Solution' },
  { href: '#industries', label: 'Customers' },
  { href: '#contact', label: 'Contact' },
];

const BrainLightbulbIcon = ({className}: {className?: string}) => (
    <div className={className}>
        <div className="relative w-full h-full">
            <BrainCog className="w-full h-full text-blue-500" />
            <Lightbulb className="absolute w-1/2 h-1/2 text-yellow-400 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
    </div>
);

const BrainVideoIcon = ({className}: {className?: string}) => (
    <div className={className}>
        <div className="relative w-full h-full">
            <BrainCog className="w-full h-full text-blue-500" />
            <Video className="absolute w-1/2 h-1/2 text-red-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
    </div>
);

const BrainStockChartIcon = ({className}: {className?: string}) => (
    <div className={className}>
        <div className="relative w-full h-full">
            <BrainCog className="w-full h-full text-blue-500" />
            <LineChart className="absolute w-1/2 h-1/2 text-green-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
    </div>
);


const logoOptions = [
    {
        Icon: BrainCog,
        name: 'Cognitive Process',
        description: 'Fuses the idea of thought with mechanical or industrial processes.',
        color: 'text-blue-500',
    },
    {
        Icon: BrainLightbulbIcon,
        name: 'Inspired Knowledge',
        description: 'Combines cognitive processes with innovative ideas, sparking new solutions.',
        color: '',
    },
    {
        Icon: BrainVideoIcon,
        name: 'Visualized Expertise',
        description: 'Represents the capture of expert thought directly into a video format.',
        color: '',
    },
    {
        Icon: BrainStockChartIcon,
        name: 'Knowledge-Driven Growth',
        description: 'Illustrates the value and growth generated from structured, accessible expertise.',
        color: '',
    },
];

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <TooltipProvider>
            <div className="hidden md:flex items-center gap-6">
                {logoOptions.map((logo) => (
                    <Tooltip key={logo.name}>
                        <TooltipTrigger asChild>
                            <Link href="#" className="flex items-center gap-2" prefetch={false}>
                                <logo.Icon className={`h-6 w-6 ${logo.color}`} />
                                <span className="text-xl font-bold text-foreground font-headline">
                                    Cogn<span className="font-normal">Evo</span>
                                </span>
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs text-left">
                            <p className="font-bold">{logo.name}</p>
                            <p className="text-sm text-muted-foreground">{logo.description}</p>
                        </TooltipContent>
                    </Tooltip>
                ))}
            </div>
        </TooltipProvider>
        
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
