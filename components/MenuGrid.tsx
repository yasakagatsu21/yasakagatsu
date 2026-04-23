"use client";

import { motion } from "framer-motion";
import MenuCard from "./MenuCard";
import { MenuGridProps } from "@/types";

const MenuGrid = ({ items, onAddToCart }: MenuGridProps) => {
  return (
    <section id="menu" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-red-600 mb-12"
        >
          Menu <span className="text-yellow-500">Kami</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuGrid;
