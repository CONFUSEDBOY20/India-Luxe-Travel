import { Link } from "wouter";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Blog() {
  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">Travel Journal</h1>
          <p className="text-lg text-muted-foreground">Stories, guides, and inspiration from the diverse landscapes of India.</p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="group relative rounded-3xl overflow-hidden aspect-[21/9] md:aspect-[21/7] cursor-pointer">
            <img src="/images/hero-2.png" alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full md:w-2/3">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">Featured</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight group-hover:text-primary transition-colors">
                A Journey Through the Backwaters: The Ultimate Kerala Guide
              </h2>
              <div className="flex items-center text-white/80 text-sm gap-4">
                <span className="flex items-center"><User className="w-4 h-4 mr-1.5" /> Editorial Team</span>
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> Oct 12, 2023</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Link key={i} href={`/blog/article-${i}`}>
              <div className="group cursor-pointer flex flex-col h-full">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-6">
                  <img src="/images/dest-taj-mahal.png" alt="Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                    Culture
                  </div>
                </div>
                <div className="flex items-center text-muted-foreground text-xs gap-3 mb-3">
                  <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> Sep 28, 2023</span>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-primary transition-colors leading-snug">
                  Unveiling the Secrets of Rajasthan's Desert Forts
                </h3>
                <p className="text-muted-foreground line-clamp-3 mb-4">
                  Discover the rich history, intricate architecture, and fascinating tales hidden within the majestic forts of the Thar desert.
                </p>
                <div className="mt-auto pt-4 flex items-center text-primary font-semibold text-sm">
                  Read Article <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <Button variant="outline" className="rounded-full px-8 h-12 text-lg">Load More Articles</Button>
        </div>
      </div>
    </div>
  );
}
