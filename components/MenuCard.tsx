"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Plus } from "lucide-react";
import { MenuCardProps } from "@/types";

const MenuCard = ({ item, onAddToCart }: MenuCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-200">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 bg-yellow-400 text-red-600 px-2 py-1 rounded-full flex items-center gap-1 font-bold text-sm">
          <Star size={14} fill="currentColor" />
          {item.rating}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-red-600 mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-yellow-600">
            Rp {item.price.toLocaleString("id-ID")}
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(item)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2 font-semibold cursor-pointer"
          >
            <Plus size={18} />
            Tambah
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;
