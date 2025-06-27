import Image from 'next/image';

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
        <div className="grid gap-12 md:grid-cols-1 lg:grid-cols-2 lg:gap-16">
          {/* Amit Gupta */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <Image
              src="/amit.jpeg"
              alt="Photo of Amit Gupta"
              width={128}
              height={128}
              className="rounded-full object-cover mx-auto sm:mx-0 flex-shrink-0"
              data-ai-hint="professional headshot man"
            />
            <div className="text-left w-full">
              <h3 className="text-2xl font-bold">👤 Amit Gupta</h3>
              <p className="text-primary font-medium">CEO & Co-Founder</p>
              <div className="mt-4 space-y-3 text-muted-foreground">
                <p>
                  Former Microsoft engineering leader with over 20 years of experience building large-scale collaboration, communication, and AI-driven systems.
                </p>
                <p>
                  Amit specializes in generative AI, intelligent agents, and enterprise productivity — and was the founding engineering manager behind Azure Active Directory B2B. At CognEvo, he leads vision and product strategy to help teams capture and reuse their tribal knowledge through agentic intelligence.
                </p>
                <div className="text-sm mt-3 space-y-1">
                  <p>📍Previously: Microsoft Teams, Azure Identity</p>
                  <p>🎓 MS, MBA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Rahul Sharma */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <Image
              src="/rahul.png"
              alt="Photo of Rahul Sharma"
              width={128}
              height={128}
              className="rounded-full object-cover mx-auto sm:mx-0 flex-shrink-0"
              data-ai-hint="professional headshot man"
            />
            <div className="text-left w-full">
              <h3 className="text-2xl font-bold">👤 Rahul Sharma</h3>
              <p className="text-primary font-medium">CTO & Co-Founder</p>
              <div className="mt-4 space-y-3 text-muted-foreground">
                <p>
                  Veteran engineering leader with 20+ years of experience building scalable systems at Amazon and across early-stage startups.
                </p>
                <p>
                  Rahul brings deep expertise in video understanding, computer vision, and applied AI. At CognEvo, he leads technical architecture and system design, turning unstructured human expertise into durable, accessible knowledge systems.
                </p>
                <div className="text-sm mt-3 space-y-1">
                  <p>📍Previously: Amazon, Stealth AI Startups</p>
                  <p>🎓 MS, PhD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
