import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const teamMembers = [
  {
    name: 'Amit Gupta',
    title: 'CEO & Co-Founder',
    image: '/amit.jpeg',
    dataAiHint: 'professional headshot man',
    bio: 'Former Microsoft engineering leader with over 20 years of experience building large-scale collaboration, communication, and AI-driven systems. Amit specializes in generative AI, intelligent agents, and enterprise productivity — and was the founding engineering manager behind Azure Active Directory B2B. At CognEvo, he leads vision and product strategy to help teams capture and reuse their tribal knowledge through agentic intelligence.',
    details: [
      '📍Previously: Microsoft Teams, Azure Identity',
      '🎓 MS, MBA'
    ]
  },
  {
    name: 'Rahul Sharma',
    title: 'CTO & Co-Founder',
    image: '/rahul.png',
    dataAiHint: 'professional headshot man',
    bio: 'Veteran engineering leader with 20+ years of experience building scalable systems at Amazon and across early-stage startups. Rahul brings deep expertise in video understanding, computer vision, and applied AI. At CognEvo, he leads technical architecture and system design, turning unstructured human expertise into durable, accessible knowledge systems.',
    details: [
        '📍Previously: Amazon, Stealth AI Startups',
        '🎓 MS, PhD'
    ]
  },
];

export default function Team() {
  return (
    <section id="team" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Meet Our Founders</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Driven by a shared passion for applied AI and solving real-world knowledge loss, Amit and Rahul bring decades of leadership and product innovation from Microsoft and Amazon.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {teamMembers.map((member) => (
            <Card key={member.name} className="flex flex-col items-center p-6">
              <Image
                src={member.image}
                alt={`Photo of ${member.name}`}
                width={128}
                height={128}
                className="rounded-full mb-4 object-cover"
                data-ai-hint={member.dataAiHint}
              />
              <CardHeader className="p-0 items-center text-center">
                <CardTitle>{member.name}</CardTitle>
                <p className="text-primary font-medium">{member.title}</p>
              </CardHeader>
              <CardContent className="p-0 mt-4 w-full">
                <p className="text-muted-foreground text-left">{member.bio}</p>
                <div className="mt-4 text-left space-y-1 text-sm text-muted-foreground">
                  {member.details.map((detail, index) => (
                    <p key={index}>{detail}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
