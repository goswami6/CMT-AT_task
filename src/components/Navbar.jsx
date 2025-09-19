"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm font-['Open_Sans']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start group">
            <Image
              src="/logo1.webp"
              alt="Imperial Water"
              width={200}
              height={45}
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Service", path: "/services" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-gray-600 hover:text-[#4284FF] transition-colors relative group text-lg tracking-wide font-semibold"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4284FF] group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}

            {/* Book Now Button */}
            <Link
              href="/book-now"
              className="relative flex items-center gap-2 overflow-hidden bg-[#4284FF] hover:bg-[#2563EB] transition-colors text-white px-6 py-2 rounded-full text-lg tracking-wide font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-[#4284FF] focus:ring-offset-2"
            >
              <span className="relative z-10">Book Now</span>
              <ArrowRight className="w-4 h-4 relative z-10" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden group p-2"
          >
            {mobileOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            mobileOpen ? "max-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible"
          }`}
        >
          <div className="py-4 space-y-4">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Service", path: "/services" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="block text-gray-600 hover:text-[#4284FF] transition-colors px-1 py-2 text-lg tracking-wide"
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile Book Now */}
            <Link
              href="/book-now"
              className="block w-full bg-[#4284FF] text-white px-4 py-2 rounded-xl text-center text-lg tracking-wide hover:bg-[#2563EB] transition-all duration-300 mt-4"
            >
              <span className="flex items-center justify-center gap-2">
                Book Now <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
