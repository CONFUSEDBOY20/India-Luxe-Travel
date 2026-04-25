import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetFeaturedDestinations } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function TrendingDestinations() {
  const { data: destinations, isLoading } = useGetFeaturedDestinations({
    limit: 4
  }, {
    query: {
      queryKey: ["/api/destinations/featured"],
    }
  });

  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Trending Now
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              The most sought-after destinations captivating travelers this season.
            </p>
          </div>
          <Link href="/destinations">
            <Button variant="outline" className="group rounded-full px-6">
              View All Destinations
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-[3/4] rounded-2xl" />
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : destinations?.length ? (
            destinations.slice(0, 4).map((dest, i) => (
              <Link key={dest.id} href={`/destinations/${dest.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4] mb-4">
                    <img 
                      src={dest.imageUrl || '/images/dest-taj-mahal.png'} 
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                      <span className="text-sm font-semibold">{dest.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    {dest.name}
                  </h3>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {dest.state}
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No trending destinations found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
