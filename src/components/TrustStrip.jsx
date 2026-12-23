import { Clock, Home, Bike, PhoneCall } from "lucide-react";


export default function TrustStrip() {
  const trustItems = [
    {
      icon: <Clock size={24} className="text-warm-yellow" />,
      title: "10+ Years Experience",
      desc: "Moving industry knowledge"
    },
    {
      icon: <Home size={24} className="text-warm-yellow" />,
      title: "House, Office & Shop Shifting",
      desc: "Complete relocation support"
    },
    {
      icon: <Bike size={24} className="text-warm-yellow" />,
      title: "Bike Transport Across India",
      desc: "Protective two-wheeler transit"
    },
    {
      icon: <PhoneCall size={24} className="text-warm-yellow" />,
      title: "Direct Phone & WhatsApp Support",
      desc: "Immediate owner response"
    }
  ];

  return (
    <div className="bg-primary-navy py-4 border-top border-bottom border-navy">
      <div className="container">
        <div className="row g-4">
          {trustItems.map((item, idx) => (
            <div key={idx} className="col-12 col-sm-6 col-lg-3">
              <div className="d-flex align-items-center gap-3 p-2">
                <div className="bg-secondary-navy p-3 rounded-3 d-flex align-items-center justify-content-center shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h4 className="h6 fw-bold text-white mb-1">{item.title}</h4>
                  <p className="small text-slate mb-0" style={{ color: "#94A3B8" }}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
