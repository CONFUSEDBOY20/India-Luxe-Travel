import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, MapPin, Clock, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useListExperiences } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Experiences() {
  const [search, setSearch] = useState("");

  const { data: expResp, isLoading } = useListExperiences({
    search: search || undefined,
  }, {
    query: {
      queryKey: ["/api/experiences", { search }],
    }
  });

  const experiences = expResp?.data || [];

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Local Experiences</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Discover authentic activities, from cultural tours to wildlife safaris.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-12">
           <div className="relative flex-1 max-w-md">
             <Search className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
             <Input 
               placeholder="Search experiences..." 
               className="pl-10 h-12 rounded-xl"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : experiences.length > 0 ? (
            experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                 <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={exp.imageUrl || '/images/exp-safari.png'} 
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                       <span className="bg-background/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wide">
                          {exp.type}
                       </span>
                    </div>
                 </div>
                 <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center text-sm text-muted-foreground mb-3 gap-4">
                       <span className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-primary" /> {exp.destinationName}</span>
                       <span className="flex items-center"><Clock className="w-4 h-4 mr-1 text-primary" /> {exp.duration}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {exp.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
                      {exp.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
                       <span className="text-xl font-bold">₹{exp.price.toLocaleString('en-IN')}</span>
                       <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
                         Details <ArrowRight className="w-4 h-4 ml-2" />
                       </Button>
                    </div>
                 </div>
              </motion.div>
            ))
          ) : (
             <div className="col-span-full py-20 text-center text-muted-foreground bg-card border border-border rounded-2xl">
              No experiences found matching your search.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
