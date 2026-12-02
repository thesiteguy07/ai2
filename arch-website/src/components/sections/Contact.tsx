import { Reveal } from "@/components/ui/Reveal";
import { Phone, Mail, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <div className="space-y-12">
            <div>
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                  Let's Build Your Dream Project.
                </h2>
              </Reveal>
              <Reveal delay={1}>
                <p className="text-lg text-muted-foreground">
                  Ready to turn your vision into a reality? Reach out to our team of experts to discuss your upcoming architectural or construction needs.
                </p>
              </Reveal>
            </div>

            <div className="space-y-8">
              <Reveal delay={2}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-lightGray flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-heading font-bold text-foreground mb-1">Call Us</h4>
                    <a href="tel:+12125550198" className="text-muted-foreground hover:text-primary transition-colors">+1 (212) 555-0198</a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={2}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-lightGray flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-heading font-bold text-foreground mb-1">Email Us</h4>
                    <a href="mailto:contact@arch.com" className="text-muted-foreground hover:text-primary transition-colors">contact@arch.com</a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={2}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-lightGray flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-heading font-bold text-foreground mb-1">Visit Us</h4>
                    <p className="text-muted-foreground">Studio White Architecture<br />Mangaluru, Karnataka, India</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right: Contact Form */}
          <Reveal delay={1}>
            <div className="bg-lightGray p-8 md:p-10 rounded-2xl shadow-sm border border-border">
              <h3 className="text-2xl font-heading font-bold text-foreground mb-8">
                Send us a message
              </h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name</label>
                    <Input id="firstName" placeholder="John" className="bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name</label>
                    <Input id="lastName" placeholder="Doe" className="bg-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                  <Input id="email" type="email" placeholder="john@example.com" className="bg-white" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-foreground">Service Required</label>
                  <select id="service" className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm">
                    <option value="">Select a service...</option>
                    <option value="architectural">Architectural Design</option>
                    <option value="residential">Residential Construction</option>
                    <option value="commercial">Commercial Construction</option>
                    <option value="renovation">Renovation</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                  <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[120px] bg-white" />
                </div>
                <button type="button" className="w-full bg-primary text-white font-medium py-3 rounded-md hover:bg-primary/90 transition-colors duration-300">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Live Google Map */}
        <Reveal delay={2}>
          <div className="mt-16 w-full h-[400px] bg-lightGray rounded-2xl overflow-hidden relative border border-border">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18617.228852634198!2d74.83358860015872!3d12.871509771570889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35be169a64713%3A0x86f19ca98dc406e9!2sStudio%20White%20Architecture!5e1!3m2!1sen!2sin!4v1782745873865!5m2!1sen!2sin" 
              className="w-full h-full border-0" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
