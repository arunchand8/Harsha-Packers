import { Phone } from "lucide-react";
import { getPhoneLink, getWhatsAppLink } from "../config/business";
import WhatsAppIcon from "./WhatsAppIcon";


export default function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar d-md-none py-2 px-3">
      <div className="row g-2">
        <div className="col-6">
          <a
            href={getPhoneLink()}
            className="btn-call w-100 justify-content-center py-2 text-decoration-none"
            style={{ fontSize: "14px" }}
          >
            <Phone size={16} />
            <span>CALL NOW</span>
          </a>
        </div>
        <div className="col-6">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-100 justify-content-center py-2 text-decoration-none"
            style={{ fontSize: "14px" }}
          >
            <WhatsAppIcon size={16} />
            <span>WHATSAPP</span>
          </a>
        </div>
      </div>
    </div>
  );
}
