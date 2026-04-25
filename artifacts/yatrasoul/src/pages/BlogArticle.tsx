import { Link } from "wouter";
import { Calendar, User, Share2, Facebook, Twitter, Link as LinkIcon, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlogArticle() {
  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Link href="/blog">
          <span className="inline-flex items-center text-primary font-medium hover:underline cursor-pointer mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Journal
          </span>
        </Link>

        <div className="mb-8">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm mb-4 block">Culture & Heritage</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
            Unveiling the Secrets of Rajasthan's Desert Forts
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground border-b border-border pb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center"><User className="w-5 h-5 text-primary" /></div>
              <span className="font-medium text-foreground">Kabir Singh</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4" /> September 28, 2023
            </div>
            <div className="ml-auto flex gap-2">
              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8"><Facebook className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8"><Twitter className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8"><LinkIcon className="w-4 h-4" /></Button>
            </div>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] mb-12 shadow-xl">
          <img src="/images/hero-1.png" alt="Rajasthan Fort" className="w-full h-full object-cover" />
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none font-serif text-muted-foreground leading-relaxed">
          <p className="text-xl text-foreground font-medium mb-8">
            Rising from the golden sands like magnificent mirages, the forts of Rajasthan are monumental testaments to the valor, chivalry, and architectural brilliance of the Rajput warriors.
          </p>
          
          <p>
            When you first lay eyes on Mehrangarh Fort in Jodhpur or the Golden Fort of Jaisalmer, the sheer scale of these structures is staggering. Built not just as military strongholds but as thriving micro-cities, they housed palaces, temples, markets, and thousands of residents behind their impenetrable walls.
          </p>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">The Architecture of Defense</h2>
          
          <p>
            Every element of a Rajput fort was designed with a specific defensive purpose. The massive iron spikes on the gates prevented elephant charges. The zig-zag pathways leading up to the main entrances broke the momentum of invading armies. Even the seemingly decorative jali (lattice) work allowed royal women to observe the courtyards while remaining unseen, serving both cultural norms and security.
          </p>

          <div className="my-12 grid grid-cols-2 gap-4">
             <img src="/images/dest-jaipur.png" alt="Detail" className="rounded-2xl w-full h-64 object-cover" />
             <img src="/images/dest-udaipur.png" alt="Detail" className="rounded-2xl w-full h-64 object-cover" />
          </div>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">Palaces within Fortresses</h2>
          
          <p>
            Behind the austere, rugged exteriors lie incredibly opulent palaces. The contrast is deliberate and breathtaking. Entering spaces like the Phool Mahal (Palace of Flowers) or the Sheesh Mahal (Palace of Mirrors), you are transported into a world of delicate frescoes, stained glass, gold leaf detailing, and intricate stone carvings that rival the finest jewelry.
          </p>

          <blockquote className="border-l-4 border-primary pl-6 my-10 italic text-2xl text-foreground font-semibold">
            "These aren't just ruins; they are living, breathing chapters of a glorious past that still influences the soul of Rajasthan today."
          </blockquote>

          <p>
            Exploring these forts is a sensory journey. The cool breeze through a high stone window, the echo of footsteps in a massive courtyard, the vibrant turbans of the local guides against the sandstone walls—it's an experience that stays with you long after you've left the desert behind.
          </p>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex items-center justify-between">
           <div className="flex gap-2">
             <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium uppercase">Rajasthan</span>
             <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium uppercase">History</span>
             <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium uppercase">Architecture</span>
           </div>
           <Button variant="outline" className="rounded-full"><Share2 className="w-4 h-4 mr-2"/> Share Article</Button>
        </div>

      </div>
    </div>
  );
}
