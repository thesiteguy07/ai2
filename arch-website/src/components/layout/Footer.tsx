import Link from "next/link";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/-2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/-2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/-2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/-2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="text-3xl font-heading font-bold tracking-tight">
            ARCH<span className="text-primary">.</span>
          </Link>
          <p className="text-white/70 text-sm max-w-sm">
            Premium Architectural Design & Construction Services. Designing spaces that are functional, elegant, and built to last.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <FacebookIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <TwitterIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <LinkedinIcon />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-xl mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li><Link href="#about" className="hover:text-primary transition-colors">About Company</Link></li>
            <li><Link href="#projects" className="hover:text-primary transition-colors">Featured Projects</Link></li>
            <li><Link href="#timeline" className="hover:text-primary transition-colors">Our Process</Link></li>
            <li><Link href="#testimonials" className="hover:text-primary transition-colors">Testimonials</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-bold text-xl mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li><Link href="#" className="hover:text-primary transition-colors">Architectural Design</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Residential Construction</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Commercial Building</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Interior Planning</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-xl mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li>123 Premium Avenue, Suite 450<br />New York, NY 10001</li>
            <li><a href="mailto:contact@arch.com" className="hover:text-primary transition-colors">contact@arch.com</a></li>
            <li><a href="tel:+12125550198" className="hover:text-primary transition-colors">+1 (212) 555-0198</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-sm text-white/50">
        &copy; {currentYear} Arch Construction & Design. All rights reserved.
      </div>
    </footer>
  );
}
