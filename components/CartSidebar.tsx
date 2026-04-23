"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ShoppingCart, X, Plus, Minus, Trash2 } from "lucide-react";
import { CartSidebarProps } from "@/types";

const CartSidebar = ({
  isOpen,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: CartSidebarProps) => {
  const getTotalPrice = (): number => {
    return cart.reduce(
      (total: number, item) => total + item.price * item.quantity,
      0,
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween" }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-4 border-b flex justify-between items-center bg-red-600 text-white">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingCart size={24} />
                Keranjang Belanja
              </h2>
              <button
                onClick={onClose}
                className="hover:rotate-90 transition-transform cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                  <ShoppingCart size={64} className="mx-auto mb-4 opacity-50" />
                  <p>Keranjang Anda kosong</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 bg-gray-50 p-3 rounded-lg"
                    >
                      <div className="relative w-20 h-20 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-red-600">{item.name}</h3>
                        <p className="text-yellow-600 font-bold">
                          Rp {item.price.toLocaleString("id-ID")}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="bg-gray-200 p-1 rounded hover:bg-gray-300 cursor-pointer"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="bg-gray-200 p-1 rounded hover:bg-gray-300 cursor-pointer"
                          >
                            <Plus size={16} />
                          </button>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="ml-auto text-red-500 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                <div className="flex justify-between mb-4">
                  <span className="font-bold">Total:</span>
                  <span className="text-2xl font-bold text-red-600">
                    Rp {getTotalPrice().toLocaleString("id-ID")}
                  </span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-yellow-400 text-red-600 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors cursor-pointer"
                >
                  Checkout Sekarang
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
