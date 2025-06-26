import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Code, BarChart3, Bot } from 'lucide-react';

const services = [
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'Strategic Consulting',
    description: 'Tailored business strategies to navigate market complexities and drive growth.',
  },
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: 'Software Development',
    description: 'Custom software solutions, from web applications to mobile apps, built for performance.',
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
    title: 'Data Analytics',
    description: 'Unlock insights from your data to make informed decisions and gain a competitive edge.',
  },
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: 'AI Integration',
    description: 'Leverage artificial intelligence to automate processes and enhance user experiences.',
  },
];

export default function Offerings() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Services</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            We provide a comprehensive suite of services to fuel your startup's journey from idea to market leader.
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
