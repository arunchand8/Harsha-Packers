import MetaTags from "../components/MetaTags";
import FAQAccordion from "../components/FAQAccordion";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import { Phone } from "lucide-react";


export default function FAQ() {
  return (
    <>
      <MetaTags
        title="Frequently Asked Questions | Harsha Packers and Movers Ongole"
        description="Find clear, honest answers to common questions about house shifting, office shifting, shop shifting, bike transport, and packing materials used by Harsha Packers and Movers."
      />

      {/* Main Content */}
      <section className="section-padding bg-white pt-4 pt-md-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="text-center mb-4 mb-md-5">
                <h1 className="hero-h1 text-primary-navy mb-0" style={{ fontSize: "clamp(30px, 4vw, 44px)" }}>
                  Frequently Asked Questions
                </h1>
              </div>
              <FAQAccordion />

              {/* Extra Help Callout */}
              <div className="bg-off-white p-4 rounded-3 border text-center mt-5">
                <h3 className="card-h3 fs-5 mb-2">Have a question not listed here?</h3>
                <p className="body-text fs-6 mb-4">
                  Call or WhatsApp Harsha Packers and Movers directly for immediate assistance.
                </p>
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  <a href={getPhoneLink()} className="btn-call text-decoration-none">
                    <Phone size={18} />
                    <span>CALL NOW</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Harsha Packers and Movers, I have a question regarding my move.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp text-decoration-none"
                  >
                    <WhatsAppIcon size={18} />
                    <span>WHATSAPP US</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
