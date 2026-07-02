import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { AppProvider } from "./lib/store";
import { LangProvider } from "./lib/i18n";
import { Layout } from "./components/layout";

// Pages
import Home from "./pages/home";
import Quiz from "./pages/quiz";
import Dashboard from "./pages/dashboard";
import Challenge from "./pages/challenge";
import Unlock from "./pages/unlock";
import Insights from "./pages/insights";
import Banks from "./pages/banks";
import Recap from "./pages/recap";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/quiz" component={Quiz} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/challenge" component={Challenge} />
        <Route path="/unlock" component={Unlock} />
        <Route path="/insights" component={Insights} />
        <Route path="/banks" component={Banks} />
        <Route path="/recap" component={Recap} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <LangProvider>
      <QueryClientProvider client={queryClient}>
        <AppProvider>
          <TooltipProvider>
            <div className="light">
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <Toaster />
            </div>
          </TooltipProvider>
        </AppProvider>
      </QueryClientProvider>
    </LangProvider>
  );
}

export default App;
