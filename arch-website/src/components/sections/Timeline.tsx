"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { 
  MessageSquare, 
  FileText, 
  Compass, 
  Hammer, 
  Key 
} from "lucide-react";

const steps = [
  { 
    id: "01", 
    title: "Consultation", 
    description: "Initial discussion to align on your vision, budget, and project scope.",
    icon: MessageSquare 
  },
  { 
    id: "02", 
    title: "Planning & Design", 
    description: "Detailed blueprints, structural engineering, and material selections.",
    icon: Compass 
  },
  { 
    id: "03", 
    title: "Approval", 
    description: "Finalizing permits, budgets, and contracts to begin work.",
    icon: FileText 
  },
  { 
    id: "04", 
    title: "Construction", 
    description: "Groundbreaking, structural builds, and on-site crafting.",
    icon: Hammer 
  },
  { 
    id: "05", 
    title: "Handover", 
    description: "Final walkthrough, inspection checks, and key presentation.",
    icon: Key 
  },
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const elementHeight = rect.height;
      const viewHeight = window.innerHeight;
      
      // Calculate how much of the container has scrolled past the viewport
      const scrolled = -rect.top;
      const scrollableDistance = elementHeight - viewHeight;
      
      if (scrolled < 0) {
        setScrollProgress(0);
      } else if (scrolled > scrollableDistance) {
        setScrollProgress(1);
      } else {
        setScrollProgress(scrolled / scrollableDistance);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once to initialize
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-[250vh] bg-lightGray">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-12">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Scroll down to watch our construction journey progress step-by-step.
            </p>
          </div>

          <div className="relative mt-20">
            {/* Horizontal timeline bar track */}
            <div className="absolute top-12 left-[10%] right-[10%] h-[4px] bg-border -z-10 rounded-full" />
            
            {/* Active horizontal progress bar */}
            <div 
              className="absolute top-12 left-[10%] h-[4px] bg-[#C8A35F] -z-10 rounded-full transition-all duration-100 ease-out" 
              style={{ width: `${scrollProgress * 80}%` }}
            />

            <div className="grid grid-cols-5 gap-4">
              {steps.map((step, index) => {
                // Calculate thresholds for active nodes
                // Since progress goes from 0 to 1, distribute across 5 points (0, 0.25, 0.5, 0.75, 1)
                const stepThreshold = index / (steps.length - 1);
                const isActive = scrollProgress >= stepThreshold - 0.05; // small buffer
                const IconComponent = step.icon;

                return (
                  <div key={step.id} className="flex flex-col items-center text-center group">
                    {/* Symbol / Icon */}
                    <div 
                      className={cn(
                        "w-24 h-24 rounded-full flex items-center justify-center border-4 transition-all duration-500",
                        isActive 
                          ? "border-[#C8A35F] bg-[#C8A35F] text-white -translate-y-4 scale-110 shadow-lg" 
                          : "border-border bg-white text-muted-foreground translate-y-0 scale-100"
                      )}
                    >
                      <IconComponent className="w-10 h-10 transition-transform duration-300" />
                    </div>

                    <div className="mt-6 space-y-2 max-w-[180px]">
                      <span className={cn(
                        "text-sm font-bold tracking-wider",
                        isActive ? "text-[#C8A35F]" : "text-muted-foreground"
                      )}>
                        STEP {step.id}
                      </span>
                      <h3 className={cn(
                        "text-lg font-heading font-bold",
                        isActive ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {step.title}
                      </h3>
                      <p className={cn(
                        "text-xs leading-relaxed transition-opacity duration-300",
                        isActive ? "text-muted-foreground opacity-100" : "text-muted-foreground/60 opacity-80"
                      )}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
