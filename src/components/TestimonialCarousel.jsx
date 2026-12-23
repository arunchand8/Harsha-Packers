import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";


export default function TestimonialCarousel() {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const testimonials = [
    {
      id: 1,
      quote: "Excellent house shifting service in Ongole!",
      subtext: "Packed all glass items and furniture with double-layer bubble wrap. Loaded and unloaded carefully without a single scratch.",
      name: "Suresh",
      location: "Ongole",
      service: "House Shifting"
    },
    {
      id: 2,
      quote: "Professional office relocation and timely delivery.",
      subtext: "Shifted our entire office computers, desks, and files smoothly. Team was disciplined, quick, and polite throughout.",
      name: "Subba Rao",
      location: "Intercity Shifting",
      service: "Office Relocation"
    },
    {
      id: 3,
      quote: "Safest bike transport experience!",
      subtext: "Delivered my bike safely without any damage. Excellent multi-layer packing used for body parts and mirrors.",
      name: "Ramanamma",
      location: "Andhra Pradesh",
      service: "Bike Transport"
    },
    {
      id: 4,
      quote: "Hassle-free shop shifting within Ongole town.",
      subtext: "Moved shop inventory and display racks fast overnight. Pricing was honest and reasonable with no hidden costs.",
      name: "Ravi Kumar",
      location: "Ongole",
      service: "Shop Shifting"
    },
    {
      id: 5,
      quote: "Reliable household packing and long-distance moving.",
      subtext: "Great experience shifting household goods from Ongole. Everything arrived intact and right on schedule.",
      name: "Sujatha",
      location: "All India Move",
      service: "Household Shifting"
    }
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
      }
    }
  };

  // Automatic auto-scroll effect with pause on hover/touch
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      scrollRight();
    }, 3500);

    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <section className="section-padding bg-off-white">
      <div className="container">
        
        {/* Header with Navigation Controls */}
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4">
          <div>
            <h2 className="section-h2 mb-0">What Our Customers Say</h2>
          </div>

          {/* Desktop Arrow Navigation */}
          <div className="d-none d-md-flex align-items-center gap-2 mt-3 mt-md-0">
            <button
              onClick={scrollLeft}
              className="btn btn-outline-navy rounded-circle p-2 d-flex align-items-center justify-content-center"
              style={{ width: "44px", height: "44px", borderColor: "rgba(11,31,58,0.2)", color: "#0B1F3A" }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={scrollRight}
              className="btn btn-outline-navy rounded-circle p-2 d-flex align-items-center justify-content-center"
              style={{ width: "44px", height: "44px", borderColor: "rgba(11,31,58,0.2)", color: "#0B1F3A" }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* 5 Card Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="testimonial-carousel-container d-flex gap-3 px-1"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {testimonials.map((item) => (
            <div key={item.id} className="testimonial-card-item">
              <div
                className="bg-white rounded-3 p-4 border h-100 d-flex flex-column justify-content-between shadow-sm"
                style={{ borderColor: "rgba(11,31,58,0.08)" }}
              >
                <div>
                  {/* Quote content */}
                  <div className="d-flex gap-2 mb-3">
                    <div>
                      <p className="fw-semibold text-navy fs-6 mb-1">
                        "{item.quote}"
                      </p>
                      <p className="small text-slate mb-0" style={{ fontSize: "13px" }}>
                        {item.subtext}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer slot info */}
                <div className="pt-3 d-flex justify-content-end align-items-center">
                  <span className="d-block fw-bold text-navy" style={{ fontSize: "14px" }}>
                      {item.name}
                    </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
