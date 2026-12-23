import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import WhyChooseUs from "../components/WhyChooseUs";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { BUSINESS_CONFIG, getPhoneLink, getWhatsAppLink } from "../config/business";
import { Phone, Award, CheckCircle2 } from "lucide-react";


export default function About() {
  return (
    <>
      <MetaTags
        title="About Us | Harsha Packers and Movers Ongole"
        description="Based in Siva Prasad Colony, Ongole, Harsha Packers and Movers is a moving business with more than 10 years of experience in house, office, shop shifting and bike transport."
      />

      {/* Main Story & Values */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-5 align-items-center">
            
            <div className="col-lg-6">
              <h2 className="section-h2 mb-3">10+ Years of Moving Industry Knowledge</h2>
              <p className="body-text fs-6 mb-3">
                Harsha Packers and Movers was established in Ongole, Andhra Pradesh. The owner brings over 10 years of hands-on experience in the moving and packing industry.
              </p>
              <p className="body-text fs-6 mb-4">
                We specialize in <strong>house shifting (1 BHK, 2 BHK, 3 BHK)</strong>, <strong>office relocation</strong>, <strong>shop/showroom moving</strong>, and <strong>bike transport across India</strong>.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex align-items-start gap-3">
                  <CheckCircle2 size={20} className="text-warm-yellow flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-navy">Direct Communication:</strong> Speak directly with our owner and moving team via phone or WhatsApp.
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <CheckCircle2 size={20} className="text-warm-yellow flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-navy">All India Relocation:</strong> Intercity and interstate moving services originating from Ongole.
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <CheckCircle2 size={20} className="text-warm-yellow flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-navy">Suitable Packing Materials:</strong> White roll, cardboard boxes, bubble wrap, cardboard sheets, gunny bags, mats, and heavy tape.
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3">
                <a href={getPhoneLink()} className="btn-call text-decoration-none">
                  <Phone size={18} />
                  <span>CALL US DIRECTLY</span>
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-decoration-none"
                >
                  <WhatsAppIcon size={18} />
                  <span>WHATSAPP ENQUIRY</span>
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-off-white p-4 p-md-5 rounded-3 border shadow-sm">
                <div className="d-inline-flex p-3 rounded-circle bg-white mb-3 shadow-sm border">
                  <Award size={36} className="text-navy" />
                </div>
                <h3 className="card-h3 fs-4 mb-3">Factual Business Overview</h3>
                
                <div className="d-flex flex-column gap-3 text-slate">
                  <div className="p-3 bg-white rounded-3 border">
                    <span className="small text-muted d-block uppercase fw-bold">BUSINESS LOCATION</span>
                    <strong className="text-navy fs-6">{BUSINESS_CONFIG.location.fullAddress}</strong>
                  </div>
                  <div className="p-3 bg-white rounded-3 border">
                    <span className="small text-muted d-block uppercase fw-bold">EXPERIENCE</span>
                    <strong className="text-navy fs-6">10+ Years Business & Industry Knowledge</strong>
                  </div>
                  <div className="p-3 bg-white rounded-3 border">
                    <span className="small text-muted d-block uppercase fw-bold">PRIMARY SERVICES</span>
                    <strong className="text-navy fs-6">House Shifting • Office Shifting • Shop Shifting • Bike Transport</strong>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Blocks */}
      <WhyChooseUs />

      <ContactCTA />
    </>
  );
}
