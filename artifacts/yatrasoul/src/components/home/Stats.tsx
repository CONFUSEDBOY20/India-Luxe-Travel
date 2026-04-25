import { motion } from "framer-motion";
import { useGetSiteStats } from "@workspace/api-client-react";

export default function Stats() {
  const { data: stats, isLoading } = useGetSiteStats({
    query: {
      queryKey: ["/api/stats"],
    }
  });

  const statItems = [
    { label: "Destinations", value: stats?.destinationCount || 500, suffix: "+" },
    { label: "Luxury Hotels", value: stats?.hotelCount || 1200, suffix: "+" },
    { label: "Happy Travelers", value: stats?.travelerCount || 10000, suffix: "+" },
    { label: "Average Rating", value: stats?.averageRating || 4.9, suffix: "★" },
  ];

  return (
    <section className="py-20 bg-card border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {statItems.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-2">
                {isLoading ? "-" : stat.value}{stat.suffix}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground uppercase tracking-wider font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
