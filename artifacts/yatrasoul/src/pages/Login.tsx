import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Mail, Lock, ArrowRight, User, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const initialIsLogin = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("tab") !== "register"
    : true;
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { login, register } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        await login(form.email, form.password);
        toast({ title: "Welcome back!", description: "You've signed in successfully." });
      } else {
        if (!form.name.trim()) {
          toast({ title: "Name required", description: "Please enter your full name.", variant: "destructive" });
          setIsLoading(false);
          return;
        }
        await register(form.name, form.email, form.password);
        toast({ title: "Account created!", description: "Welcome to YatraSoul." });
      }
      navigate("/");
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const heroImages = [
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900&q=80",
    "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=900&q=80",
  ];

  return (
    <div className="min-h-[100dvh] flex">
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src={heroImages[isLogin ? 0 : 1]}
          alt="India"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
        <Link href="/">
          <span className="absolute top-8 left-10 text-3xl font-serif font-bold text-white cursor-pointer">
            YatraSoul
          </span>
        </Link>
        <div className="absolute bottom-12 left-10 right-10 text-white">
          <h2 className="text-4xl font-serif font-bold mb-3">
            {isLogin ? "Welcome Back, Traveller" : "Begin Your Journey"}
          </h2>
          <p className="text-lg text-white/80">
            {isLogin
              ? "Sign in to access your saved trips, bookings and personalised recommendations."
              : "Join thousands of travellers discovering the soul of India through curated, luxurious experiences."}
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Link href="/">
              <span className="text-2xl font-serif font-bold text-primary cursor-pointer">YatraSoul</span>
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold font-serif text-foreground mb-2">
              {isLogin ? "Sign In" : "Create Account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => { setIsLogin(!isLogin); setForm({ name: "", email: "", password: "" }); }}
                className="text-primary font-semibold hover:underline"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    className="pl-10 h-12 bg-card"
                    value={form.name}
                    onChange={handleChange}
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  className="pl-10 h-12 bg-card"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                {isLogin && (
                  <button type="button" className="text-sm text-primary hover:underline font-medium">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 pr-10 h-12 bg-card"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {!isLogin && (
                <p className="text-xs text-muted-foreground">At least 6 characters</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? "Sign In" : "Create Account"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/">
              <span className="text-sm text-muted-foreground hover:text-primary cursor-pointer">
                ← Continue without signing in
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
