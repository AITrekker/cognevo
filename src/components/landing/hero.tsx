import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  const imageSources = ["/hero.png", "/hero1.png", "/hero2.png"];
  
  return (
    <section id="home" className="w-full py-24 md:py-32 lg:py-40">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline text-primary">
              Capture Expertise. Share Knowledge.
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              CognEvo turns undocumented field expertise into accessible, on-demand video training, saving time and empowering your workforce.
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
          <div className="flex flex-col gap-4">
            {imageSources.map((src, index) => (
              <Image
                key={src}
                src={src}
                width="600"
                height="400"
                alt={`Hero Image ${index + 1}`}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
