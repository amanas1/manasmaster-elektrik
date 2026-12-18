import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "./pages/Index";
import ServiceDistrictPage from "./pages/ServiceDistrictPage";
import Services from "./pages/Services";
import Prices from "./pages/Prices";
import Blog from "./pages/Blog";
import BlogPostSafety from "./pages/BlogPostSafety";
import BlogPostLighting from "./pages/BlogPostLighting";
import BlogPostWiring from "./pages/BlogPostWiring";
import BlogPostShield from "./pages/BlogPostShield";
import BlogPostAppliances from "./pages/BlogPostAppliances";
import BlogPostGenerator from "./pages/BlogPostGenerator";
import BlogPostChandelierRepair from "./pages/BlogPostChandelierRepair";
import BlogPostCallElectrician from "./pages/BlogPostCallElectrician";
import BlogPostSmartHome from "./pages/BlogPostSmartHome";
import BlogPostFloorHeating from "./pages/BlogPostFloorHeating";
import BlogPostUps from "./pages/BlogPostUps";
import BlogPostAutomation from "./pages/BlogPostAutomation";
import BlogPostLandscape from "./pages/BlogPostLandscape";
import BlogPostEmergency from "./pages/BlogPostEmergency";
import BlogPostEv from "./pages/BlogPostEv";
import BlogPostPlumbingLeaks from "./pages/BlogPostPlumbingLeaks";
import BlogPostPlumbingWater from "./pages/BlogPostPlumbingWater";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Portfolio from "./pages/Portfolio";
import Reviews from "./pages/Reviews";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import Calculator from "./pages/Calculator";
import Booking from "./pages/Booking";
import FeedbackPage from "./pages/FeedbackPage";
import ServiceMap from "./pages/ServiceMap";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/uslugi/:serviceId/:districtId" element={<ServiceDistrictPage />} />
          <Route path="/elektrik-:districtId-rayon" element={<ServiceDistrictPage />} />
          <Route path="/:serviceId-almaty" element={<ServiceDistrictPage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/safety" element={<BlogPostSafety />} />
          <Route path="/blog/lighting" element={<BlogPostLighting />} />
          <Route path="/blog/wiring" element={<BlogPostWiring />} />
          <Route path="/blog/shield" element={<BlogPostShield />} />
          <Route path="/blog/appliances" element={<BlogPostAppliances />} />
          <Route path="/blog/ustanovka-generatora" element={<BlogPostGenerator />} />
          <Route path="/blog/remont-lustry" element={<BlogPostChandelierRepair />} />
          <Route path="/blog/vyzov-elektrika" element={<BlogPostCallElectrician />} />
          <Route path="/blog/smarthome" element={<BlogPostSmartHome />} />
          <Route path="/blog/floorheating" element={<BlogPostFloorHeating />} />
          <Route path="/blog/ups" element={<BlogPostUps />} />
          <Route path="/blog/automation" element={<BlogPostAutomation />} />
          <Route path="/blog/landscape" element={<BlogPostLandscape />} />
          <Route path="/blog/emergency" element={<BlogPostEmergency />} />
          <Route path="/blog/ev" element={<BlogPostEv />} />
          <Route path="/blog/plumbing-leaks" element={<BlogPostPlumbingLeaks />} />
          <Route path="/blog/plumbing-water" element={<BlogPostPlumbingWater />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/tools/calculator" element={<Calculator />} />
          <Route path="/tools/booking" element={<Booking />} />
          <Route path="/tools/feedback" element={<FeedbackPage />} />
          <Route path="/tools/service-map" element={<ServiceMap />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <FloatingButtons />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
