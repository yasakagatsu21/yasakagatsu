"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Clock, MapPin, Phone, ArrowRight } from "lucide-react";

interface CTAProps {
  onOrderNow?: () => void;
}

const CTA = ({ onOrderNow }: CTAProps) => {
  const scrollToMenu = (): void => {
    if (onOrderNow) {
      onOrderNow();
    } else {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background dengan gradient dan pattern */}
      <div className="absolute inset-0 bg-linear-to-br from-red-600 to-red-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Section - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Siap Menikmati <span className="text-yellow-400">Krispinya?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Pesan sekarang dan dapatkan potongan harga 20% untuk pembelian
              pertama Anda! Nikmati ayam krispi terbaik bersama keluarga
              tercinta.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToMenu}
                className="bg-yellow-400 text-red-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={20} />
                Pesan Sekarang
                <ArrowRight size={18} />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+6281234567890"
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white/30 transition-colors flex items-center justify-center gap-2 cursor-pointer border border-white/30"
              >
                <Phone size={20} />
                Hubungi Kami
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Section - Promo Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-md"
          >
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <div className="text-center mb-4">
                <div className="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
                  LIMITED OFFER
                </div>
                <h3 className="text-2xl font-bold text-red-600 mb-2">
                  Promo Spesial!
                </h3>
                <p className="text-gray-600">
                  Dapatkan diskon untuk pembelian pertama
                </p>
              </div>

              <div className="flex justify-center gap-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600">20%</div>
                  <div className="text-sm text-gray-500">Diskon</div>
                </div>
                <div className="w-px bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600">
                    Gratis
                  </div>
                  <div className="text-sm text-gray-500">Ongkir</div>
                </div>
                <div className="w-px bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600">+5%</div>
                  <div className="text-sm text-gray-500">Poin</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-400 to-red-500 p-4 rounded-xl text-white text-center">
                <p className="font-semibold">
                  ✨ Gunakan kode promo:{" "}
                  <span className="font-mono font-bold">YASAKA20</span> ✨
                </p>
              </div>

              <div className="mt-4 text-center text-sm text-gray-500">
                *Syarat dan ketentuan berlaku
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
