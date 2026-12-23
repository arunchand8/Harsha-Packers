export const BUSINESS_CONFIG = {
  name: "Harsha Packers and Movers",
  tagline: "Packers & Movers in Ongole | House, Office, Shop & Bike Transport Across India",
  phoneRaw: "+918332837703",
  phoneDisplay: "+91 83328 37703",
  whatsappRaw: "918332837703",
  location: {
    area: "Siva Prasad Colony",
    city: "Ongole",
    state: "Andhra Pradesh",
    country: "India",
    fullAddress: "Siva Prasad Colony, Ongole, Andhra Pradesh, India"
  },
  experienceYears: "10+",
  coverage: "All India",
  
  services: [
    {
      id: "house-shifting",
      title: "House Shifting",
      shortDesc: "Careful packing, transportation and unloading for 1 BHK, 2 BHK, 3 BHK and other household moves.",
      fullDesc: "From 1 BHK homes to larger household moves, Harsha Packers and Movers helps families move their belongings from Ongole to destinations across India with careful packing and safe transportation.",
      path: "/house-shifting",
      options: ["1 BHK Shifting", "2 BHK Shifting", "3 BHK Shifting", "Full Household Moving", "Packing & Unloading"]
    },
    {
      id: "office-shifting",
      title: "Office Shifting",
      shortDesc: "Move office furniture, equipment, files and other essential items with an organized shifting process.",
      fullDesc: "Relocate your office space smoothly without hassle. We handle office furniture, IT equipment, files, desks, and commercial items with structured packing and organized loading.",
      path: "/office-shifting",
      options: ["Office Furniture", "IT & Computers", "Files & Archives", "Commercial Supplies", "Desk Setup Moving"]
    },
    {
      id: "shop-shifting",
      title: "Shop Shifting",
      shortDesc: "Relocation support for shops, showrooms and commercial establishments.",
      fullDesc: "Careful shop and showroom shifting services across India. We ensure store displays, inventory boxes, counters, and commercial equipment are packed and moved safely.",
      path: "/shop-shifting",
      options: ["Retail Shops", "Showrooms", "Commercial Counters", "Inventory Boxes", "Display Racks"]
    },
    {
      id: "bike-transport",
      title: "Bike Transport",
      shortDesc: "Bike transportation service from Ongole to destinations across India.",
      fullDesc: "Safe and secure motorcycle and scooter transportation. We apply multi-layer protective packing to prevent scratches during intercity transit.",
      path: "/bike-transport",
      options: ["Two-Wheelers", "Motorcycles", "Scooters", "Multi-Layer Bike Wrap", "Interstate Delivery"]
    }
  ],

  packingMaterials: [
    { name: "White Roll", description: "Clean paper roll for wrapping delicate surfaces and cookware." },
    { name: "Cardboard Boxes", description: "Sturdy multi-wall cartons for books, clothes, and items." },
    { name: "Bubble Wrap", description: "Cushioning layer for fragile glass, electronics, and valuables." },
    { name: "Cardboard Sheets", description: "Protective corrugated sheets to shield furniture edges." },
    { name: "Gunny Bags", description: "Heavy-duty fabric bags for durable goods and bedding." },
    { name: "Mats", description: "Soft textile padding for extra shock absorption during loading." },
    { name: "Packing Tape", description: "High-tack industrial sealing tape for box closures." }
  ],

  processSteps: [
    { number: "01", title: "Enquiry", description: "Contact us via phone or WhatsApp with your shifting requirements and move details." },
    { number: "02", title: "Requirement Discussion", description: "We discuss volume, pickup location, destination city, and packing material needed." },
    { number: "03", title: "Quotation", description: "Receive a simple, straightforward quotation tailored directly to your specific move." },
    { number: "04", title: "Packing", description: "Our experienced team arrives with White roll, bubble wrap, boxes, and tape to carefully prepare items." },
    { number: "05", title: "Transportation", description: "Belongings are securely loaded and dispatched towards your destination city." },
    { number: "06", title: "Unloading", description: "Items are carefully unloaded at your destination address with attention to detail." }
  ],

  whyChooseUs: [
    { number: "01", title: "10+ Years of Experience", description: "More than a decade of experience in the moving business." },
    { number: "02", title: "Careful Packing", description: "Belongings are prepared using suitable packing materials for transportation." },
    { number: "03", title: "All India Service", description: "House, office, shop shifting and bike transport across India." },
    { number: "04", title: "Direct Customer Support", description: "Contact us directly through phone or WhatsApp." },
    { number: "05", title: "Multiple Packing Materials", description: "White roll, cardboard boxes, bubble wrap, cardboard sheets, gunny bags, mats and tape." },
    { number: "06", title: "Personalized Quotations", description: "Share your moving requirements and receive a quotation based on your move." }
  ],

  faqList: [
    {
      q: "Do you provide house shifting services?",
      a: "Yes, Harsha Packers and Movers provides comprehensive house shifting services from Ongole to cities across India."
    },
    {
      q: "Do you provide 1 BHK, 2 BHK and 3 BHK shifting?",
      a: "Yes, we handle moves of all sizes including 1 BHK, 2 BHK, 3 BHK, and custom household shifting."
    },
    {
      q: "Do you provide office shifting?",
      a: "Yes, we provide office and commercial relocation services for furniture, files, computers, and equipment."
    },
    {
      q: "Do you provide shop shifting?",
      a: "Yes, we assist with moving shops, retail showrooms, commercial counters, and business establishments."
    },
    {
      q: "Do you transport bikes?",
      a: "Yes, we provide dedicated two-wheeler and bike transportation services across India with protective multi-layer wrapping."
    },
    {
      q: "Do you provide services across India?",
      a: "Yes, Harsha Packers and Movers operates from Ongole, Andhra Pradesh, providing intercity and interstate moving services across India."
    },
    {
      q: "What packing materials do you use?",
      a: "We use high-quality materials including White roll, Cardboard boxes, Bubble wrap, Cardboard sheets, Gunny bags, Mats, and Packing tape."
    },
    {
      q: "How can I get a quotation?",
      a: "You can call or WhatsApp us directly with your pickup location, destination, and details of items to get a quotation."
    },
    {
      q: "How can I contact Harsha Packers and Movers?",
      a: "You can reach us by phone call or WhatsApp message at " + "+91 83328 37703" + " or visit our office at Siva Prasad Colony, Ongole."
    },
    {
      q: "Do you provide car transport?",
      a: "Currently, Harsha Packers and Movers does not provide car transport."
    },
    {
      q: "Do you provide storage facilities?",
      a: "Currently, Harsha Packers and Movers does not provide storage or warehouse facilities."
    }
  ]
};

// WhatsApp message helper functions
export const getWhatsAppLink = (message) => {
  const defaultText = message || "Hello Harsha Packers and Movers, I would like to enquire about your moving services.";
  return `https://wa.me/${BUSINESS_CONFIG.whatsappRaw}?text=${encodeURIComponent(defaultText)}`;
};

export const getPhoneLink = () => {
  return `tel:${BUSINESS_CONFIG.phoneRaw}`;
};
