import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";

type AuthUser = {
  id: string;
  email: string | null;
  fullName?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (payload: {
    name: string;
    email: string;
    password: string;
    gender?: string;
    personalityAnswers?: Record<string, string>;
  }) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!mounted) return;

      if (error || !data.session?.user) {
        setUser(null);
      } else {
        const u = data.session.user;
        setUser({
          id: u.id,
          email: u.email,
          fullName: (u.user_metadata as any)?.full_name,
        });
      }
      setLoading(false);
    };

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);
      } else {
        const u = session.user;
        setUser({
          id: u.id,
          email: u.email,
          fullName: (u.user_metadata as any)?.full_name,
        });
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error || !data.user) {
      throw error ?? new Error("Unable to sign in");
    }
    setUser({
      id: data.user.id,
      email: data.user.email,
      fullName: (data.user.user_metadata as any)?.full_name,
    });
  };

  const signup = async (payload: {
    name: string;
    email: string;
    password: string;
    gender?: string;
    personalityAnswers?: Record<string, string>;
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          full_name: payload.name,
          gender: payload.gender,
          personality_answers: payload.personalityAnswers ?? null,
        },
      },
    });

    if (error || !data.user) {
      throw error ?? new Error("Unable to sign up");
    }

    setUser({
      id: data.user.id,
      email: data.user.email,
      fullName: (data.user.user_metadata as any)?.full_name,
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

