"use client";

import Image from "next/image";

export default function CompetitiveAdvantagePage() {
  const featuresTop = [
    {
      title: "World's first non-expiry water",
      desc: "Our revolutionary water that never expires, ensuring unmatched quality and freshness for decades, making it a unique choice in the modern world today.",
      icon: "/earth.webp",
    },
    {
      title: "Health benefits",
      desc: "Unique water formulation helps prevent major health risks such as cancer and heart attacks while boosting the immune system for long-term vitality and daily wellness.",
      icon: "/heart.webp",
    },
    {
      title: "Premium mineral enrichment",
      desc: "Infused with essential minerals Newtro-X provides superior nourishment compared to regular bottled water, promoting overall health and energy all day long every day.",
      icon: "/star1.webp",
    },
  ];

  const featuresBottom = [
    {
      title: "Bacteria free",
      desc: "Ensure that never release microplastic or harmful bacteria, keeping the water clean and perfectly safe for everyone, anywhere, with consistent purity at every single sip.",
      icon: "/right1.webp",
    },
    {
      title: "Technology",
      desc: "Utilization of cutting edge - ultra purification and preservation methods to maintain water qualities, offering unmatched performance and innovation in safe hydration.",
      icon: "/setting1.webp",
    },
    {
      title: "Preservation",
      desc: "With no expiry date consumers can store the product indefinitely without the risk of contamination or quality degradation reducing frequent repurcesing cost.",
      icon: "/beaker1.webp",
    },
  ];

  const steps = [1, 2, 3, 4, 5, 6];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto relative">
        {/* Heading */}
        <h2 className="text-center text-3xl md:text-5xl text-[#03009b] font-bold mb-12">
          Competitive{" "}
          <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
            Advantage
          </span>{" "}
          Beyond The Ordinary
        </h2>

        {/* Top Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresTop.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:shadow-xl transition-all"
            >
              <Image
                src={feature.icon}
                alt={feature.title}
                width={80}
                height={80}
                priority
                className="mb-4"
              />
              <h3 className="text-xl font-bold mb-2 text-[#03009b]">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="hidden md:flex justify-between items-center my-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#03009b] -z-10"></div>
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#03009b] font-bold border-2 border-[#03009b] relative z-10"
            >
              {step}
            </div>
          ))}
        </div>

        {/* Bottom Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 md:mt-0">
          {featuresBottom.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center p-6  rounded-2xl  hover:shadow-xl transition-all"
            >
              <Image
                src={feature.icon}
                alt={feature.title}
                width={80}
                height={80}
                priority
                className="mb-4"
              />
              <h3 className="text-xl font-bold mb-2 text-[#03009b]">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
