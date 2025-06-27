import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const teamMembers = [
  { name: 'Jane Doe', role: 'CEO & Founder', avatar: 'https://placehold.co/100x100.png' },
  { name: 'John Smith', role: 'CTO', avatar: 'https://placehold.co/100x100.png' },
  { name: 'Emily White', role: 'Lead Designer', avatar: 'https://placehold.co/100x100.png' },
];

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">About CognEvo</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our name, a blend of "Cognitive Evolution," reflects our mission to evolve how human expertise is captured and shared. In high-stakes environments, critical knowledge lives in the heads of experienced technicians, but is rarely captured. CognEvo was born from a simple idea: what if we could durably store that tribal knowledge, understand it, and make it available for anyone, anytime, in a format they can use? We're on a mission to solve the "missing data" problem, one repair at a time.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center">
              <CardHeader className="items-center">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="portrait person" />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle>{member.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
