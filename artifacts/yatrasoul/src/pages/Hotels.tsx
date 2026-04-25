import { useState } from "react";
import { Link } from "wouter";
import { Search, MapPin, Star, Filter, Coffee, Wifi, Dumbbell, Car, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useListHotels } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Hotels() {
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [stars, setStars] = useState<number | null>(null);

  const { data: hotelsResp, isLoading } = useListHotels({
    search: search || undefined,
    minPrice: priceRange[0],
    maxPrice: priceRange[1],
    stars: stars || undefined,
  }, {
    query: {
      queryKey: ["/api/hotels", { search, minPrice: priceRange[0], maxPrice: priceRange[1], stars }],
    }
  });

  const hotels = hotelsResp?.data || [];

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Luxury Stays & Heritage Hotels</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Discover unparalleled hospitality in palaces, resorts, and boutique properties across India.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-80 shrink-0 space-y-8">
            <div className="bg-card border border-border p-6 rounded-2xl">
              <div className="mb-6 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Search hotel name..." 
                  className="pl-10 h-11 rounded-xl"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Price per night</h3>
                <Slider 
                  defaultValue={[0, 100000]} 
                  max={100000} 
                  step={1000}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-4"
                />
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                  <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Star Rating</h3>
                <div className="space-y-3">
                  {[5, 4, 3].map(rating => (
                    <div key={rating} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`star-${rating}`} 
                        checked={stars === rating}
                        onCheckedChange={(checked) => setStars(checked ? rating : null)}
                      />
                      <Label htmlFor={`star-${rating}`} className="flex items-center cursor-pointer">
                        {rating} <Star className="w-4 h-4 ml-1 fill-primary text-primary" /> 
                        <span className="text-muted-foreground ml-1">& Up</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Popular Amenities</h3>
                <div className="space-y-3">
                  {['Pool', 'Spa', 'Restaurant', 'Free WiFi', 'Fitness Center'].map(amenity => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox id={`amenity-${amenity}`} />
                      <Label htmlFor={`amenity-${amenity}`} className="cursor-pointer">{amenity}</Label>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
             <div className="flex justify-between items-center mb-6">
                <p className="font-medium text-muted-foreground">
                  {isLoading ? "Searching..." : `Showing ${hotelsResp?.total || 0} properties`}
                </p>
                <Button variant="outline" className="hidden md:flex rounded-full">
                  <MapPin className="w-4 h-4 mr-2" /> Map View
                </Button>
             </div>

             <div className="space-y-6">
                {isLoading ? (
                  Array(4).fill(0).map((_, i) => (
                    <div key={i} className="flex flex-col md:flex-row gap-6 bg-card border border-border p-4 rounded-2xl">
                      <Skeleton className="w-full md:w-72 h-48 rounded-xl shrink-0" />
                      <div className="flex-1 py-2">
                        <Skeleton className="h-8 w-2/3 mb-2" />
                        <Skeleton className="h-4 w-1/3 mb-4" />
                        <Skeleton className="h-20 w-full" />
                      </div>
                    </div>
                  ))
                ) : hotels.length > 0 ? (
                  hotels.map((hotel, i) => (
                    <motion.div
                      key={hotel.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="group flex flex-col sm:flex-row gap-6 bg-card border border-border p-4 rounded-2xl hover:shadow-lg transition-shadow"
                    >
                      <div className="relative w-full sm:w-64 md:w-80 h-56 sm:h-auto shrink-0 rounded-xl overflow-hidden">
                        <img 
                          src={hotel.imageUrl || '/images/hotel-palace.png'} 
                          alt={hotel.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {hotel.isLuxury && (
                          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-primary font-semibold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                            Luxury
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col flex-1 py-2">
                        <div className="flex justify-between items-start mb-1">
                          <Link href={`/hotels/${hotel.slug}`}>
                            <h3 className="text-2xl font-serif font-bold cursor-pointer group-hover:text-primary transition-colors pr-4">
                              {hotel.name}
                            </h3>
                          </Link>
                          <div className="flex flex-col items-end shrink-0">
                            <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium mb-1">
                              <Star className="w-3.5 h-3.5 fill-primary" /> {hotel.rating}
                            </div>
                            <span className="text-xs text-muted-foreground">{hotel.reviewCount} reviews</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center text-muted-foreground text-sm mb-4">
                          <MapPin className="w-3.5 h-3.5 mr-1" />
                          {hotel.destinationName}
                          <span className="mx-2">•</span>
                          {Array(hotel.stars).fill(0).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>

                        <div className="flex gap-3 mb-6 flex-wrap">
                           {hotel.amenities?.slice(0,4).map(amenity => (
                             <span key={amenity} className="flex items-center text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md">
                               {amenity === 'Pool' && <Wifi className="w-3 h-3 mr-1" />}
                               {amenity === 'Restaurant' && <Coffee className="w-3 h-3 mr-1" />}
                               {amenity === 'Spa' && <Dumbbell className="w-3 h-3 mr-1" />}
                               {amenity === 'Parking' && <Car className="w-3 h-3 mr-1" />}
                               {!['Pool','Restaurant','Spa','Parking'].includes(amenity) && <CheckCircle2 className="w-3 h-3 mr-1" />}
                               {amenity}
                             </span>
                           ))}
                        </div>

                        <div className="mt-auto flex items-end justify-between pt-4 border-t border-border/50">
                          <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Price per night from</span>
                            <span className="text-2xl font-bold text-foreground">
                              ₹{hotel.priceMin.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <Link href={`/hotels/${hotel.slug}`}>
                            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-20 text-center text-muted-foreground bg-card border border-border rounded-2xl">
                    No hotels found matching your criteria. Try adjusting your filters.
                  </div>
                )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
