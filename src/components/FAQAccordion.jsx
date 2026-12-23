import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";


export default function FAQAccordion({ limit = null }) {
  const [openIndex, setOpenIndex] = useState(0);

  const itemsToDisplay = limit ? BUSINESS_CONFIG.faqList.slice(0, limit) : BUSINESS_CONFIG.faqList;

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-accordion">
      {itemsToDisplay.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="accordion-item shadow-sm">
            <button
              className={`accordion-button w-100 text-start d-flex justify-content-between align-items-center ${
                !isOpen ? "collapsed" : ""
              }`}
              type="button"
              onClick={() => toggleItem(idx)}
              aria-expanded={isOpen}
            >
              <span className="d-flex align-items-center gap-3 pe-3">
                <HelpCircle size={20} className="text-warm-yellow flex-shrink-0" />
                <span>{item.q}</span>
              </span>
              <ChevronDown
                size={20}
                className="flex-shrink-0 transition-transform"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>
            {isOpen && (
              <div className="accordion-body border-top">
                <p className="mb-0">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
