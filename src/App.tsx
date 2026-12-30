import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Home from "@/pages/Home";
import Research from "@/pages/Research";
import Publications from "@/pages/Publications";
import People from "@/pages/People";
import News from "@/pages/News";
import Contact from "@/pages/Contact";
import Collaborations from "@/pages/Collaborations";
import PhotoGallery from "@/pages/PhotoGallery";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <main className="flex min-h-screen flex-col pt-20">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/research" component={Research} />
        <Route path="/publications" component={Publications} />
        <Route path="/people" component={People} />
        <Route path="/news" component={News} />
        <Route path="/contact" component={Contact} />
        <Route path="/collaborations" component={Collaborations} />
        <Route path="/gallery" component={PhotoGallery} />
        <Route component={NotFound} />
      </Switch>
    </main>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
          <Navbar />
          <Router />
          <Footer />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
