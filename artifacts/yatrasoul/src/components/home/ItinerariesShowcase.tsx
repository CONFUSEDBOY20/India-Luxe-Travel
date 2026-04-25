import { motion } from "framer-motion";
import { Link } from "wouter";
import { Map, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useListItineraries } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ItinerariesShowcase() {
  const { data: itinerariesResp, isLoading } = useListItineraries({
    limit: 3
  }, {
    query: {
      queryKey: ["/api/itineraries", { limit: 3 }],
    }
  });

  const itineraries = itinerariesResp?.data;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Curated Journeys
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Expertly crafted itineraries designed to showcase the very best of India's culture, heritage, and landscapes.
            </p>
          </div>
          <Link href="/itineraries">
            <Button variant="outline" className="group rounded-full px-6">
              View All Itineraries
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : itineraries?.length ? (
            itineraries.map((itinerary, i) => (
              <Link key={itinerary.id} href={`/itineraries/${itinerary.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group cursor-pointer flex flex-col h-full"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-6">
                    <img 
                      src={itinerary.imageUrl || '/images/itin-golden-triangle.png'} 
                      alt={itinerary.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold">{itinerary.duration} Days</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                    {itinerary.title}
                  </h3>
                  <div className="flex items-center text-muted-foreground text-sm mb-4 line-clamp-1">
                    <Map className="w-4 h-4 mr-2 shrink-0" />
                    <span>{itinerary.destinations.join(" → ")}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      {itinerary.theme}
                    </span>
                    <span className="text-primary font-semibold">
                      From ₹{itinerary.pricePerPerson.toLocaleString('en-IN')}
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
             <div className="col-span-full text-center py-12 text-muted-foreground">
              No itineraries found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
