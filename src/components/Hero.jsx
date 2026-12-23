import { Phone, ShieldCheck, MapPin, Award } from "lucide-react";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import AnimatedPackingBox from "./AnimatedPackingBox";
import WhatsAppIcon from "./WhatsAppIcon";


export default function Hero() {
  return (
    <section className="bg-off-white py-5 position-relative overflow-hidden">
      <div className="container py-lg-4">
        <div className="row align-items-center g-4 g-lg-5">
          
          {/* Left Hero Content */}
          <div className="col-lg-7">

            {/* Main Headline */}
            <h1 className="hero-h1 mb-3">
              Moving Your Home? <br className="d-none d-sm-block" />
              We’ll Handle <span className="text-warm-yellow underline-accent">It With Care.</span>
            </h1>

            {/* Supporting Text */}
            <p className="body-text fs-5 mb-4" style={{ maxWidth: '620px' }}>
              House, office, shop shifting and bike transport services from Ongole to destinations across India.
            </p>

            {/* CTA Buttons */}
            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-3 mb-4">
              <a href={getPhoneLink()} className="btn-call justify-content-center text-decoration-none py-3 px-4">
                <Phone size={19} />
                <span>CALL NOW</span>
              </a>
              <a
                href={getWhatsAppLink("Hello Harsha Packers and Movers, I would like to enquire about your moving services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-content-center text-decoration-none py-3 px-4"
              >
                <WhatsAppIcon size={19} />
                <span>WHATSAPP NOW</span>
              </a>
            </div>

            {/* Below CTA Trust Signals */}
            <div className="pt-3 border-top d-flex flex-wrap gap-3 gap-md-4 text-slate">
              <div className="d-flex align-items-center gap-2">
                <Award size={18} className="text-navy flex-shrink-0" />
                <span className="fw-semibold text-navy" style={{ fontSize: '14px' }}>10+ Years Experience</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <MapPin size={18} className="text-navy flex-shrink-0" />
                <span className="fw-semibold text-navy" style={{ fontSize: '14px' }}>All India Service</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <ShieldCheck size={18} className="text-navy flex-shrink-0" />
                <span className="fw-semibold text-navy" style={{ fontSize: '14px' }}>Careful Packing</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual (Animated Packing Box) */}
          <div className="col-lg-5">
            <AnimatedPackingBox />
          </div>

        </div>
      </div>
    </section>
  );
}
