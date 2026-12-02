import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Services() {
  const services = [
    {
      image: "/images/project-1.jpg",
      title: "Architectural Design",
      description: "Comprehensive planning and design services focused on aesthetic brilliance and functional flow.",
    },
    {
      image: "/images/project-2.jpg",
      title: "Residential Construction",
      description: "Building luxury homes and premium living spaces crafted to your exact specifications.",
    },
    {
      image: "/images/project-3.jpg",
      title: "Commercial Construction",
      description: "Delivering state-of-the-art corporate offices, retail spaces, and mixed-use developments.",
    },
    {
      image: "/images/project-4.jpg",
      title: "Interior Planning",
      description: "Seamlessly integrating interior layouts, finishes, and fixtures for a cohesive aesthetic.",
    },
    {
      image: "/images/project-5.jpg",
      title: "Project Management",
      description: "End-to-end oversight ensuring on-time delivery, strict budget adherence, and flawless execution.",
    },
    {
      image: "/images/project-6.jpg",
      title: "Renovation",
      description: "Transforming existing structures with modern designs, enhanced functionality, and increased value.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-lightGray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Our Services
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-lg text-muted-foreground">
              From concept to completion, we offer comprehensive solutions tailored to your unique requirements and aesthetic goals.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Reveal key={index} delay={((index % 3) + 1) as 1 | 2 | 3}>
              <Card className="h-full border-none shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-white group overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-heading text-xl font-bold mt-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
