import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Destinations from "@/pages/Destinations";
import DestinationDetail from "@/pages/DestinationDetail";
import Hotels from "@/pages/Hotels";
import HotelDetail from "@/pages/HotelDetail";
import Itineraries from "@/pages/Itineraries";
import ItineraryDetail from "@/pages/ItineraryDetail";
import Experiences from "@/pages/Experiences";
import BudgetCalculator from "@/pages/BudgetCalculator";
import TripPlanner from "@/pages/TripPlanner";
import Account from "@/pages/Account";
import Login from "@/pages/Login";
import Weather from "@/pages/Weather";
import Deals from "@/pages/Deals";
import Compare from "@/pages/Compare";
import Blog from "@/pages/Blog";
import BlogArticle from "@/pages/BlogArticle";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const queryClient = new QueryClient();

// A wrapper for pages that need Navbar and Footer
function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/auth/login" component={Login} />
      
      <Route>
        <MainLayout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/destinations" component={Destinations} />
            <Route path="/destinations/:slug" component={DestinationDetail} />
            <Route path="/hotels" component={Hotels} />
            <Route path="/hotels/:slug" component={HotelDetail} />
            <Route path="/itineraries" component={Itineraries} />
            <Route path="/itineraries/:slug" component={ItineraryDetail} />
            <Route path="/experiences" component={Experiences} />
            <Route path="/budget-calculator" component={BudgetCalculator} />
            <Route path="/plan" component={TripPlanner} />
            <Route path="/account" component={Account} />
            <Route path="/weather" component={Weather} />
            <Route path="/deals" component={Deals} />
            <Route path="/compare" component={Compare} />
            <Route path="/blog" component={Blog} />
            <Route path="/blog/:slug" component={BlogArticle} />
            <Route component={NotFound} />
          </Switch>
        </MainLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
