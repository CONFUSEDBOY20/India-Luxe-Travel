import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calculator, Plane, Building, Utensils, Compass, Bus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEstimateBudget } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

export default function BudgetCalculator() {
  const { toast } = useToast();
  const [duration, setDuration] = useState("7");
  const [groupSize, setGroupSize] = useState("2");
  const [travelStyle, setTravelStyle] = useState("mid");
  const [travelMode, setTravelMode] = useState("flight");
  const [mealPref, setMealPref] = useState("mid");

  const estimateMutation = useEstimateBudget();

  const handleCalculate = () => {
    estimateMutation.mutate({
      data: {
        destinationIds: [1, 2], // Dummy ids
        duration: parseInt(duration),
        groupSize: parseInt(groupSize),
        travelStyle: travelStyle as any,
        travelMode: travelMode as any,
        mealPreference: mealPref as any,
      }
    }, {
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to estimate budget. Please try again.",
          variant: "destructive"
        })
      }
    });
  };

  const result = estimateMutation.data;

  const chartData = result ? [
    { name: 'Flights/Transport', value: result.transportMax, color: 'hsl(var(--chart-1))' },
    { name: 'Accommodation', value: result.hotelsMax, color: 'hsl(var(--chart-2))' },
    { name: 'Food & Dining', value: result.foodMax, color: 'hsl(var(--chart-3))' },
    { name: 'Activities', value: result.activitiesMax, color: 'hsl(var(--chart-4))' },
  ] : [];

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Trip Budget Estimator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Get a realistic estimate of how much your dream India trip might cost based on your travel style.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5 space-y-8 bg-card border border-border p-6 md:p-8 rounded-3xl shadow-sm h-fit">
             <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Duration (Days)</Label>
                    <Input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} min="1" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label>Travelers</Label>
                    <Input type="number" value={groupSize} onChange={(e) => setGroupSize(e.target.value)} min="1" className="bg-background" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Travel Style</Label>
                  <Select value={travelStyle} onValueChange={setTravelStyle}>
                    <SelectTrigger className="bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Backpacker / Budget</SelectItem>
                      <SelectItem value="mid">Comfort / Mid-range</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Primary Inter-city Transport</Label>
                  <Select value={travelMode} onValueChange={setTravelMode}>
                    <SelectTrigger className="bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="flight">Flights</SelectItem>
                      <SelectItem value="train">Trains</SelectItem>
                      <SelectItem value="bus">Buses</SelectItem>
                      <SelectItem value="selfDrive">Self Drive / Cab</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Dining Preference</Label>
                  <Select value={mealPref} onValueChange={setMealPref}>
                    <SelectTrigger className="bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="street">Street Food & Local Dhabas</SelectItem>
                      <SelectItem value="mid">Casual Restaurants</SelectItem>
                      <SelectItem value="fineDining">Fine Dining</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleCalculate} 
                  className="w-full h-12 text-lg rounded-xl"
                  disabled={estimateMutation.isPending}
                >
                  {estimateMutation.isPending ? "Calculating..." : "Calculate Estimate"}
                </Button>
             </div>
          </div>

          <div className="lg:col-span-7">
            {result ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card border border-border p-6 md:p-8 rounded-3xl shadow-xl h-full flex flex-col"
              >
                 <div className="text-center mb-8 pb-8 border-b border-border">
                    <p className="text-muted-foreground uppercase tracking-wider text-sm font-semibold mb-2">Estimated Total Cost</p>
                    <div className="text-4xl md:text-6xl font-serif font-bold text-primary mb-2">
                      ₹{result.totalMin.toLocaleString('en-IN')} - ₹{result.totalMax.toLocaleString('en-IN')}
                    </div>
                    <p className="text-muted-foreground">≈ ₹{result.perPersonMax.toLocaleString('en-IN')} per person</p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 items-center">
                    <div className="h-64 md:h-full min-h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-4">
                       <div className="flex items-center justify-between p-3 bg-background rounded-xl border border-border">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-chart-1/20 rounded-lg text-chart-1"><Plane className="w-5 h-5" /></div>
                           <span className="font-medium">Transport</span>
                         </div>
                         <span className="font-semibold">₹{result.transportMax.toLocaleString('en-IN')}</span>
                       </div>
                       <div className="flex items-center justify-between p-3 bg-background rounded-xl border border-border">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-chart-2/20 rounded-lg text-chart-2"><Building className="w-5 h-5" /></div>
                           <span className="font-medium">Hotels</span>
                         </div>
                         <span className="font-semibold">₹{result.hotelsMax.toLocaleString('en-IN')}</span>
                       </div>
                       <div className="flex items-center justify-between p-3 bg-background rounded-xl border border-border">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-chart-3/20 rounded-lg text-chart-3"><Utensils className="w-5 h-5" /></div>
                           <span className="font-medium">Food</span>
                         </div>
                         <span className="font-semibold">₹{result.foodMax.toLocaleString('en-IN')}</span>
                       </div>
                       <div className="flex items-center justify-between p-3 bg-background rounded-xl border border-border">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-chart-4/20 rounded-lg text-chart-4"><Compass className="w-5 h-5" /></div>
                           <span className="font-medium">Activities</span>
                         </div>
                         <span className="font-semibold">₹{result.activitiesMax.toLocaleString('en-IN')}</span>
                       </div>
                    </div>
                 </div>

              </motion.div>
            ) : (
              <div className="bg-secondary/10 border border-border border-dashed h-full min-h-[400px] rounded-3xl flex flex-col items-center justify-center p-8 text-center">
                 <Calculator className="w-16 h-16 text-muted-foreground/30 mb-4" />
                 <h3 className="text-xl font-serif font-bold text-muted-foreground mb-2">Ready to crunch numbers?</h3>
                 <p className="text-muted-foreground max-w-sm">Fill out your trip details on the left and click calculate to see a detailed budget breakdown.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
