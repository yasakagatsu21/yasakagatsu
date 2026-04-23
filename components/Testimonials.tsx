"use client";

import { motion } from "framer-motion";
import TestimonialCard from "./TestimonialCard";
import { TestimonialsProps } from "@/types";

const Testimonials = ({ testimonials }: TestimonialsProps) => {
  return (
    <section id="testimonials" className="py-20 px-4 bg-red-600">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-12"
        >
          Apa Kata <span className="text-yellow-400">Pelanggan?</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
