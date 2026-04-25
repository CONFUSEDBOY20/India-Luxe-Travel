import { Link, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Search, MapPin, Calendar, Heart, User, Menu, X, Compass, Sun, Map, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Destinations", href: "/destinations", icon: <MapPin className="w-4 h-4 mr-2" /> },
    { label: "Hotels", href: "/hotels", icon: <Building className="w-4 h-4 mr-2" /> },
    { label: "Itineraries", href: "/itineraries", icon: <Map className="w-4 h-4 mr-2" /> },
    { label: "Experiences", href: "/experiences", icon: <Compass className="w-4 h-4 mr-2" /> },
    { label: "Plan Trip", href: "/plan", icon: <Calendar className="w-4 h-4 mr-2" /> },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent ${
        isScrolled || !isHome
          ? "bg-background/90 backdrop-blur-md border-border/50 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tight cursor-pointer transition-colors ${
              isScrolled || !isHome ? "text-primary" : "text-white"
            }`}>
              YatraSoul
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer flex items-center ${
                  isScrolled || !isHome ? "text-foreground/80" : "text-white/90"
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="icon" className={isScrolled || !isHome ? "text-foreground" : "text-white hover:bg-white/20 hover:text-white"}>
              <Search className="w-5 h-5" />
            </Button>
            <Link href="/account">
              <Button variant="ghost" size="icon" className={isScrolled || !isHome ? "text-foreground" : "text-white hover:bg-white/20 hover:text-white"}>
                <Heart className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button className={isScrolled || !isHome ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-white text-primary hover:bg-white/90"}>
                Sign In
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled || !isHome ? "text-foreground" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled || !isHome ? "text-foreground" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className="flex items-center text-foreground font-medium py-2 border-b border-border/50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.icon}
                {link.label}
              </span>
            </Link>
          ))}
          <div className="flex gap-4 pt-4">
            <Link href="/auth/login">
              <Button className="w-full" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
