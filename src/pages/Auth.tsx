import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const LOGO_MARK = "/Minglers.jpg";

const Auth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeView, setActiveView] = useState<"login" | "signup">("login");
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Redirect if already logged in
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/home");
      }
    };
    checkUser();
  }, [navigate]);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast({
        title: "Error signing in",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Welcome back!",
        description: "Successfully signed in.",
      });
      navigate("/home");
    }
    
    setIsLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("register-email") as string;
    const password = formData.get("register-password") as string;
    const firstName = (formData.get("first-name") as string) ?? "";
    const lastName = (formData.get("last-name") as string) ?? "";
    const name = `${firstName} ${lastName}`.trim();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: {
          full_name: name,
        }
      }
    });

    if (error) {
      toast({
        title: "Error creating account",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Account created!",
        description: "Please check your email to verify your account.",
      });
      navigate("/home");
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-midnight text-cream relative overflow-hidden selection:bg-gold selection:text-midnight font-sans text-sm">
      <main className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-4xl flex flex-col items-center gap-10 animate-fade-in">
          <div className="w-full">
            <img
              src={LOGO_MARK}
              alt="CJ's Minglers full logo"
              className="w-full max-w-4xl mx-auto drop-shadow-[0_35px_120px_rgba(0,0,0,0.9)]"
            />
            </div>
          <div className="w-full max-w-xl">
            <div className="bg-charcoal border border-onyx-border rounded-[32px] p-8 shadow-2xl shadow-black/40 relative overflow-hidden">
              <div className="absolute inset-0 bg-subtle-glow opacity-30 pointer-events-none" />
              <div className="relative z-10">
                {activeView === "login" ? (
                  <>
                    <h2 className="text-xl text-white font-medium mb-6 text-center font-serif">Member Sign In</h2>
                <form onSubmit={handleSignIn} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Email</label>
                        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-3 input-focus-ring transition-colors">
                          <Mail className="w-4 h-4 text-white/40 mr-3" />
                          <input
                            type="email"
                      name="email"
                            placeholder="member@elite.com"
                      required
                            className="bg-transparent w-full text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Password</label>
                        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-3 input-focus-ring transition-colors">
                          <Lock className="w-4 h-4 text-white/40 mr-3" />
                          <input
                            type="password"
                      name="password"
                      placeholder="••••••••"
                      required
                            className="bg-transparent w-full text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                      </div>

                      <button
                    type="submit"
                        className="w-full bg-gold-gradient text-midnight font-semibold py-3.5 rounded-xl mt-4 hover:opacity-95 transition-opacity shadow-lg shadow-gold/20 text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                    disabled={isLoading}
                  >
                        {isLoading ? "Verifying credentials..." : "Enter Lounge"}
                      </button>
                </form>
                    <div className="mt-8 text-center space-y-4">
                      <button className="text-xs text-gold font-medium hover:underline">
                        Forgot password?
                      </button>
                      <div>
                        <button
                          onClick={() => setActiveView("signup")}
                          className="text-xs text-gold font-medium hover:underline"
                        >
                          Apply for Access
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-xl text-white font-medium mb-6 text-center font-serif">Apply for Membership</h2>
                <form onSubmit={handleSignUp} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">First Name</label>
                          <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-3 input-focus-ring transition-colors">
                            <User className="w-4 h-4 text-white/40 mr-3" />
                            <input
                              type="text"
                              name="first-name"
                              placeholder="Charles"
                              required
                              className="bg-transparent w-full text-sm text-white placeholder-white/30 focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Last Name</label>
                          <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-3 input-focus-ring transition-colors">
                            <User className="w-4 h-4 text-white/40 mr-3" />
                            <input
                      type="text"
                              name="last-name"
                              placeholder="James"
                      required
                              className="bg-transparent w-full text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Email</label>
                        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-3 input-focus-ring transition-colors">
                          <Mail className="w-4 h-4 text-white/40 mr-3" />
                          <input
                            type="email"
                      name="register-email"
                      placeholder="you@example.com"
                      required
                            className="bg-transparent w-full text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Create Password</label>
                        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-3 input-focus-ring transition-colors">
                          <Lock className="w-4 h-4 text-white/40 mr-3" />
                          <input
                            type="password"
                      name="register-password"
                      placeholder="••••••••"
                      required
                      minLength={6}
                            className="bg-transparent w-full text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                      </div>

                      <button
                    type="submit"
                        className="w-full bg-gold-gradient text-midnight font-semibold py-3.5 rounded-xl mt-4 hover:opacity-95 transition-opacity shadow-lg shadow-gold/20 text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                    disabled={isLoading}
                  >
                        {isLoading ? "Submitting..." : "Submit Application"}
                      </button>
                </form>
                    <div className="mt-8 text-center">
                      <button
                        onClick={() => setActiveView("login")}
                        className="text-xs text-gold font-medium hover:underline"
                      >
                        Already a member? Sign In
              </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Auth;
