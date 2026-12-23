import { Link } from "react-router-dom";
import { ArrowRight, Home, Building2, Store, Bike } from "lucide-react";


export default function ServiceCard({ service }) {
  const getIcon = (id) => {
    switch (id) {
      case "house-shifting":
        return <Home size={32} className="text-navy" />;
      case "office-shifting":
        return <Building2 size={32} className="text-navy" />;
      case "shop-shifting":
        return <Store size={32} className="text-navy" />;
      case "bike-transport":
        return <Bike size={32} className="text-navy" />;
      default:
        return <Home size={32} className="text-navy" />;
    }
  };

  return (
    <div className="custom-card h-100 d-flex flex-column justify-content-between">
      <div>
        {/* Card Header Icon */}
        <div
          className="d-inline-flex align-items-center justify-content-center p-3 rounded-3 mb-4"
          style={{ backgroundColor: "rgba(244, 180, 0, 0.15)", color: "#0B1F3A" }}
        >
          {getIcon(service.id)}
        </div>

        {/* Card Title */}
        <h3 className="card-h3 mb-3">{service.title}</h3>

        {/* Card Description */}
        <p className="body-text mb-4" style={{ fontSize: "15px" }}>
          {service.shortDesc}
        </p>
      </div>

      {/* Learn More CTA */}
      <div>
        <Link
          to={service.path}
          className="d-inline-flex align-items-center gap-2 fw-bold text-navy text-decoration-none transition-all hover-arrow"
        >
          <span>Learn More</span>
          <ArrowRight size={18} className="text-warm-yellow" />
        </Link>
      </div>
    </div>
  );
}
