import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCallButton from "./components/FloatingCallButton";
import ScrollToTop from "./components/ScrollToTop";

// Lazy load route pages for optimal code splitting & fast initial page load
const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const HouseShifting = lazy(() => import("./pages/HouseShifting"));
const OfficeShifting = lazy(() => import("./pages/OfficeShifting"));
const ShopShifting = lazy(() => import("./pages/ShopShifting"));
const BikeTransport = lazy(() => import("./pages/BikeTransport"));
const PackingProcess = lazy(() => import("./pages/PackingProcess"));
const ServiceAreas = lazy(() => import("./pages/ServiceAreas"));
const About = lazy(() => import("./pages/About"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));

// Page transition loading fallback spinner
const PageLoader = () => (
  <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: "50vh" }}>
    <div className="spinner-border text-navy" role="status" style={{ width: "2.5rem", height: "2.5rem" }}>
      <span className="visually-hidden">Loading page...</span>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      <ScrollToTop />
      <Header />
      <main className="flex-grow-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/house-shifting" element={<HouseShifting />} />
            <Route path="/office-shifting" element={<OfficeShifting />} />
            <Route path="/shop-shifting" element={<ShopShifting />} />
            <Route path="/bike-transport" element={<BikeTransport />} />
            <Route path="/packing-process" element={<PackingProcess />} />
            <Route path="/service-areas" element={<ServiceAreas />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}
