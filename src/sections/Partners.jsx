"use client";

import { motion } from "framer-motion";

const logos = [
  "/images/asterLogo-removebg-preview.png",
  "/images/binanceLogo-removebg-preview.png",
  "/images/phantomLogo-removebg-preview.png",
  "/images/Pumpfun.png",
  "/images/solanaLogo-removebg-preview.png",
];

const Partners = () => {
  return (
    <section className="w-full bg-[#0F0F1A] py-20 flex flex-col items-center overflow-hidden">
      
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 tracking-wide text-center">
        Our Partners
      </h2>

      <div className="relative w-full overflow-hidden">
        
        {/* Infinite Track */}
        <motion.div
          className="flex items-center gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 16,
            ease: "linear",
          }}
        >
          {/* Duplicate the logo row twice */}
          {[...logos, ...logos].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="partner logo"
              className="w-24 h-24 object-contain opacity-80 hover:opacity-100 transition"
            />
          ))}
        </motion.div>

      </div>

    </section>
  );
};

export default Partners;
