import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Regions from "@/components/home/Regions";
import TrendingDestinations from "@/components/home/TrendingDestinations";
import ItinerariesShowcase from "@/components/home/ItinerariesShowcase";
import SeasonHighlights from "@/components/home/SeasonHighlights";
import HotelSpotlight from "@/components/home/HotelSpotlight";
import ExperiencesGrid from "@/components/home/ExperiencesGrid";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-background">
      <Hero />
      <Stats />
      <Regions />
      <TrendingDestinations />
      <ItinerariesShowcase />
      <SeasonHighlights />
      <HotelSpotlight />
      <ExperiencesGrid />
      <Newsletter />
    </div>
  );
}
