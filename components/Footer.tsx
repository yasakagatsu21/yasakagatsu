"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  ShoppingBag,
  TypeIcon,
  InspectionPanel,
  X,
  GeorgianLari,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                          <Image
                            src="/images/LOGO.png"
                            alt="Logo Yasaka Gatsu"
                            width={32}
                            height={32}
                            className="rounded-full"
                          />
                        </div>
              <h2 className="text-2xl font-bold">
                Yasaka <span className="text-yellow-400">Gatsu</span>
              </h2>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Nikmati ayam krispi harga terjangkau rasa memukau untuk keluarga
              tercinta.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <TypeIcon size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <InspectionPanel size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <X size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <GeorgianLari size={18} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 text-yellow-400">
              Menu Cepat
            </h3>
            <ul className="space-y-2">
              {["Beranda", "Menu", "Testimoni", "Promo", "Tentang Kami"].map(
                (item, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        if (item === "Beranda") scrollToTop();
                        else if (item === "Menu") scrollToSection("menu");
                        else if (item === "Testimoni")
                          scrollToSection("testimonials");
                      }}
                      className="text-gray-400 hover:text-yellow-400 transition-colors flex items-center gap-2 group cursor-pointer"
                    >
                      <ChevronRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                      {item}
                    </button>
                  </li>
                ),
              )}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4 text-yellow-400">
              Hubungi Kami
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-yellow-400 mt-1 shrink-0" />
                <span className="text-gray-400 text-sm">
                  Jl. Gatot Subroto (Depan PT. Sinarmas)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-yellow-400 shrink-0" />
                <a
                  href="tel:+6281234567890"
                  className="text-gray-400 hover:text-yellow-400 transition-colors"
                >
                  +62 896 3388 3720
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-yellow-400 shrink-0" />
                <a
                  href="mailto:info@yasakagatsu.com"
                  className="text-gray-400 hover:text-yellow-400 transition-colors"
                >
                  yasakagatsu@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="text-yellow-400 mt-1 shrink-0" />
                <div className="text-gray-400 text-sm">
                  <p>Buka Setiap Hari</p>
                  <p>06:00 - 19:00 WIB</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* lokasi kami */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4 text-yellow-400">
              Lokasi Kami
            </h3>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.9811145528597!2d105.33484597498187!3d-5.106744294870222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40bd29d3a8a20f%3A0xa2947c3377fc711e!2sBFC%20YOSODADI%20%2F%20YASAKA%20GATSU!5e0!3m2!1sid!2sid!4v1775968847413!5m2!1sid!2sid"
              width="600"
              height="450"
              className="w-72 h-48 rounded-lg shadow-md"
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center">
              &copy; {currentYear} Yasaka Gatsu. All rights reserved.
            </p>

            <div className="flex gap-6 text-sm">
              <button
                onClick={scrollToTop}
                className="text-gray-400 hover:text-yellow-400 transition-colors cursor-pointer"
              >
                Kembali ke Atas ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
