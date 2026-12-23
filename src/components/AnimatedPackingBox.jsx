import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import boxImg from "../assets/heroAnimate/box.webp";
import broomImg from "../assets/heroAnimate/broom.webp";
import cupImg from "../assets/heroAnimate/cup.webp";
import photoFrameImg from "../assets/heroAnimate/photoFrame.webp";
import plateImg from "../assets/heroAnimate/plate.webp";
import plateRackImg from "../assets/heroAnimate/plateRack.webp";
import shirtImg from "../assets/heroAnimate/shirt.webp";
import teddyBearImg from "../assets/heroAnimate/teddyBear.webp";

export default function AnimatedPackingBox() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);


  // Items falling into the box using 8 real heroAnimate images
  const items = [
    {
      id: 1,
      label: "Cup",
      icon: <img src={cupImg} alt="Cup" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 0,
      startX: -40,
      targetX: -25,
      targetY: 130,
      rotation: [ -15, 8, -4 ]
    },
    {
      id: 2,
      label: "Plate",
      icon: <img src={plateImg} alt="Plate" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 0.9,
      startX: 30,
      targetX: 20,
      targetY: 140,
      rotation: [ 20, -10, 5 ]
    },
    {
      id: 3,
      label: "Shirt",
      icon: <img src={shirtImg} alt="Shirt" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 1.8,
      startX: -10,
      targetX: -5,
      targetY: 120,
      rotation: [ -10, 15, -2 ]
    },
    {
      id: 4,
      label: "Plate Rack",
      icon: <img src={plateRackImg} alt="Plate Rack" style={{ width: "38px", height: "38px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 2.7,
      startX: 45,
      targetX: 35,
      targetY: 110,
      rotation: [ 15, -12, 6 ]
    },
    {
      id: 5,
      label: "Broom",
      icon: <img src={broomImg} alt="Broom" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 3.6,
      startX: -30,
      targetX: 0,
      targetY: 95,
      rotation: [ -8, 10, 0 ]
    },
    {
      id: 6,
      label: "Teddy Bear",
      icon: <img src={teddyBearImg} alt="Teddy Bear" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 4.5,
      startX: 25,
      targetX: 15,
      targetY: 125,
      rotation: [ 12, -8, 4 ]
    },
    {
      id: 7,
      label: "Photo Frame",
      icon: <img src={photoFrameImg} alt="Photo Frame" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 5.4,
      startX: -35,
      targetX: -15,
      targetY: 115,
      rotation: [ -14, 10, -3 ]
    },
    {
      id: 8,
      label: "Parcel Box",
      icon: <img src={boxImg} alt="Parcel Box" style={{ width: "36px", height: "36px", objectFit: "contain" }} />,
      bg: "#FFFFFF",
      delay: 6.3,
      startX: 35,
      targetX: 25,
      targetY: 105,
      rotation: [ 18, -14, 6 ]
    }
  ];

  return (
    <div className="position-relative w-100 d-flex justify-content-center align-items-center py-4" style={{ minHeight: "420px" }}>
      {/* Background Soft Glow */}
      <div
        className="position-absolute rounded-circle"
        style={{
          width: "100%",
          maxWidth: "320px",
          height: "320px",
          background: "radial-gradient(circle, rgba(244, 180, 0, 0.12) 0%, rgba(22, 58, 99, 0.03) 70%, transparent 100%)",
          filter: "blur(40px)",
          zIndex: 0
        }}
      />

      {/* Main Container */}
      <div className="position-relative z-1 d-flex flex-column align-items-center w-100" style={{ maxWidth: "340px" }}>
        
        {/* Falling Items Container (Top view) */}
        {!prefersReducedMotion ? (
          <div className="position-relative w-100" style={{ height: "180px", overflow: "visible" }}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ y: -60, x: item.startX, opacity: 0, scale: 0.8, rotate: item.rotation[0] }}
                animate={{
                  y: [ -60, item.targetY, item.targetY ],
                  x: [ item.startX, item.targetX, item.targetX ],
                  opacity: [ 0, 1, 1, 0 ],
                  scale: [ 0.8, 1, 0.95, 0.9 ],
                  rotate: item.rotation
                }}
                transition={{
                  duration: 7.2,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                  delay: item.delay,
                  ease: "easeInOut"
                }}
                className="position-absolute shadow-sm d-flex align-items-center justify-content-center rounded-3 p-2 border"
                style={{
                  left: "50%",
                  backgroundColor: item.bg,
                  borderColor: "rgba(11,31,58,0.1)",
                  width: "54px",
                  height: "54px",
                  marginLeft: "-27px",
                  zIndex: 2
                }}
              >
                {item.icon}
              </motion.div>
            ))}
          </div>
        ) : (
          /* Reduced Motion Static Composition */
          <div className="d-flex justify-content-center gap-2 mb-3 z-2">
            {items.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="shadow-sm d-flex align-items-center justify-content-center rounded-3 p-2 border"
                style={{
                  backgroundColor: item.bg,
                  width: "50px",
                  height: "50px"
                }}
              >
                {item.icon}
              </div>
            ))}
          </div>
        )}

        {/* Cardboard Box SVG (Slight 3D isometric front-top open view) */}
        <div className="position-relative w-100" style={{ marginTop: "-20px" }}>
          <svg viewBox="0 0 340 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-100 h-auto">
            {/* Box Soft Shadow */}
            <ellipse cx="170" cy="225" rx="140" ry="15" fill="#0B1F3A" fillOpacity="0.12" />

            {/* Box Back Inside Wall (Dark Brown) */}
            <path d="M 50 100 L 170 135 L 290 100 L 290 130 L 170 165 L 50 130 Z" fill="#7A471A" />
            
            {/* Inside floor layer */}
            <path d="M 55 105 L 170 138 L 285 105 L 170 160 Z" fill="#613712" opacity="0.6" />

            {/* Items inside box preview */}
            <rect x="135" y="115" width="40" height="25" rx="4" fill="#F4B400" transform="rotate(-8 155 127)" opacity="0.9" />
            <rect x="165" y="120" width="35" height="20" rx="3" fill="#163A63" transform="rotate(12 182 130)" opacity="0.9" />

            {/* Box Outer Front Left Wall */}
            <path d="M 50 100 L 170 135 L 170 215 L 50 175 Z" fill="#B7793E" />
            
            {/* Box Outer Front Right Wall */}
            <path d="M 170 135 L 290 100 L 290 175 L 170 215 Z" fill="#9E642E" />

            {/* Front Open Flap Left */}
            <path d="M 50 100 L 170 135 L 120 165 L 10 125 Z" fill="#D59B5E" />

            {/* Front Open Flap Right */}
            <path d="M 170 135 L 290 100 L 330 125 L 220 165 Z" fill="#B7793E" />

            {/* Back Flap Top Left */}
            <path d="M 50 100 L 170 135 L 160 80 L 40 50 Z" fill="#A56A33" opacity="0.95" />

            {/* Back Flap Top Right */}
            <path d="M 170 135 L 290 100 L 300 50 L 180 80 Z" fill="#8A5321" opacity="0.95" />

            {/* Box Handle/Crease Detail */}
            <path d="M 105 145 Q 110 142 115 145" stroke="#7A471A" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
