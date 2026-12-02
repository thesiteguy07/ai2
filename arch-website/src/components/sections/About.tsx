import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const stats = [
    { label: "Years of Experience", value: "25+" },
    { label: "Projects Completed", value: "450+" },
    { label: "Satisfied Clients", value: "380+" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <Reveal>
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/about-studio.jpg"
                alt="Architecture Studio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>

          {/* Right: Content */}
          <div className="space-y-8">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                Designing with Purpose, Building with Trust.
              </h2>
            </Reveal>

            <Reveal delay={1}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are a full-service architectural design and construction firm dedicated to creating premium spaces. For over two decades, we have partnered with clients to bring their boldest visions to life with unmatched precision and craftsmanship.
              </p>
            </Reveal>

            <Reveal delay={2}>
              <ul className="space-y-4 mb-8">
                {[
                  "Uncompromising commitment to quality",
                  "Transparent communication at every phase",
                  "Innovative and sustainable design practices",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={3}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-3xl font-heading font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
