import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import { Phone, Building2, CheckCircle2, Monitor, FileText, Briefcase } from "lucide-react";


export default function OfficeShifting() {
  const officeItems = [
    { icon: <Building2 size={24} className="text-navy" />, title: "Office Furniture", desc: "Executive desks, conference tables, ergonomic chairs, and storage cabinets." },
    { icon: <Monitor size={24} className="text-navy" />, title: "IT & Computers", desc: "Desktop monitors, CPUs, printers, copiers, and electronic peripherals." },
    { icon: <FileText size={24} className="text-navy" />, title: "Files & Documents", desc: "Archival record boxes, paper files, files folders, and office stationery." },
    { icon: <Briefcase size={24} className="text-navy" />, title: "Commercial Equipment", desc: "Breakroom appliances, display boards, and commercial office supplies." }
  ];

  return (
    <>
      <MetaTags
        title="Office Shifting Services | Harsha Packers and Movers Ongole"
        description="Organized office relocation services from Ongole across India. We pack office furniture, equipment, computers, and files systematically."
      />

      {/* Office Items Handled */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
            <h2 className="section-h2 mb-3">Office Assets We Relocate</h2>
          </div>

          <div className="row g-4">
            {officeItems.map((item, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-3">
                <div className="bg-white p-4 rounded-3 border h-100 shadow-sm">
                  <div className="p-3 bg-light rounded-3 d-inline-block mb-3">
                    {item.icon}
                  </div>
                  <h3 className="card-h3 fs-5 mb-2">{item.title}</h3>
                  <p className="body-text mb-0" style={{ fontSize: "14.5px" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Process Steps */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="section-h2 mb-3">Organized Office Moving</h2>
              <div className="d-flex flex-column gap-3">
                {[
                  "Systematic packing of desks, chairs & workstations",
                  "Bubble wrapping of computer screens & electronics",
                  "Document & file box labeling",
                  "Safe loading, transit & unloading at new venue"
                ].map((point, idx) => (
                  <div key={idx} className="d-flex align-items-center gap-3">
                    <CheckCircle2 size={20} className="text-warm-yellow flex-shrink-0" />
                    <span className="fw-semibold text-navy" style={{ fontSize: "15px" }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-primary-navy text-white p-4 p-md-5 rounded-3 shadow">
                <h3 className="card-h3 text-white fs-4 mb-3">Plan Your Office Relocation</h3>
                <p className="body-text text-light mb-4" style={{ opacity: 0.9 }}>
                  Contact Harsha Packers and Movers directly to discuss schedule, timeline, and office volume.
                </p>
                <div className="d-flex flex-column gap-2">
                  <a href={getPhoneLink()} className="btn-primary-yellow justify-content-center text-decoration-none">
                    <Phone size={18} />
                    <span>CALL FOR QUOTATION</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Harsha Packers and Movers, I need an enquiry for office shifting.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp justify-content-center text-decoration-none"
                  >
                    <WhatsAppIcon size={18} />
                    <span>WHATSAPP ENQUIRY</span>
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
