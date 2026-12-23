import { Phone } from "lucide-react";
import { getPhoneLink } from "../config/business";

export default function FloatingCallButton() {
  return (
    <a
      href={getPhoneLink()}
      className="floating-call-btn d-flex align-items-center justify-content-center text-decoration-none"
      aria-label="Call Harsha Packers and Movers"
    >
      <Phone size={22} />
    </a>
  );
}
