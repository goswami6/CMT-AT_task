"use client";

import Image from "next/image";

export default function HealthBenefitsSection() {
  const nutrients = [
    { name: "Anthoxanthin", benefit: "Healthy Bone", desc: "Antioxidant properties beneficial for cancer treatment and heart health. Improves blood flow and reduces oxidative stress.", icon: "/capsule.webp" },
    { name: "Chlorophyll", benefit: "Healthy Lungs", desc: "Strengthens the immune system and helps block cancer-causing chemicals. Aids in weight loss and lowers cholesterol levels.", icon: "/leaf.webp" },
    { name: "Lycopene", benefit: "Healthy Heart", desc: "Powerful antioxidant that reduces oxidative damage and inflammation. Protects against various cancers and supports heart health.", icon: "/heart.webp" },
    { name: "Carotenoids", benefit: "Immunity Booster", desc: "Essential for vitamin A production supporting immune health. Reduces inflammation and promotes eye health while aiding hair growth.", icon: "/vitamin.webp" },
    { name: "Anthocyanin", benefit: "Healthy Brains", desc: "Lowers blood pressure and reduces the risk of heart disease. Protects brain function and may slow cancer growth.", icon: "/brain.webp" },
  ];

  return (
    <section className="relative max-w-full mx-auto py-12 px-6 md:px-12 mt-12 overflow-hidden">
      {/* Background Arch SVG */}
      <div className="absolute -top-8 left-0 right-0 w-full z-20">
        <svg
          className="w-full h-[140px] sm:h-[280px] scale-y-[-1]"
          viewBox="0 0 1440 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C320,320 1120,320 1440,0" stroke="#fff" strokeWidth="16" fill="none" />
          <path
            d="M0,0 C320,320 1120,320 1440,0 L1440,480 L0,480 Z"
            fill="#D7E0E7"
            style={{ filter: "drop-shadow(0px -5px 10px rgba(0, 84, 231, 0.1))" }}
          />
        </svg>
      </div>

      {/* Main Card */}
      <div className="max-w-7xl mx-auto bg-[#E4E9ED] shadow-xl rounded-3xl py-32 md:py-38 px-6 relative z-10">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mt-5">
            <span className="text-[#03009b]">Health </span>
            <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
              Benefits
            </span>
          </h2>
          <p className="mt-4 text-lg md:text-2xl font-semibold text-black">
            Discover the key nutrients and their powerful effects on your health
          </p>
        </div>

        {/* Mobile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:hidden">
          {nutrients.map((nutrient, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="font-bold text-base mb-1 text-primary">{nutrient.name}</h3>
              <div className="text-sm bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-semibold mb-1">
                {nutrient.benefit}
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{nutrient.desc}</p>
            </div>
          ))}
        </div>

        {/* Desktop Orbit Layout */}
        <div className="hidden lg:flex justify-center items-center relative mt-12">
          <div className="relative w-[550px] h-[550px]">
            {/* Outer Ring */}
            <svg className="w-full h-full" viewBox="0 0 550 550">
              <defs>
                <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" stopOpacity="1" />
                  <stop offset="100%" stopColor="#e2e8f0" stopOpacity="1" />
                </linearGradient>
                <filter id="ringShadow" x="-20%" y="-10%" width="160%" height="180%">
                  <feDropShadow dx="-3" dy="-3" stdDeviation="3" floodColor="rgba(0,0,0,0.0)" />
                  <feDropShadow dx="24" dy="32" stdDeviation="24" floodColor="rgba(0,0,0,0.14)" />
                </filter>
              </defs>
              <path
                d="M275 50 A225 225 0 0 1 500 275 A225 225 0 0 1 275 500 A225 225 0 0 1 50 275 A225 225 0 0 1 275 50 Z
                   M275 120 A155 155 0 0 0 120 275 A155 155 0 0 0 275 430 A155 155 0 0 0 430 275 A155 155 0 0 0 275 120 Z"
                fill="url(#ringGradient)"
                stroke="#d1d5db"
                strokeWidth="1"
                filter="url(#ringShadow)"
              />
            </svg>

            {/* Center Image */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white rounded-full shadow-inner flex items-center justify-center">
              <div className="relative w-32 h-32">
                <Image src="/lungs.webp" alt="Lungs" fill style={{ objectFit: "contain" }} />
              </div>
            </div>

            {/* Orbiting Nutrient Icons */}
            {nutrients.map((nutrient, index) => {
              const angle = (index / nutrients.length) * 2 * Math.PI;
              const radius = 210;
              const x = 275 + radius * Math.cos(angle) - 40;
              const y = 275 + radius * Math.sin(angle) - 40;

              return (
                <div
  key={index}
  className="absolute w-20 h-20 rounded-full flex items-center justify-center"
  style={{
    top: `${y.toFixed(2)}px`,
    left: `${x.toFixed(2)}px`,
  }}
>
  <Image
    src={nutrient.icon}
    alt={nutrient.name}
    width={80}
    height={80}
  />
</div>

              );
            })}
          </div>

          {/* Desktop Nutrient Info Boxes */}
          <div className="absolute w-full h-full pointer-events-none">
            {nutrients.map((nutrient, idx) => {
              let positionClass = "";
              switch (idx) {
                case 0: positionClass = "top-8 left-8"; break;
                case 1: positionClass = "top-8 right-8"; break;
                case 2: positionClass = "bottom-8 right-8"; break;
                case 3: positionClass = "bottom-8 left-8"; break;
                case 4: positionClass = "-bottom-24 left-1/2 transform -translate-x-1/2"; break;
              }
              return (
                <div key={idx} className={`absolute w-80  rounded-xl p-5 ${positionClass}`}>
                  <h3 className="font-bold text-2xl text-[#03009b] mb-2">{nutrient.name}</h3>
                  <div className="text-[15px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-bold mb-2">
                    {nutrient.benefit}
                  </div>
                  <p className="text-sm text-gray-800 leading-relaxed">{nutrient.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
