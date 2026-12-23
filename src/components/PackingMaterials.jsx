import { Scroll, Box, Shield, Layers, Archive, Layers3, Tag } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";


export default function PackingMaterials() {
  const getMaterialIcon = (name) => {
    switch (name) {
      case "White Roll":
        return <Scroll size={30} color="#B7793E" />;
      case "Cardboard Boxes":
        return <Box size={30} color="#B7793E" />;
      case "Bubble Wrap":
        return <Shield size={30} color="#B7793E" />;
      case "Cardboard Sheets":
        return <Layers size={30} color="#B7793E" />;
      case "Gunny Bags":
        return <Archive size={30} color="#B7793E" />;
      case "Mats":
        return <Layers3 size={30} color="#B7793E" />;
      case "Packing Tape":
        return <Tag size={30} color="#B7793E" />;
      default:
        return <Box size={30} color="#B7793E" />;
    }
  };

  return (
    <section className="section-padding bg-off-white">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <h2 className="section-h2 mb-3">Packing Materials We Use</h2>
        </div>

        {/* Packing Materials Grid */}
        <div className="row g-3 justify-content-center">
          {BUSINESS_CONFIG.packingMaterials.map((item, idx) => (
            <div key={idx} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div
                className="bg-white p-4 rounded-3 border h-100 d-flex flex-column align-items-center text-center shadow-sm"
                style={{ borderColor: "rgba(11,31,58,0.08)" }}
              >
                <div
                  className="p-3 rounded-circle mb-3 d-flex align-items-center justify-content-center"
                  style={{ backgroundColor: "rgba(183, 121, 62, 0.12)", width: "64px", height: "64px" }}
                >
                  {getMaterialIcon(item.name)}
                </div>
                <h3 className="card-h3 fs-6 mb-2">{item.name}</h3>
                <p className="small text-slate mb-0" style={{ fontSize: "13.5px" }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
