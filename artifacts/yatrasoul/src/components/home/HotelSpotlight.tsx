import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetFeaturedHotels } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function HotelSpotlight() {
  const { data: featuredHotels, isLoading } = useGetFeaturedHotels({
    query: {
      queryKey: ["/api/hotels/featured"],
    }
  });

  const luxuryHotels = featuredHotels?.luxury || [];
  const topHotel = luxuryHotels[0];

  if (!isLoading && !topHotel) return null;

  return (
    <section className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 mix-blend-overlay pointer-events-none">
         <img src="/images/hotel-palace.png" alt="Texture" className="w-full h-full object-cover" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
              Hotel Spotlight
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-white leading-tight">
              Unparalleled Luxury & Heritage
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed max-w-lg">
              Experience the grandeur of India's royal past or the serenity of its untouched landscapes through our handpicked collection of extraordinary stays.
            </p>
            <Link href="/hotels">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 rounded-full">
                Explore All Hotels
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {isLoading ? (
              <Skeleton className="w-full aspect-[4/5] rounded-2xl bg-white/10" />
            ) : topHotel ? (
              <Link href={`/hotels/${topHotel.slug}`}>
                <div className="group cursor-pointer relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5] shadow-2xl">
                  <img 
                    src={topHotel.imageUrl || '/images/hotel-palace.png'} 
                    alt={topHotel.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  
                  <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-semibold text-white">{topHotel.rating}</span>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-8">
                    <div className="flex items-center text-white/80 mb-2">
                      <MapPin className="w-4 h-4 mr-1.5" />
                      <span className="text-sm font-medium">{topHotel.destinationName}</span>
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-white mb-3 leading-tight">
                      {topHotel.name}
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                        {topHotel.type}
                      </span>
                      <span className="text-white font-medium">
                        ₹{topHotel.priceMin.toLocaleString('en-IN')} / night
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
