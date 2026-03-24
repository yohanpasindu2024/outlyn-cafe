"use client";

import { ShoppingBag } from "lucide-react";

export default function WhatsAppCheckout() {
  const WHATSAPP_NUMBER = "+94711999918";

  const handleOrder = () => {
    const text = "Hello Outlyn Cafe! I would like to place an order.";
    const url = `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="order" className="py-24 px-6 bg-amber-900/10 border-t border-amber-900/30">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-amber-200 to-amber-600 bg-clip-text text-transparent">
          Ready to Taste?
        </h2>
        <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
          Craving the best coffee and pastries in town? Place your order instantly through WhatsApp. Fast, simple, and directly to our kitchen.
        </p>
        <button
          onClick={handleOrder}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold text-lg transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#25D366]/20"
        >
          <ShoppingBag className="w-6 h-6" />
          Order on WhatsApp
        </button>
      </div>
    </section>
  );
}
