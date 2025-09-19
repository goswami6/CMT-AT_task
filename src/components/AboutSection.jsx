"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-[#DDE5EC] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Left Content */}
          <div className="md:w-1/2">
             <h2 className="text-5xl md:text-6xl font-bold mb-8">
    <span className="text-[#03009b]">About</span>{" "}
    <span className="bg-gradient-to-r from-[#0047AB] to-[#2ECC71] text-transparent bg-clip-text">
      Us
    </span>
  </h2>

            <p className="text-gray-800 text-lg md:text-xl mb-6 leading-relaxed">
              Empire Blue Pvt. Ltd. Established July 2025 Based on Chhindwara,
              Madhya Pradesh is a pioneering company in the bottled water
              industry recognized as the world&apos;s first manufacturer of
              non-expiry bacteria free water bottles.
            </p>

            <p className="text-gray-800 text-lg md:text-xl mb-6 leading-relaxed">
              Our mission is to revolutionize the way people consume water by
              ensuring purity, longevity, and health benefits in every drop.
            </p>

            {/* Button */}
            <button
              className="bg-[#0A0AAF] hover:bg-[#00008B] text-white px-8 py-3 rounded-full text-lg font-medium mt-6 flex items-center gap-2 transition-all duration-300 shadow-lg"
              style={{ borderRadius: "9999px" }}
            >
              <span>Learn More</span>
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 w-full h-[500px] relative shadow-xl border-8 border-white rounded-3xl overflow-hidden">
            <Image
              src="/about.webp"
              alt="Empire Blue Headquarters"
              fill
              className="object-cover rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
