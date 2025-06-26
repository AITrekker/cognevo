import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Construction, Factory, Rocket, Wind, Stethoscope } from 'lucide-react';

const industries = [
  {
    icon: <Wrench className="w-8 h-8 text-primary" />,
    title: 'Automotive Repair',
    description: 'Empower mechanics with instant access to shared diagnostics and non-standard repair techniques.',
  },
  {
    icon: <Construction className="w-8 h-8 text-primary" />,
    title: 'Appliance Services',
    description: 'Equip field technicians with a library of video guides for complex diagnostics and repairs.',
  },
  {
    icon: <Factory className="w-8 h-8 text-primary" />,
    title: 'Industrial Manufacturing',
    description: 'Preserve critical machine maintenance and operational knowledge from retiring experts.',
  },
  {
    icon: <Rocket className="w-8 h-8 text-primary" />,
    title: 'Aerospace & Defense',
    description: 'Ensure mission-readiness by capturing and sharing critical equipment maintenance procedures.',
  },
  {
    icon: <Wind className="w-8 h-8 text-primary" />,
    title: 'Energy & Utilities',
    description: 'Standardize complex maintenance and safety procedures across distributed field teams.',
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-primary" />,
    title: 'Healthcare Technology',
    description: 'Document and share best practices for maintaining and troubleshooting complex medical devices.',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Built for Critical Industries</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            From the workshop floor to mission-critical operations, Cognevo provides the tools to safeguard and share irreplaceable expertise.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Card key={industry.title}>
              <CardHeader className="flex flex-row items-center gap-4">
                {industry.icon}
                <CardTitle>{industry.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{industry.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
