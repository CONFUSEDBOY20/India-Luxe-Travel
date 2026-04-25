import { useState } from "react";
import { Link } from "wouter";
import { User, Settings, Heart, Map, Calendar, LogOut, Star, Trophy, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Account() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="pt-24 pb-20 min-h-[100dvh] bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0 space-y-2">
            <div className="bg-card border border-border p-6 rounded-2xl mb-6 text-center">
              <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h2 className="font-serif font-bold text-xl mb-1">Rohan Sharma</h2>
              <p className="text-muted-foreground text-sm mb-4">Wanderer Level 4</p>
              <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 py-1.5 rounded-full">
                <Trophy className="w-4 h-4" /> 1,250 Points
              </div>
            </div>

            <nav className="flex flex-col space-y-1">
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-left ${activeTab === 'dashboard' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary/10 text-foreground'}`}
              >
                <User className="w-5 h-5" /> Dashboard
              </button>
              <button 
                onClick={() => setActiveTab('bookings')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-left ${activeTab === 'bookings' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary/10 text-foreground'}`}
              >
                <Calendar className="w-5 h-5" /> My Bookings
              </button>
              <button 
                onClick={() => setActiveTab('saved')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-left ${activeTab === 'saved' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary/10 text-foreground'}`}
              >
                <Heart className="w-5 h-5" /> Saved Items
              </button>
              <button 
                onClick={() => setActiveTab('reviews')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-left ${activeTab === 'reviews' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary/10 text-foreground'}`}
              >
                <Star className="w-5 h-5" /> My Reviews
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-left ${activeTab === 'settings' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary/10 text-foreground'}`}
              >
                <Settings className="w-5 h-5" /> Settings
              </button>
              <button className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-left hover:bg-destructive/10 text-destructive mt-4">
                <LogOut className="w-5 h-5" /> Sign Out
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <h1 className="text-3xl font-serif font-bold">Welcome back, Rohan!</h1>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-card border border-border p-6 rounded-2xl">
                    <Map className="w-8 h-8 text-primary mb-4" />
                    <div className="text-3xl font-bold mb-1">12</div>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">States Visited</p>
                  </div>
                  <div className="bg-card border border-border p-6 rounded-2xl">
                    <Award className="w-8 h-8 text-primary mb-4" />
                    <div className="text-3xl font-bold mb-1">5</div>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">UNESCO Sites</p>
                  </div>
                  <div className="bg-card border border-border p-6 rounded-2xl">
                    <Calendar className="w-8 h-8 text-primary mb-4" />
                    <div className="text-3xl font-bold mb-1">3</div>
                    <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Upcoming Trips</p>
                  </div>
                </div>

                <div className="bg-card border border-border p-8 rounded-3xl">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif font-bold">Next Adventure</h2>
                    <Button variant="outline" size="sm" className="rounded-full">View Details</Button>
                  </div>
                  <div className="flex gap-6 items-center">
                    <img src="/images/dest-udaipur.png" alt="Udaipur" className="w-32 h-32 rounded-xl object-cover" />
                    <div>
                      <h3 className="text-2xl font-bold font-serif mb-2">Royal Rajasthan Getaway</h3>
                      <p className="text-muted-foreground mb-2 flex items-center"><Calendar className="w-4 h-4 mr-2" /> Oct 15 - Oct 22, 2023</p>
                      <p className="text-sm font-medium text-primary">Jaipur → Jodhpur → Udaipur</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <h1 className="text-3xl font-serif font-bold mb-8">My Bookings</h1>
                <div className="bg-card border border-border p-6 rounded-2xl flex gap-6 items-center">
                  <img src="/images/hotel-palace.png" alt="Hotel" className="w-24 h-24 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg font-serif">The Oberoi Udaivilas</h3>
                      <span className="bg-green-500/10 text-green-600 px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wider">Confirmed</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">Udaipur, Rajasthan</p>
                    <p className="text-sm">Oct 18 - Oct 20, 2023 • 2 Guests • Premier Room</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'saved' && (
               <div className="space-y-6">
                 <h1 className="text-3xl font-serif font-bold mb-8">Saved Items</h1>
                 <p className="text-muted-foreground">You haven't saved any items yet.</p>
               </div>
            )}

            {activeTab === 'reviews' && (
               <div className="space-y-6">
                 <h1 className="text-3xl font-serif font-bold mb-8">My Reviews</h1>
                 <p className="text-muted-foreground">You haven't written any reviews yet.</p>
               </div>
            )}

            {activeTab === 'settings' && (
               <div className="space-y-6">
                 <h1 className="text-3xl font-serif font-bold mb-8">Account Settings</h1>
                 <p className="text-muted-foreground">Settings configuration goes here.</p>
               </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
