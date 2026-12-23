import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import { Phone, Store, CheckCircle2 } from "lucide-react";


export default function ShopShifting() {
  const shopTypes = [
    { title: "Retail Shops", desc: "Packing and transporting stock boxes, clothing racks, shelving units, and store counters." },
    { title: "Showrooms", desc: "Careful movement of display cases, mannequins, glass counters, and product inventory." },
    { title: "Commercial Outlets", desc: "Relocation support for commercial outlets, food service counters, and small business setups." }
  ];

  return (
    <>
      <MetaTags
        title="Shop & Showroom Shifting Services | Harsha Packers and Movers Ongole"
        description="Relocation support for shops, retail showrooms, and commercial establishments from Ongole to across India. Contact Harsha Packers and Movers for shop shifting enquiries."
      />

      {/* Shop Categories */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
            <h2 className="section-h2 mb-3">Shops & Showrooms We Assist</h2>
          </div>

          <div className="row g-4">
            {shopTypes.map((type, idx) => (
              <div key={idx} className="col-12 col-md-4">
                <div className="bg-white p-4 rounded-3 border h-100 shadow-sm text-center">
                  <div className="p-3 bg-light rounded-circle d-inline-block mb-3">
                    <Store size={30} className="text-navy" />
                  </div>
                  <h3 className="card-h3 fs-5 mb-2">{type.title}</h3>
                  <p className="body-text mb-0" style={{ fontSize: "14.5px" }}>
                    {type.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials & Method */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="section-h2 mb-3">Protecting Shop Merchandise</h2>
              <div className="d-flex flex-column gap-3">
                {[
                  "Protection for glass display shelves & counters",
                  "Corrugated sheet wrapping for wooden fixtures",
                  "Heavy-duty cardboard boxes & gunny bags for stock",
                  "Direct transport from Ongole to destination town"
                ].map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center gap-3">
                    <CheckCircle2 size={20} className="text-warm-yellow flex-shrink-0" />
                    <span className="fw-semibold text-navy" style={{ fontSize: "15px" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-off-white p-4 p-md-5 rounded-3 border shadow-sm">
                <h3 className="card-h3 fs-4 mb-3">Discuss Your Shop Shifting</h3>
                <p className="body-text mb-4" style={{ fontSize: "15px" }}>
                  Share shop location, destination city, and approximate quantity of items to receive an honest quotation directly from Harsha Packers and Movers.
                </p>
                <div className="d-flex flex-column gap-2">
                  <a href={getPhoneLink()} className="btn-call justify-content-center text-decoration-none">
                    <Phone size={18} />
                    <span>CALL NOW</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Harsha Packers and Movers, I need an enquiry for shop shifting.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp justify-content-center text-decoration-none"
                  >
                    <WhatsAppIcon size={18} />
                    <span>WHATSAPP SHOP SHIFTING</span>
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
