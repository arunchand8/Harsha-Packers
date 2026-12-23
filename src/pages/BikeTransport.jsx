import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import { Phone, Bike, CheckCircle2 } from "lucide-react";


export default function BikeTransport() {
  const bikeFeatures = [
    { title: "Bike Pickup", desc: "Local pickup from your location in Ongole or nearby Andhra Pradesh towns." },
    { title: "Multi-Layer Protective Packing", desc: "Wrapped with bubble wrap, corrugated cardboard sheets, gunny bags, and heavy tape to shield body panels." },
    { title: "Safe Intercity Transportation", desc: "Secure loading onto transit vehicles dedicated for long-distance transport across India." },
    { title: "Delivery Coordination", desc: "Coordinated handoff at the destination address or unloading hub." }
  ];

  return (
    <>
      <MetaTags
        title="Bike Transport Services Across India | Harsha Packers and Movers Ongole"
        description="Reliable two-wheeler and bike transport from Ongole across India. Multi-layer protective wrapping with bubble wrap and cardboard sheets to prevent scratches."
      />

      {/* Bike Transport Steps */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
            <h2 className="section-h2 mb-3">How We Protect Your Bike</h2>
          </div>

          <div className="row g-4">
            {bikeFeatures.map((feat, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-3">
                <div className="bg-white p-4 rounded-3 border h-100 shadow-sm d-flex flex-column justify-content-between">
                  <div>
                    <div className="p-3 bg-light rounded-circle d-inline-block mb-3">
                      <Bike size={28} className="text-navy" />
                    </div>
                    <h3 className="card-h3 fs-5 mb-2">{feat.title}</h3>
                    <p className="body-text mb-0" style={{ fontSize: "14.5px" }}>
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Used for Bike Packing */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="section-h2 mb-3">Multi-Layer Bike Protection</h2>
              <div className="d-flex flex-column gap-3 mb-4">
                {[
                  "Layer 1: White Roll / Foam sheet wrapping on painted panels",
                  "Layer 2: High-density Bubble Wrap around headlights & mirrors",
                  "Layer 3: Corrugated Cardboard Sheets on side panels",
                  "Layer 4: Outer Gunny Bag fabric & industrial sealing tape"
                ].map((material, idx) => (
                  <div key={idx} className="d-flex align-items-center gap-3">
                    <CheckCircle2 size={20} className="text-warm-yellow flex-shrink-0" />
                    <span className="fw-semibold text-navy" style={{ fontSize: "15px" }}>{material}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-primary-navy text-white p-4 p-md-5 rounded-3 shadow">
                <h3 className="card-h3 text-white fs-4 mb-3">Moving Your Two-Wheeler?</h3>
                <p className="body-text text-light mb-4" style={{ opacity: 0.9 }}>
                  Call or WhatsApp Harsha Packers and Movers with your bike model, pickup point, and destination city to get a quotation.
                </p>
                <div className="d-flex flex-column gap-2">
                  <a href={getPhoneLink()} className="btn-primary-yellow justify-content-center text-decoration-none">
                    <Phone size={18} />
                    <span>CALL FOR BIKE QUOTATION</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Harsha Packers and Movers, I need an enquiry for bike transport.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp justify-content-center text-decoration-none"
                  >
                    <WhatsAppIcon size={18} />
                    <span>WHATSAPP BIKE ENQUIRY</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
