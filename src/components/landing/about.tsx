
export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">About CognEvo</h2>
            <div className="max-w-[900px] text-left text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed space-y-4">
              <p>
                Our name — a fusion of Cognitive and Evolution — reflects our vision: to transform how human expertise is captured, preserved, and shared.
              </p>
              <p>
                In high-stakes environments, critical knowledge often resides in the minds of seasoned technicians — undocumented, inaccessible, and at risk of being lost.
              </p>
              <blockquote className="border-l-2 pl-6 italic">
                CognEvo was founded on a simple question: What if we could capture that tribal knowledge, structure it intelligently, and make it available to anyone, anytime, in a format they can use?
              </blockquote>
              <p>
                We're on a mission to solve the "missing data" problem — one insight, one repair, one decision at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
