import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with CSS Zoom */}
      <div className="absolute inset-0 w-full h-full animate-slow-zoom">
        <Image
          src="/images/harbor-residence.jpg"
          alt="Premium Architecture"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark Overlay 40-50% */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mt-16">
        <Reveal>
          <h1 className="text-white text-5xl md:text-7xl font-heading font-bold mb-6 drop-shadow-sm leading-tight max-w-4xl mx-auto">
            Building Homes. <br className="hidden md:block" /> Creating Trust.
          </h1>
        </Reveal>

        <Reveal delay={1}>
          <p className="text-white/90 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto">
            Premium Architectural Design & Construction Services. Designing spaces that are functional, elegant, and built to last.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#projects"
              className="px-8 py-4 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors duration-300 min-w-[200px]"
            >
              View Projects
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 bg-white text-foreground font-medium rounded-full hover:bg-gray-100 transition-colors duration-300 min-w-[200px]"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
