"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

export default function MenuSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.from(".menu-card", {
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });
  }, { scope: container });

  const items = [
    { title: "Signature Espresso", price: "$4.50", image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "Rich and bold espresso pulled from our finest house blend." },
    { title: "Butter Croissant", price: "$3.50", image: "https://images.pexels.com/photos/372886/pexels-photo-372886.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "Flaky, buttery, and baked fresh every single morning." },
    { title: "Outlyn Flat White", price: "$5.00", image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "Silky steamed milk poured over a double shot." },
    { title: "Red Velvet Chiffon", price: "$6.50", image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "Signature slice with cream cheese frosting." },
  ];

  return (
    <section id="menu" className="py-24 px-6 md:px-12 bg-neutral-950 min-h-screen flex items-center" ref={container}>
      <div className="max-w-6xl mx-auto w-full space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-5xl font-bold text-white tracking-tight">Our <span className="text-amber-500">Menu</span></h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-lg">
            Experience the taste of perfection. Hand-crafted with passion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div 
              key={i} 
              className="menu-card bg-neutral-900 border border-white/5 rounded-3xl overflow-hidden hover:border-amber-500/50 transition-colors group cursor-pointer shadow-lg hover:shadow-amber-500/10 flex flex-col"
            >
              <div className="h-48 w-full relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-neutral-900 to-transparent"></div>
              </div>
              <div className="p-8 flex flex-col grow">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-neutral-400 text-sm mb-6 grow">{item.desc}</p>
                <div className="text-amber-500 font-semibold text-2xl">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
