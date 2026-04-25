import { useState } from "react";
import { useRoute } from "wouter";
import { useGetItinerary } from "@workspace/api-client-react";
import { MapPin, Clock, Calendar, CheckCircle2, Map } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function ItineraryDetail() {
  const [, params] = useRoute("/itineraries/:slug");
  const slug = params?.slug || "";

  const { data: itinerary, isLoading } = useGetItinerary(slug, {
    query: {
      enabled: !!slug,
      queryKey: ["/api/itineraries", slug],
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20">
        <Skeleton className="w-full h-[50vh]" />
        <div className="container mx-auto px-4 mt-8">
          <Skeleton className="h-12 w-1/3 mb-4" />
          <Skeleton className="h-6 w-1/4 mb-8" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!itinerary) {
    return <div className="pt-32 text-center text-muted-foreground">Itinerary not found</div>;
  }

  return (
    <div className="min-h-[100dvh] bg-background">
      <div className="relative h-[50vh] w-full">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={itinerary.imageUrl || '/images/itin-golden-triangle.png'} 
          alt={itinerary.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full z-20 pb-12 pt-32 bg-gradient-to-t from-black/90 to-transparent">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {itinerary.theme}
              </span>
              <span className="bg-background/90 text-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {itinerary.budget}
              </span>
              <span className="flex items-center text-white/90 text-sm font-medium">
                <Clock className="w-4 h-4 mr-1 text-primary" /> {itinerary.duration} Days
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 max-w-4xl">
              {itinerary.title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-serif italic max-w-3xl">
              {itinerary.destinations.join(" • ")}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-serif font-bold mb-4">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{itinerary.description}</p>
            </section>

            <section>
              <h2 className="text-3xl font-serif font-bold mb-6">Day by Day Plan</h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {itinerary.days?.map((day, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                      {day.day}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-card border border-border p-6 rounded-2xl shadow-sm">
                      <div className="flex items-center text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                        <MapPin className="w-4 h-4 mr-1" /> {day.location}
                      </div>
                      <h3 className="text-xl font-serif font-bold mb-4">{day.title}</h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <p><strong className="text-foreground">Morning:</strong> {day.morning}</p>
                        <p><strong className="text-foreground">Afternoon:</strong> {day.afternoon}</p>
                        <p><strong className="text-foreground">Evening:</strong> {day.evening}</p>
                      </div>
                      {day.hotelName && (
                        <div className="mt-4 pt-4 border-t border-border/50 text-sm">
                          <span className="font-semibold text-foreground">Stay:</span> {day.hotelName}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-secondary text-secondary-foreground rounded-2xl p-6 md:p-8 sticky top-28">
              <h3 className="text-2xl font-serif font-bold mb-4 text-white">Trip Details</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/70">Duration</span>
                  <span className="font-semibold text-white">{itinerary.duration} Days</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/70">Region</span>
                  <span className="font-semibold text-white">{itinerary.region}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/70">Best Months</span>
                  <span className="font-semibold text-white text-right max-w-[60%]">{itinerary.bestMonths?.join(", ")}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/70">Estimated Cost</span>
                  <span className="font-semibold text-white">₹{itinerary.pricePerPerson.toLocaleString('en-IN')} pp</span>
                </div>
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 rounded-xl text-lg font-semibold shadow-lg">
                Customize This Trip
              </Button>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-serif font-bold mb-4">Highlights</h3>
              <ul className="space-y-3">
                {itinerary.highlights?.map((highlight, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
