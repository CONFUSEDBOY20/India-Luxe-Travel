import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Filter, Search, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useListDestinations } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { ListDestinationsRegion } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Destinations() {
  const [location] = useLocation();
  const initialSearch = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("search") || ""
    : "";
  const [search, setSearch] = useState(initialSearch);
  const [region, setRegion] = useState<ListDestinationsRegion | "all">("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("search") || "";
    setSearch(q);
  }, [location]);
  
  const { data: destinationsResp, isLoading } = useListDestinations({
    search: search || undefined,
    region: region !== "all" ? region : undefined,
  }, {
    query: {
      queryKey: ["/api/destinations", { search, region }],
    }
  });

  const destinations = destinationsResp?.data || [];

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      {/* Header */}
      <div className="bg-secondary text-secondary-foreground py-16 mb-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-white">
              Discover Incredible India
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              From the snow-clad peaks of the Himalayas to the sun-kissed beaches of the south, explore destinations that stir the soul.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20">
              <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-2">
                <Search className="w-5 h-5 text-muted-foreground mr-2 shrink-0" />
                <Input 
                  placeholder="Search destinations..." 
                  className="border-0 shadow-none focus-visible:ring-0 px-0 bg-transparent text-black"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="w-full md:w-64 bg-white rounded-xl">
                <Select value={region} onValueChange={(v) => setRegion(v as ListDestinationsRegion | "all")}>
                  <SelectTrigger className="w-full border-0 shadow-none focus:ring-0 py-3 h-auto text-black">
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="north">North India</SelectItem>
                    <SelectItem value="south">South India</SelectItem>
                    <SelectItem value="east">East India</SelectItem>
                    <SelectItem value="west">West India</SelectItem>
                    <SelectItem value="northeast">Northeast</SelectItem>
                    <SelectItem value="islands">Islands</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold">
            {isLoading ? "Loading..." : `${destinations.length} ${search ? `result${destinations.length !== 1 ? "s" : ""} for "${search}"` : "Destinations"}`}
          </h2>
          <Button variant="outline" size="sm" className="rounded-full">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {isLoading ? (
            Array(8).fill(0).map((_, i) => (
              <div key={i} className="break-inside-avoid">
                <Skeleton className={`w-full rounded-2xl mb-4 ${i % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`} />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : destinations.length > 0 ? (
            destinations.map((dest, i) => (
              <Link key={dest.id} href={`/destinations/${dest.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="break-inside-avoid group cursor-pointer mb-6 block"
                >
                  <div className={`relative rounded-2xl overflow-hidden mb-4 ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/5]'}`}>
                    <img 
                      src={dest.imageUrl || '/images/dest-taj-mahal.png'} 
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                      <span className="text-xs font-semibold">{dest.rating}</span>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full p-5">
                      <h3 className="text-2xl font-serif font-bold text-white mb-1">
                        {dest.name}
                      </h3>
                      <div className="flex items-center text-white/80 text-sm">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        {dest.state}
                      </div>
                    </div>
                  </div>
                  <div className="px-1">
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-2">
                      {dest.tagline}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {dest.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-muted-foreground">
              No destinations found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
