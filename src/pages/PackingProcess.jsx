import MetaTags from "../components/MetaTags";
import ContactCTA from "../components/ContactCTA";
import PackingMaterials from "../components/PackingMaterials";


export default function PackingProcess() {
  const steps = [
    { number: "01", title: "Material Preparation", desc: "Selecting suitable White roll, bubble wrap, boxes, cardboard sheets, gunny bags, and tape based on item types." },
    { number: "02", title: "Item Wrapping", desc: "Wrapping delicate glassware, electronic screens, and furniture edges with protective cushioning layers." },
    { number: "03", title: "Carton Boxing", desc: "Placing books, clothes, kitchenware, and small items neatly inside sturdy cardboard boxes and sealing with tape." },
    { number: "04", title: "Vehicle Loading", desc: "Carefully loading sealed boxes and wrapped furniture into transit vehicles with protective mats." },
    { number: "05", title: "Intercity Transportation", desc: "Dispatched towards your destination address across India." },
    { number: "06", title: "Destination Unloading", desc: "Unloading items at your new location with systematic care." }
  ];

  return (
    <>
      <MetaTags
        title="Packing Process & Materials | Harsha Packers and Movers Ongole"
        description="Learn how Harsha Packers and Movers carefully prepares your belongings using White roll, bubble wrap, cardboard boxes, gunny bags, mats, and heavy packing tape."
      />

      {/* Visual Materials Display */}
      <PackingMaterials />

      {/* 6 Step Visual Process */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
            <h2 className="section-h2 mb-3">Our 6-Step Packing & Moving Process</h2>
            </div>

          <div className="row g-4">
            {steps.map((step) => (
              <div key={step.number} className="col-12 col-md-6 col-lg-4">
                <div className="custom-card h-100 p-4 border">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span
                      className="fw-bold px-3 py-1 rounded-pill"
                      style={{ backgroundColor: "#0B1F3A", color: "#F4B400", fontSize: "13px" }}
                    >
                      STEP {step.number}
                    </span>
                  </div>
                  <h3 className="card-h3 fs-5 mb-2">{step.title}</h3>
                  <p className="body-text mb-0" style={{ fontSize: "14.5px" }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
