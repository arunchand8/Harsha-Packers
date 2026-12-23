import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Phone, Menu, X, Package } from "lucide-react";
import { BUSINESS_CONFIG, getPhoneLink, getWhatsAppLink } from "../config/business";


import logoImg from "../assets/logo.webp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Packing Process", path: "/packing-process" },
    { label: "Service Areas", path: "/service-areas" },
    { label: "FAQ", path: "/faq" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <header className={`sticky-header py-3 ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          
          {/* Logo */}
          <Link to="/" className="d-flex align-items-center text-decoration-none" onClick={closeMobileMenu}>
            <img
              src={logoImg}
              alt="Harsha Packers and Movers Logo"
              style={{ maxHeight: "50px", width: "auto", objectFit: "contain" }}
              className="rounded-2"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="d-none d-xl-flex align-items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link-custom ${isActive ? "active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="d-none d-xl-flex align-items-center gap-2">
            <a href={getPhoneLink()} className="btn-call text-decoration-none">
              <Phone size={17} />
              <span>CALL NOW</span>
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-decoration-none"
            >
              <WhatsAppIcon size={17} />
              <span>WHATSAPP</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="d-xl-none border-0 bg-transparent p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="d-xl-none mt-3 pt-3 border-top border-light">
            <nav className="d-flex flex-column gap-2 mb-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-link-custom py-2 px-3 fs-6 ${isActive ? "active" : ""}`
                  }
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="d-flex flex-column gap-2 pb-2">
              <a href={getPhoneLink()} className="btn-call justify-content-center w-100">
                <Phone size={18} />
                <span>CALL NOW</span>
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-content-center w-100"
              >
                <WhatsAppIcon size={18} />
                <span>WHATSAPP NOW</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
