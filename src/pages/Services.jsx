import { Link } from "react-router-dom";
import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import ServiceCard from "../components/ServiceCard";
import WhatsAppIcon from "../components/WhatsAppIcon";
import ScrollReveal from "../components/ScrollReveal";
import { BUSINESS_CONFIG, getWhatsAppLink } from "../config/business";
import { CheckCircle2, ArrowRight } from "lucide-react";


export default function Services() {
  return (
    <>
      <MetaTags
        title="Moving Services | Harsha Packers and Movers Ongole"
        description="Explore house shifting, office shifting, shop shifting and bike transport services offered by Harsha Packers and Movers from Ongole to destinations across India."
      />

      {/* Main Services Grid */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="row g-4 mb-5">
            {BUSINESS_CONFIG.services.map((service, idx) => (
              <div key={service.id} className="col-12 col-md-6 col-lg-3">
                <ScrollReveal delay={idx * 0.1} className="h-100">
                  <ServiceCard service={service} />
                </ScrollReveal>
              </div>
            ))}
          </div>

          {/* Deep Dive Details per Service */}
          <div className="d-flex flex-column gap-5 mt-5">
            
            {/* House Shifting */}
            <ScrollReveal>
              <div className="bg-white p-4 p-md-5 rounded-3 border shadow-sm" id="house-shifting">
              <div className="row g-4 align-items-center">
                <div className="col-lg-7">
                  <h2 className="section-h2 fs-3 mb-3">House Shifting Services</h2>
                  <p className="body-text mb-4">
                    From 1 BHK apartments to full family homes, Harsha Packers and Movers assists families in moving belongings with multi-layer packing, careful handling, and safe transport across India.
                  </p>
                  <ul className="list-unstyled d-flex flex-wrap gap-3 mb-4">
                    {["1 BHK Shifting", "2 BHK Shifting", "3 BHK Shifting", "Full Household Moving", "Bubble Wrapping & Boxing"].map((item, idx) => (
                      <li key={idx} className="d-flex align-items-center gap-2 small fw-semibold text-navy">
                        <CheckCircle2 size={16} className="text-warm-yellow" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="d-flex flex-wrap gap-2">
                    <Link to="/house-shifting" className="btn-navy-outline text-decoration-none">
                      <span>Full House Shifting Details</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="bg-off-white p-4 rounded-3 border text-center">
                    <h3 className="card-h3 fs-6 mb-2">Need House Shifting?</h3>
                    <p className="small text-slate mb-3">Get a direct quotation based on your move requirements.</p>
                    <a href={getWhatsAppLink("Hello Harsha Packers and Movers, I need a quotation for house shifting.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-100 justify-content-center">
                      <WhatsAppIcon size={16} />
                      <span>WhatsApp House Shifting</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            </ScrollReveal>

            {/* Office Shifting */}
            <ScrollReveal>
              <div className="bg-white p-4 p-md-5 rounded-3 border shadow-sm" id="office-shifting">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-7">
                    <h2 className="section-h2 fs-3 mb-3">Office Shifting Services</h2>
                    <p className="body-text mb-4">
                      Relocate office furniture, computers, IT systems, files, and equipment systematically to reduce operational downtime during your corporate move.
                    </p>
                    <ul className="list-unstyled d-flex flex-wrap gap-3 mb-4">
                      {["Office Furniture", "IT Systems & Electronics", "Files & Document Storage", "Desks & Workstations"].map((item, idx) => (
                        <li key={idx} className="d-flex align-items-center gap-2 small fw-semibold text-navy">
                          <CheckCircle2 size={16} className="text-warm-yellow" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/office-shifting" className="btn-navy-outline text-decoration-none">
                      <span>Full Office Shifting Details</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="col-lg-5">
                    <div className="bg-off-white p-4 rounded-3 border text-center">
                      <h3 className="card-h3 fs-6 mb-2">Need Office Shifting?</h3>
                      <p className="small text-slate mb-3">Discuss your business move schedule with us.</p>
                      <a href={getWhatsAppLink("Hello Harsha Packers and Movers, I need an enquiry for office shifting.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-100 justify-content-center">
                        <WhatsAppIcon size={16} />
                        <span>WhatsApp Office Shifting</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Shop Shifting */}
            <ScrollReveal>
              <div className="bg-white p-4 p-md-5 rounded-3 border shadow-sm" id="shop-shifting">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-7">
                    <h2 className="section-h2 fs-3 mb-3">Shop Shifting Services</h2>
                    <p className="body-text mb-4">
                      Shifting support for retail shops, showrooms, counters, and commercial establishments. We carefully pack merchandise boxes, racks, and store fixtures.
                    </p>
                    <ul className="list-unstyled d-flex flex-wrap gap-3 mb-4">
                      {["Retail Stores", "Showroom Relocation", "Commercial Counters", "Inventory Goods"].map((item, idx) => (
                        <li key={idx} className="d-flex align-items-center gap-2 small fw-semibold text-navy">
                          <CheckCircle2 size={16} className="text-warm-yellow" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/shop-shifting" className="btn-navy-outline text-decoration-none">
                      <span>Full Shop Shifting Details</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="col-lg-5">
                    <div className="bg-off-white p-4 rounded-3 border text-center">
                      <h3 className="card-h3 fs-6 mb-2">Need Shop Shifting?</h3>
                      <p className="small text-slate mb-3">Contact us directly to plan your commercial shop move.</p>
                      <a href={getWhatsAppLink("Hello Harsha Packers and Movers, I need an enquiry for shop shifting.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-100 justify-content-center">
                        <WhatsAppIcon size={16} />
                        <span>WhatsApp Shop Shifting</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Bike Transport */}
            <ScrollReveal>
              <div className="bg-white p-4 p-md-5 rounded-3 border shadow-sm" id="bike-transport">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-7">
                    <h2 className="section-h2 fs-3 mb-3">Bike Transport Across India</h2>
                    <p className="body-text mb-4">
                      Safe bike transportation from Ongole to destinations across India. Motorcycles and scooters are wrapped with protective bubble wrap, cardboard sheets, and tape to shield them during transport.
                    </p>
                    <ul className="list-unstyled d-flex flex-wrap gap-3 mb-4">
                      {["Motorcycles & Bikes", "Scooters & Mopeds", "Multi-Layer Wrapping", "Intercity Delivery"].map((item, idx) => (
                        <li key={idx} className="d-flex align-items-center gap-2 small fw-semibold text-navy">
                          <CheckCircle2 size={16} className="text-warm-yellow" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/bike-transport" className="btn-navy-outline text-decoration-none">
                      <span>Full Bike Transport Details</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="col-lg-5">
                    <div className="bg-off-white p-4 rounded-3 border text-center">
                      <h3 className="card-h3 fs-6 mb-2">Need Bike Transport?</h3>
                      <p className="small text-slate mb-3">Enquire about two-wheeler transport rates and routes.</p>
                      <a href={getWhatsAppLink("Hello Harsha Packers and Movers, I need an enquiry for bike transport.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-100 justify-content-center">
                        <WhatsAppIcon size={16} />
                        <span>WhatsApp Bike Transport</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
