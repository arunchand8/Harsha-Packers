import { BUSINESS_CONFIG } from "../config/business";


export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-700 mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <h2 className="section-h2 mb-3">Why Choose Harsha Packers and Movers?</h2>
        </div>

        {/* 6 Factual Trust Blocks */}
        <div className="row g-4">
          {BUSINESS_CONFIG.whyChooseUs.map((block) => (
            <div key={block.number} className="col-12 col-md-6 col-lg-4">
              <div className="custom-card h-100 p-4">
                <div className="trust-block-number">{block.number}</div>
                <h3 className="card-h3 fs-5 mb-2">{block.title}</h3>
                <p className="body-text mb-0" style={{ fontSize: "15px" }}>
                  {block.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
