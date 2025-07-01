import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Factory, Rocket, Siren, Stethoscope, Users } from 'lucide-react';

const industries = [
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Enterprise & Corporate Training',
    description: 'Accelerate onboarding and upskill your workforce with a centralized library of expert knowledge.',
  },
  {
    icon: <Factory className="w-8 h-8 text-primary" />,
    title: 'Advanced Manufacturing',
    description: 'Improve safety and efficiency by standardizing complex machine operation and maintenance procedures.',
  },
  {
    icon: <Wrench className="w-8 h-8 text-primary" />,
    title: 'Technical Field Services',
    description: 'Empower frontline workers with instant access to a library of video guides for diagnostics and repairs.',
  },
  {
    icon: <Rocket className="w-8 h-8 text-primary" />,
    title: 'Aerospace & Defense',
    description: 'Ensure mission-readiness by capturing and sharing critical equipment maintenance procedures.',
  },
  {
    icon: <Siren className="w-8 h-8 text-primary" />,
    title: 'First Responders',
    description: 'Enable police and fire departments to capture critical incident response procedures, ensuring consistent training and on-the-job guidance.',
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-primary" />,
    title: 'Healthcare Technology',
    description: 'Document and share best practices for maintaining and troubleshooting complex medical devices.',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-center">Transforming Knowledge Across Industries</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed text-left">
            From the factory floor to the corporate classroom, Cognevo empowers teams by turning institutional knowledge into a scalable asset.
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
