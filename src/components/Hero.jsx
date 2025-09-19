"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="flex items-start sm:py-12 lg:py-16 overflow-hidden bg-[#E6EEF5]">
      <div className="mx-auto w-full relative z-5">
        <div className="max-w-6xl mx-auto relative p-4">
          {/* Card Container with Animation */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}      // start position (bottom & hidden)
            animate={{ y: 0, opacity: 1 }}        // final position
            transition={{ duration: 0.8, ease: "easeOut" }} // smooth effect
            className="rounded-[20px] sm:rounded-[40px] relative overflow-hidden z-5 shadow-[2px_3px_40px_8px_rgba(0,84,231,0.18),-1px_-1px_6px_0_rgba(0,84,231,0.06)] bg-[#E6EEF5]"
          >
            <div className="flex flex-col lg:flex-row items-center px-6 sm:px-12 lg:px-16 pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-20 lg:pb-28 text-center lg:text-left">
              {/* Left Side - Product Cans */}
              <div className="flex-1 flex justify-center items-center relative z-10 mb-10 lg:mb-0 order-1">
                <div className="relative w-[280px] sm:w-[360px] lg:w-[480px] h-[380px]">
                  <Image
                    src="/can1.webp"
                    alt="Empire Blue Can"
                    width={500}
                    height={475}
                    className="absolute top-0 left-10 rotate-[-15deg] drop-shadow-xl"
                  />
                </div>
              </div>

              {/* Right Side - Text Content */}
              <div className="flex-1 w-full lg:max-w-[60%] z-10 order-2">
                {/* Logo */}
                <div className="flex justify-center lg:justify-start mb-6">
                  <div className="relative w-[240px] sm:w-[280px] lg:w-[320px] h-[70px] lg:h-[90px]">
                    <Image
                      src="/image.webp"
                      alt="Brand Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Heading */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
                  <span className="text-gray-900">World&apos;s</span>{" "}
                  <span className="text-[#0000A5]">First Non-Expiry</span>{" "}
                  <span className="text-gray-900">Water</span>
                </h1>

                {/* Description */}
                <p className="text-gray-700 text-base sm:text-lg lg:text-xl mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Empire Blue Pvt. Ltd. We prioritize health, innovation, and
                  sustainability. We are committed to setting new industry
                  standards and providing a safe, reliable and beneficial
                  hydration solution for people worldwide.
                </p>

                {/* CTA Button */}
                <div className="flex flex-col items-center lg:items-start">
                  <button className="bg-gradient-to-r from-[#0000A5] to-[#00008B] hover:opacity-90 transition-opacity text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold flex items-center gap-2 shadow-lg">
                    <span>Contact Us</span>
                    <ArrowRight className="sm:w-5 sm:h-5 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wave Shape */}
        <div className="relative w-full -mt-20 sm:-mt-32 lg:-mt-40 pointer-events-none z-25">
          <svg
            className="w-full h-[120px] sm:h-[200px] lg:h-[220px]"
            viewBox="0 0 1440 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0  C240,200 480,280 720,280  C960,280 1200,200 1440,0"
              stroke="#fff"
              strokeWidth="16"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0,0  C240,200 480,280 720,280  C960,280 1200,200 1440,0  L1440,500 L0,500 Z"
              fill="#d7e0e7"
              filter="drop-shadow(0px -5px 10px rgba(0, 84, 231, 0.1))"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
