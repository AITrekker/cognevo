import Navigation from '@/components/landing/navigation';
import Hero from '@/components/landing/hero';
import About from '@/components/landing/about';
import Offerings from '@/components/landing/offerings';
import Industries from '@/components/landing/industries';
import Contact from '@/components/landing/contact';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <About />
        <Offerings />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
