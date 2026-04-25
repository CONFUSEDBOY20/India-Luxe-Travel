import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HERO_IMAGES = [
  "/images/hero-1.png",
  "/images/hero-2.png",
  "/images/hero-3.png",
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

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
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={HERO_IMAGES[currentImageIndex]}
            alt="India Landscape"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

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
          Journeys That Change <br/> You Forever
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full max-w-4xl mt-12 bg-white/10 backdrop-blur-md border border-white/20 p-2 md:p-3 rounded-2xl flex flex-col md:flex-row gap-2 shadow-2xl"
        >
          <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-3">
            <MapPin className="text-muted-foreground w-5 h-5 mr-3 shrink-0" />
            <Input 
              type="text" 
              placeholder="Where do you want to go?" 
              className="border-0 focus-visible:ring-0 px-0 shadow-none text-base bg-transparent text-black"
            />
          </div>
          <div className="hidden md:flex flex-1 items-center bg-white rounded-xl px-4 py-3">
            <Calendar className="text-muted-foreground w-5 h-5 mr-3 shrink-0" />
            <Input 
              type="text" 
              placeholder="Dates" 
              className="border-0 focus-visible:ring-0 px-0 shadow-none text-base bg-transparent text-black"
            />
          </div>
          <div className="hidden md:flex flex-1 items-center bg-white rounded-xl px-4 py-3">
            <Users className="text-muted-foreground w-5 h-5 mr-3 shrink-0" />
            <Input 
              type="text" 
              placeholder="Travelers" 
              className="border-0 focus-visible:ring-0 px-0 shadow-none text-base bg-transparent text-black"
            />
          </div>
          <Button size="lg" className="h-auto py-3 px-8 text-base font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
            Explore
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
