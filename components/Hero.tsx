"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { HeroProps } from "@/types";

const Hero = ({ onOrderNow }: HeroProps) => {
  const { scrollYProgress }: { scrollYProgress: MotionValue<number> } =
    useScroll();
  const scale: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.2],
  );

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Hero Fried Chicken"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-red-400/70 to-red-700/30"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center text-white px-4"
      >
        <motion.h1
          style={{ scale }}
          className="text-5xl md:text-7xl font-bold mb-4"
        >
          <span className="text-yellow-300">Yasaka Gatsu</span>
        </motion.h1>
        <p className="text-xl md:text-lg mb-8 max-w-2xl mx-auto">
          cobain deh... Gurih kriuknya, Lezat Dagingnya, Mantap Sambalnya.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOrderNow}
          className="bg-yellow-400 text-red-600 px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-300 transition-colors flex items-center gap-2 mx-auto cursor-pointer"
        >
          Pesan Sekarang
          <ChevronRight size={24} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
