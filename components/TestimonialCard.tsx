"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TestimonialCardProps } from "@/types";

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-lg"
    >
      <Quote className="text-yellow-400 mb-4" size={32} />
      <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold text-red-600">{testimonial.name}</p>
          <p className="text-sm text-gray-500">{testimonial.role}</p>
        </div>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i: number) => (
            <Star
              key={i}
              size={16}
              fill={i < testimonial.rating ? "#F59E0B" : "#E5E7EB"}
              color={i < testimonial.rating ? "#F59E0B" : "#E5E7EB"}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
