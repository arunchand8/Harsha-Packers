import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import PackingMaterials from "../components/PackingMaterials";
import { Home, ShieldCheck, Truck, PackageCheck } from "lucide-react";


export default function HouseShifting() {
  const houseTypes = [
    { title: "1 BHK Shifting", desc: "Efficient packing and transportation for single-bedroom homes and bachelor setups." },
    { title: "2 BHK Shifting", desc: "Complete household packing for double-bedroom apartments and independent houses." },
    { title: "3 BHK Shifting", desc: "Comprehensive relocation for large family homes, including heavy furniture and appliances." },
    { title: "Custom Household Move", desc: "Tailored moving solutions for specific rooms, villas, or select household items." }
  ];

  const processFlow = [
    { icon: <ShieldCheck size={26} className="text-warm-yellow" />, title: "Careful Packing", desc: "Bubble wrap, white roll, cardboard sheets, and tape used for furniture and delicate items." },
    { icon: <PackageCheck size={26} className="text-warm-yellow" />, title: "Organized Loading", desc: "Systematic loading onto transit vehicles with protective floor mats and padding." },
    { icon: <Truck size={26} className="text-warm-yellow" />, title: "Intercity Transit", desc: "Safe transportation from Ongole to destination cities across India." },
    { icon: <Home size={26} className="text-warm-yellow" />, title: "Destination Unloading", desc: "Careful unloading at your new residence address." }
  ];

  return (
    <>
      <MetaTags
        title="House Shifting Services | Harsha Packers and Movers Ongole"
        description="From 1 BHK to 3 BHK household moves, Harsha Packers and Movers helps families relocate from Ongole to destinations across India with careful packing and transportation."
      />

      {/* House Move Types */}
      <section className="section-padding bg-off-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
            <h2 className="section-h2 mb-3">Household Shifting Solutions</h2>
          </div>

          <div className="row g-4">
            {houseTypes.map((type, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-3">
                <div className="bg-white p-4 rounded-3 border h-100 shadow-sm d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-inline-flex p-3 rounded-circle bg-light mb-3">
                      <Home size={28} className="text-navy" />
                    </div>
                    <h3 className="card-h3 fs-5 mb-2">{type.title}</h3>
                    <p className="body-text mb-0" style={{ fontSize: "14.5px" }}>
                      {type.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step Process */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
            <h2 className="section-h2 mb-3">How We Handle Your House Move</h2>
          </div>

          <div className="row g-4">
            {processFlow.map((flow, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-3">
                <div className="bg-off-white p-4 rounded-3 border h-100">
                  <div className="bg-navy p-3 rounded-3 d-inline-block mb-3">
                    {flow.icon}
                  </div>
                  <h3 className="card-h3 fs-5 mb-2">{flow.title}</h3>
                  <p className="body-text mb-0" style={{ fontSize: "14px" }}>
                    {flow.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Used for House Shifting */}
      <PackingMaterials />

      <ContactCTA />
    </>
  );
}
