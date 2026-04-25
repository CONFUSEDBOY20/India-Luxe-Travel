import { useState } from "react";
import { Link } from "wouter";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-[100dvh] flex">
      {/* Image Side */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img 
          src="/images/hero-1.png" 
          alt="Login Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-12 left-12 text-white max-w-lg">
          <h2 className="text-4xl font-serif font-bold mb-4">Begin Your Journey</h2>
          <p className="text-lg text-white/80">Join thousands of travelers discovering the soul of India through curated, luxurious experiences.</p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <Link href="/">
              <span className="text-3xl font-serif font-bold text-primary cursor-pointer inline-block mb-8">
                YatraSoul
              </span>
            </Link>
            <h1 className="text-3xl font-bold font-serif text-foreground mb-2">
              {isLogin ? "Welcome Back" : "Create an Account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin ? "Sign in to access your saved trips and bookings." : "Sign up to start planning your perfect India trip."}
            </p>
          </div>

          <div className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input type="text" placeholder="e.g. Kabir Singh" className="h-12 bg-card" />
              </div>
            )}
            <div className="space-y-2">
              <Label>Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <Input type="email" placeholder="name@example.com" className="pl-10 h-12 bg-card" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Password</Label>
                {isLogin && <a href="#" className="text-sm text-primary hover:underline font-medium">Forgot password?</a>}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <Input type="password" placeholder="••••••••" className="pl-10 h-12 bg-card" />
              </div>
            </div>

            <Button className="w-full h-12 text-lg rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 mt-4">
              {isLogin ? "Sign In" : "Sign Up"} <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button 
                onClick={() => setIsLogin(!isLogin)} 
                className="text-primary font-bold hover:underline"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
