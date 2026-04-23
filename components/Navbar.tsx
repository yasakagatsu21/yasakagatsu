"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { NavbarProps } from "@/types";
import Image from "next/image";

const Navbar = ({ cartCount, onCartClick }: NavbarProps) => {
  const scrollToSection = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white shadow-md"
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full flex items-center justify-center">
            <Image
              src="/images/LOGO.png"
              alt="Logo Yasaka Gatsu"
              width={32}
              height={32}
            />
          </div>
          <h1 className="text-2xl font-bold text-red-600">
            Yasaka <span className="text-yellow-500">Gatsu</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => scrollToSection("menu")}
            className="hidden md:block text-gray-700 hover:text-red-600 transition-colors cursor-pointer"
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="hidden md:block text-gray-700 hover:text-red-600 transition-colors cursor-pointer"
          >
            Testimoni
          </button>
          <button
            onClick={() => scrollToSection("footer")}
            className="hidden md:block text-gray-700 hover:text-red-600 transition-colors cursor-pointer"
          >
            Kontak
          </button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onCartClick}
            className="relative bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors cursor-pointer"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
