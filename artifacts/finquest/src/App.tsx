import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/components/error-boundary";
import NotFound from "@/pages/not-found";
import { LangProvider } from "./lib/i18n";
import { AuthProvider } from "./lib/auth";
import { ProtectedRoute } from "./lib/protected-route";
import { Layout } from "./components/layout";

// Pages
import Splash from "./pages/home";
import Onboarding from "./pages/quiz";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";
import Challenge from "./pages/challenge";
import Profile from "./pages/profile";
import Streak from "./pages/streak";
import Achievements from "./pages/achievements";
import RewardBox from "./pages/reward-box";
import CalendarPage from "./pages/calendar";
import Habits from "./pages/habits";
import Assistant from "./pages/assistant";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1 },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Splash} />
        <Route path="/quiz" component={Onboarding} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />

        <Route path="/dashboard">
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/challenge">
          <ProtectedRoute>
            <Challenge />
          </ProtectedRoute>
        </Route>
        <Route path="/profile">
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        </Route>
        <Route path="/streak">
          <ProtectedRoute>
            <Streak />
          </ProtectedRoute>
        </Route>
        <Route path="/achievements">
          <ProtectedRoute>
            <Achievements />
          </ProtectedRoute>
        </Route>
        <Route path="/reward-box">
          <ProtectedRoute>
            <RewardBox />
          </ProtectedRoute>
        </Route>
        <Route path="/calendar">
          <ProtectedRoute>
            <CalendarPage />
          </ProtectedRoute>
        </Route>
        <Route path="/habits">
          <ProtectedRoute>
            <Habits />
          </ProtectedRoute>
        </Route>
        <Route path="/assistant">
          <ProtectedRoute>
            <Assistant />
          </ProtectedRoute>
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <LangProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <TooltipProvider>
              <div className="light">
                <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                  <Router />
                </WouterRouter>
                <Toaster />
              </div>
            </TooltipProvider>
          </AuthProvider>
        </QueryClientProvider>
      </LangProvider>
    </ErrorBoundary>
  );
}

export default App;
