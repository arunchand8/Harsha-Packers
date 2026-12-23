import { Link } from "react-router-dom";
import MetaTags from "../components/MetaTags";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import ServiceCard from "../components/ServiceCard";
import WhyChooseUs from "../components/WhyChooseUs";
import PackingMaterials from "../components/PackingMaterials";
import ProcessTimeline from "../components/ProcessTimeline";
import TestimonialCarousel from "../components/TestimonialCarousel";
import ContactCTA from "../components/ContactCTA";
import IndiaMapVisual from "../components/IndiaMapVisual";
import ScrollReveal from "../components/ScrollReveal";
import { BUSINESS_CONFIG } from "../config/business";
import { ArrowRight } from "lucide-react";


export default function Home() {
  return (
    <>
      <MetaTags
        title="Harsha Packers and Movers | Packers & Movers in Ongole | House & Bike Transport"
        description="Harsha Packers and Movers provides house, office, shop shifting and bike transport services from Ongole to destinations across India. Contact us for an enquiry."
      />

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trust Strip */}
      <ScrollReveal>
        <TrustStrip />
      </ScrollReveal>

      {/* 3. Services Section */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
              <h2 className="section-h2 mb-3">Our Moving Services</h2>
            </div>
          </ScrollReveal>

          <div className="row g-4">
            {BUSINESS_CONFIG.services.map((service, idx) => (
              <div key={service.id} className="col-12 col-md-6 col-lg-3">
                <ScrollReveal delay={idx * 0.1} className="h-100">
                  <ServiceCard service={service} />
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Harsha Packers and Movers */}
      <ScrollReveal>
        <WhyChooseUs />
      </ScrollReveal>

      {/* 5. Packing Materials We Use */}
      <ScrollReveal>
        <PackingMaterials />
      </ScrollReveal>

      {/* 6. How We Handle Your Move */}
      <ScrollReveal>
        <ProcessTimeline />
      </ScrollReveal>

      {/* 7. All India Service Area Preview */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <ScrollReveal>
                <h2 className="section-h2 mb-3">Moving Services Across India</h2>
                <p className="body-text fs-6 mb-4">
                  Based in Siva Prasad Colony, Ongole, Harsha Packers and Movers provides house shifting, office shifting, shop shifting and bike transport services to destinations across India.
                </p>
                <div className="p-3 bg-white border rounded-3 mb-4">
                  <h3 className="card-h3 fs-6 mb-1 text-navy">Origin Hub: Ongole, Andhra Pradesh</h3>
                  <p className="small text-slate mb-0">
                    Direct pickup from Ongole, Guntur, Vijayawada and surrounding regions to any city across India.
                  </p>
                </div>
                <Link to="/service-areas" className="btn-navy-outline text-decoration-none">
                  <span>VIEW SERVICE AREAS</span>
                  <ArrowRight size={18} />
                </Link>
              </ScrollReveal>
            </div>

            <div className="col-lg-6">
              <ScrollReveal delay={0.2}>
                <IndiaMapVisual />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Customer Testimonials */}
      <ScrollReveal>
        <TestimonialCarousel />
      </ScrollReveal>

      {/* 9. Final CTA Banner */}
      <ScrollReveal>
        <ContactCTA />
      </ScrollReveal>
    </>
  );
}
