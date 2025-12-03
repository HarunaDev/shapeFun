import React from "react";

const Download = () => {
  return (
    <section className="w-full bg-[#0F0F1A] py-10 flex flex-col items-center px-6">
      
      {/* Title */}
      <h3 className="text-white text-3xl md:text-4xl font-semibold text-center mb-2">
        It's time to get into shape
      </h3>

      {/* Subtitle */}
      <h5 className="text-sm rounded md:text-lg text-gray-300 mt-3 text-center bg-lightPurple p-2">
        Join millions of gainers today
      </h5>

      {/* QR Code */}
      <div className="mt-10 flex justify-center">
        <img
          src="/images/qr-code.png" // Replace with your actual QR code image
          alt="QR Code"
          className="w-48 h-48 md:w-64 md:h-64 object-contain"
        />
      </div>

      {/* Instruction Text */}
      <p className="text-gray-400 mt-6 text-center text-sm md:text-base">
        Scan the code to download the app
      </p>
    </section>
  );
};

export default Download;
