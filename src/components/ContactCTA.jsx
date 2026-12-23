import { Phone } from "lucide-react";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import WhatsAppIcon from "./WhatsAppIcon";


export default function ContactCTA() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div
              className="bg-off-white rounded-4 p-4 p-md-5 border text-center shadow-sm"
              style={{ borderColor: "rgba(223, 186, 115, 0.25)" }}
            >
              <div className="mx-auto" style={{ maxWidth: "680px" }}>
                <h2 className="section-h2 mb-3">Planning Your Move?</h2>

                <p className="body-text fs-5 mb-4">
                  Tell us where you're moving from and where you're going. Our team can discuss your requirements and provide a quotation.
                </p>

                <div className="d-flex flex-column flex-sm-row justify-content-center align-items-stretch align-items-sm-center gap-3">
                  <a href={getPhoneLink()} className="btn-primary-yellow py-3 px-4 text-decoration-none justify-content-center w-100 w-sm-auto">
                    <Phone size={19} />
                    <span>CALL NOW</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Harsha Packers and Movers, I would like to enquire about your moving services.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp py-3 px-4 text-decoration-none justify-content-center w-100 w-sm-auto"
                  >
                    <WhatsAppIcon size={19} />
                    <span>WHATSAPP NOW</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
