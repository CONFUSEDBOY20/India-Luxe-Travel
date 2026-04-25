import { Tag, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Deals() {
  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Exclusive Offers</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Limited-time deals on luxury hotels, curated itineraries, and unforgettable experiences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col group hover:shadow-lg transition-all">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src="/images/hotel-palace.png" alt="Deal" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-bold shadow-md">
                  30% OFF
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center text-sm text-muted-foreground mb-3 gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Ends in 3 days
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">Luxury Escape to Rajasthan</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">Experience royal hospitality with complementary spa treatments and daily breakfast.</p>
                <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-muted-foreground line-through block">₹45,000</span>
                    <span className="font-bold text-lg">₹31,500 <span className="text-sm font-normal text-muted-foreground">/ night</span></span>
                  </div>
                  <Button variant="ghost" className="rounded-full w-10 h-10 p-0 text-primary hover:bg-primary/10">
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
