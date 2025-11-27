import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/login";
import SignupPage from "./pages/auth/signup";
import LandingPage from "./pages/landing/index";
import PricingPage from "./pages/pricing/index";
import Discover from "./pages/Discover";
import Question1 from "./pages/test/question1";
import Question2 from "./pages/test/question2";
import Question3 from "./pages/test/question3";
import Question4 from "./pages/test/question4";
import Question5 from "./pages/test/question5";
import Question6 from "./pages/test/question6";
import Question7 from "./pages/test/question7";
import SubmitPage from "./pages/test/submit";
import DashboardHome from "./pages/dashboard";
import MatchesPage from "./pages/dashboard/matches";
import MessagesPage from "./pages/dashboard/messages";
import ProfilePage from "./pages/dashboard/profile";
import SettingsPage from "./pages/dashboard/settings";
import NotFound from "./pages/NotFound";
import { TestProvider } from "./context/TestContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { MatchNotificationProvider } from "./components/MatchNotificationProvider";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <MatchNotificationProvider>
              <TestProvider>
                <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/signup" element={<SignupPage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route
              path="/discover"
              element={
                <ProtectedRoute>
                  <Discover />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question1"
              element={
                <ProtectedRoute>
                  <Question1 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question2"
              element={
                <ProtectedRoute>
                  <Question2 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question3"
              element={
                <ProtectedRoute>
                  <Question3 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question4"
              element={
                <ProtectedRoute>
                  <Question4 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question5"
              element={
                <ProtectedRoute>
                  <Question5 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question6"
              element={
                <ProtectedRoute>
                  <Question6 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/question7"
              element={
                <ProtectedRoute>
                  <Question7 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/test/submit"
              element={
                <ProtectedRoute>
                  <SubmitPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardHome />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/dating"
              element={
                <ProtectedRoute>
                  <Discover />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/matches"
              element={
                <ProtectedRoute>
                  <MatchesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/messages"
              element={
                <ProtectedRoute>
                  <MessagesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
          <Route path="*" element={<NotFound />} />
                </Routes>
              </TestProvider>
            </MatchNotificationProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
