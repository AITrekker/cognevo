import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="w-full py-24 md:py-32 lg:py-40">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline text-primary">
              Turn Tribal Knowledge into Your Greatest Asset.
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Don&apos;t let decades of experience walk out the door. CognEvo captures critical know-how, turning it into on-demand video instructions that empower your entire workforce.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="transition-all duration-300 hover:bg-primary/80 hover:scale-105">
                <Link href="#contact">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="transition-all duration-300 hover:scale-105">
                <Link href="#services">Learn More</Link>
              </Button>
            </div>
          </div>
          <Image
            src="https://placehold.co/600x400.png"
            width="600"
            height="400"
            alt="Hero Image"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
            data-ai-hint="technician circuit board"
          />
        </div>
      </div>
    </section>
  );
}
