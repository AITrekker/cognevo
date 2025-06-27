import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const teamMembers = [
  {
    name: 'Amit Gupta',
    title: 'CEO & Co-Founder',
    bio: 'Seasoned AI leader with a track record of building and launching innovative products at Google, AWS, and NVIDIA. Amit specializes in generative AI and enterprise solutions, driving growth through strategic product vision and go-to-market execution.',
    image: 'https://media.licdn.com/dms/image/v2/D5603AQEL_a4KATaxeQ/profile-displayphoto-shrink_400_400/B56ZdIzhIKGoAo-/0/1749273154309?e=1756339200&v=beta&t=_2nMju2uVZa8LfKp70jesPCnxkN8vvH_I4BmNi7n6PM',
    dataAiHint: 'professional headshot man',
  },
  {
    name: 'Rahul Sharma',
    title: 'CTO & Co-Founder',
    bio: 'Seasoned engineering leader with 20 years of experience building and scaling innovative products at Google, AWS and startups. Rahul has a proven track record of delivering complex, high-impact projects in areas like Generative AI, Search, Ads, and computer vision.',
    image: 'https://media.licdn.com/dms/image/v2/D5603AQFo7jvr1eOivA/profile-displayphoto-shrink_400_400/B56ZYrf5XUGUAg-/0/1744486504480?e=1756339200&v=beta&t=HqBOzzA0v-VgBgaXJPteqffq88xWN0BfrZ_CK0qZmDc',
    dataAiHint: 'professional headshot man',
  },
];

export default function Team() {
  return (
    <section id="team" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Meet Our Founders</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Driven by a shared passion for innovation and a deep understanding of industrial challenges.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {teamMembers.map((member) => (
            <Card key={member.name} className="flex flex-col items-center text-center p-6">
              <Image
                src={member.image}
                alt={`Photo of ${member.name}`}
                width={128}
                height={128}
                className="rounded-full mb-4 object-cover"
                data-ai-hint={member.dataAiHint}
              />
              <CardHeader className="p-0 items-center">
                <CardTitle>{member.name}</CardTitle>
                <p className="text-primary font-medium">{member.title}</p>
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <p className="text-muted-foreground">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
