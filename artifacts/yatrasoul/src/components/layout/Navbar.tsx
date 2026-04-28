import { Link, useLocation } from "wouter";
import { useEffect, useState, useRef } from "react";
import { Search, MapPin, Calendar, Heart, Menu, X, Compass, Map, Building, User, LogOut, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [location, navigate] = useLocation();
  const { user, isLoading, logout } = useAuth();
  const { toast } = useToast();
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsUserMenuOpen(false);
      toast({ title: "Signed out", description: "See you next time!" });
      navigate("/");
    } catch {
      toast({ title: "Error", description: "Could not sign out", variant: "destructive" });
    }
  };

  const navLinks = [
    { label: "Destinations", href: "/destinations", icon: <MapPin className="w-4 h-4 mr-2" /> },
    { label: "Hotels", href: "/hotels", icon: <Building className="w-4 h-4 mr-2" /> },
    { label: "Itineraries", href: "/itineraries", icon: <Map className="w-4 h-4 mr-2" /> },
    { label: "Experiences", href: "/experiences", icon: <Compass className="w-4 h-4 mr-2" /> },
    { label: "Plan Trip", href: "/plan", icon: <Calendar className="w-4 h-4 mr-2" /> },
  ];

  const isDark = !isScrolled && isHome;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent ${
        isScrolled || !isHome
          ? "bg-background/95 backdrop-blur-md border-border/50 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/">
            <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tight cursor-pointer transition-colors ${
              isDark ? "text-white" : "text-primary"
            }`}>
              YatraSoul
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                  isDark ? "text-white/90" : "text-foreground/80"
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={isDark ? "text-white hover:bg-white/20" : "text-foreground"}
              >
                <Search className="w-5 h-5" />
              </Button>

              {isSearchOpen && (
                <div className="absolute right-0 top-12 w-80 bg-background border border-border rounded-2xl shadow-2xl p-4 z-50">
                  <form onSubmit={handleSearch}>
                    <p className="text-sm font-semibold text-foreground mb-3">Search Destinations</p>
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                      <Input
                        autoFocus
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Try Goa, Jaipur, Kerala..."
                        className="pl-9 pr-4 py-2 bg-card"
                      />
                    </div>
                    <Button type="submit" className="w-full mt-3 rounded-xl" disabled={!searchQuery.trim()}>
                      Search
                    </Button>
                  </form>
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Popular</p>
                    <div className="flex flex-wrap gap-2">
                      {["Goa", "Jaipur", "Kerala", "Ladakh"].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => { navigate(`/destinations?search=${d}`); setIsSearchOpen(false); }}
                          className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/account">
              <Button variant="ghost" size="icon" className={isDark ? "text-white hover:bg-white/20" : "text-foreground"}>
                <Heart className="w-5 h-5" />
              </Button>
            </Link>

            {/* Auth */}
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            ) : user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 border transition-colors ${
                    isDark
                      ? "border-white/30 text-white hover:bg-white/10"
                      : "border-border text-foreground hover:bg-secondary"
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-12 w-56 bg-background border border-border rounded-2xl shadow-2xl py-2 z-50">
                    <div className="px-4 py-3 border-b border-border">
                      <p className="font-semibold text-sm text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <Link href="/account">
                      <span
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-secondary cursor-pointer"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" /> My Account
                      </span>
                    </Link>
                    <Link href="/account">
                      <span
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-secondary cursor-pointer"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Heart className="w-4 h-4" /> Saved Trips
                      </span>
                    </Link>
                    <div className="border-t border-border mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 w-full text-left"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth/login">
                  <Button
                    variant="ghost"
                    className={isDark ? "text-white hover:bg-white/10" : "text-foreground"}
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/login?tab=register">
                  <Button
                    className={isDark ? "bg-white text-primary hover:bg-white/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}
                  >
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isDark ? "text-white" : "text-foreground"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isDark ? "text-white" : "text-foreground"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col gap-3">
          <form onSubmit={handleSearch} className="relative mb-2">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations..."
              className="pl-9 bg-card"
            />
          </form>

          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className="flex items-center text-foreground font-medium py-2.5 border-b border-border/50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.icon}{link.label}
              </span>
            </Link>
          ))}

          <div className="flex gap-3 pt-3">
            {user ? (
              <div className="w-full space-y-2">
                <div className="flex items-center gap-2 py-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {user.name[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <Link href="/account">
                  <Button variant="outline" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                    My Account
                  </Button>
                </Link>
                <Button variant="ghost" className="w-full text-destructive" onClick={handleLogout}>
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="flex-1">
                  <Button variant="outline" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/login?tab=register" className="flex-1">
                  <Button className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
