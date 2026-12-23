import { BUSINESS_CONFIG } from "../config/business";


export default function ProcessTimeline() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
          <h2 className="section-h2 mb-3">How We Handle Your Move</h2>
        </div>

        {/* Timeline Grid (6 Steps) */}
        <div className="row g-4">
          {BUSINESS_CONFIG.processSteps.map((step) => (
            <div key={step.number} className="col-12 col-md-6 col-lg-4">
              <div className="custom-card h-100 p-4 border position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span
                    className="fw-extrabold px-3 py-1 rounded-pill"
                    style={{
                      backgroundColor: "#0B1F3A",
                      color: "#F4B400",
                      fontSize: "14px",
                      letterSpacing: "1px"
                    }}
                  >
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="card-h3 fs-5 mb-2">{step.title}</h3>
                <p className="body-text mb-0" style={{ fontSize: "14.5px" }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
