import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import DaktentVsHotel from "./pages/DaktentVsHotel.tsx";
import DaktentVsCamper from "./pages/DaktentVsCamper.tsx";
import PeterPenthouse from "./pages/PeterPenthouse.tsx";
import DaktentHurenOfKopen from "./pages/DaktentHurenOfKopen.tsx";
import TweedehandsDaktent from "./pages/TweedehandsDaktent.tsx";
import DaktentOpAanhanger from "./pages/DaktentOpAanhanger.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/daktent-vs-hotel" element={<DaktentVsHotel />} />
          <Route path="/daktent-vs-camper" element={<DaktentVsCamper />} />
          <Route path="/peter-penthouse-daktent" element={<PeterPenthouse />} />
          <Route path="/daktent-huren-of-kopen" element={<DaktentHurenOfKopen />} />
          <Route path="/tweedehands-daktent" element={<TweedehandsDaktent />} />
          <Route path="/daktent-op-aanhanger" element={<DaktentOpAanhanger />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
