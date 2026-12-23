import { Link } from "react-router-dom";
import { Package, Phone, MapPin } from "lucide-react";
import { BUSINESS_CONFIG, getPhoneLink, getWhatsAppLink } from "../config/business";


import logoImg from "../assets/logo.webp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-primary-navy text-white pt-5 pb-4 border-top border-secondary">
      <div className="container py-3">
        <div className="row g-4 justify-content-between">
          
          {/* Col 1: Business Overview */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex align-items-center mb-3">
              <img
                src={logoImg}
                alt="Harsha Packers and Movers Logo"
                style={{ maxHeight: "50px", width: "auto", objectFit: "contain" }}
                className="rounded-2"
              />
            </div>

            <p className="small text-slate mb-3" style={{ color: "#94A3B8", lineHeight: "1.65" }}>
              House, office, shop shifting and bike transport services from Ongole to destinations across India.
            </p>

            <div className="d-flex align-items-start gap-2 small text-slate" style={{ color: "#94A3B8" }}>
              <MapPin size={18} className="text-warm-yellow flex-shrink-0 mt-1" />
              <span>{BUSINESS_CONFIG.location.fullAddress}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="col-6 col-md-3 col-lg-2">
            <h4 className="h6 text-uppercase fw-bold text-warm-yellow mb-3" style={{ letterSpacing: "1px" }}>
              Quick Links
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/packing-process" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Packing Process
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Moving Services */}
          <div className="col-6 col-md-3 col-lg-3">
            <h4 className="h6 text-uppercase fw-bold text-warm-yellow mb-3" style={{ letterSpacing: "1px" }}>
              Our Services
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/house-shifting" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  House Shifting (1, 2, 3 BHK)
                </Link>
              </li>
              <li>
                <Link to="/office-shifting" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Office Relocation
                </Link>
              </li>
              <li>
                <Link to="/shop-shifting" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Shop & Showroom Moving
                </Link>
              </li>
              <li>
                <Link to="/bike-transport" className="text-decoration-none text-light opacity-75 hover-opacity-100">
                  Bike Transport Across India
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="h6 text-uppercase fw-bold text-warm-yellow mb-3" style={{ letterSpacing: "1px" }}>
              Direct Enquiries
            </h4>
            <div className="d-flex flex-column gap-2 mb-3">
              <a
                href={getPhoneLink()}
                className="btn btn-sm btn-outline-light text-start d-flex align-items-center gap-2 py-2 px-3 fw-semibold"
              >
                <Phone size={16} className="text-warm-yellow" />
                <span>Call: {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-success text-start d-flex align-items-center gap-2 py-2 px-3 fw-semibold"
                style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Strip */}
        <div className="pt-4 mt-4 border-top border-secondary text-center small text-slate d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2" style={{ color: "#94A3B8" }}>
          <div>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights reserved.
          </div>
          <div>
            Siva Prasad Colony, Ongole, Andhra Pradesh, India
          </div>
        </div>

      </div>
    </footer>
  );
}
