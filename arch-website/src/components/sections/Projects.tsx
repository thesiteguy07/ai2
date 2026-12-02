import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  const projects = [
    {
      title: "Hillside Residence",
      location: "Beverly Hills, CA",
      category: "Residential",
      image: "/images/hillside-residence.jpg",
      description: "A modern luxury home built into a steep hillside, maximizing panoramic views.",
    },
    {
      title: "Harbor Pavilion",
      location: "Seattle, WA",
      category: "Commercial",
      image: "/images/project-office-2.jpg",
      description: "A state-of-the-art office building featuring sustainable design and open workspaces.",
    },
    {
      title: "Urban Minimalist",
      location: "New York, NY",
      category: "Renovation",
      image: "/images/urban-house.jpg",
      description: "A complete interior and exterior overhaul of a historic brownstone.",
    },
    {
      title: "Lakeside Villa",
      location: "Lake Tahoe, NV",
      category: "Residential",
      image: "/images/project-villa-2.jpg",
      description: "An expansive family estate blending natural materials with modern architecture.",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                Featured Projects
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <p className="text-lg text-muted-foreground">
                Explore a curated selection of our most prestigious architectural and construction endeavors.
              </p>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <a href="#" className="inline-block px-8 py-4 border border-border text-foreground font-medium rounded-full hover:bg-gray-50 transition-colors duration-300">
              View All Projects
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Reveal key={index} delay={((index % 2) + 1) as 1 | 2}>
              <div className="group cursor-pointer">
                <div className="relative h-[400px] sm:h-[500px] w-full rounded-2xl overflow-hidden mb-6 shadow-sm">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">{project.location}</p>
                  <p className="text-muted-foreground mt-2">{project.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
