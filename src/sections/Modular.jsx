"use client";

import { motion } from "framer-motion";

const hexItems = [
  { label: "DeFi Protocols", color: "#FF3CF0" },
  { label: "NFT Marketplace", color: "#7B3FE4" },
  { label: "DAO Governance", color: "#C8FF00" },
  { label: "Smart Contracts", color: "#FF3CF0" },
];

const reveal = {
  hidden: { opacity: 0, scale: 0.6, y: 40 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.25,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Modular = () => {
  return (
    <section className="w-full bg-[#0F0F1A] py-20 pb-24 flex flex-col items-center relative min-h-[1100px] overflow-hidden">
      <h2 className="text-2xl w-[600px] font-bold text-white mb-24 tracking-wide text-center">
      Interlocking solutions that adapt to your needs. Every piece connects, every angle matters.
      </h2>

      <div className="relative w-full max-w-[700px] mx-auto">

        {/* Hexagon 1 (Top center) */}
        <div className="flex justify-center">
          <HexCard item={hexItems[0]} index={0} />
        </div>

        {/* Hexagon 2 (Down right) */}
        <div className="absolute top-40 left-1/2 translate-x-32">
          <HexCard item={hexItems[1]} index={1} />
        </div>

        {/* Hexagon 3 (Down left) */}
        <div className="absolute top-[22rem] left-1/2 -translate-x-10">
          <HexCard item={hexItems[2]} index={2} />
        </div>

        {/* Hexagon 4 (Down more left) */}
        <div className="absolute top-[34rem] left-1/2 -translate-x-40">
          <HexCard item={hexItems[3]} index={3} />
        </div>

        <LinesSVG />
      </div>
    </section>
  );
};

export default Modular;

// ---------- HEX CARD ----------
const HexCard = ({ item, index }) => {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={reveal}
      className="relative cursor-pointer group"
    >
      <motion.svg
        width="150"
        height="170"
        viewBox="0 0 100 115"
        className="transition-transform duration-300 group-hover:scale-110"
      >
        <polygon
          points="50 0, 100 28, 100 86, 50 114, 0 86, 0 28"
          fill={item.color}
          className="transition-all duration-300 group-hover:brightness-125"
        />
      </motion.svg>

      <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white text-sm font-semibold">
        {item.label}
      </p>
    </motion.div>
  );
};

// ---------- LINES ----------
const LinesSVG = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 600 900"   // <-- EXPANDED VIEWBOX
  >
    {/* Line 1 */}
    <line
      x1="300"
      y1="120"
      x2="400"
      y2="330"
      stroke="#7B3FE4"
      strokeWidth="6"
      strokeDasharray="10 10"
    />

    {/* Line 2 */}
    <line
      x1="400"
      y1="330"
      x2="280"
      y2="520"
      stroke="#FF3CF0"
      strokeWidth="6"
      strokeDasharray="10 10"
    />

    {/* Line 3 */}
    <line
      x1="280"
      y1="520"
      x2="200"
      y2="740"
      stroke="#C8FF00"
      strokeWidth="6"
      strokeDasharray="10 10"
    />
  </svg>
);
