import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import Admin from "@/pages/Admin";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Events from "@/pages/Events";
import News from "@/pages/News";
import NotFound from "@/pages/NotFound";
import Resources from "@/pages/Resources";
import Contribute from "@/pages/Contribute";
import SubmissionReview from "@/pages/SubmissionReview";
import Support from "@/pages/Support";
import WhatWeDo from "@/pages/WhatWeDo";
import MinistryTimeline from "@/pages/MinistryTimeline";
import WhoWeAre from "@/pages/WhoWeAre";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NightMeteorEasterEgg } from "./components/NightMeteorEasterEgg";
import Home from "./pages/Home";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/who-we-are"} component={WhoWeAre} />
      <Route path={"/what-we-do"} component={WhatWeDo} />
      <Route path={"/what-we-do/:ministry"} component={MinistryTimeline} />
      <Route path={"/resources"} component={Resources} />
      <Route path={"/news"} component={News} />
      <Route path={"/support"} component={Support} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/about"} component={WhoWeAre} />
      <Route path={"/events"} component={WhatWeDo} />
      <Route path={"/admin/contribute"} component={Contribute} />
      <Route path={"/admin/submissions"} component={SubmissionReview} />
      <Route path={"/admin"} component={Admin} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="morning"
      >
        <I18nProvider><TooltipProvider><Toaster /><NightMeteorEasterEgg /><Router /></TooltipProvider></I18nProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
