import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetDestinationsBySeason } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function SeasonHighlights() {
  const currentMonth = new Date().getMonth() + 1; // 1-12
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const { data: destinations, isLoading } = useGetDestinationsBySeason({
    month: currentMonth
  }, {
    query: {
      queryKey: ["/api/destinations/by-season", { month: currentMonth }],
    }
  });

  return (
    <section className="py-24 bg-card border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="text-primary w-5 h-5" />
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                Best places to visit in {monthNames[currentMonth - 1]}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Seasonal Escapes
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Curated recommendations perfectly suited for this time of year, from cool mountain retreats to sun-kissed beaches.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : destinations?.length ? (
            destinations.slice(0, 3).map((dest, i) => (
              <Link key={dest.id} href={`/destinations/${dest.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-4">
                    <img 
                      src={dest.imageUrl || '/images/dest-taj-mahal.png'} 
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {dest.name}
                  </h3>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-1 shrink-0" />
                    <span>{dest.state}</span>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No seasonal recommendations found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
