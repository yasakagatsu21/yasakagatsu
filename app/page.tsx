"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuGrid from "@/components/MenuGrid";
import Testimonials from "@/components/Testimonials";
import CartSidebar from "@/components/CartSidebar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { menuItems } from "@/data/menuData";
import { testimonials } from "@/data/testimonialsData";
import { MenuItem, CartItem } from "@/types";

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: MenuItem): void => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number): void => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item && item.quantity + delta <= 0) {
        return prev.filter((i) => i.id !== id);
      }
      return prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + delta } : i,
      );
    });
  };

  const removeFromCart = (id: number): void => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const cartCount: number = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToMenu = (): void => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-red-50 to-yellow-50">
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      <Hero onOrderNow={scrollToMenu} />

      <MenuGrid items={menuItems} onAddToCart={addToCart} />

      {/* CTA Section */}
      <CTA onOrderNow={scrollToMenu} />

      <Testimonials testimonials={testimonials} />

      {/* Footer */}
      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}
