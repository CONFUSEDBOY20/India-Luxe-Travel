import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useListExperiences } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ExperiencesGrid() {
  const { data: expResp, isLoading } = useListExperiences({
    limit: 4
  }, {
    query: {
      queryKey: ["/api/experiences", { limit: 4 }],
    }
  });

  const experiences = expResp?.data || [];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Unforgettable Experiences
          </h2>
          <p className="text-muted-foreground text-lg">
            Go beyond sightseeing. Immerse yourself in the authentic culture, nature, and traditions of India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {isLoading ? (
             Array(4).fill(0).map((_, i) => (
              <Skeleton key={i} className={`rounded-2xl ${i === 0 || i === 3 ? 'aspect-[3/4]' : 'aspect-square'}`} />
            ))
          ) : experiences.length > 0 ? (
            experiences.slice(0, 4).map((exp, i) => (
              <Link key={exp.id} href={`/experiences/${exp.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                    i === 0 || i === 3 ? 'aspect-[3/4] lg:aspect-[3/4]' : 'aspect-square lg:aspect-square'
                  }`}
                >
                  <img 
                    src={exp.imageUrl || '/images/exp-safari.png'} 
                    alt={exp.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-primary/90 backdrop-blur-sm text-primary-foreground px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider">
                        {exp.type}
                      </span>
                      <span className="text-white/80 text-xs flex items-center bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                        <Clock className="w-3 h-3 mr-1" />
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-white/70 text-sm">{exp.destinationName}</p>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
             <div className="col-span-full text-center py-12 text-muted-foreground">
              No experiences found.
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <Link href="/experiences">
            <Button variant="outline" className="rounded-full px-8">
              Explore All Experiences
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
