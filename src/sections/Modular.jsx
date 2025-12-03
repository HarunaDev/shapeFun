"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Wallet, ShoppingBag, Users, FileCode, Zap, Shield, Globe, Cpu } from "lucide-react";

const hexItems = [
  { label: "DeFi Protocols", color: "#FF3CF0", icon: <Wallet size={28} /> },
  { label: "NFT Marketplace", color: "#7B3FE4", icon: <ShoppingBag size={28} /> },
  { label: "DAO Governance", color: "#C8FF00", icon: <Users size={28} /> },
  { label: "Smart Contracts", color: "#FF3CF0", icon: <FileCode size={28} /> },
  { label: "Layer 2", color: "#7B3FE4", icon: <Zap size={28} /> },
  { label: "Security", color: "#C8FF00", icon: <Shield size={28} /> },
  { label: "Cross-Chain", color: "#FF3CF0", icon: <Globe size={28} /> },
  { label: "Compute", color: "#7B3FE4", icon: <Cpu size={28} /> },
];

const reveal = {
  hidden: { opacity: 0, scale: 0.6, y: 40 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const Modular = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="w-full bg-[#0F0F1A] py-24 flex flex-col items-center relative min-h-[1200px] overflow-hidden" style={{
        backgroundImage: `url('/images/bg.png')`, // your file path
        backgroundSize: "150px",
        backgroundRepeat: "repeat",
        backgroundPosition: "center",
      }}>

<div className="absolute inset-0 bg-black/40 z-0"></div>
      <h2 className="text-lg z-10 sm:text-xl md:text-2xl w-full max-w-[600px] font-bold text-white mb-16 md:mb-24 tracking-wide text-center px-4 md:px-8 mx-auto">
  Interlocking solutions that adapt to your needs. Every piece connects, every angle matters.
</h2>

      <div className="relative w-full max-w-[800px] mx-auto h-[900px]">

      {/* <div className='absolute top-0 left-0 z-50'>
            <img src='/images/bg.png' alt='background'/>
        </div> */}

        {/* Honeycomb Layout */}
        {/* Row 1: Top Center */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2">
          <HexCard item={hexItems[0]} index={0} />
        </div>

        {/* Row 2: Two hexagons below, offset */}
        {/* <div className="absolute top-64 left-1/2 -translate-x-40">
          <HexCard item={hexItems[1]} index={1} />
        </div> */}
        <div className="absolute top-64 left-1/2 translate-x-10">
          <HexCard item={hexItems[1]} index={2} />
        </div>

        {/* Row 3: Three hexagons */}
        {/* <div className="absolute top-[28rem] left-1/2 -translate-x-72">
          <HexCard item={hexItems[3]} index={3} />
        </div> */}
        <div className="absolute top-[28rem] left-1/2 -translate-x-16">
          <HexCard item={hexItems[2]} index={4} />
        </div>
        {/* <div className="absolute top-[28rem] left-1/2 translate-x-40">
          <HexCard item={hexItems[5]} index={5} />
        </div> */}

        {/* Row 4: Two hexagons */}
        <div className="absolute top-[44rem] left-1/2 -translate-x-40">
          <HexCard item={hexItems[3]} index={6} />
        </div>
        {/* <div className="absolute top-[44rem] left-1/2 translate-x-10">
          <HexCard item={hexItems[7]} index={7} />
        </div> */}

        {/* Animated Connecting Lines */}
        <LinesSVG scrollProgress={lineProgress} />
      </div>
    </section>
  );
};

export default Modular;

// ---------- HEX CARD WITH ICON ----------
const HexCard = ({ item, index }) => {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={reveal}
      className="relative cursor-pointer group"
    >
      <motion.svg
        width="140"
        height="160"
        viewBox="0 0 100 115"
        className="transition-all duration-300"
        whileHover={{ 
          scale: 1.15,
          rotate: 3,
          transition: { duration: 0.3 }
        }}
      >
        {/* Gradient fill */}
        <defs>
          <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={item.color} stopOpacity="0.9" />
            <stop offset="100%" stopColor={item.color} stopOpacity="0.6" />
          </linearGradient>
          <filter id={`glow-${index}`}>
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        <polygon
          points="50 0, 100 28, 100 86, 50 114, 0 86, 0 28"
          fill={`url(#grad-${index})`}
          className="transition-all duration-300 group-hover:brightness-125"
          stroke={item.color}
          strokeWidth="2"
          filter={`url(#glow-${index})`}
        />
      </motion.svg>

      {/* Icon inside hexagon */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-white transform transition-transform duration-300 group-hover:scale-150 scale-200">
          {item.icon}
        </div>
      </div>

      {/* Label */}
      <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white text-sm font-semibold text-center w-32 z-50">
        {item.label}
      </p>
    </motion.div>
  );
};

// ---------- ANIMATED TAPERED LINES ----------
const LinesSVG = ({ scrollProgress }) => {
  // Define connections with start/end points
  const connections = [
    // Top to middle right
    { from: { x: 400, y: 100 }, to: { x: 460, y: 280 }, color: "#7B3FE4" },
    // Top to middle left
    // { from: { x: 400, y: 100 }, to: { x: 340, y: 280 }, color: "#FF3CF0" },
    // Middle right to bottom left
    { from: { x: 460, y: 280 }, to: { x: 320, y: 450 }, color: "#C8FF00" },
    // Middle left to bottom middle
    // { from: { x: 340, y: 280 }, to: { x: 400, y: 450 }, color: "#FF3CF0" },
    // Bottom left to bottom left-most
    { from: { x: 320, y: 450 }, to: { x: 280, y: 620 }, color: "#7B3FE4" },
    // Bottom middle to bottom right
    // { from: { x: 400, y: 450 }, to: { x: 460, y: 620 }, color: "#C8FF00" },
    // Connect bottom row
    // { from: { x: 280, y: 620 }, to: { x: 340, y: 620 }, color: "#FF3CF0" },
    // { from: { x: 340, y: 620 }, to: { x: 460, y: 620 }, color: "#7B3FE4" },
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 800 800"
    >
      <defs>
        {/* Create tapered line effect using masks */}
        <mask id="lineMask">
          <rect width="800" height="800" fill="white" />
          {connections.map((_, i) => (
            <motion.rect
              key={i}
              width="800"
              height="800"
              fill="black"
              style={{ 
                clipPath: `polygon(
                  0% 0%, 
                  0% 100%, 
                  ${scrollProgress.get() * 100}% 100%, 
                  ${scrollProgress.get() * 100}% 0%
                )`
              }}
            />
          ))}
        </mask>

        {/* Gradient for lines */}
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF3CF0" />
          <stop offset="50%" stopColor="#7B3FE4" />
          <stop offset="100%" stopColor="#C8FF00" />
        </linearGradient>

        {/* Glow filter */}
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Draw all connections with scroll animation */}
      <g mask="url(#lineMask)">
        {connections.map((conn, i) => {
          // Calculate line length and angle
          const dx = conn.to.x - conn.from.x;
          const dy = conn.to.y - conn.from.y;
          const length = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);

          return (
            <g key={i}>
              {/* Main tapered line */}
              <motion.path
                d={`M ${conn.from.x} ${conn.from.y} L ${conn.to.x} ${conn.to.y}`}
                stroke={conn.color}
                strokeWidth="8" // Thicker base
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                filter="url(#glow)"
              />
              
              {/* Thicker middle section for tapered effect */}
              <motion.path
                d={`M ${conn.from.x} ${conn.from.y} L ${conn.to.x} ${conn.to.y}`}
                stroke={conn.color}
                strokeWidth="4" // Slimmer overlay for taper effect
                strokeLinecap="round"
                fill="none"
                strokeDasharray="0.1 10" // Creates tapered segments
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: i * 0.15, ease: "easeOut" }}
              />
              
              {/* Animated traveling dot */}
              <motion.circle
                cx={conn.from.x}
                cy={conn.from.y}
                r="4"
                fill="white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                animate={{
                  cx: [conn.from.x, conn.to.x],
                  cy: [conn.from.y, conn.to.y],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop",
                  delay: i * 0.2,
                  ease: "linear"
                }}
              />
            </g>
          );
        })}
      </g>

      {/* Connection points/nodes */}
      {connections.flatMap(conn => [conn.from, conn.to]).filter((point, index, self) =>
        self.findIndex(p => p.x === point.x && p.y === point.y) === index
      ).map((point, i) => (
        <circle
          key={`node-${i}`}
          cx={point.x}
          cy={point.y}
          r="6"
          fill="white"
          className="opacity-80"
        />
      ))}
    </svg>
  );
};