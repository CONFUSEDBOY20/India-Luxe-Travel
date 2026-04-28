import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1600&q=80",
  "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=1600&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travelers, setTravelers] = useState("");
  const [, navigate] = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("search", destination.trim());
    navigate(`/destinations?${params.toString()}`);
  };

  return (
    <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/45 z-10" />
          <img
            src={HERO_IMAGES[currentImageIndex]}
            alt="India Landscape"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dot indicators */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImageIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === currentImageIndex ? "bg-white w-6" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      <div className="relative z-20 container mx-auto px-4 md:px-6 flex flex-col items-center text-center mt-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-primary font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base drop-shadow-md"
        >
          Discover The Soul of India
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white font-bold max-w-5xl leading-tight drop-shadow-xl"
        >
          Journeys That Change <br /> You Forever
        </motion.h1>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          onSubmit={handleSearch}
          className="w-full max-w-4xl mt-12 bg-white/10 backdrop-blur-md border border-white/20 p-2 md:p-3 rounded-2xl flex flex-col md:flex-row gap-2 shadow-2xl"
        >
          <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-3 gap-3">
            <MapPin className="text-muted-foreground w-5 h-5 shrink-0" />
            <Input
              type="text"
              placeholder="Where do you want to go?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="border-0 focus-visible:ring-0 px-0 shadow-none text-base bg-transparent text-black placeholder:text-gray-400"
            />
          </div>
          <div className="hidden md:flex flex-1 items-center bg-white rounded-xl px-4 py-3 gap-3">
            <Calendar className="text-muted-foreground w-5 h-5 shrink-0" />
            <Input
              type="text"
              placeholder="Dates (e.g. Oct - Dec)"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="border-0 focus-visible:ring-0 px-0 shadow-none text-base bg-transparent text-black placeholder:text-gray-400"
            />
          </div>
          <div className="hidden md:flex flex-1 items-center bg-white rounded-xl px-4 py-3 gap-3">
            <Users className="text-muted-foreground w-5 h-5 shrink-0" />
            <Input
              type="text"
              placeholder="No. of travellers"
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="border-0 focus-visible:ring-0 px-0 shadow-none text-base bg-transparent text-black placeholder:text-gray-400"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="h-auto py-3 px-8 text-base font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Explore
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          {["Rajasthan", "Goa", "Kerala", "Ladakh", "Varanasi"].map((place) => (
            <button
              key={place}
              type="button"
              onClick={() => navigate(`/destinations?search=${place}`)}
              className="text-white/80 text-sm border border-white/30 px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all"
            >
              {place}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
