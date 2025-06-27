import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, DatabaseZap, Search, Clapperboard } from 'lucide-react';

const services = [
  {
    icon: <Camera className="w-8 h-8 text-primary" />,
    title: 'Knowledge Capture',
    description: 'Easily record repair procedures with video and audio on any device, capturing what the manual misses.',
  },
  {
    icon: <DatabaseZap className="w-8 h-8 text-primary" />,
    title: 'AI-Powered Ingestion',
    description: 'Automatically transcribe, tag, and index tribal knowledge alongside technical manuals in a vector database.',
  },
  {
    icon: <Search className="w-8 h-8 text-primary" />,
    title: 'Contextual Retrieval',
    description: 'Instantly find the exact solution with a powerful RAG-based assistant that understands your problem.',
  },
  {
    icon: <Clapperboard className="w-8 h-8 text-primary" />,
    title: 'On-Demand Video',
    description: 'Generate clear, narrated "how-to" videos from captured expertise when and where you need it most.',
  },
];

export default function Offerings() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-center">Our Solution</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed text-left">
            We provide a comprehensive suite of tools to transform your team's on-the-job expertise into a lasting, searchable asset.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title}>
              <CardHeader className="flex flex-row items-center gap-4">
                {service.icon}
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
