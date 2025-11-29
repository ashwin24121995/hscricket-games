import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MatchDetails from "./pages/MatchDetails";
import CreateTeam from "./pages/CreateTeam";
import ContestDetails from "./pages/ContestDetails";
import AboutUs from "./pages/AboutUs";
import HowToPlay from "./pages/HowToPlay";
import FAQ from "./pages/FAQ";
import ContactUs from "./pages/ContactUs";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import FairPlayPolicy from "./pages/FairPlayPolicy";
import ResponsibleGaming from "./pages/ResponsibleGaming";
import SocialCasinoGames from "./pages/SocialCasinoGames";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutUs} />
      <Route path="/how-to-play" component={HowToPlay} />
      <Route path="/faq" component={FAQ} />
      <Route path="/contact" component={ContactUs} />
      <Route path="/terms" component={TermsAndConditions} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/fair-play" component={FairPlayPolicy} />
      <Route path="/responsible-gaming" component={ResponsibleGaming} />
      <Route path="/social-casino-games" component={SocialCasinoGames} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/match/:id" component={MatchDetails} />
      <Route path="/create-team/:matchId" component={CreateTeam} />
      <Route path="/contest/:id" component={ContestDetails} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
