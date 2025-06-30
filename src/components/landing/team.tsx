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
              <h3 className="text-2xl font-bold">Amit Gupta</h3>
              <p className="text-primary font-medium">CEO & Co-Founder</p>
              <div className="mt-4 space-y-3 text-muted-foreground">
                <p>
                  Amit is a veteran engineering leader with a track record of building large-scale collaboration and AI systems at Microsoft and Oracle. He was the founder of Azure AD B2B, and QnA in Microsoft Teams. At Cognevo, he leads vision and product direction, bringing together hands-on technical depth and strategic leadership.
                </p>
                <div className="text-sm mt-3 space-y-2 text-muted-foreground">
                  <div>
                    <span role="img" aria-label="location pin" className="mr-2">📍</span>
                    Previously: Microsoft Teams, Azure, Oracle OCI
                  </div>
                  <div>
                    <span role="img" aria-label="graduation cap" className="mr-2">🎓</span>
                    MS, MBA
                  </div>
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
              <h3 className="text-2xl font-bold">Rahul Sharma</h3>
              <p className="text-primary font-medium">CTO & Co-Founder</p>
              <div className="mt-4 space-y-3 text-muted-foreground">
                <p>
                  Rahul has deep expertise in computer vision, video intelligence and AI-driven content understanding. At Cognevo, he leads technical architecture and system design, turning unstructured human expertise into durable, accessible knowledge systems.
                </p>
                <div className="text-sm mt-3 space-y-2 text-muted-foreground">
                  <div>
                    <span role="img" aria-label="location pin" className="mr-2">📍</span>
                    Previously: Amazon, Stealth AI Startups
                  </div>
                  <div>
                    <span role="img" aria-label="graduation cap" className="mr-2">🎓</span>
                    MS, PhD
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
