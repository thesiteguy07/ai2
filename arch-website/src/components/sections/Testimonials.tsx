import { Reveal } from "@/components/ui/Reveal";
import { Star } from "lucide-react";
import Image from "next/image";

export function Testimonials() {
  const baseTestimonials = [
    {
      name: "Sarah Jenkins",
      location: "Beverly Hills, CA",
      review: "The level of professionalism and attention to detail was beyond our expectations. They turned our vision into reality while keeping us informed at every step.",
      rating: 5,
      image: "/images/project-1.jpg"
    },
    {
      name: "Michael Chen",
      location: "Seattle, WA",
      review: "From the initial consultation to the final handover, the team was exceptional. Our new office space has completely transformed how our company operates.",
      rating: 5,
      image: "/images/office-campus.jpg"
    },
    {
      name: "Elena Rodriguez",
      location: "New York, NY",
      review: "We wanted a modern aesthetic that still felt warm and inviting. They nailed the design and executed the construction flawlessly. Highly recommended.",
      rating: 5,
      image: "/images/minimalist-villa.jpg"
    },
    {
      name: "David Thompson",
      location: "Austin, TX",
      review: "A truly premium experience. Their commitment to on-time delivery and transparent pricing made the entire building process completely stress-free.",
      rating: 5,
      image: "/images/urban-house.jpg"
    },
    {
      name: "Olivia Parker",
      location: "Miami, FL",
      review: "Innovative designs and top-tier craftsmanship. Our lakeside villa is nothing short of a masterpiece. We couldn't be happier with the outcome.",
      rating: 5,
      image: "/images/harbor-residence.jpg"
    },
    {
      name: "James Wilson",
      location: "Chicago, IL",
      review: "They managed our commercial renovation with incredible precision. The space looks stunning, and they finished ahead of schedule.",
      rating: 5,
      image: "/images/project-office-2.jpg"
    },
  ];

  // Duplicate the array to create a seamless infinite scroll effect
  const testimonials = [...baseTestimonials, ...baseTestimonials];

  return (
    <section id="testimonials" className="py-24 bg-lightGray overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Client Testimonials
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Here is what our clients have to say about their experience working with us.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Infinite Marquee Container */}
      <Reveal delay={2} className="w-full">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-6 px-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="w-[350px] md:w-[400px] shrink-0 bg-white rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300"
            >
              {/* Top Half: Unobscured Image */}
              <div className="relative h-56 w-full overflow-hidden">
                <Image 
                  src={testimonial.image} 
                  alt={`${testimonial.name} project`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 350px, 400px"
                />
              </div>

              {/* Bottom Half: Solid Background Content */}
              <div className="p-8 relative flex flex-col flex-grow bg-white">
                {/* Large Quotation Mark */}
                <div className="absolute top-4 right-6 text-7xl text-[#C8A35F]/10 font-serif leading-none z-0">
                  "
                </div>
                
                <div className="flex gap-1 mb-6 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A35F] text-[#C8A35F]" />
                  ))}
                </div>
                
                <p className="text-foreground text-lg italic mb-8 leading-relaxed relative z-10 flex-grow">
                  "{testimonial.review}"
                </p>
                
                <div className="border-t border-border pt-4 relative z-10">
                  <h4 className="font-heading font-bold text-foreground text-xl">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm font-bold text-[#C8A35F] mt-1">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
