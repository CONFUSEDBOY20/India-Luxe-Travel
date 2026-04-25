import { motion } from "framer-motion";
import { Link } from "wouter";

const REGIONS = [
  { id: "north", name: "North India", image: "/images/region-north.png", tagline: "Palaces & Peaks" },
  { id: "south", name: "South India", image: "/images/region-south.png", tagline: "Temples & Backwaters" },
  { id: "east", name: "East India", image: "/images/region-east.png", tagline: "Tea & Traditions" },
  { id: "west", name: "West India", image: "/images/region-west.png", tagline: "Deserts & Forts" },
  { id: "northeast", name: "Northeast", image: "/images/region-northeast.png", tagline: "Mystic Mountains" },
  { id: "islands", name: "Islands", image: "/images/region-islands.png", tagline: "Pristine Shores" },
];

export default function Regions() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Explore by Region
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              From the snow-capped Himalayas to the tropical backwaters, discover the incredible diversity of India's distinct regions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REGIONS.map((region, i) => (
            <Link key={region.id} href={`/destinations?region=${region.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                
                <img 
                  src={region.image} 
                  alt={region.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {region.tagline}
                  </span>
                  <h3 className="text-3xl font-serif font-bold text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                    {region.name}
                  </h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
