
export default function IndiaMapVisual() {
  const destinationNodes = [
    { city: "Ongole (Base Hub)", x: 260, y: 310, isHub: true },
    { city: "Hyderabad", x: 230, y: 250 },
    { city: "Chennai", x: 270, y: 370 },
    { city: "Bengaluru", x: 210, y: 380 },
    { city: "Vijayawada", x: 280, y: 285 },
    { city: "Visakhapatnam", x: 330, y: 250 },
    { city: "Mumbai", x: 130, y: 260 },
    { city: "Delhi / NCR", x: 190, y: 110 },
    { city: "Kolkata", x: 360, y: 190 }
  ];

  return (
    <div className="bg-white p-4 rounded-3 border shadow-sm text-center">

      <div className="position-relative w-100 py-3" style={{ minHeight: "340px" }}>
        <svg viewBox="0 0 500 450" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-100 h-auto">
          {/* Background Map Shape (Stylized India outline) */}
          <path
            d="M 190 40 
               C 210 30, 240 50, 260 70
               C 280 90, 310 110, 330 140
               C 350 170, 390 180, 410 200
               C 390 220, 370 240, 350 270
               C 330 300, 300 350, 270 410
               C 250 430, 240 430, 230 400
               C 210 360, 180 340, 160 300
               C 140 260, 100 240, 110 200
               C 120 160, 140 140, 160 100
               Z"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Route lines from Ongole Hub to key cities */}
          {destinationNodes.filter(n => !n.isHub).map((node, i) => (
            <g key={i}>
              <line
                x1="260"
                y1="310"
                x2={node.x}
                y2={node.y}
                stroke="#163A63"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.6"
              />
              <circle cx={node.x} cy={node.y} r="5" fill="#163A63" />
              <text
                x={node.x + 8}
                y={node.y + 4}
                fill="#172033"
                fontSize="11"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {node.city}
              </text>
            </g>
          ))}

          {/* Ongole Central Hub Highlight */}
          <circle cx="260" cy="310" r="14" fill="#F4B400" fillOpacity="0.3" />
          <circle cx="260" cy="310" r="8" fill="#F4B400" />
          <circle cx="260" cy="310" r="4" fill="#0B1F3A" />
          
          <rect x="200" y="325" width="120" height="24" rx="4" fill="#0B1F3A" />
          <text x="260" y="341" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Inter, sans-serif">
            ONGOLE
          </text>
        </svg>
      </div>

    </div>
  );
}
