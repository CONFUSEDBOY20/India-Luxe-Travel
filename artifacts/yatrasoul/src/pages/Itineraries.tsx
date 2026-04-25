import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, Map, Filter, Clock, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useListItineraries } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Itineraries() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [theme, setTheme] = useState("all");

  const { data: itinerariesResp, isLoading } = useListItineraries({
    region: region !== "all" ? region : undefined,
    theme: theme !== "all" ? theme : undefined,
  }, {
    query: {
      queryKey: ["/api/itineraries", { region, theme }],
    }
  });

  const itineraries = itinerariesResp?.data || [];

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="bg-secondary text-secondary-foreground py-16 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 mix-blend-overlay pointer-events-none">
          <img src="/images/itin-golden-triangle.png" alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-white">
              Curated Itineraries
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Expertly designed journeys that take the guesswork out of planning. From quick weekend getaways to month-long epic adventures.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20">
              <div className="w-full md:w-1/3 bg-white rounded-xl">
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger className="w-full border-0 shadow-none focus:ring-0 py-3 h-auto text-black">
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="North India">North India</SelectItem>
                    <SelectItem value="South India">South India</SelectItem>
                    <SelectItem value="East India">East India</SelectItem>
                    <SelectItem value="West India">West India</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full md:w-1/3 bg-white rounded-xl">
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="w-full border-0 shadow-none focus:ring-0 py-3 h-auto text-black">
                    <SelectValue placeholder="All Themes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Themes</SelectItem>
                    <SelectItem value="Cultural">Cultural</SelectItem>
                    <SelectItem value="Nature">Nature & Wildlife</SelectItem>
                    <SelectItem value="Spiritual">Spiritual</SelectItem>
                    <SelectItem value="Adventure">Adventure</SelectItem>
                    <SelectItem value="Honeymoon">Honeymoon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full md:w-auto px-8 h-auto py-3 rounded-xl bg-primary text-primary-foreground">
                Find
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8">
          <p className="text-muted-foreground font-medium">
            {isLoading ? "Loading..." : `Showing ${itinerariesResp?.total || 0} itineraries`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full rounded-xl mt-4" />
              </div>
            ))
          ) : itineraries.length > 0 ? (
            itineraries.map((itinerary, i) => (
              <motion.div
                key={itinerary.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={itinerary.imageUrl || '/images/itin-golden-triangle.png'} 
                    alt={itinerary.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs font-semibold">{itinerary.duration} Days</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                     <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wide">
                        {itinerary.budget}
                     </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors cursor-pointer">
                    <Link href={`/itineraries/${itinerary.slug}`}>{itinerary.title}</Link>
                  </h3>
                  
                  <div className="flex items-start text-muted-foreground text-sm mb-4 line-clamp-2">
                    <Map className="w-4 h-4 mr-2 shrink-0 mt-0.5" />
                    <span>{itinerary.destinations.join(" → ")}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                     <span className="text-xs font-medium bg-secondary/10 text-secondary px-2.5 py-1 rounded-md">
                       {itinerary.theme}
                     </span>
                     <span className="text-xs font-medium bg-secondary/10 text-secondary px-2.5 py-1 rounded-md">
                       {itinerary.region}
                     </span>
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-border/60 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-0.5">Starting from</span>
                      <span className="text-xl font-bold text-foreground">
                        ₹{itinerary.pricePerPerson.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <Link href={`/itineraries/${itinerary.slug}`}>
                      <Button variant="ghost" className="rounded-full hover:bg-primary/10 hover:text-primary p-2 w-10 h-10">
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
             <div className="col-span-full py-20 text-center text-muted-foreground bg-card border border-border rounded-2xl">
              No itineraries found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
