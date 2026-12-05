import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Cookies from "./pages/Cookies";
import Guidelines from "./pages/Guidelines";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Roadmap from "./pages/Roadmap";
import Nexus from "./pages/Nexus";
import RuneDuel from "./pages/RuneDuel";
import { useTranslation } from "react-i18next";
import "./editorial.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";


const ScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timeout = setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [location]);

  return null;
};

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return null;
};

const metaTitles: Record<string, string> = { "/": "DraQu: Elemental Awakening", "/nexus": "Nexus", "/runeduel": "RuneDuel", "/roadmap": "roadmapPageTitle", "/faq": "faqPageTitle", "/contact": "contactUs", "/privacy": "privacyPolicy", "/terms": "termsOfService", "/cookies": "cookiesPolicy", "/guidelines": "communityGuidelines" };
const CurrentPage = () => {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const key = metaTitles[path];
    document.title = path === "/" ? metaTitles["/"] : `${key ? t(key) : "404"} | DraQu`;
    document.documentElement.lang = i18n.resolvedLanguage || "en";
    document.documentElement.dir = i18n.dir();
  }, [pathname, t, i18n, i18n.resolvedLanguage]);
  return null;
};

const ShellLayout = () => (
  <div className="min-h-screen bg-background">
    <CurrentPage />
    <Navigation />
    <div>
      <Outlet />
    </div>
    <Footer />
  </div>
);

const baseName = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

const App = () => (
  <BrowserRouter basename={baseName || "/"}>
      <ScrollToTop />
      <ScrollToHash />
      <Routes>
        <Route element={<ShellLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/nexus" element={<Nexus />} />
          <Route path="/runeduel" element={<RuneDuel />} />
          <Route path="/roadmap" element={<Roadmap />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  </BrowserRouter>
);

export default App;
