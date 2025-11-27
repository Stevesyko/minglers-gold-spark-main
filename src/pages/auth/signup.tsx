import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { BrandCard } from "@/components/ui/brand-card";
import { BrandButton } from "@/components/ui/brand-button";
import { SiteLayout } from "@/components/layout/site-layout";
import { useAuth } from "@/context/AuthContext";
import { useTest } from "@/context/TestContext";
import { supabase } from "@/integrations/supabase/client";

const LOGO_MARK = "/Minglers.jpg";

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const { answers } = useTest();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const data = new FormData(e.currentTarget);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const password = data.get("password") as string;
    const genderAnswer = answers["q1"];

    try {
      await signup({
        name,
        email,
        password,
        gender: genderAnswer,
        personalityAnswers: answers,
      });
      navigate("/test/question1");
    } catch (err) {
      console.error(err);
      alert("Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogle = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) {
        throw error;
      }
    } catch (err) {
      console.error(err);
      const message =
        err instanceof Error ? err.message : "Unexpected error. Please try again.";
      const hint = message.includes("provider is not enabled")
        ? "Google sign-up is currently disabled in Supabase. Enable the Google provider under Authentication → Providers, then retry."
        : message;
      alert(`Google sign-up failed: ${hint}`);
      setIsLoading(false);
    }
  };

  return (
    <SiteLayout withNav={false}>
      <div className="relative min-h-screen bg-black overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <img
            src={LOGO_MARK}
            alt=""
            className="w-[900px] max-w-[95vw] opacity-10 blur-[1px]"
          />
        </div>
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
          <div className="max-w-md w-full space-y-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <img
                src={LOGO_MARK}
                alt="CJ's Minglers"
                className="w-48 drop-shadow-[0_25px_80px_rgba(0,0,0,0.8)]"
              />
            </div>
            <div>
              <p className="text-xs tracking-[0.5em] text-gold uppercase">
                Step into the lounge
              </p>
              <h1 className="text-3xl font-serif mt-3">Create your account</h1>
              <p className="text-white/70 mt-2">
                Begin the compatibility assessment to unlock curated matches.
              </p>
            </div>
            <BrandCard>
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Jordan Miles"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Create a secure password"
                    required
                    minLength={8}
                  />
                </div>
                <BrandButton isFullWidth disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Start Personality Test"}
                </BrandButton>
              </form>
              <div className="mt-4">
                <BrandButton
                  type="button"
                  variant="outline"
                  isFullWidth
                  disabled={isLoading}
                  onClick={handleGoogle}
                >
                  Continue with Google
                </BrandButton>
              </div>
              <p className="text-sm text-white/60 mt-4 text-center">
                Already a member?{" "}
                <Link to="/auth/login" className="text-gold hover:underline">
                  Sign in
                </Link>
              </p>
            </BrandCard>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

export default SignupPage;

