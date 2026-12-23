import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import IndiaMapVisual from "../components/IndiaMapVisual";
import { MapPin, Navigation } from "lucide-react";


export default function ServiceAreas() {
  return (
    <>
      <MetaTags
        title="Service Areas | Harsha Packers and Movers Ongole to All India"
        description="Harsha Packers and Movers provides house shifting, office shifting, shop shifting and bike transport services from Ongole, Andhra Pradesh to destinations across India."
      />

      {/* Map & Location Hub */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="section-h2 mb-3">Based in Ongole, Serving All India</h2>
              <div className="bg-white p-4 rounded-3 border shadow-sm mb-4">
                <div className="d-flex align-items-start gap-3">
                  <MapPin size={24} className="text-navy flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="card-h3 fs-6 mb-1">Office Location</h3>
                    <p className="body-text small mb-0">Siva Prasad Colony, Ongole, Andhra Pradesh, India</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-3 border shadow-sm">
                <div className="d-flex align-items-start gap-3">
                  <Navigation size={24} className="text-navy flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="card-h3 fs-6 mb-1">Intercity Routes</h3>
                    <p className="body-text small mb-0">
                      Regular moving routes from Ongole to Hyderabad, Chennai, Bengaluru, Vijayawada, Visakhapatnam, Mumbai, Delhi/NCR, Kolkata, and towns across India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <IndiaMapVisual />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
