import { useRoute, Link } from "wouter";
import { useGetHotel } from "@workspace/api-client-react";
import { MapPin, Star, CheckCircle2, Bed, Users, Square, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HotelDetail() {
  const [, params] = useRoute("/hotels/:slug");
  const slug = params?.slug || "";

  const { data: hotel, isLoading } = useGetHotel(slug, {
    query: {
      enabled: !!slug,
      queryKey: ["/api/hotels", slug],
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

  if (!hotel) {
    return <div className="pt-32 text-center">Hotel not found</div>;
  }

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Hero Gallery */}
      <div className="pt-20 lg:pt-24 px-4 md:px-6 container mx-auto">
         <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
               <span className="bg-primary/10 text-primary px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider">
                 {hotel.type}
               </span>
               {hotel.isLuxury && (
                 <span className="bg-black text-primary px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider">
                   Luxury
                 </span>
               )}
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-2">
              {hotel.name}
            </h1>
            <div className="flex flex-wrap items-center text-muted-foreground text-sm gap-4">
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-primary" />
                {hotel.address}, {hotel.destinationName}
              </span>
              <span className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-primary fill-primary" />
                {hotel.rating} ({hotel.reviewCount} Reviews)
              </span>
              <span className="flex items-center">
                {Array(hotel.stars).fill(0).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </span>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden mb-12">
            <div className="md:col-span-2 md:row-span-2 relative">
               <img src={hotel.images?.[0] || hotel.imageUrl || '/images/hotel-palace.png'} alt={hotel.name} className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:block relative">
               <img src={hotel.images?.[1] || '/images/hotel-palace.png'} alt={hotel.name} className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:block relative">
               <img src={hotel.images?.[2] || '/images/hotel-palace.png'} alt={hotel.name} className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:block relative">
               <img src={hotel.images?.[3] || '/images/hotel-palace.png'} alt={hotel.name} className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:block relative">
               <img src={hotel.images?.[4] || '/images/hotel-palace.png'} alt={hotel.name} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors">
                  <span className="text-white font-semibold">View All Photos</span>
               </div>
            </div>
         </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8 overflow-x-auto overflow-y-hidden">
                <TabsTrigger value="about" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">About</TabsTrigger>
                <TabsTrigger value="rooms" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">Rooms</TabsTrigger>
                <TabsTrigger value="facilities" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">Facilities</TabsTrigger>
                <TabsTrigger value="policies" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none py-3 px-6 font-semibold">Policies</TabsTrigger>
              </TabsList>
              
              <TabsContent value="about" className="space-y-8 animate-in fade-in duration-500">
                <div className="prose prose-lg dark:prose-invert max-w-none font-serif">
                  <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">{hotel.description}</p>
                </div>
              </TabsContent>

              <TabsContent value="rooms" className="space-y-6 animate-in fade-in duration-500">
                {hotel.roomTypes?.map((room) => (
                  <div key={room.id} className="flex flex-col md:flex-row gap-6 bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                    <img src={room.imageUrl || '/images/hotel-palace.png'} alt={room.name} className="w-full md:w-64 h-48 md:h-auto object-cover" />
                    <div className="flex-1 p-6 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-serif font-bold">{room.name}</h3>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center"><Users className="w-4 h-4 mr-1.5" /> Max {room.maxGuests} Guests</span>
                        <span className="flex items-center"><Bed className="w-4 h-4 mr-1.5" /> {room.bedType}</span>
                        {room.sizeSqft && <span className="flex items-center"><Square className="w-4 h-4 mr-1.5" /> {room.sizeSqft} sq.ft</span>}
                      </div>

                      <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{room.description}</p>
                      
                      <div className="mt-auto flex items-end justify-between border-t border-border/50 pt-4">
                         <div>
                            <span className="text-2xl font-bold text-foreground">₹{room.pricePerNight.toLocaleString('en-IN')}</span>
                            <span className="text-xs text-muted-foreground block">/ night</span>
                         </div>
                         <Button variant="outline">Select Room</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="facilities" className="space-y-8 animate-in fade-in duration-500">
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {hotel.facilities?.map((facility, i) => (
                      <div key={i} className="flex items-center p-4 bg-secondary/20 rounded-xl border border-border/40">
                         <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                         <span className="font-medium">{facility}</span>
                      </div>
                    ))}
                 </div>
              </TabsContent>

              <TabsContent value="policies" className="space-y-6 animate-in fade-in duration-500">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-card border border-border p-6 rounded-2xl">
                       <h4 className="font-bold flex items-center mb-2"><Info className="w-4 h-4 mr-2 text-primary" /> Check-in</h4>
                       <p className="text-muted-foreground">{hotel.checkInTime}</p>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-2xl">
                       <h4 className="font-bold flex items-center mb-2"><Info className="w-4 h-4 mr-2 text-primary" /> Check-out</h4>
                       <p className="text-muted-foreground">{hotel.checkOutTime}</p>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-2xl">
                       <h4 className="font-bold flex items-center mb-2"><Info className="w-4 h-4 mr-2 text-primary" /> Cancellation</h4>
                       <p className="text-muted-foreground">{hotel.policies?.cancellation || "Standard cancellation policies apply."}</p>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-2xl">
                       <h4 className="font-bold flex items-center mb-2"><Info className="w-4 h-4 mr-2 text-primary" /> Children & Extra Beds</h4>
                       <p className="text-muted-foreground">{hotel.policies?.children || "Children are welcome."}</p>
                    </div>
                 </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar Booking Widget */}
          <div className="lg:col-span-1">
             <div className="sticky top-28 bg-card border border-border rounded-2xl p-6 shadow-xl">
                <div className="mb-6 pb-6 border-b border-border text-center">
                   <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Starting from</p>
                   <div className="text-3xl font-bold text-foreground mb-2">₹{hotel.priceMin.toLocaleString('en-IN')} <span className="text-sm font-normal text-muted-foreground">/ night</span></div>
                   <p className="text-xs text-primary">+ Taxes & fees</p>
                </div>

                <div className="space-y-4 mb-6">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="border border-border rounded-xl p-3">
                         <span className="text-xs text-muted-foreground uppercase block mb-1">Check-in</span>
                         <div className="font-medium">Select Date</div>
                      </div>
                      <div className="border border-border rounded-xl p-3">
                         <span className="text-xs text-muted-foreground uppercase block mb-1">Check-out</span>
                         <div className="font-medium">Select Date</div>
                      </div>
                   </div>
                   <div className="border border-border rounded-xl p-3">
                      <span className="text-xs text-muted-foreground uppercase block mb-1">Guests & Rooms</span>
                      <div className="font-medium">2 Adults, 1 Room</div>
                   </div>
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 rounded-xl text-lg font-semibold shadow-lg shadow-primary/20">
                  Reserve Now
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mt-4">You won't be charged yet</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
