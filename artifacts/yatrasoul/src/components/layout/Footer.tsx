import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t border-border/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <Link href="/">
              <span className="text-3xl font-serif font-bold text-primary cursor-pointer">
                YatraSoul
              </span>
            </Link>
            <p className="text-secondary-foreground/70 text-sm max-w-xs leading-relaxed">
              Your ultimate companion for immersive, soul-stirring journeys across the incredible landscapes of India.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Destinations</h4>
            <ul className="space-y-3">
              <li><Link href="/destinations?region=north"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">North India</span></Link></li>
              <li><Link href="/destinations?region=south"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">South India</span></Link></li>
              <li><Link href="/destinations?region=east"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">East India</span></Link></li>
              <li><Link href="/destinations?region=west"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">West India</span></Link></li>
              <li><Link href="/destinations?region=northeast"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">Northeast</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Discover</h4>
            <ul className="space-y-3">
              <li><Link href="/itineraries"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">Curated Itineraries</span></Link></li>
              <li><Link href="/hotels"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">Luxury Hotels</span></Link></li>
              <li><Link href="/experiences"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">Local Experiences</span></Link></li>
              <li><Link href="/plan"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">AI Trip Planner</span></Link></li>
              <li><Link href="/blog"><span className="text-secondary-foreground/70 hover:text-primary transition-colors cursor-pointer">Travel Journal</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-secondary-foreground/70">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">123 Heritage Marg, Connaught Place, New Delhi 110001, India</span>
              </li>
              <li>
                <a href="mailto:hello@yatrasoul.com" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  hello@yatrasoul.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary-foreground/50">
            &copy; {new Date().getFullYear()} YatraSoul. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy"><span className="text-sm text-secondary-foreground/50 hover:text-primary cursor-pointer">Privacy Policy</span></Link>
            <Link href="/terms"><span className="text-sm text-secondary-foreground/50 hover:text-primary cursor-pointer">Terms of Service</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
