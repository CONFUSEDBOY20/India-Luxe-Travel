import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MapPin, Calendar, Users, Wallet, Compass, Loader2, ArrowRight, Download, Share2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGenerateItinerary } from "@workspace/api-client-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { GeneratedItinerary } from "@workspace/api-client-react/src/generated/api.schemas";

export default function TripPlanner() {
  const [step, setStep] = useState(1);
  const [result, setResult] = useState<GeneratedItinerary | null>(null);
  
  const [destinations, setDestinations] = useState("");
  const [duration, setDuration] = useState("7");
  const [groupType, setGroupType] = useState("couple");
  const [groupSize, setGroupSize] = useState("2");
  const [budgetTier, setBudgetTier] = useState("luxury");
  const [travelStyles, setTravelStyles] = useState("culture, relaxation");
  const [specialRequirements, setSpecialRequirements] = useState("");

  const generateMutation = useGenerateItinerary();

  const handleGenerate = () => {
    generateMutation.mutate({
      data: {
        destinations: destinations.split(",").map(d => d.trim()).filter(Boolean),
        duration: parseInt(duration),
        groupType: groupType as any,
        groupSize: parseInt(groupSize),
        budgetTier: budgetTier as any,
        travelStyles: travelStyles.split(",").map(s => s.trim()).filter(Boolean),
        specialRequirements,
      }
    }, {
      onSuccess: (data) => {
        setResult(data);
      }
    });
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 6));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  if (generateMutation.isPending) {
    return (
      <div className="min-h-[100dvh] pt-24 flex items-center justify-center bg-background">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-20 h-20 mx-auto mb-8 border-4 border-primary/20 border-t-primary rounded-full"
          />
          <h2 className="text-3xl font-serif font-bold mb-4">Crafting Your Journey</h2>
          <p className="text-muted-foreground max-w-md mx-auto">Our AI is analyzing thousands of data points to build your perfect India itinerary...</p>
        </div>
      </div>
    );
  }

  if (result) {
    const chartData = [
      { name: 'Hotels', value: result.budgetBreakdown.hotels, color: 'hsl(var(--chart-1))' },
      { name: 'Transport', value: result.budgetBreakdown.transport, color: 'hsl(var(--chart-2))' },
      { name: 'Food', value: result.budgetBreakdown.food, color: 'hsl(var(--chart-3))' },
      { name: 'Activities', value: result.budgetBreakdown.activities, color: 'hsl(var(--chart-4))' },
    ];

    return (
      <div className="min-h-[100dvh] bg-background pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="flex justify-between items-center mb-8">
             <div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">{result.title}</h1>
                <p className="text-muted-foreground text-lg">{result.summary}</p>
             </div>
             <div className="hidden md:flex gap-3">
                <Button variant="outline" size="icon" className="rounded-full"><Heart className="w-4 h-4" /></Button>
                <Button variant="outline" size="icon" className="rounded-full"><Share2 className="w-4 h-4" /></Button>
                <Button className="rounded-full"><Download className="w-4 h-4 mr-2" /> Download PDF</Button>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 space-y-8">
                <div className="bg-card border border-border p-6 rounded-3xl space-y-6">
                   <h2 className="text-2xl font-serif font-bold">Your Day-by-Day Plan</h2>
                   {result.days.map((day, i) => (
                     <div key={i} className="border-l-2 border-primary/20 pl-6 pb-6 relative">
                       <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-1" />
                       <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">Day {day.day} - {day.location}</div>
                       <h3 className="text-xl font-serif font-bold mb-3">{day.title}</h3>
                       <div className="space-y-2 text-sm text-muted-foreground bg-secondary/5 p-4 rounded-xl">
                         <p><strong className="text-foreground font-medium">Morning:</strong> {day.morning}</p>
                         <p><strong className="text-foreground font-medium">Afternoon:</strong> {day.afternoon}</p>
                         <p><strong className="text-foreground font-medium">Evening:</strong> {day.evening}</p>
                       </div>
                     </div>
                   ))}
                </div>
             </div>

             <div className="space-y-8">
                <div className="bg-card border border-border p-6 rounded-3xl">
                   <h2 className="text-xl font-serif font-bold mb-6">Budget Breakdown</h2>
                   <div className="text-center mb-6">
                      <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Total Estimated Cost</p>
                      <p className="text-4xl font-serif font-bold text-primary">₹{result.budgetBreakdown.total.toLocaleString('en-IN')}</p>
                   </div>
                   <div className="h-48 mb-6">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                            {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                          </Pie>
                          <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                        </PieChart>
                      </ResponsiveContainer>
                   </div>
                   <div className="space-y-3 text-sm">
                      {chartData.map(item => (
                         <div key={item.name} className="flex justify-between items-center">
                           <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}/> {item.name}</div>
                           <span className="font-semibold">₹{item.value.toLocaleString('en-IN')}</span>
                         </div>
                      ))}
                   </div>
                </div>

                <div className="bg-card border border-border p-6 rounded-3xl">
                   <h2 className="text-xl font-serif font-bold mb-4">Suggested Hotels</h2>
                   <div className="space-y-4">
                     {result.suggestedHotels.map(hotel => (
                       <div key={hotel.id} className="flex gap-4 items-center">
                         <img src={hotel.imageUrl || '/images/hotel-palace.png'} className="w-16 h-16 rounded-xl object-cover" alt={hotel.name} />
                         <div>
                           <h4 className="font-semibold">{hotel.name}</h4>
                           <p className="text-xs text-muted-foreground">{hotel.destinationName}</p>
                           <p className="text-sm font-medium text-primary mt-1">₹{hotel.priceMin.toLocaleString('en-IN')}/night</p>
                         </div>
                       </div>
                     ))}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
         <img src="/images/dest-taj-mahal.png" alt="Texture" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
             <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4 text-primary">
               <Sparkles className="w-6 h-6" />
             </div>
             <h1 className="text-4xl font-serif font-bold mb-4">AI Trip Planner</h1>
             <p className="text-muted-foreground text-lg">Answer a few quick questions and let our AI craft your perfect Indian journey.</p>
          </div>

          <div className="bg-card border border-border rounded-[2rem] p-8 shadow-xl">
             <div className="flex justify-between items-center mb-8">
               <div className="flex gap-2">
                 {[1,2,3,4,5,6].map(i => (
                   <div key={i} className={`h-2 w-8 rounded-full ${i <= step ? 'bg-primary' : 'bg-secondary/20'}`} />
                 ))}
               </div>
               <span className="text-sm font-medium text-muted-foreground">Step {step} of 6</span>
             </div>

             <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-3"><MapPin className="text-primary w-6 h-6"/> Where do you want to go?</h2>
                    <p className="text-muted-foreground">Enter specific cities or regions separated by commas.</p>
                    <div className="space-y-2">
                      <Label>Destinations</Label>
                      <Input value={destinations} onChange={e => setDestinations(e.target.value)} placeholder="e.g. Jaipur, Udaipur, Jodhpur" className="h-12 bg-background text-lg" />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-3"><Calendar className="text-primary w-6 h-6"/> How long is your trip?</h2>
                    <p className="text-muted-foreground">Select the number of days you plan to travel.</p>
                    <div className="space-y-2">
                      <Label>Duration (Days)</Label>
                      <Input type="number" value={duration} onChange={e => setDuration(e.target.value)} min="1" className="h-12 bg-background text-lg" />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-3"><Users className="text-primary w-6 h-6"/> Who is traveling?</h2>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                         <Label>Group Type</Label>
                         <Select value={groupType} onValueChange={setGroupType}>
                           <SelectTrigger className="h-12 bg-background"><SelectValue /></SelectTrigger>
                           <SelectContent>
                             <SelectItem value="solo">Solo</SelectItem>
                             <SelectItem value="couple">Couple</SelectItem>
                             <SelectItem value="family">Family</SelectItem>
                             <SelectItem value="friends">Friends</SelectItem>
                           </SelectContent>
                         </Select>
                       </div>
                       <div className="space-y-2">
                         <Label>Group Size</Label>
                         <Input type="number" value={groupSize} onChange={e => setGroupSize(e.target.value)} min="1" className="h-12 bg-background text-lg" />
                       </div>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-3"><Wallet className="text-primary w-6 h-6"/> What is your budget tier?</h2>
                    <div className="grid grid-cols-1 gap-3">
                       {['budget', 'mid', 'luxury', 'ultra'].map(tier => (
                         <div 
                           key={tier}
                           onClick={() => setBudgetTier(tier)}
                           className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${budgetTier === tier ? 'border-primary bg-primary/5' : 'border-border bg-background hover:border-primary/50'}`}
                         >
                           <h3 className="font-bold capitalize mb-1">{tier}</h3>
                           <p className="text-sm text-muted-foreground">
                             {tier === 'budget' && 'Backpacker hostels, local transport, street food.'}
                             {tier === 'mid' && 'Comfortable 3/4-star hotels, cabs, nice restaurants.'}
                             {tier === 'luxury' && '5-star resorts, domestic flights, fine dining.'}
                             {tier === 'ultra' && 'Palace hotels, private charters, exclusive experiences.'}
                           </p>
                         </div>
                       ))}
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-3"><Compass className="text-primary w-6 h-6"/> Travel Styles</h2>
                    <p className="text-muted-foreground">What kind of experiences do you enjoy? (comma separated)</p>
                    <div className="space-y-2">
                      <Label>Styles & Interests</Label>
                      <Input value={travelStyles} onChange={e => setTravelStyles(e.target.value)} placeholder="e.g. Wildlife, History, Food, Wellness" className="h-12 bg-background text-lg" />
                    </div>
                  </motion.div>
                )}

                {step === 6 && (
                  <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-3"><Sparkles className="text-primary w-6 h-6"/> Any special requirements?</h2>
                    <p className="text-muted-foreground">Dietary needs, accessibility, pace of travel, etc.</p>
                    <div className="space-y-2">
                      <Label>Additional Notes (Optional)</Label>
                      <Textarea 
                        value={specialRequirements} 
                        onChange={e => setSpecialRequirements(e.target.value)} 
                        placeholder="e.g. strict vegetarian, prefer slow pace, allergic to nuts" 
                        className="bg-background min-h-[120px] text-lg" 
                      />
                    </div>
                  </motion.div>
                )}
             </AnimatePresence>

             <div className="flex justify-between mt-10 pt-6 border-t border-border">
               <Button variant="ghost" onClick={prevStep} disabled={step === 1} className="text-muted-foreground">Back</Button>
               {step < 6 ? (
                 <Button onClick={nextStep} className="bg-primary text-primary-foreground rounded-full px-8">Next <ArrowRight className="w-4 h-4 ml-2" /></Button>
               ) : (
                 <Button onClick={handleGenerate} className="bg-primary text-primary-foreground rounded-full px-8 text-lg h-12 shadow-lg shadow-primary/20">
                   Generate Itinerary <Sparkles className="w-5 h-5 ml-2" />
                 </Button>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
