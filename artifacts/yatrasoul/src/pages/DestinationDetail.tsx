import { useRoute, Link } from "wouter";
import { useGetDestination } from "@workspace/api-client-react";
import { MapPin, Star, Calendar, Plane, CheckCircle2, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DestinationDetail() {
  const [, params] = useRoute("/destinations/:slug");
  const slug = params?.slug || "";

  const { data: destination, isLoading } = useGetDestination(slug, {
    query: {
      enabled: !!slug,
      queryKey: ["/api/destinations", slug],
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20">
        <Skeleton className="w-full h-[60vh]" />
        <div className="container mx-auto px-4 mt-8">
          <Skeleton className="h-12 w-1/3 mb-4" />
          <Skeleton className="h-6 w-1/4 mb-8" />
          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2"><Skeleton className="h-64 w-full" /></div>
            <div><Skeleton className="h-64 w-full" /></div>
          </div>
        </div>
      </div>
    );
  }

  if (!destination) {
    return <div className="pt-32 text-center">Destination not found</div>;
  }

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Hero */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={destination.imageUrl || '/images/dest-taj-mahal.png'} 
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full z-20 pb-12 pt-32 bg-gradient-to-t from-black/90 to-transparent">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center text-white/80 mb-3 text-sm md:text-base font-medium tracking-wider uppercase">
              <MapPin className="w-4 h-4 mr-1.5 text-primary" />
              {destination.state}, {destination.region}
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4">
              {destination.name}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-serif italic max-w-3xl">
              {destination.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8 overflow-x-auto overflow-y-hidden">
                <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">Overview</TabsTrigger>
                <TabsTrigger value="attractions" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">Top Attractions</TabsTrigger>
                <TabsTrigger value="travel-tips" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">Travel Tips</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-8 animate-in fade-in duration-500">
                <div className="prose prose-lg dark:prose-invert max-w-none font-serif">
                  <p className="text-xl leading-relaxed text-muted-foreground">{destination.about}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  <div className="bg-card border border-border p-4 rounded-xl">
                    <Calendar className="w-6 h-6 text-primary mb-2" />
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Best Time</h4>
                    <p className="font-semibold">{destination.bestTime}</p>
                  </div>
                  <div className="bg-card border border-border p-4 rounded-xl">
                    <Star className="w-6 h-6 text-primary mb-2" />
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Rating</h4>
                    <p className="font-semibold">{destination.rating} / 5</p>
                  </div>
                  <div className="bg-card border border-border p-4 rounded-xl">
                    <Plane className="w-6 h-6 text-primary mb-2" />
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Nearest Airport</h4>
                    <p className="font-semibold">{destination.nearestAirport}</p>
                  </div>
                  <div className="bg-card border border-border p-4 rounded-xl">
                    <Navigation className="w-6 h-6 text-primary mb-2" />
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Language</h4>
                    <p className="font-semibold">{destination.language}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="attractions" className="space-y-6 animate-in fade-in duration-500">
                {destination.topAttractions?.map((attraction) => (
                  <div key={attraction.id} className="flex flex-col md:flex-row gap-6 bg-card border border-border p-4 rounded-2xl">
                    <img src={attraction.imageUrl || '/images/dest-taj-mahal.png'} alt={attraction.name} className="w-full md:w-48 h-48 object-cover rounded-xl" />
                    <div className="flex-1 py-2">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-serif font-bold">{attraction.name}</h3>
                        <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                          <Star className="w-3.5 h-3.5 fill-primary" /> {attraction.rating}
                        </div>
                      </div>
                      <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3 block">{attraction.type}</span>
                      <p className="text-foreground/80 mb-4">{attraction.description}</p>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="travel-tips" className="space-y-8 animate-in fade-in duration-500">
                 <div>
                    <h3 className="text-2xl font-serif font-bold mb-4">How to Reach</h3>
                    <p className="text-muted-foreground leading-relaxed">{destination.howToReach}</p>
                 </div>
                 
                 <div>
                    <h3 className="text-2xl font-serif font-bold mb-4">Local Cuisine</h3>
                    <div className="flex flex-wrap gap-2">
                      {destination.localCuisine?.map(food => (
                        <span key={food} className="bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium">
                          {food}
                        </span>
                      ))}
                    </div>
                 </div>

                 <div>
                    <h3 className="text-2xl font-serif font-bold mb-4">Tips for Travelers</h3>
                    <ul className="space-y-3">
                      {destination.travelTips?.map((tip, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                 </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-secondary text-secondary-foreground rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-serif font-bold mb-4 text-white">Plan your trip to {destination.name}</h3>
              <p className="text-white/70 mb-6">Let our AI build the perfect itinerary for your travel style and budget.</p>
              <Link href={`/plan?destination=${destination.slug}`}>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 rounded-xl text-lg font-semibold">
                  Start Planning
                </Button>
              </Link>
            </div>

            <div>
              <h3 className="text-xl font-serif font-bold mb-4 flex items-center justify-between">
                Where to Stay
                <Link href={`/hotels?destinationId=${destination.id}`}><span className="text-sm font-sans font-medium text-primary cursor-pointer hover:underline">View All</span></Link>
              </h3>
              <div className="space-y-4">
                {/* Mock hotel items since we don't have a specific endpoint for hotels by dest id here easily available without list params */}
                <div className="flex gap-4 group cursor-pointer">
                  <img src="/images/hotel-palace.png" className="w-24 h-24 rounded-xl object-cover" alt="Hotel" />
                  <div>
                    <h4 className="font-serif font-bold text-lg group-hover:text-primary transition-colors">The Oberoi Amarvilas</h4>
                    <div className="flex items-center text-sm text-muted-foreground my-1">
                      <Star className="w-3.5 h-3.5 text-primary fill-primary mr-1" /> 5.0 (Luxury)
                    </div>
                    <span className="text-sm font-semibold">From ₹45,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
