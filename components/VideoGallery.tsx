"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function VideoGallery() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".video-card", {
      opacity: 0,
      scale: 0.9,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
      }
    });
  }, { scope: container });

  const videos = [
    { title: "Morning Pour", duration: "0:15", id: "LXb3EKWsInQ", start: 0 },
    { title: "Roasting Process", duration: "0:25", id: "LXb3EKWsInQ", start: 15 },
    { title: "Cafe Ambiance", duration: "0:20", id: "LXb3EKWsInQ", start: 30 }
  ];

  return (
    <section id="gallery" className="py-24 px-6 md:px-12" ref={container}>
      <div className="max-w-6xl mx-auto space-y-16">
        <h2 className="text-4xl font-bold text-white mb-12 text-center md:text-left">
          The <span className="text-amber-500">Outlyn</span> Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((vid, i) => (
            <div key={i} className="video-card group relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-neutral-900 border border-white/5">
              
              {/* YouTube Background Video */}
              <iframe
                src={`https://www.youtube.com/embed/${vid.id}?autoplay=1&mute=1&loop=1&playlist=${vid.id}&start=${vid.start}&controls=0&modestbranding=1&rel=0&playsinline=1`}
                title={vid.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                className="absolute w-[150%] h-[150%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-700"
              ></iframe>

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8 pointer-events-none">
                <h3 className="text-xl font-bold text-white drop-shadow-md">{vid.title}</h3>
                <p className="text-neutral-300 text-sm mt-1 drop-shadow-md">{vid.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
