import { useState } from "react";
import { Cloud, Sun, CloudRain, Wind, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Weather() {
  const [month, setMonth] = useState("all");
  const [region, setRegion] = useState("all");

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Weather & Seasons</h1>
          <p className="text-lg text-muted-foreground">Find the perfect time to visit your dream destination or discover where to go based on when you want to travel.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <div className="w-full md:w-64">
            <Select value={month} onValueChange={setMonth}>
              <SelectTrigger>
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Year</SelectItem>
                <SelectItem value="jan">January</SelectItem>
                <SelectItem value="feb">February</SelectItem>
                <SelectItem value="mar">March</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full md:w-64">
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger>
                <SelectValue placeholder="Select Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="north">North India</SelectItem>
                <SelectItem value="south">South India</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button>Find Destinations</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Mock Weather Cards */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-card border border-border p-6 rounded-2xl flex flex-col items-center text-center">
              <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-medium">Destination {i}</span>
              </div>
              <Sun className="w-16 h-16 text-yellow-500 mb-4" />
              <div className="text-4xl font-bold mb-2">28°C</div>
              <p className="text-muted-foreground mb-4">Sunny & Pleasant</p>
              <div className="w-full bg-secondary/20 p-4 rounded-xl text-sm">
                <span className="font-semibold block mb-1">Best time to visit:</span>
                Oct - March
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
