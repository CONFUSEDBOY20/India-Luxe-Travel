import { useState } from "react";
import { CheckCircle2, XCircle, Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Compare() {
  const [items, setItems] = useState(["Taj Mahal Palace", "The Oberoi Udaivilas"]);

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Compare Hotels</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">See side-by-side comparisons to help you choose your perfect stay.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="p-4 w-64 text-left border-b border-border bg-card/50">Features</th>
                {items.map((item, i) => (
                  <th key={i} className="p-4 text-center border-b border-border min-w-[250px]">
                    <div className="relative mb-4">
                      <img src="/images/hotel-palace.png" alt={item} className="w-full h-40 object-cover rounded-xl shadow-sm" />
                      <button className="absolute top-2 right-2 bg-background/80 rounded-full p-1 text-muted-foreground hover:text-destructive backdrop-blur-sm">
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2">{item}</h3>
                    <Button variant="outline" size="sm" className="w-full rounded-xl">View Details</Button>
                  </th>
                ))}
                {items.length < 3 && (
                  <th className="p-4 text-center border-b border-border min-w-[250px] align-middle">
                    <div className="h-40 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center mb-4 text-muted-foreground hover:bg-secondary/10 transition-colors cursor-pointer">
                      <Search className="w-6 h-6 mb-2 opacity-50" />
                      <span className="text-sm font-medium">Add Hotel to Compare</span>
                    </div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 font-semibold border-b border-border text-muted-foreground">Price per night</td>
                <td className="p-4 text-center border-b border-border font-bold">₹35,000</td>
                <td className="p-4 text-center border-b border-border font-bold">₹42,000</td>
                {items.length < 3 && <td className="border-b border-border"></td>}
              </tr>
              <tr>
                <td className="p-4 font-semibold border-b border-border text-muted-foreground">Star Rating</td>
                <td className="p-4 text-center border-b border-border text-yellow-500 font-medium">5 Star Luxury</td>
                <td className="p-4 text-center border-b border-border text-yellow-500 font-medium">5 Star Luxury</td>
                {items.length < 3 && <td className="border-b border-border"></td>}
              </tr>
              <tr>
                <td className="p-4 font-semibold border-b border-border text-muted-foreground">Pool</td>
                <td className="p-4 text-center border-b border-border"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                <td className="p-4 text-center border-b border-border"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                {items.length < 3 && <td className="border-b border-border"></td>}
              </tr>
              <tr>
                <td className="p-4 font-semibold border-b border-border text-muted-foreground">Spa</td>
                <td className="p-4 text-center border-b border-border"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                <td className="p-4 text-center border-b border-border"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                {items.length < 3 && <td className="border-b border-border"></td>}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
