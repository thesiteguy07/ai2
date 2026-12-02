import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { Card } from "@/components/ui/card";

export function WhyChooseUs() {
  const features = [
    {
      image: "/images/office-campus.jpg",
      title: "Experienced Team",
      description: "Our architects, engineers, and builders bring decades of combined experience to every project.",
    },
    {
      image: "/images/harbor-residence.jpg",
      title: "Transparent Pricing",
      description: "No hidden fees. We provide detailed estimates and keep you informed at every financial milestone.",
    },
    {
      image: "/images/minimalist-villa.jpg",
      title: "On-Time Delivery",
      description: "Meticulous project management ensures that your build is completed exactly when promised.",
    },
    {
      image: "/images/urban-house.jpg",
      title: "Quality Materials",
      description: "We source only the finest, most durable materials to ensure your space stands the test of time.",
    },
    {
      image: "/images/hillside-residence.jpg",
      title: "Modern Designs",
      description: "Staying ahead of trends to provide innovative, timeless, and sustainable architectural solutions.",
    },
    {
      image: "/images/dream-house.jpg",
      title: "Customer Satisfaction",
      description: "Your vision is our priority. We work closely with you to ensure complete satisfaction.",
    },
  ];

  return (
    <section className="py-24 bg-lightGray border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Why Choose Us
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-lg text-muted-foreground">
              We build more than just structures; we build trust through uncompromising standards and exceptional service.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Reveal key={index} delay={((index % 3) + 1) as 1 | 2 | 3}>
              <Card className="h-full border border-border shadow-none bg-white flex flex-col sm:flex-row items-start p-4 gap-4 hover:border-primary/50 transition-colors duration-300">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="space-y-1 mt-1">
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
