import { useState } from "react";
import MetaTags from "../components/MetaTags";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { BUSINESS_CONFIG, getPhoneLink, getWhatsAppLink } from "../config/business";
import { Phone, MapPin, Send, CheckCircle2 } from "lucide-react";


export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    fromLocation: "",
    toLocation: "",
    service: "House Shifting",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Format WhatsApp message from form inputs
    const whatsappMessage = `Hello Harsha Packers and Movers, I would like to get a quotation:
- Name: ${formData.name}
- Phone: ${formData.phone}
- From: ${formData.fromLocation}
- To: ${formData.toLocation}
- Service: ${formData.service}
- Note: ${formData.message || "None"}`;

    const link = getWhatsAppLink(whatsappMessage);
    window.open(link, "_blank");
  };

  return (
    <>
      <MetaTags
        title="Contact Us | Harsha Packers and Movers Ongole"
        description="Contact Harsha Packers and Movers in Siva Prasad Colony, Ongole for house, office, shop shifting and bike transport quotations. Call or WhatsApp directly."
      />

      {/* Main Contact Grid */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="row g-5">
            
            {/* Left Contact Information */}
            <div className="col-lg-5">
              <div className="bg-white p-4 p-md-5 rounded-3 border shadow-sm h-100">
                <h2 className="section-h2 fs-3 mb-4">Harsha Packers and Movers</h2>

                <div className="d-flex flex-column gap-4 mb-5">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-light rounded-3 text-navy">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <strong className="d-block text-navy fs-6 mb-1">Office Location</strong>
                      <span className="text-slate" style={{ fontSize: "15px" }}>
                        {BUSINESS_CONFIG.location.fullAddress}
                      </span>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-light rounded-3 text-navy">
                      <Phone size={22} />
                    </div>
                    <div>
                      <strong className="d-block text-navy fs-6 mb-1">Phone Call</strong>
                      <a href={getPhoneLink()} className="text-decoration-none fw-bold text-navy fs-6">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-light rounded-3 text-success" style={{ color: "#25D366" }}>
                      <WhatsAppIcon size={22} />
                    </div>
                    <div>
                      <strong className="d-block text-navy fs-6 mb-1">WhatsApp Enquiry</strong>
                      <a
                        href={getWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none fw-bold text-success fs-6"
                      >
                        {BUSINESS_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-column gap-3 pt-4 border-top">
                  <a href={getPhoneLink()} className="btn-call justify-content-center text-decoration-none py-3">
                    <Phone size={18} />
                    <span>CALL NOW</span>
                  </a>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp justify-content-center text-decoration-none py-3"
                  >
                    <WhatsAppIcon size={18} />
                    <span>WHATSAPP NOW</span>
                  </a>
                </div>

              </div>
            </div>

            {/* Right Simple Enquiry Form */}
            <div className="col-lg-7">
              <div className="bg-white p-4 p-md-5 rounded-3 border shadow-sm">
                <h3 className="card-h3 fs-4 mb-2">Send an Enquiry</h3>

                {submitted && (
                  <div className="alert alert-success d-flex align-items-center gap-2 mb-4">
                    <CheckCircle2 size={20} />
                    <span>Redirecting your enquiry parameters to WhatsApp...</span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-navy small">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="form-control p-3 border"
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-navy small">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="form-control p-3 border"
                        placeholder="Enter mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-navy small">Moving From (Pickup City) *</label>
                      <input
                        type="text"
                        name="fromLocation"
                        required
                        className="form-control p-3 border"
                        placeholder="e.g. Ongole"
                        value={formData.fromLocation}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-navy small">Moving To (Destination City) *</label>
                      <input
                        type="text"
                        name="toLocation"
                        required
                        className="form-control p-3 border"
                        placeholder="e.g. Hyderabad / Chennai"
                        value={formData.toLocation}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold text-navy small">Service Required *</label>
                      <select
                        name="service"
                        className="form-select p-3 border"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        <option value="House Shifting (1 BHK, 2 BHK, 3 BHK)">House Shifting</option>
                        <option value="Office Relocation">Office Shifting</option>
                        <option value="Shop / Showroom Shifting">Shop Shifting</option>
                        <option value="Bike Transport Across India">Bike Transport</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold text-navy small">Additional Message / Items</label>
                      <textarea
                        name="message"
                        rows="3"
                        className="form-control p-3 border"
                        placeholder="Describe items, preferred date, or move details..."
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>
                    </div>

                    <div className="col-12 pt-2">
                      <button type="submit" className="btn-primary-yellow w-100 justify-content-center py-3">
                        <Send size={18} />
                        <span>SUBMIT ENQUIRY VIA WHATSAPP</span>
                      </button>
                    </div>
                  </div>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
